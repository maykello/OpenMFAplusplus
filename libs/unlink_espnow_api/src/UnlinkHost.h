#pragma once

#include <cstdint>

#include "UnlinkProtocol.h"
#include "UnlinkTransport.h"

namespace unlink_api {

class IUnlinkHostAdapter {
 public:
  virtual ~IUnlinkHostAdapter() = default;

  virtual void fillPlaybackStatus(PlaybackStatusPayload& out) = 0;
  virtual uint8_t folderCount() const = 0;
  virtual bool fillFolderEntry(uint8_t folderIdx, FolderEntry& out) = 0;
  virtual uint8_t trackCount(uint8_t folderIdx) const = 0;
  virtual bool fillTrackEntry(uint8_t folderIdx, uint8_t trackIdx, TrackEntry& out) = 0;

  virtual AckResult onPlayTrack(uint8_t folderIdx, uint8_t trackIdx) = 0;
  virtual AckResult onNextTrack() = 0;
  virtual AckResult onPrevTrack() = 0;
  virtual AckResult onNextFolder() = 0;
  virtual AckResult onPrevFolder() = 0;
  virtual AckResult onRestartTrack() = 0;
  virtual AckResult onTogglePlayPause() = 0;
};

class UnlinkHost {
 public:
  bool begin(const TransportConfig& config, IUnlinkHostAdapter& adapter);
  void end();
  void tick(uint32_t nowMs);

  bool publishPlaybackStatus();
  bool isClientConnected(uint32_t nowMs) const { return transport_.isLinkAlive(nowMs); }
  TransportStats stats() const { return transport_.stats(); }

 private:
  void handlePacket(const PacketHeader& header, const uint8_t* payload);
  void handleCommand(uint16_t seq, const CommandPayload& cmd);
  void sendAck(uint16_t seq, CommandType cmd, AckResult result);
  void sendFolderListChunks(uint8_t startIdx, uint8_t maxCount);
  void sendTrackWindowChunks(uint8_t folderIdx, uint8_t startIdx, uint8_t maxCount);

  UnlinkTransport transport_{};
  IUnlinkHostAdapter* adapter_ = nullptr;
  uint32_t lastHeartbeatMs_ = 0;
  uint32_t lastStatusPushMs_ = 0;
};

}  // namespace unlink_api
