#include "BackendApp.h"

#include <Arduino.h>
#include <algorithm>

#include "config/AppConfig.h"
#include "config/HardwarePins.h"

namespace openmfa {

namespace {
constexpr uint32_t kIoLoopPeriodMs = 10;
constexpr uint32_t kLogicLoopPeriodMs = 20;
constexpr uint32_t kRtcPollIntervalMs = 1000;
constexpr uint32_t kScopeSampleIntervalMs = 100;
}  // namespace

BackendApp::BackendApp() : facade_(*this) {}

void BackendApp::begin() {
  power_.latchEarly();

  gestureQueue_ = xQueueCreate(12, sizeof(StalkGesture));
  cmdMutex_ = xSemaphoreCreateMutex();

  settingsStore_.begin();
  UserSettings loadedSettings{};
  settingsStore_.loadSettings(loadedSettings);

  i2c_.begin(pins::kI2cSda, pins::kI2cScl, config::kI2cClockHz);
  const bool mcpOk = mcp_.begin(i2c_);
  const bool adsOk = analog_.begin(i2c_);
  const bool rtcOk = rtc_.begin(i2c_);
  const bool sdOk = sd_.begin();

  uint32_t bootEpoch = 0;
  if (rtcOk) {
    rtc_.readEpochSec(bootEpoch);
  }

  can_.begin([this](const hal::RawCanFrame& frame) {
    state_.mutate([&](VehicleSnapshot& snap) {
      if (!snap.settings.simulatorMode) {
        canDecoder_.decode(frame, snap);
      }
    });
  });

  oilG266_.begin();
  gps_.begin();
  backlight_.begin();
  kline_.begin(klineDriver_);
  ota_.begin(sd_);
  audio_.begin();

  mfa_.begin(settingsStore_, bootEpoch);
  race_.begin(settingsStore_);
  roadGuard_.begin(sd_);
  simulator_.begin();

  power_.begin([this]() { handleGracefulShutdown(); });

  state_.mutate([&](VehicleSnapshot& snap) {
    snap.settings = loadedSettings;
    snap.system.i2cMcp23017Ok = mcpOk;
    snap.system.i2cAds1115Ok = adsOk;
    snap.system.i2cDs3231Ok = rtcOk;
    snap.system.canDriveOk = can_.isDriveReady();
    snap.system.canComfortOk = can_.isComfortReady();
    snap.system.sdCardOk = sdOk;
    snap.system.rtcEpochSec = bootEpoch;
  });
}

void BackendApp::startTasks() {
  xTaskCreatePinnedToCore(ioTaskEntry,
                          "openmfa_io",
                          config::kIoTaskStackBytes,
                          this,
                          config::kIoTaskPriority,
                          &ioTaskHandle_,
                          0);

  xTaskCreatePinnedToCore(logicTaskEntry,
                          "openmfa_logic",
                          config::kLogicTaskStackBytes,
                          this,
                          config::kLogicTaskPriority,
                          &logicTaskHandle_,
                          1);
}

void BackendApp::setGestureListener(BackendFacade::GestureListener listener) {
  if (cmdMutex_) {
    xSemaphoreTake(cmdMutex_, portMAX_DELAY);
    gestureListener_ = std::move(listener);
    xSemaphoreGive(cmdMutex_);
  }
}

void BackendApp::enqueueCommand(std::function<void()> cmd) {
  if (!cmd || !cmdMutex_) {
    return;
  }
  xSemaphoreTake(cmdMutex_, portMAX_DELAY);
  const uint8_t nextTail = static_cast<uint8_t>((cmdTail_ + 1) % 16);
  if (nextTail != cmdHead_) {
    pendingCommands_[cmdTail_] = std::move(cmd);
    cmdTail_ = nextTail;
  }
  xSemaphoreGive(cmdMutex_);
}

void BackendApp::ioTaskEntry(void* arg) {
  auto* self = static_cast<BackendApp*>(arg);
  for (;;) {
    self->runIoStep(millis());
    vTaskDelay(pdMS_TO_TICKS(kIoLoopPeriodMs));
  }
}

void BackendApp::logicTaskEntry(void* arg) {
  auto* self = static_cast<BackendApp*>(arg);
  for (;;) {
    self->runLogicStep(millis());
    vTaskDelay(pdMS_TO_TICKS(kLogicLoopPeriodMs));
  }
}

void BackendApp::runIoStep(uint32_t nowMs) {
  const VehicleSnapshot current = state_.snapshot();

  can_.poll(nowMs);
  gps_.poll(nowMs);

  const bool mcpUpdated = mcp_.poll(nowMs);
  const auto oilReading = oilG266_.poll(nowMs);
  const auto analogReading = analog_.poll(nowMs, current.telemetry.kl15On, current.telemetry.rpm);

  if (mcpUpdated) {
    const auto ctrl = mcp_.controls();
    const StalkGesture gesture = stalk_.update(nowMs, ctrl.stalkUp, ctrl.stalkDown, ctrl.stalkReset);
    if (gesture != StalkGesture::None && gestureQueue_) {
      xQueueSend(gestureQueue_, &gesture, 0);
    }
  }

  uint32_t rtcEpoch = current.system.rtcEpochSec;
  if (rtc_.isPresent() && (nowMs - lastRtcReadMs_ >= kRtcPollIntervalMs)) {
    lastRtcReadMs_ = nowMs;
    rtc_.readEpochSec(rtcEpoch);
  }

  state_.mutate([&](VehicleSnapshot& snap) {
    snap.system.uptimeMs = nowMs;
    snap.system.rtcEpochSec = rtcEpoch;
    snap.system.activeHoldPercent = stalk_.holdProgress(nowMs).percent;

    audio_.tick(nowMs, snap);
    kline_.tick(nowMs, snap);

    if (snap.settings.simulatorMode) {
      simulator_.tick(nowMs, snap);
      return;
    }

    snap.telemetry.canDriveAlive = can_.isDriveAlive(nowMs);
    snap.telemetry.canComfortAlive = can_.isComfortAlive(nowMs);
    snap.gps = gps_.data();

    if (mcpUpdated) {
      const auto leds = mcp_.leds();
      const auto ctrl = mcp_.controls();
      snap.telemetry.kl15On = ctrl.kl15On;
      snap.telemetry.stykSOn = ctrl.stykSOn;

      snap.faults.coolantCrit = leds.coolant;
      snap.faults.brakePads = leds.brakePad;
      snap.faults.fuelReserve = leds.fuelReserve;
      snap.faults.washerFluid = leds.washer;
      snap.faults.oilPressure = leds.oilRed;
      snap.faults.oilLevel = leds.oilYellow;
    }

    if (oilReading.valid) {
      snap.telemetry.oilSensorValid = true;
      snap.telemetry.oilTempC = oilReading.temperatureC;
      snap.telemetry.oilLevelMm = oilReading.levelMm;
    } else {
      snap.telemetry.oilSensorValid = false;
    }

    if (analogReading.valid) {
      snap.telemetry.batteryVolt = analogReading.batteryVolt;
      if (analogReading.vacuumValid) {
        snap.telemetry.vacuumBar = analogReading.vacuumBar;
      }
    }
  });
}

void BackendApp::runLogicStep(uint32_t nowMs) {
  drainCommandQueue();

  StalkGesture gesture = StalkGesture::None;
  while (gestureQueue_ && xQueueReceive(gestureQueue_, &gesture, 0) == pdTRUE) {
    BackendFacade::GestureListener listener;
    if (cmdMutex_) {
      xSemaphoreTake(cmdMutex_, portMAX_DELAY);
      listener = gestureListener_;
      xSemaphoreGive(cmdMutex_);
    }
    if (listener) {
      listener(gesture);
    } else if (gesture == StalkGesture::ResetShort) {
      alerts_.acknowledgeActiveAlert(nowMs);
    }
  }

  ota_.tick();

  state_.mutate([&](VehicleSnapshot& snap) {
    mfa_.update(nowMs, snap);
    alerts_.update(nowMs, snap);
    race_.update(nowMs, snap);
    roadGuard_.update(nowMs, snap);
    updatePeaksAndScope(nowMs, snap);

    power_.update(nowMs,
                  snap.telemetry.kl15On,
                  snap.telemetry.stykSOn,
                  snap.telemetry.canComfortAlive,
                  snap.system.otaServiceActive,
                  snap.settings.simulatorMode);

    snap.system.powerState = power_.state();
    const bool screenOff = (snap.system.powerState == PowerState::ShuttingDown);
    snap.system.backlightPct = backlight_.apply(snap.settings.brightnessMode,
                                                snap.settings.manualBrightnessPct,
                                                snap.telemetry.dashDimmerPct,
                                                screenOff);
  });
}

void BackendApp::updatePeaksAndScope(uint32_t nowMs, VehicleSnapshot& snap) {
  if (snap.telemetry.kl15On) {
    snap.peaks.maxCoolantC = std::max(snap.peaks.maxCoolantC, snap.telemetry.coolantC);
    snap.peaks.maxOilC = std::max(snap.peaks.maxOilC, snap.telemetry.oilTempC);
    snap.peaks.maxBoostBar = std::max(snap.peaks.maxBoostBar, snap.diag.boostActualBar);
    snap.peaks.worstVacuumBar = std::max(snap.peaks.worstVacuumBar, snap.telemetry.vacuumBar);
    if (snap.telemetry.batteryVolt > 5.0f) {
      snap.peaks.minBatteryVolt = std::min(snap.peaks.minBatteryVolt, snap.telemetry.batteryVolt);
    }
  }

  if (nowMs - lastScopeSampleMs_ >= kScopeSampleIntervalMs) {
    lastScopeSampleMs_ = nowMs;
    snap.vacuumScope.push(snap.telemetry.vacuumBar);
  }
}

void BackendApp::handleGracefulShutdown() {
  const VehicleSnapshot snap = state_.snapshot();
  backlight_.apply(BrightnessMode::Manual, 0, 0, true);
  mfa_.persist(settingsStore_, snap.system.rtcEpochSec);
  settingsStore_.saveSettings(snap.settings);
  audio_.pauseForOta();
  ota_.stopAccessPoint();
  sd_.end();
}

void BackendApp::drainCommandQueue() {
  if (!cmdMutex_) {
    return;
  }
  for (;;) {
    std::function<void()> cmd;
    xSemaphoreTake(cmdMutex_, portMAX_DELAY);
    if (cmdHead_ != cmdTail_) {
      cmd = std::move(pendingCommands_[cmdHead_]);
      cmdHead_ = static_cast<uint8_t>((cmdHead_ + 1) % 16);
    }
    xSemaphoreGive(cmdMutex_);
    if (!cmd) {
      break;
    }
    cmd();
  }
}

}  // namespace openmfa
