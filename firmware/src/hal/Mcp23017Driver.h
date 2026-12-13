#pragma once

#include <array>
#include <cstdint>

#include "I2cBus.h"

namespace openmfa::hal {

struct McpLedInputs {
  bool coolant = false;
  bool brakePad = false;
  bool fuelReserve = false;
  bool washer = false;
  bool oilRed = false;
  bool oilYellow = false;
  bool aux1 = false;
  bool aux2 = false;
};

struct McpControlInputs {
  bool stalkUp = false;
  bool stalkDown = false;
  bool stalkReset = false;
  bool kl15On = false;
  bool stykSOn = false;
};

class Mcp23017Driver {
 public:
  bool begin(I2cBus& bus);
  bool poll(uint32_t nowMs);

  bool isPresent() const { return present_; }
  McpLedInputs leds() const { return leds_; }
  McpControlInputs controls() const { return controls_; }

 private:
  void updateDebouncedLeds(uint8_t rawPortA, uint32_t nowMs);
  void updateControls(uint8_t rawPortB);

  I2cBus* bus_ = nullptr;
  bool present_ = false;
  McpLedInputs leds_{};
  McpControlInputs controls_{};

  uint8_t rawLedMask_ = 0;
  uint8_t stableLedMask_ = 0;
  std::array<uint32_t, 8> ledChangeMs_{};
};

}  // namespace openmfa::hal
