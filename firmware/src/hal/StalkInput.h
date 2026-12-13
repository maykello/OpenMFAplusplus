#pragma once

#include <cstdint>

#include "core/Events.h"

namespace openmfa::hal {

class StalkInput {
 public:
  StalkGesture update(uint32_t nowMs, bool upPressed, bool downPressed, bool resetPressed);
  StalkHoldProgress holdProgress(uint32_t nowMs) const;

 private:
  static StalkButton resolveActiveButton(bool up, bool down, bool reset);
  static uint32_t longThresholdMs(StalkButton button);
  static StalkGesture shortGestureFor(StalkButton button);
  static StalkGesture longGestureFor(StalkButton button);

  StalkButton rawButton_ = StalkButton::None;
  StalkButton stableButton_ = StalkButton::None;
  uint32_t lastRawChangeMs_ = 0;
  uint32_t pressStartMs_ = 0;
  bool longFired_ = false;
};

}  // namespace openmfa::hal
