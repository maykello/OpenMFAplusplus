#pragma once

#include <cstdint>
#include <functional>

#include <SPI.h>
#include <esp_attr.h>
#include <mcp2515.h>

namespace openmfa::hal {

enum class CanBusId : uint8_t {
  Drivetrain500k = 0,
  Comfort100k = 1,
};

struct RawCanFrame {
  CanBusId bus = CanBusId::Drivetrain500k;
  uint32_t id = 0;
  uint8_t dlc = 0;
  uint8_t data[8] = {};
  uint32_t timestampMs = 0;
};

using CanFrameCallback = std::function<void(const RawCanFrame&)>;

class CanBusDriver {
 public:
  CanBusDriver();

  bool begin(CanFrameCallback onFrame);
  void poll(uint32_t nowMs);

  bool isDriveReady() const { return driveReady_; }
  bool isComfortReady() const { return comfortReady_; }
  bool isDriveAlive(uint32_t nowMs) const;
  bool isComfortAlive(uint32_t nowMs) const;

 private:
  bool initController(MCP2515& controller, CAN_SPEED speed);
  void drainController(MCP2515& controller, CanBusId busId, uint32_t nowMs);

  static void IRAM_ATTR onDriveInterrupt();
  static void IRAM_ATTR onComfortInterrupt();

  static volatile bool driveIrqFlag_;
  static volatile bool comfortIrqFlag_;

  SPIClass spi_;
  MCP2515 driveCan_;
  MCP2515 comfortCan_;
  CanFrameCallback onFrame_{};

  bool driveReady_ = false;
  bool comfortReady_ = false;
  uint32_t lastDriveRxMs_ = 0;
  uint32_t lastComfortRxMs_ = 0;
};

}  // namespace openmfa::hal
