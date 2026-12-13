#pragma once

#include <cstddef>
#include <cstdint>
#include <cstring>

namespace unlink_api {

static constexpr uint16_t kProtocolMagic = 0x554C;
static constexpr uint8_t kProtocolVersion = 1;
static constexpr size_t kMaxEspNowPayload = 250;

static constexpr uint8_t kMaxFolders = 14;
static constexpr uint8_t kMaxTracksPerFolder = 99;
static constexpr uint8_t kVisibleWindowSize = 7;

static constexpr size_t kFolderNameMaxLen = 44;
static constexpr size_t kTrackNameMaxLen = 60;
static constexpr uint8_t kFoldersPerChunk = 4;
static constexpr uint8_t kTracksPerChunk = 3;

enum class DeviceRole : uint8_t {
  OpenMfaClient = 1,
  UnlinkHost = 2,
};

enum class MessageType : uint8_t {
  Heartbeat = 0x01,
  PlaybackStatus = 0x02,
  Command = 0x03,
  CommandAck = 0x04,
  FolderListChunk = 0x05,
  TrackWindowChunk = 0x06,
};

enum class PlaybackState : uint8_t {
  Stopped = 0,
  Playing = 1,
  Paused = 2,
  Busy = 3,
  Error = 4,
};

enum class CommandType : uint8_t {
  PlayTrack = 0x01,
  NextTrack = 0x02,
  PrevTrack = 0x03,
  NextFolder = 0x04,
  PrevFolder = 0x05,
  RestartTrack = 0x06,
  TogglePlayPause = 0x07,
  RequestStatus = 0x10,
  RequestFolderList = 0x11,
  RequestTrackWindow = 0x12,
};

enum class AckResult : uint8_t {
  Ok = 0,
  InvalidIndex = 1,
  Busy = 2,
  NotReady = 3,
  Unsupported = 4,
};

struct __attribute__((packed)) PacketHeader {
  uint16_t magic;
  uint8_t version;
  uint8_t type;
  uint16_t seq;
  uint8_t payloadLen;
  uint8_t crc8;
};

struct __attribute__((packed)) HeartbeatPayload {
  uint8_t role;
  uint8_t flags;
  uint32_t uptimeMs;
};

struct __attribute__((packed)) PlaybackStatusPayload {
  uint8_t state;
  uint8_t folderCount;
  uint8_t playingFolderIdx;
  uint8_t playingTrackIdx;
  uint8_t playingFolderTrackCount;
  uint8_t reserved;
  uint16_t elapsedSec;
  uint16_t totalSec;
  char playingFolderName[kFolderNameMaxLen];
  char playingTrackName[kTrackNameMaxLen];
};

struct __attribute__((packed)) CommandPayload {
  uint8_t command;
  uint8_t folderIdx;
  uint8_t trackIdx;
  uint8_t startIdx;
  uint8_t maxCount;
  uint8_t reserved;
};

struct __attribute__((packed)) CommandAckPayload {
  uint16_t ackedSeq;
  uint8_t command;
  uint8_t result;
};

struct __attribute__((packed)) FolderEntry {
  uint8_t folderIdx;
  uint8_t trackCount;
  char name[kFolderNameMaxLen];
};

struct __attribute__((packed)) FolderListChunkPayload {
  uint8_t totalFolders;
  uint8_t startIdx;
  uint8_t itemCount;
  uint8_t reserved;
  FolderEntry items[kFoldersPerChunk];
};

struct __attribute__((packed)) TrackEntry {
  uint8_t trackIdx;
  uint8_t reserved;
  uint16_t durationSec;
  char name[kTrackNameMaxLen];
};

struct __attribute__((packed)) TrackWindowChunkPayload {
  uint8_t folderIdx;
  uint8_t totalTracks;
  uint8_t startIdx;
  uint8_t itemCount;
  TrackEntry items[kTracksPerChunk];
};

template <typename TPayload>
struct __attribute__((packed)) Packet {
  PacketHeader header;
  TPayload payload;
};

static_assert(sizeof(Packet<HeartbeatPayload>) <= kMaxEspNowPayload, "Heartbeat exceeds ESP-NOW limit");
static_assert(sizeof(Packet<PlaybackStatusPayload>) <= kMaxEspNowPayload, "PlaybackStatus exceeds ESP-NOW limit");
static_assert(sizeof(Packet<CommandPayload>) <= kMaxEspNowPayload, "Command exceeds ESP-NOW limit");
static_assert(sizeof(Packet<CommandAckPayload>) <= kMaxEspNowPayload, "CommandAck exceeds ESP-NOW limit");
static_assert(sizeof(Packet<FolderListChunkPayload>) <= kMaxEspNowPayload, "FolderListChunk exceeds ESP-NOW limit");
static_assert(sizeof(Packet<TrackWindowChunkPayload>) <= kMaxEspNowPayload, "TrackWindowChunk exceeds ESP-NOW limit");

inline uint8_t computeCrc8(const uint8_t* data, size_t len) {
  uint8_t crc = 0x00;
  for (size_t i = 0; i < len; ++i) {
    crc ^= data[i];
    for (uint8_t bit = 0; bit < 8; ++bit) {
      crc = (crc & 0x80) ? static_cast<uint8_t>((crc << 1) ^ 0x07) : static_cast<uint8_t>(crc << 1);
    }
  }
  return crc;
}

inline uint8_t computePacketCrc(const PacketHeader& header, const uint8_t* payload) {
  uint8_t crc = computeCrc8(reinterpret_cast<const uint8_t*>(&header), offsetof(PacketHeader, crc8));
  for (size_t i = 0; i < header.payloadLen; ++i) {
    crc ^= payload[i];
    for (uint8_t bit = 0; bit < 8; ++bit) {
      crc = (crc & 0x80) ? static_cast<uint8_t>((crc << 1) ^ 0x07) : static_cast<uint8_t>(crc << 1);
    }
  }
  return crc;
}

inline bool validateRawPacket(const uint8_t* raw, size_t rawLen) {
  if (!raw || rawLen < sizeof(PacketHeader)) {
    return false;
  }
  PacketHeader header{};
  std::memcpy(&header, raw, sizeof(PacketHeader));
  if (header.magic != kProtocolMagic || header.version != kProtocolVersion) {
    return false;
  }
  if (rawLen != sizeof(PacketHeader) + header.payloadLen) {
    return false;
  }
  const uint8_t* payload = raw + sizeof(PacketHeader);
  return computePacketCrc(header, payload) == header.crc8;
}

template <size_t N>
inline void copyStringSafe(char (&dst)[N], const char* src) {
  if (!src) {
    dst[0] = '\0';
    return;
  }
  std::strncpy(dst, src, N - 1);
  dst[N - 1] = '\0';
}

}  // namespace unlink_api
