#include "AnalogSensors.h"

#include <algorithm>

#include "config/AppConfig.h"
#include "config/HardwarePins.h"

namespace openmfa::hal {

namespace {
constexpr uint8_t kRegConversion = 0x00;
constexpr uint8_t kRegConfig = 0x01;
constexpr uint32_t kConversionDelayMs = 12;
constexpr float kFullScaleVolt = 4.096f;
constexpr float kEmaAlpha = 0.25f;
}  // namespace

bool AnalogSensors::begin(I2cBus& bus) {
  bus_ = &bus;
  present_ = bus_->probe(pins::kAddrAds1115);
  conversionPending_ = false;
  activeChannel_ = 0;
  zeroCalibrated_ = false;
  atmosphericZeroOffsetBar_ = 0.0f;
  return present_;
}

AnalogReading AnalogSensors::poll(uint32_t nowMs, bool kl15On, uint16_t rpm) {
  if (!present_ || !bus_) {
    return reading_;
  }

  if (!conversionPending_) {
    startConversion(activeChannel_);
    conversionStartMs_ = nowMs;
    conversionPending_ = true;
    return reading_;
  }

  if (nowMs - conversionStartMs_ < kConversionDelayMs) {
    return reading_;
  }

  float adcVolt = 0.0f;
  if (readConversionVolt(adcVolt)) {
    if (activeChannel_ == 0) {
      const float sensorVolt = adcVolt * config::kVacDividerRatio;
      const float span = config::kVacSensorMaxVolt - config::kVacSensorMinVolt;
      const float norm = (sensorVolt - config::kVacSensorMinVolt) / span;
      const float rawBar =
          config::kVacSensorMinBar + norm * (config::kVacSensorMaxBar - config::kVacSensorMinBar);

      if (kl15On && rpm == 0 && !zeroCalibrated_) {
        atmosphericZeroOffsetBar_ = rawBar;
        zeroCalibrated_ = true;
        reading_.zeroCalibrated = true;
      }

      const float correctedBar = std::clamp(rawBar - atmosphericZeroOffsetBar_, -1.2f, 0.2f);
      reading_.vacuumBar =
          reading_.valid ? (reading_.vacuumBar + kEmaAlpha * (correctedBar - reading_.vacuumBar))
                         : correctedBar;
    } else {
      const float vbat = std::clamp(adcVolt * config::kVbatDividerRatio, 0.0f, 20.0f);
      reading_.batteryVolt =
          reading_.valid ? (reading_.batteryVolt + kEmaAlpha * (vbat - reading_.batteryVolt)) : vbat;
    }
    reading_.valid = true;
  }

  activeChannel_ = (activeChannel_ == 0) ? 1 : 0;
  conversionPending_ = false;
  return reading_;
}

void AnalogSensors::startConversion(uint8_t channel) {
  // Single-shot, FSR +/-4.096V, 128 SPS, comparator disabled.
  const uint16_t mux = (channel == 0) ? 0x4000U : 0x5000U;
  const uint16_t configWord = 0x8000U | mux | 0x0200U | 0x0100U | 0x0080U | 0x0003U;
  const uint8_t payload[3] = {
      kRegConfig,
      static_cast<uint8_t>(configWord >> 8),
      static_cast<uint8_t>(configWord & 0xFF),
  };
  bus_->writeBytes(pins::kAddrAds1115, payload, sizeof(payload));
}

bool AnalogSensors::readConversionVolt(float& outVolt) {
  uint8_t raw[2] = {};
  if (!bus_->readRegisters(pins::kAddrAds1115, kRegConversion, raw, sizeof(raw))) {
    return false;
  }
  const int16_t counts = static_cast<int16_t>((static_cast<uint16_t>(raw[0]) << 8) | raw[1]);
  outVolt = (counts * kFullScaleVolt) / 32768.0f;
  return true;
}

}  // namespace openmfa::hal
