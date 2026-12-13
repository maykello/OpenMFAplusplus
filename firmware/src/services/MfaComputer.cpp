#include "MfaComputer.h"

#include <algorithm>

#include "config/AppConfig.h"

namespace openmfa::services {

namespace {
constexpr float kMinSpeedForLPer100 = 5.0f;
constexpr float kDefaultFallbackLPer100 = 6.2f;
}  // namespace

void MfaComputer::begin(SettingsStore& store, uint32_t currentEpochSec) {
  MfaPersistencePayload saved{};
  if (store.loadMfa(saved)) {
    data_.mfa1 = saved.mfa1;
    data_.mfa2 = saved.mfa2;

    if (currentEpochSec > 0 && saved.lastPowerOffEpochSec > 0 &&
        currentEpochSec >= saved.lastPowerOffEpochSec &&
        (currentEpochSec - saved.lastPowerOffEpochSec) >= config::kMfa1AutoResetOffSec) {
      data_.mfa1 = {};
    }
  }
  data_.activeMemory = 1;
  lastUpdateMs_ = 0;
  hasFuelBaseline_ = false;
}

void MfaComputer::update(uint32_t nowMs, VehicleSnapshot& state) {
  const float calibFactor = 1.0f + (state.settings.speedCalibPct / 100.0f);
  state.telemetry.speedKmh = std::max(0.0f, state.telemetry.speedRawKmh * calibFactor);

  if (lastUpdateMs_ == 0) {
    lastUpdateMs_ = nowMs;
    if (state.telemetry.fuelCounterValid) {
      lastFuelCounterUl_ = state.telemetry.fuelCounterUl;
      hasFuelBaseline_ = true;
    }
    state.mfa = data_;
    return;
  }

  const uint32_t dtMs = nowMs - lastUpdateMs_;
  if (dtMs == 0 || dtMs > 5000) {
    lastUpdateMs_ = nowMs;
    state.mfa = data_;
    return;
  }
  lastUpdateMs_ = nowMs;

  const float dtSec = dtMs / 1000.0f;
  const float deltaKm = (state.telemetry.speedKmh * dtSec) / 3600.0f;

  float deltaLiters = 0.0f;
  if (state.telemetry.fuelCounterValid) {
    if (hasFuelBaseline_) {
      const uint32_t deltaUl = state.telemetry.fuelCounterUl - lastFuelCounterUl_;
      deltaLiters = deltaUl * 1e-6f;
    }
    lastFuelCounterUl_ = state.telemetry.fuelCounterUl;
    hasFuelBaseline_ = true;
  }

  if (state.telemetry.kl15On && state.telemetry.rpm > 300) {
    const float instantLph = (dtSec > 0.0f) ? (deltaLiters * 3600.0f / dtSec) : 0.0f;
    filteredInstLPerHour_ += 0.25f * (instantLph - filteredInstLPerHour_);

    data_.instLPerHour = std::clamp(filteredInstLPerHour_, 0.0f, 50.0f);
    data_.instInLPerHour = (state.telemetry.speedKmh < kMinSpeedForLPer100);
    data_.instLPer100 = data_.instInLPerHour
                            ? 0.0f
                            : std::clamp((data_.instLPerHour / state.telemetry.speedKmh) * 100.0f, 0.0f, 49.9f);

    driveSecRemainder_ += dtSec;
    float wholeSec = 0.0f;
    if (driveSecRemainder_ >= 1.0f) {
      wholeSec = static_cast<float>(static_cast<uint32_t>(driveSecRemainder_));
      driveSecRemainder_ -= wholeSec;
    }

    accumulateMemory(data_.mfa1, deltaKm, deltaLiters, wholeSec);
    accumulateMemory(data_.mfa2, deltaKm, deltaLiters, wholeSec);
  } else {
    data_.instLPerHour = 0.0f;
    data_.instLPer100 = 0.0f;
    data_.instInLPerHour = true;
  }

  const float refAvg = (data_.mfa1.distanceKm >= 3.0f && data_.mfa1.avgLPer100 > 1.0f)
                           ? data_.mfa1.avgLPer100
                           : ((data_.mfa2.distanceKm >= 5.0f && data_.mfa2.avgLPer100 > 1.0f)
                                  ? data_.mfa2.avgLPer100
                                  : kDefaultFallbackLPer100);
  const float remainingLiters = (state.telemetry.fuelPercent / 100.0f) * config::kFuelTankCapacityLiters;
  const float rawRangeKm = (remainingLiters / refAvg) * 100.0f;
  // VW cluster rounds range to nearest 10 km.
  data_.rangeKm = static_cast<uint16_t>((static_cast<uint32_t>(std::max(0.0f, rawRangeKm) + 5.0f) / 10U) * 10U);

  state.mfa = data_;
}

void MfaComputer::toggleMemory() {
  data_.activeMemory = (data_.activeMemory == 1) ? 2 : 1;
}

void MfaComputer::resetActiveMemory() {
  if (data_.activeMemory == 1) {
    data_.mfa1 = {};
  } else {
    data_.mfa2 = {};
  }
}

void MfaComputer::persist(SettingsStore& store, uint32_t currentEpochSec) {
  MfaPersistencePayload payload{};
  payload.mfa1 = data_.mfa1;
  payload.mfa2 = data_.mfa2;
  payload.lastPowerOffEpochSec = currentEpochSec;
  store.saveMfa(payload);
}

void MfaComputer::accumulateMemory(MfaMemoryData& mem, float deltaKm, float deltaLiters, float deltaSec) {
  mem.distanceKm += deltaKm;
  mem.fuelUsedLiters += deltaLiters;
  mem.driveTimeSec += static_cast<uint32_t>(deltaSec);
  recalculateAverages(mem);
}

void MfaComputer::recalculateAverages(MfaMemoryData& mem) {
  mem.avgLPer100 = (mem.distanceKm >= 0.05f)
                       ? std::clamp((mem.fuelUsedLiters / mem.distanceKm) * 100.0f, 0.0f, 49.9f)
                       : 0.0f;
  mem.avgSpeedKmh = (mem.driveTimeSec >= 5U)
                        ? std::clamp(mem.distanceKm / (mem.driveTimeSec / 3600.0f), 0.0f, 260.0f)
                        : 0.0f;
}

}  // namespace openmfa::services
