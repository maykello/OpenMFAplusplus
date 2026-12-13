#pragma once

#include <cstdint>

#include "core/SettingsStore.h"
#include "core/VehicleTypes.h"

namespace openmfa::services {

class RaceTimer {
 public:
  void begin(SettingsStore& store);
  void update(uint32_t nowMs, VehicleSnapshot& state);

  void setMode(RaceMode mode);
  void toggleArm();
  void resetCurrentRun();
  void clearHistory();

 private:
  void recordFinish(uint32_t elapsedMs, uint32_t epochSec);
  void persist();

  SettingsStore* store_ = nullptr;
  RaceData data_{};
  uint32_t runStartMs_ = 0;
  bool waitingForThreshold_ = false;
};

}  // namespace openmfa::services
