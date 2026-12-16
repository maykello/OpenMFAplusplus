#pragma once

#include <cstdint>

namespace openmfa::pins {

static constexpr uint8_t kPowerHold = 1;
static constexpr uint8_t kOilG266Pwm = 2;
static constexpr uint8_t kVbatAdc = 3;  // ADC1_CH2: VBAT_ADC via 47k/10k divider + 100nF

static constexpr uint8_t kGpsTx = 4;
static constexpr uint8_t kGpsRx = 47;

static constexpr uint8_t kLcdDc = 5;
static constexpr uint8_t kLcdCs = 6;
static constexpr uint8_t kLcdSck = 7;
static constexpr uint8_t kLcdMosi = 15;
static constexpr uint8_t kLcdBacklightPwm = 16;
static constexpr uint8_t kLcdRst = 48;

static constexpr uint8_t kI2cSda = 8;
static constexpr uint8_t kI2cScl = 18;
static constexpr uint8_t kMcp23017Int = 17;

static constexpr uint8_t kCanComfortCs = 9;
static constexpr uint8_t kCanDriveCs = 10;
static constexpr uint8_t kCanMosi = 11;
static constexpr uint8_t kCanSck = 12;
static constexpr uint8_t kCanMiso = 13;
static constexpr uint8_t kCanDriveInt = 14;
static constexpr uint8_t kCanComfortInt = 21;

static constexpr uint8_t kSdD0 = 38;
static constexpr uint8_t kSdClk = 39;
static constexpr uint8_t kSdCmd = 40;

static constexpr uint8_t kKlineTx = 41;
static constexpr uint8_t kKlineRx = 42;

static constexpr uint8_t kAddrMcp23017 = 0x20;
static constexpr uint8_t kAddrAds1115 = 0x48;
static constexpr uint8_t kAddrDs3231 = 0x68;

namespace mcp_port_a {
static constexpr uint8_t kLedCoolant = 0;
static constexpr uint8_t kLedBrakePad = 1;
static constexpr uint8_t kLedFuelReserve = 2;
static constexpr uint8_t kLedWasher = 3;
static constexpr uint8_t kLedOilRed = 4;
static constexpr uint8_t kLedOilYellow = 5;
static constexpr uint8_t kLedAux1 = 6;
static constexpr uint8_t kLedAux2 = 7;
}  // namespace mcp_port_a

namespace mcp_port_b {
static constexpr uint8_t kStalkUp = 0;
static constexpr uint8_t kStalkDown = 1;
static constexpr uint8_t kStalkReset = 2;
static constexpr uint8_t kKl15Sense = 3;
static constexpr uint8_t kStykSSense = 4;
}  // namespace mcp_port_b

}  // namespace openmfa::pins
