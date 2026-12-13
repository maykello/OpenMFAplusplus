#pragma once

#include <cstdint>

#include "core/VehicleTypes.h"

namespace openmfa::services {

class DeskSimulator {
 public:
  void begin();
  void tick(uint32_t nowMs, VehicleSnapshot& state);

  void setAutoDrive(bool enabled);
  void startLaunchPull();
  void setVacuumFaultTest(bool active);
  void toggleDoorFl();
  void toggleOppDemo();
  void toggleCameraDemo();

  void audioPreviewUp();
  void audioPreviewDown();
  void audioConfirm();
  void audioLongReset();

 private:
  void initAudioCatalog(AudioData& audio);
  void refreshAudioWindow(AudioData& audio);

  bool autoDrive_ = true;
  bool launchPullActive_ = false;
  bool vacuumFault_ = false;
  bool doorFlOpen_ = false;
  bool oppDemo_ = false;
  bool cameraDemo_ = false;

  uint32_t lastTickMs_ = 0;
  uint32_t lastAudioSecMs_ = 0;
  float simSpeedKmh_ = 0.0f;
  float simFuelUlRemainder_ = 0.0f;
  uint32_t simFuelCounterUl_ = 0;
  AudioData simAudio_{};
  bool initialized_ = false;
};

}  // namespace openmfa::services
