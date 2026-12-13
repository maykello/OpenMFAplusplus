#pragma once

#include <array>
#include <cstdint>
#include <functional>

#include "UnlinkProtocol.h"
#include "UnlinkTransport.h"

namespace unlink_api {

struct FolderInfo {
  uint8_t folderIdx = 0;
  uint8_t trackCount = 0;
  char name[kFolderNameMaxLen] = {};
};

struct TrackInfo {
  uint8_t trackIdx = 0;
  uint16_t durationSec = 0;
  char name[kTrackNameMaxLen] = {};
};

struct ClientAudioState {
  bool connected = false;
  PlaybackState playbackState = PlaybackState::Stopped;
  uint8_t folderCount = 0;
  uint8_t playingFolderIdx = 0;
  uint8_t playingTrackIdx = 0;
  uint8_t playingFolderTrackCount = 0;
  uint16_t elapsedSec = 0;
  uint16_t totalSec = 0;
  char playingFolderName[kFolderNameMaxLen] = {};
  char playingTrackName[kTrackNameMaxLen] = {};

  std::array<FolderInfo, kMaxFolders> folders{};
  uint8_t loadedFolderMask = 0;

  uint8_t trackWindowFolderIdx = 0;
  uint8_t trackWindowTotalTracks = 0;
  uint8_t trackWindowStartIdx = 0;
  uint8_t trackWindowCount = 0;
  std::array<TrackInfo, kVisibleWindowSize> trackWindow{};
};

class UnlinkClient {
 public:
  using StateChangedCallback = std::function<void(const ClientAudioState& state)>;
  using AckCallback = std::function<void(uint16_t seq, CommandType cmd, AckResult result)>;

  bool begin(const TransportConfig& config,
             StateChangedCallback onStateChanged = nullptr,
             AckCallback onAck = nullptr);
  void end();
  void tick(uint32_t nowMs);

  bool playTrack(uint8_t folderIdx, uint8_t trackIdx);
  bool nextTrack();
  bool prevTrack();
  bool nextFolder();
  bool prevFolder();
  bool restartTrack();
  bool togglePlayPause();

  bool requestStatus();
  bool requestFolderList(uint8_t startIdx = 0, uint8_t maxCount = kMaxFolders);
  bool requestTrackWindow(uint8_t folderIdx, uint8_t startIdx, uint8_t count = kVisibleWindowSize);

  const ClientAudioState& state() const { return state_; }
  TransportStats stats() const { return transport_.stats(); }
  bool isConnected() const { return state_.connected; }

 private:
  bool sendCommand(CommandType cmd,
                   uint8_t folderIdx = 0,
                   uint8_t trackIdx = 0,
                   uint8_t startIdx = 0,
                   uint8_t maxCount = 0);
  void handlePacket(const PacketHeader& header, const uint8_t* payload);
  void handlePlaybackStatus(const PlaybackStatusPayload& payload);
  void handleFolderChunk(const FolderListChunkPayload& payload);
  void handleTrackWindowChunk(const TrackWindowChunkPayload& payload);
  void handleAck(const CommandAckPayload& payload);
  void notifyChanged();

  UnlinkTransport transport_{};
  ClientAudioState state_{};
  StateChangedCallback onStateChanged_{};
  AckCallback onAck_{};
  uint32_t lastHeartbeatMs_ = 0;
  uint32_t lastSyncRequestMs_ = 0;
  bool foldersSynced_ = false;
};

}  // namespace unlink_api
