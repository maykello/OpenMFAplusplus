#pragma once

#include <atomic>
#include <cstdint>
#include <functional>

#include <freertos/FreeRTOS.h>
#include <freertos/queue.h>
#include <freertos/task.h>

#include "BackendFacade.h"
#include "core/Events.h"
#include "core/SettingsStore.h"
#include "core/VehicleState.h"
#include "hal/AnalogSensors.h"
#include "hal/BacklightDriver.h"
#include "hal/CanBusDriver.h"
#include "hal/GpsReceiver.h"
#include "hal/I2cBus.h"
#include "hal/KlineDriver.h"
#include "hal/Mcp23017Driver.h"
#include "hal/OilSensorG266.h"
#include "hal/PowerManager.h"
#include "hal/RtcClock.h"
#include "hal/StalkInput.h"
#include "hal/StorageSd.h"
#include "hal/VagCanDecoder.h"
#include "services/AlertManager.h"
#include "services/AudioService.h"
#include "services/DeskSimulator.h"
#include "services/KlineService.h"
#include "services/MfaComputer.h"
#include "services/OtaService.h"
#include "services/RaceTimer.h"
#include "services/RoadGuard.h"

namespace openmfa {

class BackendApp {
 public:
  BackendApp();

  void begin();
  void startTasks();

  BackendFacade& facade() { return facade_; }
  VehicleSnapshot snapshot() const { return state_.snapshot(); }

  void setGestureListener(BackendFacade::GestureListener listener);
  void enqueueCommand(std::function<void()> cmd);

 private:
  friend class BackendFacade;

  static void ioTaskEntry(void* arg);
  static void logicTaskEntry(void* arg);

  void runIoStep(uint32_t nowMs);
  void runLogicStep(uint32_t nowMs);
  void updatePeaksAndScope(uint32_t nowMs, VehicleSnapshot& snap);
  void handleGracefulShutdown();
  void drainCommandQueue();

  VehicleState state_{};
  SettingsStore settingsStore_{};

  hal::I2cBus i2c_{};
  hal::PowerManager power_{};
  hal::Mcp23017Driver mcp_{};
  hal::StalkInput stalk_{};
  hal::CanBusDriver can_{};
  hal::VagCanDecoder canDecoder_{};
  hal::OilSensorG266 oilG266_{};
  hal::AnalogSensors analog_{};
  hal::RtcClock rtc_{};
  hal::GpsReceiver gps_{};
  hal::StorageSd sd_{};
  hal::KlineDriver klineDriver_{};
  hal::BacklightDriver backlight_{};

  services::MfaComputer mfa_{};
  services::AlertManager alerts_{};
  services::RaceTimer race_{};
  services::RoadGuard roadGuard_{};
  services::AudioService audio_{};
  services::KlineService kline_{};
  services::OtaService ota_{};
  services::DeskSimulator simulator_{};

  BackendFacade facade_;
  BackendFacade::GestureListener gestureListener_{};

  QueueHandle_t gestureQueue_ = nullptr;
  SemaphoreHandle_t cmdMutex_ = nullptr;
  std::function<void()> pendingCommands_[16];
  uint8_t cmdHead_ = 0;
  uint8_t cmdTail_ = 0;

  TaskHandle_t ioTaskHandle_ = nullptr;
  TaskHandle_t logicTaskHandle_ = nullptr;

  uint32_t lastRtcReadMs_ = 0;
  uint32_t lastScopeSampleMs_ = 0;
  std::atomic<bool> vacuumFaultSim_{false};
};

}  // namespace openmfa
