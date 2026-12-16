#include "AlertManager.h"

#include "config/AppConfig.h"

namespace openmfa::services {

void AlertManager::update(uint32_t nowMs, VehicleSnapshot& state) {
  evaluateDerivedFaults(nowMs, state);

  const uint16_t iconMask = buildIconMask(state.faults);
  // Clear dismissal when a warning condition disappears so it re-triggers if it returns.
  dismissedWarningMask_ &= iconMask;

  const AlertCode critical = highestCritical(state.faults);
  const bool muted = (criticalMutedUntilMs_ > nowMs);

  if (critical != AlertCode::None && !muted) {
    activeCode_ = critical;
    activeSeverity_ = AlertSeverity::Critical;
  } else {
    const AlertCode warning = highestUndismissedWarning(state.faults);
    if (warning != AlertCode::None) {
      activeCode_ = warning;
      activeSeverity_ = AlertSeverity::Warning;
    } else {
      activeCode_ = AlertCode::None;
      activeSeverity_ = AlertSeverity::None;
    }
  }

  state.alerts.activeOverlay = activeCode_;
  state.alerts.activeSeverity = activeSeverity_;
  state.alerts.criticalMuted = (critical != AlertCode::None && muted);
  state.alerts.criticalMutedRemainingMs = state.alerts.criticalMuted ? (criticalMutedUntilMs_ - nowMs) : 0;
  state.alerts.activeIconMask = iconMask;
}

void AlertManager::acknowledgeActiveAlert(uint32_t nowMs) {
  if (activeSeverity_ == AlertSeverity::Critical) {
    criticalMutedUntilMs_ = nowMs + config::kCriticalAlertMuteMs;
  } else if (activeSeverity_ == AlertSeverity::Warning && activeCode_ != AlertCode::None) {
    dismissedWarningMask_ |= iconBit(activeCode_);
  }
}

void AlertManager::resetSessionDismissals() {
  dismissedWarningMask_ = 0;
  criticalMutedUntilMs_ = 0;
}

void AlertManager::evaluateDerivedFaults(uint32_t nowMs, VehicleSnapshot& state) {
  const bool vacuumSensorAvailable = state.system.i2cAds1115Ok || state.settings.simulatorMode;
  if (vacuumSensorAvailable && state.telemetry.kl15On && state.telemetry.rpm >= config::kVacuumGuardMinRpm) {
    if (engineRunningSinceMs_ == 0) {
      engineRunningSinceMs_ = nowMs;
    }
    const bool settled = (nowMs - engineRunningSinceMs_) >= config::kVacuumGuardStartDelayMs;
    // Vacuum is negative bar (e.g. -0.84 normal, -0.30 dangerous -> higher than threshold).
    state.faults.brakeServoVacuum = settled && (state.telemetry.vacuumBar > state.settings.vacuumAlarmBar);
  } else {
    engineRunningSinceMs_ = 0;
    state.faults.brakeServoVacuum = false;
  }

  if (state.telemetry.extTempC <= config::kIceWarningOnC) {
    iceLatched_ = true;
  } else if (state.telemetry.extTempC >= config::kIceWarningOffC) {
    iceLatched_ = false;
  }
  state.faults.iceWarning = iceLatched_;
}

AlertCode AlertManager::highestCritical(const FaultFlags& faults) {
  if (faults.brakeServoVacuum) return AlertCode::BrakeServoVacuumLow;
  if (faults.oilPressure) return AlertCode::OilPressureCritical;
  if (faults.coolantCrit) return AlertCode::CoolantCritical;
  if (faults.brakeFluid) return AlertCode::BrakeSystemFault;
  return AlertCode::None;
}

AlertCode AlertManager::highestUndismissedWarning(const FaultFlags& faults) const {
  const auto isUndismissed = [&](AlertCode code, bool active) {
    return active && ((dismissedWarningMask_ & iconBit(code)) == 0);
  };
  if (isUndismissed(AlertCode::OilLevelLow, faults.oilLevel)) return AlertCode::OilLevelLow;
  if (isUndismissed(AlertCode::BrakePadsWorn, faults.brakePads)) return AlertCode::BrakePadsWorn;
  if (isUndismissed(AlertCode::WasherFluidLow, faults.washerFluid)) return AlertCode::WasherFluidLow;
  if (isUndismissed(AlertCode::FuelReserveLow, faults.fuelReserve)) return AlertCode::FuelReserveLow;
  return AlertCode::None;
}

uint16_t AlertManager::buildIconMask(const FaultFlags& faults) {
  uint16_t mask = 0;
  if (faults.brakeServoVacuum) mask |= iconBit(AlertCode::BrakeServoVacuumLow);
  if (faults.oilPressure) mask |= iconBit(AlertCode::OilPressureCritical);
  if (faults.coolantCrit) mask |= iconBit(AlertCode::CoolantCritical);
  if (faults.brakeFluid) mask |= iconBit(AlertCode::BrakeSystemFault);
  if (faults.oilLevel) mask |= iconBit(AlertCode::OilLevelLow);
  if (faults.washerFluid) mask |= iconBit(AlertCode::WasherFluidLow);
  if (faults.brakePads) mask |= iconBit(AlertCode::BrakePadsWorn);
  if (faults.fuelReserve) mask |= iconBit(AlertCode::FuelReserveLow);
  if (faults.iceWarning) mask |= iconBit(AlertCode::IceRisk);
  return mask;
}

}  // namespace openmfa::services
