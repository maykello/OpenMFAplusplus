#include "Mcp23017Driver.h"

#include "config/AppConfig.h"
#include "config/HardwarePins.h"

namespace openmfa::hal {

namespace {
constexpr uint8_t kRegIodirA = 0x00;
constexpr uint8_t kRegIodirB = 0x01;
constexpr uint8_t kRegGppuA = 0x0C;
constexpr uint8_t kRegGppuB = 0x0D;
constexpr uint8_t kRegGpioA = 0x12;

bool isBitLow(uint8_t mask, uint8_t bit) {
  return (mask & (1U << bit)) == 0;
}

bool isBitHigh(uint8_t mask, uint8_t bit) {
  return (mask & (1U << bit)) != 0;
}
}  // namespace

bool Mcp23017Driver::begin(I2cBus& bus) {
  bus_ = &bus;
  present_ = bus_->probe(pins::kAddrMcp23017);
  if (!present_) {
    return false;
  }

  // Port A: PC817 optocouplers (active-low with pull-up).
  // Port B: MFA stalk buttons on GPB0..2 (active-low with pull-up), KL15/StykS dividers on GPB3..4 (no pull-up).
  const bool ok =
      bus_->writeRegister(pins::kAddrMcp23017, kRegIodirA, 0xFF) &&
      bus_->writeRegister(pins::kAddrMcp23017, kRegIodirB, 0xFF) &&
      bus_->writeRegister(pins::kAddrMcp23017, kRegGppuA, 0xFF) &&
      bus_->writeRegister(pins::kAddrMcp23017, kRegGppuB, 0x07);

  present_ = ok;
  return ok;
}

bool Mcp23017Driver::poll(uint32_t nowMs) {
  if (!present_ || !bus_) {
    return false;
  }

  uint8_t ports[2] = {0xFF, 0x07};
  if (!bus_->readRegisters(pins::kAddrMcp23017, kRegGpioA, ports, sizeof(ports))) {
    return false;
  }

  updateDebouncedLeds(ports[0], nowMs);
  updateControls(ports[1]);
  return true;
}

void Mcp23017Driver::updateDebouncedLeds(uint8_t rawPortA, uint32_t nowMs) {
  const uint8_t activeMask = static_cast<uint8_t>(~rawPortA);
  for (uint8_t bit = 0; bit < 8; ++bit) {
    const uint8_t mask = static_cast<uint8_t>(1U << bit);
    const bool nowActive = (activeMask & mask) != 0;
    const bool prevRaw = (rawLedMask_ & mask) != 0;

    if (nowActive != prevRaw) {
      if (nowActive) {
        rawLedMask_ |= mask;
      } else {
        rawLedMask_ &= static_cast<uint8_t>(~mask);
      }
      ledChangeMs_[bit] = nowMs;
    } else if (nowMs - ledChangeMs_[bit] >= config::kLedDebounceMs) {
      if (nowActive) {
        stableLedMask_ |= mask;
      } else {
        stableLedMask_ &= static_cast<uint8_t>(~mask);
      }
    }
  }

  leds_.coolant = isBitHigh(stableLedMask_, pins::mcp_port_a::kLedCoolant);
  leds_.brakePad = isBitHigh(stableLedMask_, pins::mcp_port_a::kLedBrakePad);
  leds_.fuelReserve = isBitHigh(stableLedMask_, pins::mcp_port_a::kLedFuelReserve);
  leds_.washer = isBitHigh(stableLedMask_, pins::mcp_port_a::kLedWasher);
  leds_.oilRed = isBitHigh(stableLedMask_, pins::mcp_port_a::kLedOilRed);
  leds_.oilYellow = isBitHigh(stableLedMask_, pins::mcp_port_a::kLedOilYellow);
  leds_.aux1 = isBitHigh(stableLedMask_, pins::mcp_port_a::kLedAux1);
  leds_.aux2 = isBitHigh(stableLedMask_, pins::mcp_port_a::kLedAux2);
}

void Mcp23017Driver::updateControls(uint8_t rawPortB) {
  controls_.stalkUp = isBitLow(rawPortB, pins::mcp_port_b::kStalkUp);
  controls_.stalkDown = isBitLow(rawPortB, pins::mcp_port_b::kStalkDown);
  controls_.stalkReset = isBitLow(rawPortB, pins::mcp_port_b::kStalkReset);
  controls_.kl15On = isBitHigh(rawPortB, pins::mcp_port_b::kKl15Sense);
  controls_.stykSOn = isBitHigh(rawPortB, pins::mcp_port_b::kStykSSense);
}

}  // namespace openmfa::hal
