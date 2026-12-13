#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <functional>

#include "UnlinkProtocol.h"

namespace unlink_api {

struct TransportConfig {
  std::array<uint8_t, 6> peerMac{};
  uint8_t wifiChannel = 1;
  uint32_t linkTimeoutMs = 4500;
};

struct TransportStats {
  uint32_t txOk = 0;
  uint32_t txFail = 0;
  uint32_t rxValid = 0;
  uint32_t rxInvalid = 0;
  uint32_t rxDropped = 0;
  uint32_t lastRxMs = 0;
};

using PacketReceiveCallback =
    std::function<void(const PacketHeader& header, const uint8_t* payload)>;

class UnlinkTransport {
 public:
  bool begin(const TransportConfig& config, PacketReceiveCallback onPacket);
  void end();
  void poll();

  template <typename TPayload>
  bool sendPacket(MessageType type, const TPayload& payload, uint16_t* outSeq = nullptr) {
    Packet<TPayload> packet{};
    packet.header.magic = kProtocolMagic;
    packet.header.version = kProtocolVersion;
    packet.header.type = static_cast<uint8_t>(type);
    packet.header.seq = ++txSeq_;
    packet.header.payloadLen = static_cast<uint8_t>(sizeof(TPayload));
    packet.payload = payload;
    packet.header.crc8 = computePacketCrc(
        packet.header, reinterpret_cast<const uint8_t*>(&packet.payload));

    if (outSeq) {
      *outSeq = packet.header.seq;
    }
    return sendRaw(reinterpret_cast<const uint8_t*>(&packet), sizeof(packet));
  }

  bool isStarted() const { return started_; }
  bool isLinkAlive(uint32_t nowMs) const;
  TransportStats stats() const;
  static std::array<uint8_t, 6> localMac();

 private:
  struct RxSlot {
    uint8_t data[kMaxEspNowPayload];
    uint16_t len;
  };

  bool sendRaw(const uint8_t* data, size_t len);
  void enqueueFromIsr(const uint8_t* srcMac, const uint8_t* data, int len);
  void handleSendStatus(bool success);

  static UnlinkTransport* activeInstance_;

 public:
  static void onEspNowSend(const uint8_t* mac, int status);
  static void onEspNowRecv(const uint8_t* mac, const uint8_t* data, int len);

 private:

  TransportConfig config_{};
  PacketReceiveCallback onPacket_{};
  void* rxQueue_ = nullptr;
  bool started_ = false;
  uint16_t txSeq_ = 0;
  TransportStats stats_{};
};

}  // namespace unlink_api
