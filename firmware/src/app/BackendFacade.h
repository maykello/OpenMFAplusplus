#pragma once

#include <cstdint>
#include <functional>

#include "core/Events.h"
#include "core/VehicleTypes.h"
#include "services/KlineService.h"

namespace openmfa {

class BackendApp;

class BackendFacade {
 public:
  using GestureListener = std::function<void(StalkGesture)>;

  explicit BackendFacade(BackendApp& app);

  VehicleSnapshot snapshot() const;
  void setGestureListener(GestureListener listener);

  void toggleMfaMemory();
  void resetActiveMfa();
  void acknowledgeActiveAlert();
  void resetPeaks();

  void setRaceMode(RaceMode mode);
  void toggleRaceArm();
  void resetRaceRun();
  void clearRaceHistory();

  void audioPreviewUp();
  void audioPreviewDown();
  void audioConfirm();
  void audioLongReset();
  void audioNextTrack();
  void audioPrevTrack();
  void audioRestartTrack();
  void audioTogglePlayPause();

  void setKlineLivePolling(bool enabled, services::DiagLivePage page);
  void requestDtcScan(uint8_t moduleIndex);
  void requestDtcClear(uint8_t moduleIndex);

  void updateSettings(const std::function<void(UserSettings&)>& mutator);
  bool setOtaServiceEnabled(bool enabled);

  void simSetAutoDrive(bool enabled);
  void simStartLaunchPull();
  void simToggleVacuumFault();
  void simToggleDoorFl();
  void simToggleOpp();
  void simToggleCamera();

 private:
  BackendApp& app_;
};

}  // namespace openmfa
