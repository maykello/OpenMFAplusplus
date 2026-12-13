#pragma once

#include <cstdint>

#include "core/VehicleTypes.h"

namespace openmfa::hal {

class BacklightDriver {
 public:
  void begin();
  uint8_t apply(BrightnessMode mode, uint8_t manualPct, uint8_t dashDimmerPct, bool screenOff);

  uint8_t currentPercent() const { return currentPct_; }

 private:
  void writeDuty(uint8_t percent);

  uint8_t currentPct_ = 0;
  bool initialized_ = false;
};

}  // namespace openmfa::hal
