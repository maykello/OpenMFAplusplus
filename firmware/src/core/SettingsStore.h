#pragma once

#include <cstdint>

#include "VehicleTypes.h"

namespace openmfa {

struct MfaPersistencePayload {
  MfaMemoryData mfa1{};
  MfaMemoryData mfa2{};
  uint32_t lastPowerOffEpochSec = 0;
};

struct RacePersistencePayload {
  uint32_t best0To100Ms = 0;
  uint32_t best80To120Ms = 0;
  uint8_t historyCount = 0;
  std::array<RaceRecord, RaceData::kHistoryCapacity> history{};
};

class SettingsStore {
 public:
  bool begin();

  bool loadSettings(UserSettings& out);
  bool saveSettings(const UserSettings& settings);

  bool loadMfa(MfaPersistencePayload& out);
  bool saveMfa(const MfaPersistencePayload& payload);

  bool loadRace(RacePersistencePayload& out);
  bool saveRace(const RacePersistencePayload& payload);

 private:
  bool initialized_ = false;
};

}  // namespace openmfa
