#include "KlineService.h"

namespace openmfa::services {

namespace {
constexpr uint8_t kAddrEngine = 0x01;
constexpr uint32_t kLivePollIntervalMs = 250;
}  // namespace

void KlineService::begin(hal::KlineDriver& driver) {
  driver_ = &driver;
  driver_->begin();
}

void KlineService::setLivePolling(bool enabled, DiagLivePage page) {
  livePollingEnabled_ = enabled;
  activePage_ = page;
  if (!enabled && driver_ && driver_->isConnected()) {
    driver_->disconnect();
  }
}

void KlineService::requestDtcScan(uint8_t moduleIndex) {
  if (moduleIndex < DiagnosticsData::kModuleCount) {
    pendingDtcScanIdx_ = static_cast<int8_t>(moduleIndex);
  }
}

void KlineService::requestDtcClear(uint8_t moduleIndex) {
  if (moduleIndex < DiagnosticsData::kModuleCount) {
    pendingDtcClearIdx_ = static_cast<int8_t>(moduleIndex);
  }
}

void KlineService::tick(uint32_t nowMs, VehicleSnapshot& state) {
  for (size_t i = 0; i < DiagnosticsData::kModuleCount; ++i) {
    state.diag.dtcModules[i].address = kModuleAddresses[i];
  }

  state.diag.klinePausedForVcds = (state.settings.klineMode == KlineMode::PausedForVcds);

  if (state.settings.simulatorMode) {
    return;
  }

  if (!driver_ || state.diag.klinePausedForVcds || !state.telemetry.kl15On) {
    if (driver_ && driver_->isConnected()) {
      driver_->disconnect();
    }
    state.diag.klineActive = false;
    state.diag.liveDataValid = false;
    return;
  }

  if (pendingDtcScanIdx_ >= 0) {
    const uint8_t idx = static_cast<uint8_t>(pendingDtcScanIdx_);
    pendingDtcScanIdx_ = -1;
    executeDtcScan(idx, state.diag);
    return;
  }

  if (pendingDtcClearIdx_ >= 0) {
    const uint8_t idx = static_cast<uint8_t>(pendingDtcClearIdx_);
    pendingDtcClearIdx_ = -1;
    executeDtcClear(idx, state.diag);
    return;
  }

  if (!livePollingEnabled_ || activePage_ == DiagLivePage::Dtc) {
    if (driver_->isConnected()) {
      driver_->disconnect();
    }
    state.diag.klineActive = false;
    return;
  }

  if (nowMs - lastPollMs_ < kLivePollIntervalMs) {
    return;
  }
  lastPollMs_ = nowMs;

  if (!driver_->isConnected() || driver_->connectedAddress() != kAddrEngine) {
    if (!driver_->connectModule(kAddrEngine)) {
      state.diag.vcdsTrafficDetected = driver_->externalTrafficSeen();
      state.diag.klineActive = false;
      state.diag.liveDataValid = false;
      return;
    }
  }

  state.diag.klineActive = true;
  state.diag.vcdsTrafficDetected = false;
  pollLiveEngineGroup(state.diag);
}

void KlineService::executeDtcScan(uint8_t moduleIndex, DiagnosticsData& diag) {
  auto& target = diag.dtcModules[moduleIndex];
  target.address = kModuleAddresses[moduleIndex];
  target.scanned = true;
  target.reachable = false;
  target.codeCount = 0;

  if (!driver_->connectModule(target.address)) {
    diag.vcdsTrafficDetected = driver_->externalTrafficSeen();
    return;
  }
  driver_->readDtcCodes(target);
  driver_->disconnect();
  diag.klineActive = false;
}

void KlineService::executeDtcClear(uint8_t moduleIndex, DiagnosticsData& diag) {
  auto& target = diag.dtcModules[moduleIndex];
  target.address = kModuleAddresses[moduleIndex];

  if (!driver_->connectModule(target.address)) {
    diag.vcdsTrafficDetected = driver_->externalTrafficSeen();
    return;
  }
  if (driver_->clearDtcCodes()) {
    target.codeCount = 0;
  }
  driver_->disconnect();
  diag.klineActive = false;
}

void KlineService::pollLiveEngineGroup(DiagnosticsData& diag) {
  hal::KwpMeasuringGroup group{};
  switch (activePage_) {
    case DiagLivePage::Turbo:
      // EDC15P+ Group 011: [1]=boost spec mbar, [2]=boost actual mbar, [3]=N75 duty %.
      if (driver_->readMeasuringGroup(11, group)) {
        diag.boostSpecBar = (group.cells[1].value - 1000.0f) / 1000.0f;
        diag.boostActualBar = (group.cells[2].value - 1000.0f) / 1000.0f;
        diag.n75DutyPct = group.cells[3].value;
        diag.liveDataValid = true;
      }
      break;

    case DiagLivePage::Injection:
      if ((subStep_++ % 2) == 0) {
        if (driver_->readMeasuringGroup(13, group)) {
          for (size_t i = 0; i < 4; ++i) {
            diag.injCorrectionMg[i] = group.cells[i].value;
          }
          diag.liveDataValid = true;
        }
      } else {
        if (driver_->readMeasuringGroup(23, group)) {
          for (size_t i = 0; i < 4; ++i) {
            diag.injBip[i] = static_cast<int8_t>(group.cells[i].value);
          }
          diag.liveDataValid = true;
        }
      }
      break;

    case DiagLivePage::Timing:
      if (driver_->readMeasuringGroup(4, group)) {
        diag.synchroAngleDeg = group.cells[3].value;
        diag.liveDataValid = true;
      }
      break;

    case DiagLivePage::Intake:
      if ((subStep_++ % 2) == 0) {
        if (driver_->readMeasuringGroup(3, group)) {
          diag.mafSpecMg = group.cells[1].value;
          diag.mafActualMg = group.cells[2].value;
          diag.egrDutyPct = group.cells[3].value;
          diag.liveDataValid = true;
        }
      } else {
        if (driver_->readMeasuringGroup(7, group)) {
          diag.fuelTempC = group.cells[0].value;
          diag.intakeTempC = group.cells[2].value;
          diag.liveDataValid = true;
        }
      }
      break;

    case DiagLivePage::Dtc:
    default:
      break;
  }
}

}  // namespace openmfa::services
