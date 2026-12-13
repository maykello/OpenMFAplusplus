#include "DebugConsole.h"

#include <Arduino.h>
#include <cstring>

#include <UnlinkTransport.h>

namespace openmfa {

DebugConsole::DebugConsole(BackendFacade& backend) : backend_(backend) {}

void DebugConsole::begin() {
  Serial.println();
  Serial.println("OpenMFA++ backend ready. Type 'help' for commands.");
  printLocalMac();
}

void DebugConsole::poll(uint32_t nowMs) {
  while (Serial.available()) {
    const char ch = static_cast<char>(Serial.read());
    if (ch == '\r') {
      continue;
    }
    if (ch == '\n') {
      lineBuf_[lineLen_] = '\0';
      if (lineLen_ > 0) {
        executeLine(lineBuf_);
      }
      lineLen_ = 0;
    } else if (lineLen_ + 1 < sizeof(lineBuf_)) {
      lineBuf_[lineLen_++] = ch;
    } else {
      lineLen_ = 0;
    }
  }

  if (watchEnabled_ && (nowMs - lastWatchMs_ >= 1000)) {
    lastWatchMs_ = nowMs;
    printStatus();
  }
}

void DebugConsole::executeLine(const char* line) {
  if (std::strcmp(line, "help") == 0) {
    printHelp();
  } else if (std::strcmp(line, "status") == 0) {
    printStatus();
  } else if (std::strcmp(line, "mfa") == 0) {
    printMfa();
  } else if (std::strcmp(line, "audio") == 0) {
    printAudio();
  } else if (std::strcmp(line, "diag") == 0) {
    printDiag();
  } else if (std::strcmp(line, "road") == 0) {
    printRoad();
  } else if (std::strcmp(line, "mac") == 0) {
    printLocalMac();
  } else if (std::strcmp(line, "watch") == 0) {
    watchEnabled_ = !watchEnabled_;
    Serial.printf("watch=%s\n", watchEnabled_ ? "ON" : "OFF");
  } else if (std::strcmp(line, "sim on") == 0) {
    backend_.updateSettings([](UserSettings& s) { s.simulatorMode = true; });
    Serial.println("simulator=ON");
  } else if (std::strcmp(line, "sim off") == 0) {
    backend_.updateSettings([](UserSettings& s) { s.simulatorMode = false; });
    Serial.println("simulator=OFF");
  } else if (std::strcmp(line, "launch") == 0) {
    backend_.setRaceMode(RaceMode::ZeroTo100);
    backend_.toggleRaceArm();
    backend_.simStartLaunchPull();
    Serial.println("0-100 launch armed & started");
  } else if (std::strcmp(line, "vac") == 0) {
    backend_.simToggleVacuumFault();
    Serial.println("vacuum fault toggled");
  } else if (std::strcmp(line, "door") == 0) {
    backend_.simToggleDoorFl();
    Serial.println("door FL toggled");
  } else if (std::strcmp(line, "opp") == 0) {
    backend_.simToggleOpp();
    Serial.println("OPP demo toggled");
  } else if (std::strcmp(line, "cam") == 0) {
    backend_.simToggleCamera();
    Serial.println("camera demo toggled");
  } else if (std::strcmp(line, "ack") == 0) {
    backend_.acknowledgeActiveAlert();
    Serial.println("active alert acknowledged");
  } else if (std::strcmp(line, "mfa12") == 0) {
    backend_.toggleMfaMemory();
    Serial.println("MFA memory toggled");
  } else if (std::strcmp(line, "mfareset") == 0) {
    backend_.resetActiveMfa();
    Serial.println("active MFA memory reset");
  } else if (std::strcmp(line, "up") == 0) {
    backend_.audioPreviewUp();
    printAudio();
  } else if (std::strcmp(line, "down") == 0) {
    backend_.audioPreviewDown();
    printAudio();
  } else if (std::strcmp(line, "ok") == 0) {
    backend_.audioConfirm();
    printAudio();
  } else if (std::strcmp(line, "back") == 0) {
    backend_.audioLongReset();
    printAudio();
  } else if (std::strcmp(line, "ota on") == 0) {
    backend_.setOtaServiceEnabled(true);
    Serial.println("OTA AP requested (ESP-NOW paused)");
  } else if (std::strcmp(line, "ota off") == 0) {
    backend_.setOtaServiceEnabled(false);
    Serial.println("OTA AP stopped (ESP-NOW resumed)");
  } else {
    Serial.printf("Unknown command: %s (type 'help')\n", line);
  }
}

void DebugConsole::printHelp() {
  Serial.println("Commands: status | mfa | audio | diag | road | mac | watch");
  Serial.println("Actions : sim on/off | launch | vac | door | opp | cam | ack | mfa12 | mfareset");
  Serial.println("Audio   : up | down | ok | back | ota on/off");
}

void DebugConsole::printStatus() {
  const auto s = backend_.snapshot();
  Serial.printf("SPD=%.1f km/h RPM=%u COOL=%.1fC OIL=%.1fC VAC=%.2fbar VBAT=%.2fV ALERT=%u(sev=%u) SIM=%u\n",
                s.telemetry.speedKmh,
                static_cast<unsigned>(s.telemetry.rpm),
                s.telemetry.coolantC,
                s.telemetry.oilTempC,
                s.telemetry.vacuumBar,
                s.telemetry.batteryVolt,
                static_cast<unsigned>(s.alerts.activeOverlay),
                static_cast<unsigned>(s.alerts.activeSeverity),
                s.settings.simulatorMode ? 1U : 0U);
}

void DebugConsole::printMfa() {
  const auto s = backend_.snapshot();
  const auto& mem = (s.mfa.activeMemory == 1) ? s.mfa.mfa1 : s.mfa.mfa2;
  Serial.printf("MFA%u inst=%.1f%s avg=%.1fl/100 dist=%.2fkm time=%lus avgSpd=%.1fkm/h range=%ukm\n",
                static_cast<unsigned>(s.mfa.activeMemory),
                s.mfa.instInLPerHour ? s.mfa.instLPerHour : s.mfa.instLPer100,
                s.mfa.instInLPerHour ? "l/h" : "l/100",
                mem.avgLPer100,
                mem.distanceKm,
                static_cast<unsigned long>(mem.driveTimeSec),
                mem.avgSpeedKmh,
                static_cast<unsigned>(s.mfa.rangeKm));
}

void DebugConsole::printAudio() {
  const auto s = backend_.snapshot();
  Serial.printf("AUDIO link=%u view=%s playing=[%u:%u] %s (%u/%us) previewFolder=%u previewTrack=%u\n",
                s.audio.linkConnected ? 1U : 0U,
                s.audio.browserView == AudioBrowserView::Folders ? "FOLDERS" : "TRACKS",
                static_cast<unsigned>(s.audio.playingFolderIdx),
                static_cast<unsigned>(s.audio.playingTrackIdx),
                s.audio.playingTrackName,
                static_cast<unsigned>(s.audio.elapsedSec),
                static_cast<unsigned>(s.audio.totalSec),
                static_cast<unsigned>(s.audio.previewFolderIdx),
                static_cast<unsigned>(s.audio.previewTrackIdx));
}

void DebugConsole::printDiag() {
  const auto s = backend_.snapshot();
  Serial.printf("DIAG active=%u boost=%.2f/%.2fbar N75=%.0f%% synchro=%.1fdeg MAF=%.0f/%.0f\n",
                s.diag.klineActive ? 1U : 0U,
                s.diag.boostActualBar,
                s.diag.boostSpecBar,
                s.diag.n75DutyPct,
                s.diag.synchroAngleDeg,
                s.diag.mafActualMg,
                s.diag.mafSpecMg);
}

void DebugConsole::printRoad() {
  const auto s = backend_.snapshot();
  Serial.printf("ROAD sd=%u gpsFix=%u limit=%u opp=%u(avg=%.1f rem=%.0fm) cams=%u\n",
                s.road.sdReady ? 1U : 0U,
                s.gps.hasFix ? 1U : 0U,
                static_cast<unsigned>(s.road.speedLimitKmh),
                s.road.activeOpp.active ? 1U : 0U,
                s.road.activeOpp.averageSpeedKmh,
                s.road.activeOpp.remainingDistM,
                static_cast<unsigned>(s.road.pointAlertCount));
}

void DebugConsole::printLocalMac() {
  const auto mac = unlink_api::UnlinkTransport::localMac();
  Serial.printf("Local STA MAC (for Unlinkplusplus peerMac): %02X:%02X:%02X:%02X:%02X:%02X\n",
                mac[0], mac[1], mac[2], mac[3], mac[4], mac[5]);
}

}  // namespace openmfa
