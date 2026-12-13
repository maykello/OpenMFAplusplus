#include "KlineDriver.h"

#include <Arduino.h>

#include "config/HardwarePins.h"

namespace openmfa::hal {

namespace {
constexpr uint8_t kTitleClearErrors = 0x05;
constexpr uint8_t kTitleEndOutput = 0x06;
constexpr uint8_t kTitleGetErrors = 0x07;
constexpr uint8_t kTitleAck = 0x09;
constexpr uint8_t kTitleGroupRead = 0x29;
constexpr uint8_t kTitleGroupReply = 0xE7;
constexpr uint8_t kTitleErrorReply = 0xFC;
constexpr uint8_t kBlockEnd = 0x03;

constexpr uint32_t kByteTimeoutMs = 250;
constexpr uint32_t kInterByteDelayMs = 2;
}  // namespace

void KlineDriver::begin() {
  Serial1.begin(10400, SERIAL_8N1, pins::kKlineRx, pins::kKlineTx);
  connected_ = false;
  currentModule_ = 0;
  blockCounter_ = 0;
  externalTraffic_ = false;
}

void KlineDriver::disconnect() {
  if (connected_) {
    sendBlock(kTitleEndOutput, nullptr, 0);
  }
  connected_ = false;
  currentModule_ = 0;
  blockCounter_ = 0;
}

bool KlineDriver::isBusSilent(uint32_t silenceWindowMs) {
  while (Serial1.available()) {
    Serial1.read();
    externalTraffic_ = true;
  }
  const uint32_t startMs = millis();
  while (millis() - startMs < silenceWindowMs) {
    if (Serial1.available()) {
      while (Serial1.available()) {
        Serial1.read();
      }
      externalTraffic_ = true;
      return false;
    }
    delay(5);
  }
  externalTraffic_ = false;
  return true;
}

bool KlineDriver::connectModule(uint8_t moduleAddr, uint32_t baudRate) {
  disconnect();
  if (!isBusSilent(120)) {
    return false;
  }

  sendFiveBaudAddress(moduleAddr);
  Serial1.begin(baudRate, SERIAL_8N1, pins::kKlineRx, pins::kKlineTx);

  uint8_t syncByte = 0;
  uint8_t kw1 = 0;
  uint8_t kw2 = 0;
  if (!readByte(syncByte, 600) || syncByte != 0x55) {
    return false;
  }
  if (!readByte(kw1, kByteTimeoutMs) || !readByte(kw2, kByteTimeoutMs)) {
    return false;
  }

  delay(25);
  if (!writeByteAndConsumeEcho(static_cast<uint8_t>(~kw2))) {
    return false;
  }

  // Drain initial ECU identification blocks until ECU yields with ACK.
  uint8_t title = 0;
  uint8_t buf[64] = {};
  size_t len = 0;
  for (uint8_t i = 0; i < 8; ++i) {
    if (!receiveBlock(title, buf, sizeof(buf), len)) {
      return false;
    }
    if (title == kTitleAck) {
      connected_ = true;
      currentModule_ = moduleAddr;
      return true;
    }
    if (!sendBlock(kTitleAck, nullptr, 0)) {
      return false;
    }
  }
  return false;
}

bool KlineDriver::readMeasuringGroup(uint8_t group, KwpMeasuringGroup& outGroup) {
  outGroup = {};
  if (!connected_) {
    return false;
  }
  if (!sendBlock(kTitleGroupRead, &group, 1)) {
    connected_ = false;
    return false;
  }

  uint8_t title = 0;
  uint8_t buf[48] = {};
  size_t len = 0;
  if (!receiveBlock(title, buf, sizeof(buf), len) || title != kTitleGroupReply) {
    connected_ = false;
    return false;
  }

  for (size_t idx = 0; idx < 4 && (idx * 3 + 2) < len; ++idx) {
    auto& cell = outGroup.cells[idx];
    cell.formula = buf[idx * 3];
    cell.a = buf[idx * 3 + 1];
    cell.b = buf[idx * 3 + 2];
    cell.value = decodeKwpCell(cell.formula, cell.a, cell.b);
    cell.valid = true;
  }
  outGroup.valid = true;
  return true;
}

bool KlineDriver::readDtcCodes(DtcModuleResult& outResult) {
  outResult.codeCount = 0;
  if (!connected_) {
    return false;
  }
  if (!sendBlock(kTitleGetErrors, nullptr, 0)) {
    connected_ = false;
    return false;
  }

  uint8_t title = 0;
  uint8_t buf[64] = {};
  size_t len = 0;
  while (receiveBlock(title, buf, sizeof(buf), len)) {
    if (title == kTitleAck) {
      outResult.scanned = true;
      outResult.reachable = true;
      return true;
    }
    if (title == kTitleErrorReply) {
      for (size_t i = 0; (i + 2) < len; i += 3) {
        const uint16_t code = (static_cast<uint16_t>(buf[i]) << 8) | buf[i + 1];
        const uint8_t status = buf[i + 2];
        if (code == 0xFFFF || code == 0x0000) {
          continue;
        }
        if (outResult.codeCount < DtcModuleResult::kMaxCodesPerModule) {
          outResult.codes[outResult.codeCount++] = {code, status};
        }
      }
    }
    if (!sendBlock(kTitleAck, nullptr, 0)) {
      connected_ = false;
      return false;
    }
  }

  connected_ = false;
  return false;
}

bool KlineDriver::clearDtcCodes() {
  if (!connected_) {
    return false;
  }
  if (!sendBlock(kTitleClearErrors, nullptr, 0)) {
    connected_ = false;
    return false;
  }
  uint8_t title = 0;
  uint8_t buf[32] = {};
  size_t len = 0;
  return receiveBlock(title, buf, sizeof(buf), len);
}

bool KlineDriver::sendKeepAlive() {
  if (!connected_) {
    return false;
  }
  if (!sendBlock(kTitleAck, nullptr, 0)) {
    connected_ = false;
    return false;
  }
  uint8_t title = 0;
  uint8_t buf[16] = {};
  size_t len = 0;
  if (!receiveBlock(title, buf, sizeof(buf), len)) {
    connected_ = false;
    return false;
  }
  return true;
}

void KlineDriver::sendFiveBaudAddress(uint8_t addr) {
  Serial1.end();
  pinMode(pins::kKlineTx, OUTPUT);
  digitalWrite(pins::kKlineTx, HIGH);
  delay(300);

  // ISO 9141 5-baud init: 7 data bits + odd parity, 200 ms per bit.
  uint8_t ones = 0;
  for (uint8_t i = 0; i < 7; ++i) {
    if (addr & (1U << i)) {
      ++ones;
    }
  }
  const uint8_t byteWithParity = static_cast<uint8_t>((addr & 0x7F) | ((ones % 2 == 0) ? 0x80 : 0x00));

  digitalWrite(pins::kKlineTx, LOW);
  delay(200);
  for (uint8_t bit = 0; bit < 8; ++bit) {
    digitalWrite(pins::kKlineTx, (byteWithParity & (1U << bit)) ? HIGH : LOW);
    delay(200);
  }
  digitalWrite(pins::kKlineTx, HIGH);
  delay(200);
}

bool KlineDriver::readByte(uint8_t& outByte, uint32_t timeoutMs) {
  const uint32_t startMs = millis();
  while (millis() - startMs < timeoutMs) {
    if (Serial1.available()) {
      outByte = static_cast<uint8_t>(Serial1.read());
      return true;
    }
    delay(1);
  }
  return false;
}

bool KlineDriver::writeByteAndConsumeEcho(uint8_t value) {
  Serial1.write(value);
  Serial1.flush();
  uint8_t echo = 0;
  return readByte(echo, 80) && (echo == value);
}

bool KlineDriver::receiveBlock(uint8_t& outTitle, uint8_t* payload, size_t maxLen, size_t& outLen) {
  outLen = 0;
  uint8_t blockLen = 0;
  if (!readByte(blockLen, kByteTimeoutMs) || blockLen < 3) {
    return false;
  }
  delay(kInterByteDelayMs);
  if (!writeByteAndConsumeEcho(static_cast<uint8_t>(~blockLen))) {
    return false;
  }

  if (!readByte(blockCounter_, kByteTimeoutMs)) {
    return false;
  }
  delay(kInterByteDelayMs);
  if (!writeByteAndConsumeEcho(static_cast<uint8_t>(~blockCounter_))) {
    return false;
  }

  if (!readByte(outTitle, kByteTimeoutMs)) {
    return false;
  }
  delay(kInterByteDelayMs);
  if (!writeByteAndConsumeEcho(static_cast<uint8_t>(~outTitle))) {
    return false;
  }

  const size_t dataBytes = static_cast<size_t>(blockLen - 3);
  for (size_t i = 0; i < dataBytes; ++i) {
    uint8_t b = 0;
    if (!readByte(b, kByteTimeoutMs)) {
      return false;
    }
    if (payload && i < maxLen) {
      payload[i] = b;
    }
    delay(kInterByteDelayMs);
    if (!writeByteAndConsumeEcho(static_cast<uint8_t>(~b))) {
      return false;
    }
  }
  outLen = dataBytes;

  uint8_t endMarker = 0;
  return readByte(endMarker, kByteTimeoutMs) && (endMarker == kBlockEnd);
}

bool KlineDriver::sendBlock(uint8_t title, const uint8_t* payload, size_t len) {
  const uint8_t blockLen = static_cast<uint8_t>(3 + len);
  const uint8_t nextCounter = static_cast<uint8_t>(blockCounter_ + 1);
  uint8_t complement = 0;

  auto sendComplemented = [&](uint8_t byte) -> bool {
    if (!writeByteAndConsumeEcho(byte)) {
      return false;
    }
    return readByte(complement, kByteTimeoutMs) && (complement == static_cast<uint8_t>(~byte));
  };

  if (!sendComplemented(blockLen) || !sendComplemented(nextCounter) || !sendComplemented(title)) {
    return false;
  }
  for (size_t i = 0; i < len; ++i) {
    if (!sendComplemented(payload[i])) {
      return false;
    }
  }

  blockCounter_ = nextCounter;
  return writeByteAndConsumeEcho(kBlockEnd);
}

float KlineDriver::decodeKwpCell(uint8_t formula, uint8_t a, uint8_t b) {
  const float af = static_cast<float>(a);
  const float bf = static_cast<float>(b);
  switch (formula) {
    case 0x01:
      return 0.2f * af * bf;
    case 0x05:
      return af * (bf - 100.0f) * 0.1f;
    case 0x07:
      return 0.01f * af * bf;
    case 0x08:
      return 0.1f * af * bf;
    case 0x09:
      return (bf - 128.0f) * 0.02f * af;
    case 0x0F:
      return 0.01f * af * bf;
    case 0x12:
      return 0.04f * af * bf;
    case 0x19:
      return (bf * 1.421f) + (af / 182.0f);
    case 0x25:
      return bf - 128.0f;
    case 0x31:
      return (bf / 4.0f) * af * 0.1f;
    default:
      return bf;
  }
}

}  // namespace openmfa::hal
