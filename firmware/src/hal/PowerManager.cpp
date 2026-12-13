#include "PowerManager.h"

#include <Arduino.h>

#include "config/AppConfig.h"
#include "config/HardwarePins.h"

namespace openmfa::hal {

void PowerManager::latchEarly() {
  pinMode(pins::kPowerHold, OUTPUT);
  digitalWrite(pins::kPowerHold, HIGH);
}

void PowerManager::begin(ShutdownCallback onShutdown) {
  latchEarly();
  onShutdown_ = std::move(onShutdown);
  state_ = PowerState::Booting;
  powerOffCandidateMs_ = 0;
  lastWakeActivityMs_ = millis();
  shutdownTriggered_ = false;
}

void PowerManager::update(uint32_t nowMs,
                          bool kl15On,
                          bool stykSOn,
                          bool canComfortActive,
                          bool otaActive,
                          bool simulatorMode) {
  if (shutdownTriggered_) {
    return;
  }

  if (simulatorMode || otaActive) {
    state_ = PowerState::IgnitionOn;
    powerOffCandidateMs_ = 0;
    lastWakeActivityMs_ = nowMs;
    return;
  }

  if (kl15On || stykSOn) {
    state_ = PowerState::IgnitionOn;
    powerOffCandidateMs_ = 0;
    lastWakeActivityMs_ = nowMs;
    return;
  }

  if (canComfortActive) {
    lastWakeActivityMs_ = nowMs;
    if (state_ == PowerState::Booting || state_ == PowerState::CanWakePreview) {
      state_ = PowerState::CanWakePreview;
      powerOffCandidateMs_ = 0;
      return;
    }
  }

  if (state_ == PowerState::CanWakePreview) {
    if (nowMs - lastWakeActivityMs_ >= config::kCanWakeIdleTimeoutMs) {
      state_ = PowerState::ShuttingDown;
      shutdownTriggered_ = true;
      if (onShutdown_) {
        onShutdown_();
      }
      releasePowerHold();
    }
    return;
  }

  if (powerOffCandidateMs_ == 0) {
    powerOffCandidateMs_ = nowMs;
    return;
  }

  if (nowMs - powerOffCandidateMs_ >= config::kPowerOffGraceMs) {
    state_ = PowerState::ShuttingDown;
    shutdownTriggered_ = true;
    if (onShutdown_) {
      onShutdown_();
    }
    releasePowerHold();
  }
}

void PowerManager::releasePowerHold() {
  digitalWrite(pins::kPowerHold, LOW);
}

}  // namespace openmfa::hal
