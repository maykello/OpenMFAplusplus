#pragma once

#include <cstdint>

#include "I2cBus.h"

namespace openmfa::hal {

class RtcClock {
 public:
  bool begin(I2cBus& bus);
  bool readEpochSec(uint32_t& outEpochSec);
  bool writeEpochSec(uint32_t epochSec);

  bool isPresent() const { return present_; }

 private:
  static uint8_t bcdToDec(uint8_t bcd);
  static uint8_t decToBcd(uint8_t dec);
  static uint32_t dateTimeToEpoch(uint16_t year, uint8_t month, uint8_t day,
                                  uint8_t hour, uint8_t minute, uint8_t second);

  I2cBus* bus_ = nullptr;
  bool present_ = false;
};

}  // namespace openmfa::hal
