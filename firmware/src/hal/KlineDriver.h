#pragma once

#include <array>
#include <cstddef>
#include <cstdint>

#include "core/VehicleTypes.h"

namespace openmfa::hal {

struct KwpMeasuringCell {
  uint8_t formula = 0;
  uint8_t a = 0;
  uint8_t b = 0;
  float value = 0.0f;
  bool valid = false;
};

struct KwpMeasuringGroup {
  std::array<KwpMeasuringCell, 4> cells{};
  bool valid = false;
};

class KlineDriver {
 public:
  void begin();
  void disconnect();

  bool isBusSilent(uint32_t silenceWindowMs);
  bool connectModule(uint8_t moduleAddr, uint32_t baudRate = 10400);
  bool readMeasuringGroup(uint8_t group, KwpMeasuringGroup& outGroup);
  bool readDtcCodes(DtcModuleResult& outResult);
  bool clearDtcCodes();
  bool sendKeepAlive();

  bool isConnected() const { return connected_; }
  uint8_t connectedAddress() const { return currentModule_; }
  bool externalTrafficSeen() const { return externalTraffic_; }

 private:
  void sendFiveBaudAddress(uint8_t addr);
  bool readByte(uint8_t& outByte, uint32_t timeoutMs);
  bool writeByteAndConsumeEcho(uint8_t value);
  bool receiveBlock(uint8_t& outTitle, uint8_t* payload, size_t maxLen, size_t& outLen);
  bool sendBlock(uint8_t title, const uint8_t* payload, size_t len);
  static float decodeKwpCell(uint8_t formula, uint8_t a, uint8_t b);

  bool connected_ = false;
  uint8_t currentModule_ = 0;
  uint8_t blockCounter_ = 0;
  bool externalTraffic_ = false;
};

}  // namespace openmfa::hal
