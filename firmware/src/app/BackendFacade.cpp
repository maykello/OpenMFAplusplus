#include "BackendFacade.h"

#include "BackendApp.h"

namespace openmfa {

BackendFacade::BackendFacade(BackendApp& app) : app_(app) {}

VehicleSnapshot BackendFacade::snapshot() const {
  return app_.snapshot();
}

void BackendFacade::setGestureListener(GestureListener listener) {
  app_.setGestureListener(std::move(listener));
}

void BackendFacade::toggleMfaMemory() {
  app_.enqueueCommand([this]() { app_.mfa_.toggleMemory(); });
}

void BackendFacade::resetActiveMfa() {
  app_.enqueueCommand([this]() { app_.mfa_.resetActiveMemory(); });
}

void BackendFacade::acknowledgeActiveAlert() {
  app_.enqueueCommand([this]() { app_.alerts_.acknowledgeActiveAlert(millis()); });
}

void BackendFacade::resetPeaks() {
  app_.enqueueCommand([this]() {
    app_.state_.mutate([](VehicleSnapshot& s) { s.peaks = PeakValues{}; });
  });
}

void BackendFacade::setRaceMode(RaceMode mode) {
  app_.enqueueCommand([this, mode]() { app_.race_.setMode(mode); });
}

void BackendFacade::toggleRaceArm() {
  app_.enqueueCommand([this]() { app_.race_.toggleArm(); });
}

void BackendFacade::resetRaceRun() {
  app_.enqueueCommand([this]() { app_.race_.resetCurrentRun(); });
}

void BackendFacade::clearRaceHistory() {
  app_.enqueueCommand([this]() { app_.race_.clearHistory(); });
}

void BackendFacade::audioPreviewUp() {
  app_.enqueueCommand([this]() {
    if (app_.snapshot().settings.simulatorMode) {
      app_.simulator_.audioPreviewUp();
    } else {
      app_.audio_.previewUp();
    }
  });
}

void BackendFacade::audioPreviewDown() {
  app_.enqueueCommand([this]() {
    if (app_.snapshot().settings.simulatorMode) {
      app_.simulator_.audioPreviewDown();
    } else {
      app_.audio_.previewDown();
    }
  });
}

void BackendFacade::audioConfirm() {
  app_.enqueueCommand([this]() {
    if (app_.snapshot().settings.simulatorMode) {
      app_.simulator_.audioConfirm();
    } else {
      app_.audio_.confirmSelection();
    }
  });
}

void BackendFacade::audioLongReset() {
  app_.enqueueCommand([this]() {
    if (app_.snapshot().settings.simulatorMode) {
      app_.simulator_.audioLongReset();
    } else {
      app_.audio_.longResetAction();
    }
  });
}

void BackendFacade::audioNextTrack() {
  app_.enqueueCommand([this]() { app_.audio_.nextTrack(); });
}

void BackendFacade::audioPrevTrack() {
  app_.enqueueCommand([this]() { app_.audio_.prevTrack(); });
}

void BackendFacade::audioRestartTrack() {
  app_.enqueueCommand([this]() { app_.audio_.restartTrack(); });
}

void BackendFacade::audioTogglePlayPause() {
  app_.enqueueCommand([this]() { app_.audio_.togglePlayPause(); });
}

void BackendFacade::setKlineLivePolling(bool enabled, services::DiagLivePage page) {
  app_.enqueueCommand([this, enabled, page]() { app_.kline_.setLivePolling(enabled, page); });
}

void BackendFacade::requestDtcScan(uint8_t moduleIndex) {
  app_.enqueueCommand([this, moduleIndex]() { app_.kline_.requestDtcScan(moduleIndex); });
}

void BackendFacade::requestDtcClear(uint8_t moduleIndex) {
  app_.enqueueCommand([this, moduleIndex]() { app_.kline_.requestDtcClear(moduleIndex); });
}

void BackendFacade::updateSettings(const std::function<void(UserSettings&)>& mutator) {
  if (!mutator) {
    return;
  }
  app_.enqueueCommand([this, mutator]() {
    UserSettings updated{};
    app_.state_.mutate([&](VehicleSnapshot& s) {
      mutator(s.settings);
      updated = s.settings;
    });
    app_.settingsStore_.saveSettings(updated);
  });
}

bool BackendFacade::setOtaServiceEnabled(bool enabled) {
  app_.enqueueCommand([this, enabled]() {
    if (enabled) {
      app_.audio_.pauseForOta();
      const bool ok = app_.ota_.startAccessPoint();
      app_.state_.mutate([ok](VehicleSnapshot& s) { s.system.otaServiceActive = ok; });
    } else {
      app_.ota_.stopAccessPoint();
      app_.audio_.resumeAfterOta();
      app_.state_.mutate([](VehicleSnapshot& s) { s.system.otaServiceActive = false; });
    }
  });
  return true;
}

void BackendFacade::simSetAutoDrive(bool enabled) {
  app_.enqueueCommand([this, enabled]() { app_.simulator_.setAutoDrive(enabled); });
}

void BackendFacade::simStartLaunchPull() {
  app_.enqueueCommand([this]() { app_.simulator_.startLaunchPull(); });
}

void BackendFacade::simToggleVacuumFault() {
  app_.enqueueCommand([this]() {
    const bool next = !app_.vacuumFaultSim_.load();
    app_.vacuumFaultSim_.store(next);
    app_.simulator_.setVacuumFaultTest(next);
  });
}

void BackendFacade::simToggleDoorFl() {
  app_.enqueueCommand([this]() { app_.simulator_.toggleDoorFl(); });
}

void BackendFacade::simToggleOpp() {
  app_.enqueueCommand([this]() { app_.simulator_.toggleOppDemo(); });
}

void BackendFacade::simToggleCamera() {
  app_.enqueueCommand([this]() { app_.simulator_.toggleCameraDemo(); });
}

}  // namespace openmfa
