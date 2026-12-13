#include "UnlinkHost.h"

#include <algorithm>
#include <cstring>

namespace unlink_api {

namespace {
constexpr uint32_t kHostHeartbeatIntervalMs = 1500;
constexpr uint32_t kPeriodicStatusIntervalMs = 1000;
}  // namespace

bool UnlinkHost::begin(const TransportConfig& config, IUnlinkHostAdapter& adapter) {
  adapter_ = &adapter;
  lastHeartbeatMs_ = 0;
  lastStatusPushMs_ = 0;

  return transport_.begin(config, [this](const PacketHeader& header, const uint8_t* payload) {
    handlePacket(header, payload);
  });
}

void UnlinkHost::end() {
  transport_.end();
  adapter_ = nullptr;
}

void UnlinkHost::tick(uint32_t nowMs) {
  if (!transport_.isStarted() || !adapter_) {
    return;
  }

  transport_.poll();

  if (nowMs - lastHeartbeatMs_ >= kHostHeartbeatIntervalMs) {
    lastHeartbeatMs_ = nowMs;
    HeartbeatPayload hb{};
    hb.role = static_cast<uint8_t>(DeviceRole::UnlinkHost);
    hb.uptimeMs = nowMs;
    transport_.sendPacket(MessageType::Heartbeat, hb);
  }

  if (transport_.isLinkAlive(nowMs) && (nowMs - lastStatusPushMs_ >= kPeriodicStatusIntervalMs)) {
    lastStatusPushMs_ = nowMs;
    publishPlaybackStatus();
  }
}

bool UnlinkHost::publishPlaybackStatus() {
  if (!adapter_) {
    return false;
  }
  PlaybackStatusPayload status{};
  adapter_->fillPlaybackStatus(status);
  return transport_.sendPacket(MessageType::PlaybackStatus, status);
}

void UnlinkHost::handlePacket(const PacketHeader& header, const uint8_t* payload) {
  if (static_cast<MessageType>(header.type) != MessageType::Command) {
    return;
  }
  if (header.payloadLen != sizeof(CommandPayload)) {
    return;
  }
  CommandPayload cmd{};
  std::memcpy(&cmd, payload, sizeof(cmd));
  handleCommand(header.seq, cmd);
}

void UnlinkHost::handleCommand(uint16_t seq, const CommandPayload& cmd) {
  if (!adapter_) {
    return;
  }

  const auto commandType = static_cast<CommandType>(cmd.command);
  AckResult result = AckResult::Ok;
  bool pushStatusAfter = false;

  switch (commandType) {
    case CommandType::PlayTrack:
      result = adapter_->onPlayTrack(cmd.folderIdx, cmd.trackIdx);
      pushStatusAfter = (result == AckResult::Ok);
      break;
    case CommandType::NextTrack:
      result = adapter_->onNextTrack();
      pushStatusAfter = (result == AckResult::Ok);
      break;
    case CommandType::PrevTrack:
      result = adapter_->onPrevTrack();
      pushStatusAfter = (result == AckResult::Ok);
      break;
    case CommandType::NextFolder:
      result = adapter_->onNextFolder();
      pushStatusAfter = (result == AckResult::Ok);
      break;
    case CommandType::PrevFolder:
      result = adapter_->onPrevFolder();
      pushStatusAfter = (result == AckResult::Ok);
      break;
    case CommandType::RestartTrack:
      result = adapter_->onRestartTrack();
      pushStatusAfter = (result == AckResult::Ok);
      break;
    case CommandType::TogglePlayPause:
      result = adapter_->onTogglePlayPause();
      pushStatusAfter = (result == AckResult::Ok);
      break;
    case CommandType::RequestStatus:
      publishPlaybackStatus();
      break;
    case CommandType::RequestFolderList:
      sendFolderListChunks(cmd.startIdx, cmd.maxCount);
      break;
    case CommandType::RequestTrackWindow:
      sendTrackWindowChunks(cmd.folderIdx, cmd.startIdx, cmd.maxCount);
      break;
    default:
      result = AckResult::Unsupported;
      break;
  }

  sendAck(seq, commandType, result);
  if (pushStatusAfter) {
    publishPlaybackStatus();
  }
}

void UnlinkHost::sendAck(uint16_t seq, CommandType cmd, AckResult result) {
  CommandAckPayload ack{};
  ack.ackedSeq = seq;
  ack.command = static_cast<uint8_t>(cmd);
  ack.result = static_cast<uint8_t>(result);
  transport_.sendPacket(MessageType::CommandAck, ack);
}

void UnlinkHost::sendFolderListChunks(uint8_t startIdx, uint8_t maxCount) {
  const uint8_t total = std::min<uint8_t>(adapter_->folderCount(), kMaxFolders);
  if (startIdx >= total) {
    FolderListChunkPayload empty{};
    empty.totalFolders = total;
    empty.startIdx = startIdx;
    transport_.sendPacket(MessageType::FolderListChunk, empty);
    return;
  }

  const uint8_t limit = (maxCount == 0) ? total : std::min<uint8_t>(total, startIdx + maxCount);
  for (uint8_t cursor = startIdx; cursor < limit; cursor += kFoldersPerChunk) {
    FolderListChunkPayload chunk{};
    chunk.totalFolders = total;
    chunk.startIdx = cursor;

    for (uint8_t i = 0; i < kFoldersPerChunk && (cursor + i) < limit; ++i) {
      if (adapter_->fillFolderEntry(cursor + i, chunk.items[chunk.itemCount])) {
        ++chunk.itemCount;
      }
    }
    transport_.sendPacket(MessageType::FolderListChunk, chunk);
  }
}

void UnlinkHost::sendTrackWindowChunks(uint8_t folderIdx, uint8_t startIdx, uint8_t maxCount) {
  const uint8_t total = std::min<uint8_t>(adapter_->trackCount(folderIdx), kMaxTracksPerFolder);
  if (startIdx >= total) {
    TrackWindowChunkPayload empty{};
    empty.folderIdx = folderIdx;
    empty.totalTracks = total;
    empty.startIdx = startIdx;
    transport_.sendPacket(MessageType::TrackWindowChunk, empty);
    return;
  }

  const uint8_t count = (maxCount == 0) ? kVisibleWindowSize : std::min<uint8_t>(maxCount, kVisibleWindowSize);
  const uint8_t limit = std::min<uint8_t>(total, static_cast<uint8_t>(startIdx + count));

  for (uint8_t cursor = startIdx; cursor < limit; cursor += kTracksPerChunk) {
    TrackWindowChunkPayload chunk{};
    chunk.folderIdx = folderIdx;
    chunk.totalTracks = total;
    chunk.startIdx = cursor;

    for (uint8_t i = 0; i < kTracksPerChunk && (cursor + i) < limit; ++i) {
      if (adapter_->fillTrackEntry(folderIdx, cursor + i, chunk.items[chunk.itemCount])) {
        ++chunk.itemCount;
      }
    }
    transport_.sendPacket(MessageType::TrackWindowChunk, chunk);
  }
}

}  // namespace unlink_api
