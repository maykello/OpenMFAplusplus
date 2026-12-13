#pragma once

#include <cstdint>

#include "core/SettingsStore.h"
#include "core/VehicleTypes.h"

namespace openmfa::services {

class MfaComputer {
 public:
  void begin(SettingsStore& store, uint32_t currentEpochSec);
  void update(uint32_t nowMs, VehicleSnapshot& state);
  void toggleMemory();
  void resetActiveMemory();
  void persist(SettingsStore& store, uint32_t currentEpochSec);

 private:
  void accumulateMemory(MfaMemoryData& mem, float deltaKm, float deltaLiters, float deltaSec);
  static void recalculateAverages(MfaMemoryData& mem);

  MfaComputedData data_{};
  uint32_t lastUpdateMs_ = 0;
  uint32_t lastFuelCounterUl_ = 0;
  bool hasFuelBaseline_ = false;
  float driveSecRemainder_ = 0.0f;
  float filteredInstLPerHour_ = 0.7f;
};

}  // namespace openmfa::services
