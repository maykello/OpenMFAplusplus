#pragma once

#include <array>
#include <cstdint>

#include "core/VehicleTypes.h"
#include "hal/KlineDriver.h"

namespace openmfa::services {

enum class DiagLivePage : uint8_t {
  Turbo = 0,
  Injection = 1,
  Timing = 2,
  Intake = 3,
  Dtc = 4,
};

class KlineService {
 public:
  void begin(hal::KlineDriver& driver);
  void setLivePolling(bool enabled, DiagLivePage page);
  void requestDtcScan(uint8_t moduleIndex);
  void requestDtcClear(uint8_t moduleIndex);
  void tick(uint32_t nowMs, VehicleSnapshot& state);

 private:
  void executeDtcScan(uint8_t moduleIndex, DiagnosticsData& diag);
  void executeDtcClear(uint8_t moduleIndex, DiagnosticsData& diag);
  void pollLiveEngineGroup(DiagnosticsData& diag);

  static constexpr std::array<uint8_t, DiagnosticsData::kModuleCount> kModuleAddresses = {
      0x01, 0x03, 0x08, 0x17, 0x46};

  hal::KlineDriver* driver_ = nullptr;
  bool livePollingEnabled_ = false;
  DiagLivePage activePage_ = DiagLivePage::Turbo;
  int8_t pendingDtcScanIdx_ = -1;
  int8_t pendingDtcClearIdx_ = -1;
  uint32_t lastPollMs_ = 0;
  uint8_t subStep_ = 0;
};

}  // namespace openmfa::services
