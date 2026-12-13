#pragma once

#include <cstdint>

#include "core/VehicleTypes.h"

namespace openmfa::services {

class AlertManager {
 public:
  void update(uint32_t nowMs, VehicleSnapshot& state);
  void acknowledgeActiveAlert(uint32_t nowMs);
  void resetSessionDismissals();

  static constexpr uint16_t iconBit(AlertCode code) {
    return static_cast<uint16_t>(1U << static_cast<uint8_t>(code));
  }

 private:
  void evaluateDerivedFaults(uint32_t nowMs, VehicleSnapshot& state);
  static AlertCode highestCritical(const FaultFlags& faults);
  AlertCode highestUndismissedWarning(const FaultFlags& faults) const;
  static uint16_t buildIconMask(const FaultFlags& faults);

  uint32_t engineRunningSinceMs_ = 0;
  uint32_t criticalMutedUntilMs_ = 0;
  uint16_t dismissedWarningMask_ = 0;
  AlertCode activeCode_ = AlertCode::None;
  AlertSeverity activeSeverity_ = AlertSeverity::None;
  bool iceLatched_ = false;
};

}  // namespace openmfa::services
