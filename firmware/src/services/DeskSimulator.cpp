#include "DeskSimulator.h"

#include <algorithm>
#include <cmath>
#include <cstdio>

namespace openmfa::services {

namespace {
constexpr const char* kDemoFolders[unlink_api::kMaxFolders] = {
    "01_Night_Drive_Synthwave",
    "02_Rock_Classics_90s",
    "03_Trance_Club_Anthems",
    "04_Polski_Rock_Na_Trase",
    "05_Hip_Hop_Oldschool",
    "06_Deep_House_Autobahn",
    "07_Prodigy_Big_Beat",
    "08_Eurodance_Passat_B5",
    "09_Drum_And_Bass_Liquid",
    "10_Chillout_Nocna_Jazda",
    "11_Techno_Underground",
    "12_80s_Retro_Hits",
    "13_Soundtracks_Filmowe",
    "14_Mix_Ulubione",
};

constexpr const char* kDemoTracks[7] = {
    "01_Kavinsky_-_Nightcall_Drive_Mix.mp3",
    "02_The_Midnight_-_Sunset_Extended.mp3",
    "03_Daft_Punk_-_Instant_Crush.mp3",
    "04_Timecop1983_-_On_The_Run.mp3",
    "05_FM-84_-_Running_In_The_Night.mp3",
    "06_Perturbator_-_Future_Club.mp3",
    "07_Carpenter_Brut_-_Turbo_Killer.mp3",
};
}  // namespace

void DeskSimulator::begin() {
  initAudioCatalog(simAudio_);
  lastTickMs_ = 0;
  lastAudioSecMs_ = 0;
  simSpeedKmh_ = 0.0f;
  simFuelCounterUl_ = 0;
  initialized_ = true;
}

void DeskSimulator::tick(uint32_t nowMs, VehicleSnapshot& state) {
  if (!initialized_) {
    begin();
  }
  if (lastTickMs_ == 0) {
    lastTickMs_ = nowMs;
    lastAudioSecMs_ = nowMs;
  }

  const float dtSec = std::min((nowMs - lastTickMs_) / 1000.0f, 0.25f);
  lastTickMs_ = nowMs;
  const float t = nowMs / 1000.0f;

  if (launchPullActive_) {
    simSpeedKmh_ += 11.8f * dtSec;
    if (simSpeedKmh_ >= 132.0f) {
      launchPullActive_ = false;
    }
  } else if (autoDrive_) {
    const float target = 68.0f + 26.0f * std::sin(t * 0.14f);
    simSpeedKmh_ += (target - simSpeedKmh_) * std::min(1.0f, dtSec * 0.8f);
  } else {
    simSpeedKmh_ = std::max(0.0f, simSpeedKmh_ - 25.0f * dtSec);
  }

  state.telemetry.kl15On = true;
  state.telemetry.stykSOn = true;
  state.telemetry.canDriveAlive = true;
  state.telemetry.canComfortAlive = true;
  state.telemetry.oilSensorValid = true;

  state.telemetry.speedRawKmh = simSpeedKmh_;
  state.telemetry.rpm = static_cast<uint16_t>(
      std::clamp(860.0f + simSpeedKmh_ * 22.0f + (launchPullActive_ ? 900.0f : 0.0f), 840.0f, 4400.0f));
  state.telemetry.coolantC = 89.0f + 1.5f * std::sin(t * 0.05f);
  state.telemetry.oilTempC = 93.0f + 2.0f * std::sin(t * 0.03f);
  state.telemetry.oilLevelMm = 54.0f;
  state.telemetry.fuelPercent = 66.0f;
  state.telemetry.extTempC = 6.5f;
  state.telemetry.dashDimmerPct = 75;
  state.telemetry.throttlePct = launchPullActive_ ? 100.0f : std::clamp(simSpeedKmh_ * 0.45f, 0.0f, 80.0f);
  state.telemetry.vacuumBar = vacuumFault_ ? -0.26f : (-0.84f + 0.03f * std::sin(t * 1.4f));
  state.telemetry.batteryVolt = 14.15f;
  state.telemetry.odometerKm = 284120;
  state.telemetry.cruiseSetKmh = 90;

  const float instLph = 0.7f + (simSpeedKmh_ * 0.055f) + (launchPullActive_ ? 11.0f : 0.0f);
  simFuelUlRemainder_ += (instLph / 3600.0f) * dtSec * 1e6f;
  const uint32_t wholeUl = static_cast<uint32_t>(simFuelUlRemainder_);
  simFuelUlRemainder_ -= wholeUl;
  simFuelCounterUl_ += wholeUl;
  state.telemetry.fuelCounterUl = simFuelCounterUl_;
  state.telemetry.fuelCounterValid = true;

  state.doors.frontLeft = doorFlOpen_;

  state.diag.klineActive = !state.diag.klinePausedForVcds;
  state.diag.liveDataValid = state.diag.klineActive;
  state.diag.boostSpecBar = launchPullActive_ ? 1.25f : (0.15f + simSpeedKmh_ * 0.006f);
  state.diag.boostActualBar = state.diag.boostSpecBar - 0.03f;
  state.diag.n75DutyPct = launchPullActive_ ? 72.0f : 38.0f;
  state.diag.injCorrectionMg = {-0.18f, 0.24f, -0.09f, 0.03f};
  state.diag.injBip = {-12, -8, -15, -10};
  state.diag.synchroAngleDeg = 0.0f;
  state.diag.mafSpecMg = 290.0f + simSpeedKmh_ * 4.0f;
  state.diag.mafActualMg = state.diag.mafSpecMg + 8.0f;
  state.diag.egrDutyPct = launchPullActive_ ? 5.0f : 48.0f;
  state.diag.fuelTempC = 46.0f;
  state.diag.intakeTempC = 29.0f;

  state.road.speedLimitValid = true;
  state.road.speedLimitKmh = (simSpeedKmh_ > 95.0f) ? 120 : 70;
  if (oppDemo_) {
    auto& opp = state.road.activeOpp;
    if (!opp.active) {
      opp.active = true;
      opp.oppId = 101;
      opp.limitKmh = 90;
      opp.totalDistM = 3200.0f;
      opp.traveledM = 0.0f;
      opp.remainingDistM = opp.totalDistM;
      opp.elapsedSec = 0.0f;
    }
    opp.traveledM += (simSpeedKmh_ / 3.6f) * dtSec;
    opp.elapsedSec += dtSec;
    opp.remainingDistM = std::max(0.0f, opp.totalDistM - opp.traveledM);
    opp.averageSpeedKmh = (opp.elapsedSec > 0.5f) ? ((opp.traveledM / opp.elapsedSec) * 3.6f) : simSpeedKmh_;
    if (opp.remainingDistM <= 0.0f) {
      oppDemo_ = false;
      opp.active = false;
    }
  } else {
    state.road.activeOpp.active = false;
  }

  if (cameraDemo_) {
    state.road.pointAlertCount = 1;
    state.road.pointAlerts[0] = {RoadCameraType::SpeedCamera, 70, 320.0f};
  } else {
    state.road.pointAlertCount = 0;
  }

  if (nowMs - lastAudioSecMs_ >= 1000) {
    lastAudioSecMs_ = nowMs;
    if (simAudio_.elapsedSec + 1 < simAudio_.totalSec) {
      ++simAudio_.elapsedSec;
    } else {
      simAudio_.elapsedSec = 0;
      simAudio_.playingTrackIdx = static_cast<uint8_t>((simAudio_.playingTrackIdx + 1) % 7);
      unlink_api::copyStringSafe(simAudio_.playingTrackName, kDemoTracks[simAudio_.playingTrackIdx]);
    }
  }
  state.audio = simAudio_;
}

void DeskSimulator::setAutoDrive(bool enabled) {
  autoDrive_ = enabled;
}

void DeskSimulator::startLaunchPull() {
  simSpeedKmh_ = 0.0f;
  launchPullActive_ = true;
}

void DeskSimulator::setVacuumFaultTest(bool active) {
  vacuumFault_ = active;
}

void DeskSimulator::toggleDoorFl() {
  doorFlOpen_ = !doorFlOpen_;
}

void DeskSimulator::toggleOppDemo() {
  oppDemo_ = !oppDemo_;
}

void DeskSimulator::toggleCameraDemo() {
  cameraDemo_ = !cameraDemo_;
}

void DeskSimulator::audioPreviewUp() {
  if (simAudio_.browserView == AudioBrowserView::Folders) {
    simAudio_.previewFolderIdx =
        (simAudio_.previewFolderIdx == 0) ? (simAudio_.folderCount - 1) : (simAudio_.previewFolderIdx - 1);
  } else {
    simAudio_.previewTrackIdx = (simAudio_.previewTrackIdx == 0) ? 6 : (simAudio_.previewTrackIdx - 1);
  }
}

void DeskSimulator::audioPreviewDown() {
  if (simAudio_.browserView == AudioBrowserView::Folders) {
    simAudio_.previewFolderIdx = static_cast<uint8_t>((simAudio_.previewFolderIdx + 1) % simAudio_.folderCount);
  } else {
    simAudio_.previewTrackIdx = static_cast<uint8_t>((simAudio_.previewTrackIdx + 1) % 7);
  }
}

void DeskSimulator::audioConfirm() {
  if (simAudio_.browserView == AudioBrowserView::Folders) {
    simAudio_.browsedFolderIdx = simAudio_.previewFolderIdx;
    simAudio_.previewTrackIdx =
        (simAudio_.browsedFolderIdx == simAudio_.playingFolderIdx) ? simAudio_.playingTrackIdx : 0;
    simAudio_.browserView = AudioBrowserView::Tracks;
    refreshAudioWindow(simAudio_);
    return;
  }

  simAudio_.playingFolderIdx = simAudio_.browsedFolderIdx;
  simAudio_.playingTrackIdx = simAudio_.previewTrackIdx;
  simAudio_.elapsedSec = 0;
  unlink_api::copyStringSafe(simAudio_.playingFolderName, simAudio_.folders[simAudio_.playingFolderIdx].name);
  unlink_api::copyStringSafe(simAudio_.playingTrackName, simAudio_.trackWindow[simAudio_.playingTrackIdx].name);
}

void DeskSimulator::audioLongReset() {
  if (simAudio_.browserView == AudioBrowserView::Tracks) {
    simAudio_.browserView = AudioBrowserView::Folders;
    simAudio_.previewFolderIdx = simAudio_.browsedFolderIdx;
  } else {
    simAudio_.previewFolderIdx = simAudio_.playingFolderIdx;
  }
}

void DeskSimulator::initAudioCatalog(AudioData& audio) {
  audio = {};
  audio.linkConnected = true;
  audio.playbackState = unlink_api::PlaybackState::Playing;
  audio.browserView = AudioBrowserView::Tracks;
  audio.folderCount = unlink_api::kMaxFolders;
  audio.playingFolderIdx = 0;
  audio.playingTrackIdx = 0;
  audio.elapsedSec = 42;
  audio.totalSec = 258;
  audio.browsedFolderIdx = 0;
  audio.previewFolderIdx = 0;
  audio.previewTrackIdx = 0;

  for (uint8_t i = 0; i < unlink_api::kMaxFolders; ++i) {
    audio.folders[i].folderIdx = i;
    audio.folders[i].trackCount = 7;
    unlink_api::copyStringSafe(audio.folders[i].name, kDemoFolders[i]);
  }

  unlink_api::copyStringSafe(audio.playingFolderName, audio.folders[0].name);
  unlink_api::copyStringSafe(audio.playingTrackName, kDemoTracks[0]);
  refreshAudioWindow(audio);
}

void DeskSimulator::refreshAudioWindow(AudioData& audio) {
  audio.browsedFolderTrackCount = 7;
  audio.windowStartIdx = 0;
  audio.windowCount = 7;
  for (uint8_t i = 0; i < 7; ++i) {
    audio.trackWindow[i].trackIdx = i;
    audio.trackWindow[i].durationSec = 240 + i * 15;
    if (audio.browsedFolderIdx == 0) {
      unlink_api::copyStringSafe(audio.trackWindow[i].name, kDemoTracks[i]);
    } else {
      char buf[unlink_api::kTrackNameMaxLen];
      std::snprintf(buf, sizeof(buf), "%02u_CD%02u_Track_%02u.mp3",
                    static_cast<unsigned>(i + 1),
                    static_cast<unsigned>(audio.browsedFolderIdx + 1),
                    static_cast<unsigned>(i + 1));
      unlink_api::copyStringSafe(audio.trackWindow[i].name, buf);
    }
  }
}

}  // namespace openmfa::services
