#include "GpsReceiver.h"

#include <Arduino.h>
#include <cstdlib>
#include <cstring>

#include "config/AppConfig.h"
#include "config/HardwarePins.h"

namespace openmfa::hal {

namespace {
constexpr uint32_t kFixTimeoutMs = 3500;
constexpr float kKnotsToKmh = 1.852f;
}  // namespace

void GpsReceiver::begin() {
  Serial2.begin(config::kGpsBaud, SERIAL_8N1, pins::kGpsRx, pins::kGpsTx);
  lineLen_ = 0;
  data_ = {};
}

void GpsReceiver::poll(uint32_t nowMs) {
  while (Serial2.available()) {
    const char ch = static_cast<char>(Serial2.read());
    if (ch == '\r') {
      continue;
    }
    if (ch == '\n') {
      if (lineLen_ > 6) {
        lineBuf_[lineLen_] = '\0';
        parseSentence(lineBuf_, nowMs);
      }
      lineLen_ = 0;
    } else if (lineLen_ + 1 < sizeof(lineBuf_)) {
      lineBuf_[lineLen_++] = ch;
    } else {
      lineLen_ = 0;
    }
  }

  if (data_.hasFix && (nowMs - data_.lastFixMs) > kFixTimeoutMs) {
    data_.hasFix = false;
  }
}

void GpsReceiver::parseSentence(const char* sentence, uint32_t nowMs) {
  if (sentence[0] != '$' || !verifyChecksum(sentence)) {
    return;
  }
  if (std::strncmp(sentence + 3, "RMC,", 4) == 0) {
    parseRmc(sentence, nowMs);
  } else if (std::strncmp(sentence + 3, "GGA,", 4) == 0) {
    parseGga(sentence, nowMs);
  }
}

void GpsReceiver::parseRmc(const char* sentence, uint32_t nowMs) {
  const char* status = nthField(sentence, 2);
  if (!status || status[0] != 'A') {
    data_.hasFix = false;
    return;
  }

  const char* latField = nthField(sentence, 3);
  const char* latHem = nthField(sentence, 4);
  const char* lonField = nthField(sentence, 5);
  const char* lonHem = nthField(sentence, 6);
  const char* spdField = nthField(sentence, 7);
  const char* hdgField = nthField(sentence, 8);

  if (latField && latHem && lonField && lonHem) {
    data_.latitude = parseNmeaCoord(latField, latHem[0]);
    data_.longitude = parseNmeaCoord(lonField, lonHem[0]);
  }
  if (spdField && spdField[0] != ',') {
    data_.speedKmh = static_cast<float>(std::atof(spdField)) * kKnotsToKmh;
  }
  if (hdgField && hdgField[0] != ',') {
    data_.headingDeg = static_cast<float>(std::atof(hdgField));
  }
  data_.hasFix = true;
  data_.lastFixMs = nowMs;
}

void GpsReceiver::parseGga(const char* sentence, uint32_t nowMs) {
  const char* quality = nthField(sentence, 6);
  const char* sats = nthField(sentence, 7);
  if (sats && sats[0] != ',') {
    data_.satellites = static_cast<uint8_t>(std::atoi(sats));
  }
  if (quality && quality[0] >= '1' && quality[0] <= '5') {
    data_.lastFixMs = nowMs;
  }
}

bool GpsReceiver::verifyChecksum(const char* sentence) {
  const char* star = std::strchr(sentence, '*');
  if (!star || star[1] == '\0' || star[2] == '\0') {
    return false;
  }
  uint8_t computed = 0;
  for (const char* p = sentence + 1; p < star; ++p) {
    computed ^= static_cast<uint8_t>(*p);
  }
  char hex[3] = {star[1], star[2], '\0'};
  const uint8_t expected = static_cast<uint8_t>(std::strtoul(hex, nullptr, 16));
  return computed == expected;
}

double GpsReceiver::parseNmeaCoord(const char* field, char hemisphere) {
  const double raw = std::atof(field);
  const double degrees = static_cast<int>(raw / 100.0);
  const double minutes = raw - (degrees * 100.0);
  double result = degrees + (minutes / 60.0);
  if (hemisphere == 'S' || hemisphere == 'W') {
    result = -result;
  }
  return result;
}

const char* GpsReceiver::nthField(const char* sentence, uint8_t index) {
  const char* p = sentence;
  for (uint8_t i = 0; i < index; ++i) {
    p = std::strchr(p, ',');
    if (!p) {
      return nullptr;
    }
    ++p;
  }
  return p;
}

}  // namespace openmfa::hal
