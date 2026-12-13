#include "BacklightDriver.h"

#include <Arduino.h>
#include <algorithm>
#include <cmath>

#include "config/AppConfig.h"
#include "config/HardwarePins.h"

namespace openmfa::hal {

namespace {
constexpr uint8_t kLedcChannel = 0;
constexpr uint8_t kMinAutoPercent = 6;
}  // namespace

void BacklightDriver::begin() {
#if defined(ESP_ARDUINO_VERSION_MAJOR) && ESP_ARDUINO_VERSION_MAJOR >= 3
  ledcAttach(pins::kLcdBacklightPwm, config::kBacklightPwmFreqHz, config::kBacklightPwmResolutionBits);
#else
  ledcSetup(kLedcChannel, config::kBacklightPwmFreqHz, config::kBacklightPwmResolutionBits);
  ledcAttachPin(pins::kLcdBacklightPwm, kLedcChannel);
#endif
  initialized_ = true;
  writeDuty(0);
}

uint8_t BacklightDriver::apply(BrightnessMode mode,
                               uint8_t manualPct,
                               uint8_t dashDimmerPct,
                               bool screenOff) {
  if (!initialized_) {
    return 0;
  }

  uint8_t target = 0;
  if (!screenOff) {
    if (mode == BrightnessMode::Manual) {
      target = std::clamp<uint8_t>(manualPct, 5, 100);
    } else {
      const float normalized = std::clamp<float>(dashDimmerPct / 100.0f, 0.0f, 1.0f);
      target = static_cast<uint8_t>(kMinAutoPercent + (100 - kMinAutoPercent) * normalized);
    }
  }

  if (target != currentPct_) {
    writeDuty(target);
  }
  return currentPct_;
}

void BacklightDriver::writeDuty(uint8_t percent) {
  currentPct_ = std::min<uint8_t>(percent, 100);
  const uint32_t maxDuty = (1UL << config::kBacklightPwmResolutionBits) - 1U;
  // Gamma 2.2 gives perceptual linearity at low night dimming levels.
  const float gamma = std::pow(currentPct_ / 100.0f, 2.2f);
  const uint32_t duty = (currentPct_ == 0) ? 0U : std::max<uint32_t>(1U, static_cast<uint32_t>(gamma * maxDuty));

#if defined(ESP_ARDUINO_VERSION_MAJOR) && ESP_ARDUINO_VERSION_MAJOR >= 3
  ledcWrite(pins::kLcdBacklightPwm, duty);
#else
  ledcWrite(kLedcChannel, duty);
#endif
}

}  // namespace openmfa::hal
