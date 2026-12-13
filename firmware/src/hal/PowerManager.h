#pragma once

#include <cstdint>
#include <functional>

#include "core/VehicleTypes.h"

namespace openmfa::hal {

class PowerManager {
 public:
  using ShutdownCallback = std::function<void()>;

  void latchEarly();
  void begin(ShutdownCallback onShutdown);
  void update(uint32_t nowMs,
              bool kl15On,
              bool stykSOn,
              bool canComfortActive,
              bool otaActive,
              bool simulatorMode);
  void releasePowerHold();

  PowerState state() const { return state_; }

 private:
  ShutdownCallback onShutdown_{};
  PowerState state_ = PowerState::Booting;
  uint32_t powerOffCandidateMs_ = 0;
  uint32_t lastWakeActivityMs_ = 0;
  bool shutdownTriggered_ = false;
};

}  // namespace openmfa::hal
