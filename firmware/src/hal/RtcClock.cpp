#include "RtcClock.h"

#include <ctime>

#include "config/HardwarePins.h"

namespace openmfa::hal {

namespace {
constexpr uint8_t kRegSeconds = 0x00;
}  // namespace

bool RtcClock::begin(I2cBus& bus) {
  bus_ = &bus;
  present_ = bus_->probe(pins::kAddrDs3231);
  return present_;
}

bool RtcClock::readEpochSec(uint32_t& outEpochSec) {
  if (!present_ || !bus_) {
    return false;
  }
  uint8_t raw[7] = {};
  if (!bus_->readRegisters(pins::kAddrDs3231, kRegSeconds, raw, sizeof(raw))) {
    return false;
  }

  const uint8_t sec = bcdToDec(raw[0] & 0x7F);
  const uint8_t min = bcdToDec(raw[1] & 0x7F);
  const uint8_t hour = bcdToDec(raw[2] & 0x3F);
  const uint8_t day = bcdToDec(raw[4] & 0x3F);
  const uint8_t month = bcdToDec(raw[5] & 0x1F);
  const uint16_t year = static_cast<uint16_t>(2000U + bcdToDec(raw[6]));

  outEpochSec = dateTimeToEpoch(year, month, day, hour, min, sec);
  return true;
}

bool RtcClock::writeEpochSec(uint32_t epochSec) {
  if (!present_ || !bus_) {
    return false;
  }
  const time_t rawTime = static_cast<time_t>(epochSec);
  struct tm utc {};
  gmtime_r(&rawTime, &utc);

  const uint8_t payload[8] = {
      kRegSeconds,
      decToBcd(static_cast<uint8_t>(utc.tm_sec)),
      decToBcd(static_cast<uint8_t>(utc.tm_min)),
      decToBcd(static_cast<uint8_t>(utc.tm_hour)),
      static_cast<uint8_t>(utc.tm_wday + 1),
      decToBcd(static_cast<uint8_t>(utc.tm_mday)),
      decToBcd(static_cast<uint8_t>(utc.tm_mon + 1)),
      decToBcd(static_cast<uint8_t>((utc.tm_year + 1900) - 2000)),
  };
  return bus_->writeBytes(pins::kAddrDs3231, payload, sizeof(payload));
}

uint8_t RtcClock::bcdToDec(uint8_t bcd) {
  return static_cast<uint8_t>(((bcd >> 4) * 10U) + (bcd & 0x0F));
}

uint8_t RtcClock::decToBcd(uint8_t dec) {
  return static_cast<uint8_t>(((dec / 10U) << 4) | (dec % 10U));
}

uint32_t RtcClock::dateTimeToEpoch(uint16_t year, uint8_t month, uint8_t day,
                                   uint8_t hour, uint8_t minute, uint8_t second) {
  static constexpr uint16_t kDaysBeforeMonth[12] = {
      0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};
  if (year < 1970 || month < 1 || month > 12 || day < 1 || day > 31) {
    return 0;
  }
  uint32_t y = year - 1970U;
  uint32_t leapDays = (year - 1969U) / 4U - (year - 1901U) / 100U + (year - 1601U) / 400U;
  const bool isLeap = (year % 4U == 0U) && ((year % 100U != 0U) || (year % 400U == 0U));
  uint32_t days = y * 365U + leapDays + kDaysBeforeMonth[month - 1] + (day - 1U);
  if (isLeap && month > 2) {
    ++days;
  }
  return days * 86400UL + hour * 3600UL + minute * 60UL + second;
}

}  // namespace openmfa::hal
