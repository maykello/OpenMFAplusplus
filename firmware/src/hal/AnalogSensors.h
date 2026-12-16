#pragma once

#include <cstdint>

#include "I2cBus.h"

namespace openmfa::hal {

struct AnalogReading {
  bool valid = false;
  bool vacuumValid = false;
  float vacuumBar = 0.0f;
  float batteryVolt = 12.6f;
  bool zeroCalibrated = false;
};

class AnalogSensors {
 public:
  bool begin(I2cBus& bus);
  AnalogReading poll(uint32_t nowMs, bool kl15On, uint16_t rpm);

  bool isPresent() const { return present_; }

 private:
  float readVbatInternalAdc() const;
  void startConversion(uint8_t channel);
  bool readConversionVolt(float& outVolt);

  I2cBus* bus_ = nullptr;
  bool present_ = false;
  uint32_t lastVbatReadMs_ = 0;
  uint32_t conversionStartMs_ = 0;
  bool conversionPending_ = false;

  float atmosphericZeroOffsetBar_ = 0.0f;
  bool zeroCalibrated_ = false;
  AnalogReading reading_{};
};

}  // namespace openmfa::hal
