#pragma once

#include <cstddef>
#include <cstdint>

#include "core/VehicleTypes.h"

namespace openmfa::hal {

class GpsReceiver {
 public:
  void begin();
  void poll(uint32_t nowMs);

  GpsData data() const { return data_; }

 private:
  void parseSentence(const char* sentence, uint32_t nowMs);
  void parseRmc(const char* sentence, uint32_t nowMs);
  void parseGga(const char* sentence, uint32_t nowMs);

  static bool verifyChecksum(const char* sentence);
  static double parseNmeaCoord(const char* field, char hemisphere);
  static const char* nthField(const char* sentence, uint8_t index);

  char lineBuf_[128] = {};
  size_t lineLen_ = 0;
  GpsData data_{};
};

}  // namespace openmfa::hal
