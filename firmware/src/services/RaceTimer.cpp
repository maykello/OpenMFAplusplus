#include "RaceTimer.h"

namespace openmfa::services {

namespace {
constexpr float kLaunchDetectKmh = 1.5f;
constexpr float kZeroTo100TargetKmh = 100.0f;
constexpr float kEightyStartKmh = 80.0f;
constexpr float kEightyTo120TargetKmh = 120.0f;
}  // namespace

void RaceTimer::begin(SettingsStore& store) {
  store_ = &store;
  RacePersistencePayload saved{};
  if (store_->loadRace(saved)) {
    data_.best0To100Ms = saved.best0To100Ms;
    data_.best80To120Ms = saved.best80To120Ms;
    data_.historyCount = saved.historyCount;
    data_.history = saved.history;
  }
}

void RaceTimer::update(uint32_t nowMs, VehicleSnapshot& state) {
  const float speed = state.telemetry.speedKmh;

  if (data_.state == RaceRunState::Armed) {
    if (data_.mode == RaceMode::ZeroTo100) {
      if (speed <= 0.5f) {
        waitingForThreshold_ = true;
      } else if (waitingForThreshold_ && speed >= kLaunchDetectKmh) {
        data_.state = RaceRunState::Running;
        runStartMs_ = nowMs;
        data_.currentElapsedMs = 0;
      }
    } else {
      if (speed < kEightyStartKmh) {
        waitingForThreshold_ = true;
      } else if (waitingForThreshold_ && speed >= kEightyStartKmh) {
        data_.state = RaceRunState::Running;
        runStartMs_ = nowMs;
        data_.currentElapsedMs = 0;
      }
    }
  } else if (data_.state == RaceRunState::Running) {
    data_.currentElapsedMs = nowMs - runStartMs_;
    const float target =
        (data_.mode == RaceMode::ZeroTo100) ? kZeroTo100TargetKmh : kEightyTo120TargetKmh;
    if (speed >= target) {
      data_.state = RaceRunState::Finished;
      recordFinish(data_.currentElapsedMs, state.system.rtcEpochSec);
    }
  }

  state.race = data_;
}

void RaceTimer::setMode(RaceMode mode) {
  if (data_.mode != mode) {
    data_.mode = mode;
    resetCurrentRun();
  }
}

void RaceTimer::toggleArm() {
  if (data_.state == RaceRunState::Idle || data_.state == RaceRunState::Finished) {
    data_.state = RaceRunState::Armed;
    data_.currentElapsedMs = 0;
    waitingForThreshold_ = false;
  } else {
    data_.state = RaceRunState::Idle;
    waitingForThreshold_ = false;
  }
}

void RaceTimer::resetCurrentRun() {
  data_.state = RaceRunState::Idle;
  data_.currentElapsedMs = 0;
  waitingForThreshold_ = false;
}

void RaceTimer::clearHistory() {
  data_.best0To100Ms = 0;
  data_.best80To120Ms = 0;
  data_.historyCount = 0;
  data_.history = {};
  persist();
}

void RaceTimer::recordFinish(uint32_t elapsedMs, uint32_t epochSec) {
  if (data_.mode == RaceMode::ZeroTo100) {
    if (data_.best0To100Ms == 0 || elapsedMs < data_.best0To100Ms) {
      data_.best0To100Ms = elapsedMs;
    }
  } else {
    if (data_.best80To120Ms == 0 || elapsedMs < data_.best80To120Ms) {
      data_.best80To120Ms = elapsedMs;
    }
  }

  for (size_t i = RaceData::kHistoryCapacity - 1; i > 0; --i) {
    data_.history[i] = data_.history[i - 1];
  }
  data_.history[0] = {data_.mode, elapsedMs, epochSec};
  if (data_.historyCount < RaceData::kHistoryCapacity) {
    ++data_.historyCount;
  }
  persist();
}

void RaceTimer::persist() {
  if (!store_) {
    return;
  }
  RacePersistencePayload payload{};
  payload.best0To100Ms = data_.best0To100Ms;
  payload.best80To120Ms = data_.best80To120Ms;
  payload.historyCount = data_.historyCount;
  payload.history = data_.history;
  store_->saveRace(payload);
}

}  // namespace openmfa::services
