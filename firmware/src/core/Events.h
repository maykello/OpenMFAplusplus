#pragma once

#include <cstdint>

namespace openmfa {

enum class StalkButton : uint8_t {
  None = 0,
  Up = 1,
  Down = 2,
  Reset = 3,
};

enum class StalkGesture : uint8_t {
  None = 0,
  UpShort,
  DownShort,
  ResetShort,
  UpLong,
  DownLong,
  ResetLong,
};

struct StalkHoldProgress {
  StalkButton button = StalkButton::None;
  uint8_t percent = 0;
};

}  // namespace openmfa
