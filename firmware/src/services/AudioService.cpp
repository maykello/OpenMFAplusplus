#include "AudioService.h"

#include <algorithm>

#include "config/AppConfig.h"

namespace openmfa::services {

bool AudioService::begin() {
  unlink_api::TransportConfig cfg{};
  cfg.peerMac = config::kUnlinkHostMac;
  cfg.wifiChannel = config::kEspNowChannel;
  cfg.linkTimeoutMs = config::kEspNowLinkTimeoutMs;

  active_ = client_.begin(cfg, [this](const unlink_api::ClientAudioState& clientState) {
    syncFromClient(clientState);
  });
  return active_;
}

void AudioService::pauseForOta() {
  if (active_) {
    client_.end();
    active_ = false;
    audio_.linkConnected = false;
    dirty_ = true;
  }
}

bool AudioService::resumeAfterOta() {
  return begin();
}

void AudioService::tick(uint32_t nowMs, VehicleSnapshot& state) {
  if (active_) {
    client_.tick(nowMs);
  }
  if (dirty_ && !state.settings.simulatorMode) {
    state.audio = audio_;
    dirty_ = false;
  }
}

void AudioService::previewUp() {
  if (audio_.browserView == AudioBrowserView::Folders) {
    if (audio_.folderCount > 0) {
      audio_.previewFolderIdx =
          (audio_.previewFolderIdx == 0) ? (audio_.folderCount - 1) : (audio_.previewFolderIdx - 1);
      dirty_ = true;
    }
    return;
  }

  const uint8_t count = folderTrackCount(audio_.browsedFolderIdx);
  if (count > 0) {
    audio_.previewTrackIdx = (audio_.previewTrackIdx == 0) ? (count - 1) : (audio_.previewTrackIdx - 1);
    ensureTrackWindowLoaded();
    dirty_ = true;
  }
}

void AudioService::previewDown() {
  if (audio_.browserView == AudioBrowserView::Folders) {
    if (audio_.folderCount > 0) {
      audio_.previewFolderIdx = static_cast<uint8_t>((audio_.previewFolderIdx + 1) % audio_.folderCount);
      dirty_ = true;
    }
    return;
  }

  const uint8_t count = folderTrackCount(audio_.browsedFolderIdx);
  if (count > 0) {
    audio_.previewTrackIdx = static_cast<uint8_t>((audio_.previewTrackIdx + 1) % count);
    ensureTrackWindowLoaded();
    dirty_ = true;
  }
}

void AudioService::confirmSelection() {
  if (audio_.browserView == AudioBrowserView::Folders) {
    audio_.browsedFolderIdx = audio_.previewFolderIdx;
    audio_.previewTrackIdx =
        (audio_.browsedFolderIdx == audio_.playingFolderIdx) ? audio_.playingTrackIdx : 0;
    audio_.browserView = AudioBrowserView::Tracks;
    lastRequestedFolder_ = 0xFF;
    ensureTrackWindowLoaded();
    dirty_ = true;
    return;
  }

  if (active_) {
    client_.playTrack(audio_.browsedFolderIdx, audio_.previewTrackIdx);
  }
}

void AudioService::longResetAction() {
  if (audio_.browserView == AudioBrowserView::Tracks) {
    audio_.browserView = AudioBrowserView::Folders;
    audio_.previewFolderIdx = audio_.browsedFolderIdx;
  } else {
    audio_.previewFolderIdx = audio_.playingFolderIdx;
  }
  dirty_ = true;
}

void AudioService::nextTrack() {
  if (active_) {
    client_.nextTrack();
  }
}

void AudioService::prevTrack() {
  if (active_) {
    client_.prevTrack();
  }
}

void AudioService::restartTrack() {
  if (active_) {
    client_.restartTrack();
  }
}

void AudioService::togglePlayPause() {
  if (active_) {
    client_.togglePlayPause();
  }
}

void AudioService::syncToState(AudioData& out) const {
  out = audio_;
}

void AudioService::ensureTrackWindowLoaded() {
  const uint8_t count = folderTrackCount(audio_.browsedFolderIdx);
  if (count == 0 || !active_) {
    return;
  }

  const uint8_t half = unlink_api::kVisibleWindowSize / 2;
  uint8_t startIdx = (audio_.previewTrackIdx > half) ? (audio_.previewTrackIdx - half) : 0;
  if (count > unlink_api::kVisibleWindowSize) {
    const uint8_t maxStart = count - unlink_api::kVisibleWindowSize;
    startIdx = std::min(startIdx, maxStart);
  } else {
    startIdx = 0;
  }

  if (audio_.browsedFolderIdx != lastRequestedFolder_ || startIdx != lastRequestedStart_) {
    lastRequestedFolder_ = audio_.browsedFolderIdx;
    lastRequestedStart_ = startIdx;
    client_.requestTrackWindow(audio_.browsedFolderIdx, startIdx, unlink_api::kVisibleWindowSize);
  }
}

void AudioService::syncFromClient(const unlink_api::ClientAudioState& clientState) {
  const bool justConnected = !audio_.linkConnected && clientState.connected;

  audio_.linkConnected = clientState.connected;
  audio_.playbackState = clientState.playbackState;
  audio_.folderCount = clientState.folderCount;
  audio_.playingFolderIdx = clientState.playingFolderIdx;
  audio_.playingTrackIdx = clientState.playingTrackIdx;
  audio_.elapsedSec = clientState.elapsedSec;
  audio_.totalSec = clientState.totalSec;
  unlink_api::copyStringSafe(audio_.playingFolderName, clientState.playingFolderName);
  unlink_api::copyStringSafe(audio_.playingTrackName, clientState.playingTrackName);

  for (uint8_t i = 0; i < unlink_api::kMaxFolders; ++i) {
    audio_.folders[i].folderIdx = clientState.folders[i].folderIdx;
    audio_.folders[i].trackCount = clientState.folders[i].trackCount;
    unlink_api::copyStringSafe(audio_.folders[i].name, clientState.folders[i].name);
  }

  if (justConnected) {
    audio_.browsedFolderIdx = audio_.playingFolderIdx;
    audio_.previewFolderIdx = audio_.playingFolderIdx;
    audio_.previewTrackIdx = audio_.playingTrackIdx;
    lastRequestedFolder_ = 0xFF;
    ensureTrackWindowLoaded();
  }

  if (clientState.trackWindowFolderIdx == audio_.browsedFolderIdx) {
    audio_.browsedFolderTrackCount = clientState.trackWindowTotalTracks;
    audio_.windowStartIdx = clientState.trackWindowStartIdx;
    audio_.windowCount = clientState.trackWindowCount;
    for (uint8_t i = 0; i < unlink_api::kVisibleWindowSize; ++i) {
      audio_.trackWindow[i].trackIdx = clientState.trackWindow[i].trackIdx;
      audio_.trackWindow[i].durationSec = clientState.trackWindow[i].durationSec;
      unlink_api::copyStringSafe(audio_.trackWindow[i].name, clientState.trackWindow[i].name);
    }
  }

  dirty_ = true;
}

uint8_t AudioService::folderTrackCount(uint8_t folderIdx) const {
  if (folderIdx < unlink_api::kMaxFolders && audio_.folders[folderIdx].trackCount > 0) {
    return audio_.folders[folderIdx].trackCount;
  }
  return audio_.browsedFolderTrackCount;
}

}  // namespace openmfa::services
