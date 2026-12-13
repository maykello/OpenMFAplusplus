#include "UnlinkTransport.h"

#include <Arduino.h>
#include <WiFi.h>
#include <esp_idf_version.h>
#include <esp_now.h>
#include <esp_wifi.h>
#include <freertos/FreeRTOS.h>
#include <freertos/queue.h>

namespace unlink_api {

namespace {
constexpr size_t kRxQueueDepth = 16;

bool macEquals(const uint8_t* a, const std::array<uint8_t, 6>& b) {
  return std::memcmp(a, b.data(), 6) == 0;
}

bool isWildcardMac(const std::array<uint8_t, 6>& mac) {
  for (uint8_t byte : mac) {
    if (byte != 0xFF) {
      return false;
    }
  }
  return true;
}
}  // namespace

UnlinkTransport* UnlinkTransport::activeInstance_ = nullptr;

#if ESP_IDF_VERSION_MAJOR >= 5
static void espNowRecvTrampoline(const esp_now_recv_info_t* info, const uint8_t* data, int len) {
  if (!info) {
    return;
  }
  UnlinkTransport::onEspNowRecv(info->src_addr, data, len);
}
#else
static void espNowRecvTrampoline(const uint8_t* mac, const uint8_t* data, int len) {
  UnlinkTransport::onEspNowRecv(mac, data, len);
}
#endif

static void espNowSendTrampoline(const uint8_t* mac, esp_now_send_status_t status) {
  UnlinkTransport::onEspNowSend(mac, status == ESP_NOW_SEND_SUCCESS ? 0 : -1);
}

bool UnlinkTransport::begin(const TransportConfig& config, PacketReceiveCallback onPacket) {
  if (started_) {
    end();
  }

  config_ = config;
  onPacket_ = std::move(onPacket);
  stats_ = {};
  txSeq_ = 0;

  rxQueue_ = xQueueCreate(kRxQueueDepth, sizeof(RxSlot));
  if (!rxQueue_) {
    return false;
  }

  WiFi.mode(WIFI_STA);
  WiFi.disconnect(false, true);
  esp_wifi_set_promiscuous(true);
  esp_wifi_set_channel(config_.wifiChannel, WIFI_SECOND_CHAN_NONE);
  esp_wifi_set_promiscuous(false);

  if (esp_now_init() != ESP_OK) {
    vQueueDelete(static_cast<QueueHandle_t>(rxQueue_));
    rxQueue_ = nullptr;
    return false;
  }

  activeInstance_ = this;
  esp_now_register_send_cb(espNowSendTrampoline);
  esp_now_register_recv_cb(espNowRecvTrampoline);

  esp_now_peer_info_t peer{};
  std::memcpy(peer.peer_addr, config_.peerMac.data(), 6);
  peer.channel = config_.wifiChannel;
  peer.encrypt = false;

  if (!esp_now_is_peer_exist(peer.peer_addr)) {
    if (esp_now_add_peer(&peer) != ESP_OK) {
      end();
      return false;
    }
  }

  started_ = true;
  return true;
}

void UnlinkTransport::end() {
  if (started_) {
    esp_now_unregister_recv_cb();
    esp_now_unregister_send_cb();
    esp_now_deinit();
    started_ = false;
  }
  if (activeInstance_ == this) {
    activeInstance_ = nullptr;
  }
  if (rxQueue_) {
    vQueueDelete(static_cast<QueueHandle_t>(rxQueue_));
    rxQueue_ = nullptr;
  }
}

void UnlinkTransport::poll() {
  if (!started_ || !rxQueue_) {
    return;
  }

  RxSlot slot{};
  while (xQueueReceive(static_cast<QueueHandle_t>(rxQueue_), &slot, 0) == pdTRUE) {
    if (!validateRawPacket(slot.data, slot.len)) {
      ++stats_.rxInvalid;
      continue;
    }

    ++stats_.rxValid;
    stats_.lastRxMs = millis();

    PacketHeader header{};
    std::memcpy(&header, slot.data, sizeof(PacketHeader));
    if (onPacket_) {
      onPacket_(header, slot.data + sizeof(PacketHeader));
    }
  }
}

bool UnlinkTransport::isLinkAlive(uint32_t nowMs) const {
  if (!started_ || stats_.lastRxMs == 0) {
    return false;
  }
  return (nowMs - stats_.lastRxMs) <= config_.linkTimeoutMs;
}

TransportStats UnlinkTransport::stats() const {
  return stats_;
}

std::array<uint8_t, 6> UnlinkTransport::localMac() {
  std::array<uint8_t, 6> mac{};
  esp_wifi_get_mac(WIFI_IF_STA, mac.data());
  return mac;
}

bool UnlinkTransport::sendRaw(const uint8_t* data, size_t len) {
  if (!started_ || !data || len == 0 || len > kMaxEspNowPayload) {
    return false;
  }
  return esp_now_send(config_.peerMac.data(), data, len) == ESP_OK;
}

void UnlinkTransport::enqueueFromIsr(const uint8_t* srcMac, const uint8_t* data, int len) {
  if (!started_ || !rxQueue_ || !data || len <= 0 || static_cast<size_t>(len) > kMaxEspNowPayload) {
    return;
  }
  if (srcMac && !isWildcardMac(config_.peerMac) && !macEquals(srcMac, config_.peerMac)) {
    return;
  }

  RxSlot slot{};
  slot.len = static_cast<uint16_t>(len);
  std::memcpy(slot.data, data, slot.len);

  if (xQueueSend(static_cast<QueueHandle_t>(rxQueue_), &slot, 0) != pdTRUE) {
    ++stats_.rxDropped;
  }
}

void UnlinkTransport::handleSendStatus(bool success) {
  if (success) {
    ++stats_.txOk;
  } else {
    ++stats_.txFail;
  }
}

void UnlinkTransport::onEspNowSend(const uint8_t* /*mac*/, int status) {
  if (activeInstance_) {
    activeInstance_->handleSendStatus(status == 0);
  }
}

void UnlinkTransport::onEspNowRecv(const uint8_t* mac, const uint8_t* data, int len) {
  if (activeInstance_) {
    activeInstance_->enqueueFromIsr(mac, data, len);
  }
}

}  // namespace unlink_api
