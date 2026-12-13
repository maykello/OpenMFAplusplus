#pragma once

#include "CanBusDriver.h"
#include "core/VehicleTypes.h"

namespace openmfa::hal {

class VagCanDecoder {
 public:
  void decode(const RawCanFrame& frame, VehicleSnapshot& state);

 private:
  void decodeDrivetrain(const RawCanFrame& frame, VehicleSnapshot& state);
  void decodeComfort(const RawCanFrame& frame, VehicleSnapshot& state);

  uint16_t lastRawFuelCounter_ = 0;
  bool hasFuelCounterBaseline_ = false;
};

}  // namespace openmfa::hal
