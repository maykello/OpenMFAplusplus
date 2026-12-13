#include "StalkInput.h"

#include <algorithm>

#include "config/AppConfig.h"

namespace openmfa::hal {

StalkGesture StalkInput::update(uint32_t nowMs, bool upPressed, bool downPressed, bool resetPressed) {
  const StalkButton sampled = resolveActiveButton(upPressed, downPressed, resetPressed);
  if (sampled != rawButton_) {
    rawButton_ = sampled;
    lastRawChangeMs_ = nowMs;
  }

  if (nowMs - lastRawChangeMs_ < config::kStalkDebounceMs) {
    return StalkGesture::None;
  }

  if (rawButton_ != stableButton_) {
    const StalkButton previous = stableButton_;
    stableButton_ = rawButton_;

    if (stableButton_ != StalkButton::None) {
      pressStartMs_ = nowMs;
      longFired_ = false;
      return StalkGesture::None;
    }

    if (previous != StalkButton::None && !longFired_) {
      return shortGestureFor(previous);
    }
    longFired_ = false;
    return StalkGesture::None;
  }

  if (stableButton_ != StalkButton::None && !longFired_) {
    if (nowMs - pressStartMs_ >= longThresholdMs(stableButton_)) {
      longFired_ = true;
      return longGestureFor(stableButton_);
    }
  }

  return StalkGesture::None;
}

StalkHoldProgress StalkInput::holdProgress(uint32_t nowMs) const {
  StalkHoldProgress progress{};
  if (stableButton_ == StalkButton::None || longFired_) {
    return progress;
  }
  const uint32_t threshold = longThresholdMs(stableButton_);
  const uint32_t heldMs = nowMs - pressStartMs_;
  if (heldMs < 80) {
    return progress;
  }
  progress.button = stableButton_;
  progress.percent = static_cast<uint8_t>(std::min<uint32_t>(100, (heldMs * 100U) / threshold));
  return progress;
}

StalkButton StalkInput::resolveActiveButton(bool up, bool down, bool reset) {
  if (reset) {
    return StalkButton::Reset;
  }
  if (up) {
    return StalkButton::Up;
  }
  if (down) {
    return StalkButton::Down;
  }
  return StalkButton::None;
}

uint32_t StalkInput::longThresholdMs(StalkButton button) {
  return (button == StalkButton::Reset) ? config::kStalkLongResetMs : config::kStalkLongNavMs;
}

StalkGesture StalkInput::shortGestureFor(StalkButton button) {
  switch (button) {
    case StalkButton::Up:
      return StalkGesture::UpShort;
    case StalkButton::Down:
      return StalkGesture::DownShort;
    case StalkButton::Reset:
      return StalkGesture::ResetShort;
    case StalkButton::None:
    default:
      return StalkGesture::None;
  }
}

StalkGesture StalkInput::longGestureFor(StalkButton button) {
  switch (button) {
    case StalkButton::Up:
      return StalkGesture::UpLong;
    case StalkButton::Down:
      return StalkGesture::DownLong;
    case StalkButton::Reset:
      return StalkGesture::ResetLong;
    case StalkButton::None:
    default:
      return StalkGesture::None;
  }
}

}  // namespace openmfa::hal
