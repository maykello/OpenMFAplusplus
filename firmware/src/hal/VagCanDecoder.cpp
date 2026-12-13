#include "VagCanDecoder.h"

#include <algorithm>

namespace openmfa::hal {

namespace {
// VAG PQ35/B5 FL Drivetrain IDs (500 kbps)
constexpr uint32_t kIdMotor1 = 0x280;
constexpr uint32_t kIdMotor2 = 0x288;
constexpr uint32_t kIdMotor5 = 0x480;
constexpr uint32_t kIdBremse1 = 0x1A0;
constexpr uint32_t kIdKombi1 = 0x320;
constexpr uint32_t kIdKombi2 = 0x420;
constexpr uint32_t kIdKombi3 = 0x520;
constexpr uint32_t kIdAirbag1 = 0x050;

// VAG B5 FL Comfort IDs (100 kbps, 1C0 959 799 / 3B0 920)
constexpr uint32_t kIdComfortDoors = 0x291;
constexpr uint32_t kIdComfortDimmer = 0x635;
constexpr uint32_t kIdComfortTemp = 0x527;
}  // namespace

void VagCanDecoder::decode(const RawCanFrame& frame, VehicleSnapshot& state) {
  if (frame.bus == CanBusId::Drivetrain500k) {
    decodeDrivetrain(frame, state);
  } else {
    decodeComfort(frame, state);
  }
}

void VagCanDecoder::decodeDrivetrain(const RawCanFrame& frame, VehicleSnapshot& state) {
  const uint8_t* d = frame.data;

  switch (frame.id) {
    case kIdMotor1:
      if (frame.dlc >= 6) {
        const uint16_t rawRpm = static_cast<uint16_t>(d[2]) | (static_cast<uint16_t>(d[3]) << 8);
        state.telemetry.rpm = static_cast<uint16_t>(rawRpm / 4U);
        state.telemetry.throttlePct = std::clamp(d[5] * 0.4f, 0.0f, 100.0f);
      }
      break;

    case kIdMotor2:
      if (frame.dlc >= 5) {
        state.telemetry.coolantC = d[1] * 0.75f - 48.373f;
        state.lamps.cruiseActive = (d[2] & 0x40) != 0;
        state.telemetry.cruiseSetKmh = d[4];
      }
      break;

    case kIdMotor5:
      if (frame.dlc >= 4) {
        state.lamps.glowPlugs = (d[1] & 0x02) != 0;
        state.lamps.checkEngine = (d[1] & 0x20) != 0;
        // 15-bit rolling fuel consumption counter in microliters from EDC15P+.
        const uint16_t rawCounter =
            (static_cast<uint16_t>(d[2]) | (static_cast<uint16_t>(d[3]) << 8)) & 0x7FFFU;
        if (hasFuelCounterBaseline_) {
          const uint16_t delta = static_cast<uint16_t>((rawCounter - lastRawFuelCounter_) & 0x7FFFU);
          state.telemetry.fuelCounterUl += delta;
        }
        lastRawFuelCounter_ = rawCounter;
        hasFuelCounterBaseline_ = true;
        state.telemetry.fuelCounterValid = true;
      }
      break;

    case kIdBremse1:
      if (frame.dlc >= 4) {
        state.lamps.absFault = (d[0] & 0x02) != 0;
        state.lamps.espFault = (d[0] & 0x04) != 0;
        const uint16_t rawSpeed =
            (static_cast<uint16_t>(d[2]) | (static_cast<uint16_t>(d[3]) << 8)) >> 1;
        state.telemetry.speedRawKmh = rawSpeed * 0.01f;
      }
      break;

    case kIdKombi1:
      if (frame.dlc >= 4) {
        state.lamps.handbrake = (d[0] & 0x01) != 0;
        if (state.telemetry.speedRawKmh < 0.1f) {
          const uint16_t rawSpeed =
              static_cast<uint16_t>(d[2]) | (static_cast<uint16_t>(d[3] & 0x7F) << 8);
          state.telemetry.speedRawKmh = rawSpeed * 0.01f;
        }
      }
      break;

    case kIdKombi2:
      if (frame.dlc >= 4) {
        const uint8_t fuelLiters = d[3] & 0x7FU;
        state.telemetry.fuelPercent = std::clamp((fuelLiters / 62.0f) * 100.0f, 0.0f, 100.0f);
      }
      break;

    case kIdKombi3:
      if (frame.dlc >= 6) {
        state.telemetry.extTempC = (d[0] * 0.5f) - 50.0f;
        const uint32_t rawOdo = static_cast<uint32_t>(d[1]) |
                                (static_cast<uint32_t>(d[2]) << 8) |
                                (static_cast<uint32_t>(d[3] & 0x0F) << 16);
        if (rawOdo > 0) {
          state.telemetry.odometerKm = rawOdo;
        }
      }
      break;

    case kIdAirbag1:
      if (frame.dlc >= 1) {
        state.lamps.airbagFault = (d[0] & 0x01) != 0;
      }
      break;

    default:
      break;
  }
}

void VagCanDecoder::decodeComfort(const RawCanFrame& frame, VehicleSnapshot& state) {
  const uint8_t* d = frame.data;

  switch (frame.id) {
    case kIdComfortDoors:
      if (frame.dlc >= 1) {
        state.doors.frontLeft = (d[0] & 0x01) != 0;
        state.doors.frontRight = (d[0] & 0x02) != 0;
        state.doors.rearLeft = (d[0] & 0x04) != 0;
        state.doors.rearRight = (d[0] & 0x08) != 0;
        state.doors.trunk = (d[0] & 0x10) != 0;
        state.doors.hood = (d[0] & 0x20) != 0;
      }
      break;

    case kIdComfortDimmer:
      if (frame.dlc >= 1) {
        state.telemetry.dashDimmerPct = std::min<uint8_t>(d[0], 100);
      }
      break;

    case kIdComfortTemp:
      if (frame.dlc >= 2) {
        state.telemetry.extTempC = (d[1] * 0.5f) - 50.0f;
      }
      break;

    default:
      break;
  }
}

}  // namespace openmfa::hal
