#pragma once

#include <cstdint>

#include <UnlinkClient.h>

#include "core/VehicleTypes.h"

namespace openmfa::services {

class AudioService {
 public:
  bool begin();
  void pauseForOta();
  bool resumeAfterOta();
  void tick(uint32_t nowMs, VehicleSnapshot& state);

  void previewUp();
  void previewDown();
  void confirmSelection();
  void longResetAction();

  void nextTrack();
  void prevTrack();
  void restartTrack();
  void togglePlayPause();
  void syncToState(AudioData& out) const;

  unlink_api::TransportStats transportStats() const { return client_.stats(); }

 private:
  void ensureTrackWindowLoaded();
  void syncFromClient(const unlink_api::ClientAudioState& clientState);
  uint8_t folderTrackCount(uint8_t folderIdx) const;

  unlink_api::UnlinkClient client_{};
  AudioData audio_{};
  bool active_ = false;
  bool dirty_ = false;
  uint8_t lastRequestedFolder_ = 0xFF;
  uint8_t lastRequestedStart_ = 0xFF;
};

}  // namespace openmfa::services
