#pragma once

#include <cstdint>

#include <esp_attr.h>

namespace openmfa::hal {

struct OilSensorReading {
  bool valid = false;
  float temperatureC = 0.0f;
  float levelMm = 0.0f;
};

class OilSensorG266 {
 public:
  void begin();
  OilSensorReading poll(uint32_t nowMs);

 private:
  static void IRAM_ATTR onEdgeInterrupt();

  static OilSensorG266* instance_;
  volatile int64_t lastEdgeUs_ = 0;
  volatile uint32_t t1HighUs_ = 0;
  volatile uint32_t t2LowUs_ = 0;
  volatile uint32_t t3HighUs_ = 0;
  volatile uint8_t pulsePhase_ = 0;
  volatile bool frameReady_ = false;

  OilSensorReading lastReading_{};
  uint32_t lastValidMs_ = 0;
};

}  // namespace openmfa::hal
