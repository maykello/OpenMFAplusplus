#pragma once

#include <array>
#include <cstdint>

namespace openmfa::config {

#ifndef OPENMFA_SIMULATOR_DEFAULT
#define OPENMFA_SIMULATOR_DEFAULT 1
#endif

static constexpr bool kSimulatorDefaultEnabled = (OPENMFA_SIMULATOR_DEFAULT != 0);

// Replace with the STA MAC address of the Unlinkplusplus ESP32-S3 unit.
static constexpr std::array<uint8_t, 6> kUnlinkHostMac = {0xAA, 0xBB, 0xCC, 0xDD, 0xEE, 0x02};
static constexpr uint8_t kEspNowChannel = 1;
static constexpr uint32_t kEspNowLinkTimeoutMs = 4500;

static constexpr uint32_t kI2cClockHz = 400000;
static constexpr uint32_t kGpsBaud = 9600;
static constexpr uint32_t kBacklightPwmFreqHz = 5000;
static constexpr uint8_t kBacklightPwmResolutionBits = 10;

static constexpr uint32_t kStalkDebounceMs = 30;
static constexpr uint32_t kStalkLongNavMs = 450;
static constexpr uint32_t kStalkLongResetMs = 900;

static constexpr uint32_t kLedDebounceMs = 120;
static constexpr uint32_t kPowerOffGraceMs = 1500;
static constexpr uint32_t kCanWakeIdleTimeoutMs = 15000;
static constexpr uint32_t kMfa1AutoResetOffSec = 2 * 3600;

static constexpr uint32_t kCriticalAlertMuteMs = 15000;
static constexpr uint32_t kVacuumGuardStartDelayMs = 4000;
static constexpr uint16_t kVacuumGuardMinRpm = 500;

// Divider constants matching KiCad Rev v0.3: VBAT 47k/10k, VAC 10k/20k.
static constexpr float kVbatDividerRatio = (47.0f + 10.0f) / 10.0f;
static constexpr float kVacDividerRatio = (10.0f + 20.0f) / 20.0f;
static constexpr float kVacSensorMinVolt = 0.5f;
static constexpr float kVacSensorMaxVolt = 4.5f;
static constexpr float kVacSensorMinBar = -1.0f;
static constexpr float kVacSensorMaxBar = 0.0f;

static constexpr float kFuelTankCapacityLiters = 62.0f;
static constexpr float kIceWarningOnC = 4.0f;
static constexpr float kIceWarningOffC = 5.5f;

static constexpr const char* kOtaApSsid = "OpenMFA-Service";
static constexpr const char* kOtaApPass = "openmfa1234";

static constexpr uint32_t kIoTaskStackBytes = 8192;
static constexpr uint32_t kLogicTaskStackBytes = 8192;
static constexpr uint8_t kIoTaskPriority = 3;
static constexpr uint8_t kLogicTaskPriority = 2;

}  // namespace openmfa::config
