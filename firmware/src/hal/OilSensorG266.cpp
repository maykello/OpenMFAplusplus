#include "OilSensorG266.h"

#include <Arduino.h>
#include <algorithm>
#include <esp_timer.h>

#include "config/HardwarePins.h"

namespace openmfa::hal {

namespace {
// Hella TOG (VW G266) sends 3-pulse bursts every ~1s:
// T1 high = temperature (~1.0..15.0 ms), T2 low = sync (~4..10 ms), T3 high = level (~1.0..20.0 ms).
constexpr uint32_t kSyncGapUs = 50000;
constexpr uint32_t kMinPulseUs = 500;
constexpr uint32_t kMaxPulseUs = 30000;
constexpr uint32_t kSignalTimeoutMs = 4000;
}  // namespace

OilSensorG266* OilSensorG266::instance_ = nullptr;

void OilSensorG266::begin() {
  instance_ = this;
  pinMode(pins::kOilG266Pwm, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(pins::kOilG266Pwm), onEdgeInterrupt, CHANGE);
}

OilSensorReading OilSensorG266::poll(uint32_t nowMs) {
  if (frameReady_) {
    noInterrupts();
    const uint32_t t1Us = t1HighUs_;
    const uint32_t t3Us = t3HighUs_;
    frameReady_ = false;
    interrupts();

    if (t1Us >= kMinPulseUs && t1Us <= kMaxPulseUs && t3Us >= kMinPulseUs && t3Us <= kMaxPulseUs) {
      const float t1Ms = t1Us / 1000.0f;
      const float t3Ms = t3Us / 1000.0f;
      // Hella TOG linear conversion: T[C] = 18.0 * t1[ms] - 60.0; Level[mm] scaled from t3[ms].
      lastReading_.temperatureC = std::clamp(18.0f * t1Ms - 60.0f, -40.0f, 170.0f);
      lastReading_.levelMm = std::clamp(t3Ms * 5.0f, 0.0f, 100.0f);
      lastReading_.valid = true;
      lastValidMs_ = nowMs;
    }
  }

  if (lastReading_.valid && (nowMs - lastValidMs_) > kSignalTimeoutMs) {
    lastReading_.valid = false;
  }
  return lastReading_;
}

void IRAM_ATTR OilSensorG266::onEdgeInterrupt() {
  if (!instance_) {
    return;
  }

  const int64_t nowUs = esp_timer_get_time();
  const int level = digitalRead(pins::kOilG266Pwm);
  const int64_t deltaUs = nowUs - instance_->lastEdgeUs_;
  instance_->lastEdgeUs_ = nowUs;

  if (deltaUs < 0) {
    instance_->pulsePhase_ = 0;
    return;
  }

  if (level == HIGH && deltaUs > kSyncGapUs) {
    instance_->pulsePhase_ = 1;
    return;
  }

  const uint32_t widthUs = static_cast<uint32_t>(deltaUs);
  if (instance_->pulsePhase_ == 1 && level == LOW) {
    instance_->t1HighUs_ = widthUs;
    instance_->pulsePhase_ = 2;
  } else if (instance_->pulsePhase_ == 2 && level == HIGH) {
    instance_->t2LowUs_ = widthUs;
    instance_->pulsePhase_ = 3;
  } else if (instance_->pulsePhase_ == 3 && level == LOW) {
    instance_->t3HighUs_ = widthUs;
    instance_->pulsePhase_ = 0;
    instance_->frameReady_ = true;
  } else {
    instance_->pulsePhase_ = 0;
  }
}

}  // namespace openmfa::hal
