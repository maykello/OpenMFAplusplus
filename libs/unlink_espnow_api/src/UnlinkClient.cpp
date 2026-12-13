#include "UnlinkClient.h"

#include <algorithm>
#include <cstring>

namespace unlink_api {

namespace {
constexpr uint32_t kHeartbeatIntervalMs = 1500;
constexpr uint32_t kInitialSyncRetryMs = 2000;
}  // namespace

bool UnlinkClient::begin(const TransportConfig& config,
                         StateChangedCallback onStateChanged,
                         AckCallback onAck) {
  onStateChanged_ = std::move(onStateChanged);
  onAck_ = std::move(onAck);
  state_ = {};
  lastHeartbeatMs_ = 0;
  lastSyncRequestMs_ = 0;
  foldersSynced_ = false;

  return transport_.begin(config, [this](const PacketHeader& header, const uint8_t* payload) {
    handlePacket(header, payload);
  });
}

void UnlinkClient::end() {
  transport_.end();
  if (state_.connected) {
    state_.connected = false;
    notifyChanged();
  }
}

void UnlinkClient::tick(uint32_t nowMs) {
  if (!transport_.isStarted()) {
    return;
  }

  transport_.poll();

  const bool alive = transport_.isLinkAlive(nowMs);
  if (alive != state_.connected) {
    state_.connected = alive;
    if (alive) {
      foldersSynced_ = false;
      requestStatus();
      requestFolderList();
    }
    notifyChanged();
  }

  if (nowMs - lastHeartbeatMs_ >= kHeartbeatIntervalMs) {
    lastHeartbeatMs_ = nowMs;
    HeartbeatPayload hb{};
    hb.role = static_cast<uint8_t>(DeviceRole::OpenMfaClient);
    hb.uptimeMs = nowMs;
    transport_.sendPacket(MessageType::Heartbeat, hb);
  }

  if (state_.connected && !foldersSynced_ && (nowMs - lastSyncRequestMs_ >= kInitialSyncRetryMs)) {
    lastSyncRequestMs_ = nowMs;
    requestFolderList();
  }
}

bool UnlinkClient::playTrack(uint8_t folderIdx, uint8_t trackIdx) {
  return sendCommand(CommandType::PlayTrack, folderIdx, trackIdx);
}

bool UnlinkClient::nextTrack() {
  return sendCommand(CommandType::NextTrack);
}

bool UnlinkClient::prevTrack() {
  return sendCommand(CommandType::PrevTrack);
}

bool UnlinkClient::nextFolder() {
  return sendCommand(CommandType::NextFolder);
}

bool UnlinkClient::prevFolder() {
  return sendCommand(CommandType::PrevFolder);
}

bool UnlinkClient::restartTrack() {
  return sendCommand(CommandType::RestartTrack);
}

bool UnlinkClient::togglePlayPause() {
  return sendCommand(CommandType::TogglePlayPause);
}

bool UnlinkClient::requestStatus() {
  return sendCommand(CommandType::RequestStatus);
}

bool UnlinkClient::requestFolderList(uint8_t startIdx, uint8_t maxCount) {
  return sendCommand(CommandType::RequestFolderList, 0, 0, startIdx, maxCount);
}

bool UnlinkClient::requestTrackWindow(uint8_t folderIdx, uint8_t startIdx, uint8_t count) {
  const uint8_t clampedCount = std::min<uint8_t>(count, kVisibleWindowSize);
  state_.trackWindowFolderIdx = folderIdx;
  state_.trackWindowStartIdx = startIdx;
  state_.trackWindowCount = 0;
  return sendCommand(CommandType::RequestTrackWindow, folderIdx, 0, startIdx, clampedCount);
}

bool UnlinkClient::sendCommand(CommandType cmd,
                               uint8_t folderIdx,
                               uint8_t trackIdx,
                               uint8_t startIdx,
                               uint8_t maxCount) {
  CommandPayload payload{};
  payload.command = static_cast<uint8_t>(cmd);
  payload.folderIdx = folderIdx;
  payload.trackIdx = trackIdx;
  payload.startIdx = startIdx;
  payload.maxCount = maxCount;
  return transport_.sendPacket(MessageType::Command, payload);
}

void UnlinkClient::handlePacket(const PacketHeader& header, const uint8_t* payload) {
  const auto type = static_cast<MessageType>(header.type);
  switch (type) {
    case MessageType::PlaybackStatus:
      if (header.payloadLen == sizeof(PlaybackStatusPayload)) {
        PlaybackStatusPayload msg{};
        std::memcpy(&msg, payload, sizeof(msg));
        handlePlaybackStatus(msg);
      }
      break;
    case MessageType::FolderListChunk:
      if (header.payloadLen == sizeof(FolderListChunkPayload)) {
        FolderListChunkPayload msg{};
        std::memcpy(&msg, payload, sizeof(msg));
        handleFolderChunk(msg);
      }
      break;
    case MessageType::TrackWindowChunk:
      if (header.payloadLen == sizeof(TrackWindowChunkPayload)) {
        TrackWindowChunkPayload msg{};
        std::memcpy(&msg, payload, sizeof(msg));
        handleTrackWindowChunk(msg);
      }
      break;
    case MessageType::CommandAck:
      if (header.payloadLen == sizeof(CommandAckPayload)) {
        CommandAckPayload msg{};
        std::memcpy(&msg, payload, sizeof(msg));
        handleAck(msg);
      }
      break;
    case MessageType::Heartbeat:
    case MessageType::Command:
    default:
      break;
  }
}

void UnlinkClient::handlePlaybackStatus(const PlaybackStatusPayload& payload) {
  state_.playbackState = static_cast<PlaybackState>(payload.state);
  state_.folderCount = std::min<uint8_t>(payload.folderCount, kMaxFolders);
  state_.playingFolderIdx = payload.playingFolderIdx;
  state_.playingTrackIdx = payload.playingTrackIdx;
  state_.playingFolderTrackCount = payload.playingFolderTrackCount;
  state_.elapsedSec = payload.elapsedSec;
  state_.totalSec = payload.totalSec;
  copyStringSafe(state_.playingFolderName, payload.playingFolderName);
  copyStringSafe(state_.playingTrackName, payload.playingTrackName);
  notifyChanged();
}

void UnlinkClient::handleFolderChunk(const FolderListChunkPayload& payload) {
  state_.folderCount = std::min<uint8_t>(payload.totalFolders, kMaxFolders);
  const uint8_t count = std::min<uint8_t>(payload.itemCount, kFoldersPerChunk);

  for (uint8_t i = 0; i < count; ++i) {
    const FolderEntry& entry = payload.items[i];
    if (entry.folderIdx >= kMaxFolders) {
      continue;
    }
    FolderInfo& dst = state_.folders[entry.folderIdx];
    dst.folderIdx = entry.folderIdx;
    dst.trackCount = entry.trackCount;
    copyStringSafe(dst.name, entry.name);
  }

  if (payload.startIdx + count >= state_.folderCount && state_.folderCount > 0) {
    foldersSynced_ = true;
  }
  notifyChanged();
}

void UnlinkClient::handleTrackWindowChunk(const TrackWindowChunkPayload& payload) {
  if (payload.folderIdx != state_.trackWindowFolderIdx) {
    return;
  }

  state_.trackWindowTotalTracks = payload.totalTracks;
  const uint8_t count = std::min<uint8_t>(payload.itemCount, kTracksPerChunk);

  for (uint8_t i = 0; i < count; ++i) {
    const TrackEntry& entry = payload.items[i];
    if (entry.trackIdx < state_.trackWindowStartIdx) {
      continue;
    }
    const uint8_t slot = entry.trackIdx - state_.trackWindowStartIdx;
    if (slot >= kVisibleWindowSize) {
      continue;
    }
    TrackInfo& dst = state_.trackWindow[slot];
    dst.trackIdx = entry.trackIdx;
    dst.durationSec = entry.durationSec;
    copyStringSafe(dst.name, entry.name);
    if (slot + 1 > state_.trackWindowCount) {
      state_.trackWindowCount = slot + 1;
    }
  }
  notifyChanged();
}

void UnlinkClient::handleAck(const CommandAckPayload& payload) {
  if (onAck_) {
    onAck_(payload.ackedSeq,
           static_cast<CommandType>(payload.command),
           static_cast<AckResult>(payload.result));
  }
}

void UnlinkClient::notifyChanged() {
  if (onStateChanged_) {
    onStateChanged_(state_);
  }
}

}  // namespace unlink_api
