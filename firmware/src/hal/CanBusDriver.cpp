#include "CanBusDriver.h"

#include <Arduino.h>
#include <cstring>

#include "config/HardwarePins.h"

namespace openmfa::hal {

namespace {
constexpr uint32_t kBusAliveTimeoutMs = 1500;
constexpr uint32_t kSpiClockHz = 4000000;
}  // namespace

volatile bool CanBusDriver::driveIrqFlag_ = false;
volatile bool CanBusDriver::comfortIrqFlag_ = false;

CanBusDriver::CanBusDriver()
    : spi_(HSPI),
      driveCan_(pins::kCanDriveCs, kSpiClockHz, &spi_),
      comfortCan_(pins::kCanComfortCs, kSpiClockHz, &spi_) {}

bool CanBusDriver::begin(CanFrameCallback onFrame) {
  onFrame_ = std::move(onFrame);

  pinMode(pins::kCanDriveInt, INPUT_PULLUP);
  pinMode(pins::kCanComfortInt, INPUT_PULLUP);
  spi_.begin(pins::kCanSck, pins::kCanMiso, pins::kCanMosi);

  driveReady_ = initController(driveCan_, CAN_500KBPS);
  comfortReady_ = initController(comfortCan_, CAN_100KBPS);

  if (driveReady_) {
    attachInterrupt(digitalPinToInterrupt(pins::kCanDriveInt), onDriveInterrupt, FALLING);
  }
  if (comfortReady_) {
    attachInterrupt(digitalPinToInterrupt(pins::kCanComfortInt), onComfortInterrupt, FALLING);
  }

  return driveReady_ || comfortReady_;
}

void CanBusDriver::poll(uint32_t nowMs) {
  if (driveReady_ && (driveIrqFlag_ || digitalRead(pins::kCanDriveInt) == LOW)) {
    driveIrqFlag_ = false;
    drainController(driveCan_, CanBusId::Drivetrain500k, nowMs);
  }

  if (comfortReady_ && (comfortIrqFlag_ || digitalRead(pins::kCanComfortInt) == LOW)) {
    comfortIrqFlag_ = false;
    drainController(comfortCan_, CanBusId::Comfort100k, nowMs);
  }
}

bool CanBusDriver::isDriveAlive(uint32_t nowMs) const {
  return driveReady_ && lastDriveRxMs_ != 0 && (nowMs - lastDriveRxMs_) <= kBusAliveTimeoutMs;
}

bool CanBusDriver::isComfortAlive(uint32_t nowMs) const {
  return comfortReady_ && lastComfortRxMs_ != 0 && (nowMs - lastComfortRxMs_) <= kBusAliveTimeoutMs;
}

bool CanBusDriver::initController(MCP2515& controller, CAN_SPEED speed) {
  if (controller.reset() != MCP2515::ERROR_OK) {
    return false;
  }
  if (controller.setBitrate(speed, MCP_8MHZ) != MCP2515::ERROR_OK) {
    return false;
  }
  // Hardware TXD is also pulled high; enforce listen-only in silicon as well.
  return controller.setListenOnlyMode() == MCP2515::ERROR_OK;
}

void CanBusDriver::drainController(MCP2515& controller, CanBusId busId, uint32_t nowMs) {
  struct can_frame msg {};
  while (controller.readMessage(&msg) == MCP2515::ERROR_OK) {
    RawCanFrame frame{};
    frame.bus = busId;
    frame.id = (msg.can_id & CAN_EFF_FLAG) ? (msg.can_id & CAN_EFF_MASK) : (msg.can_id & CAN_SFF_MASK);
    frame.dlc = (msg.can_dlc > 8) ? 8 : msg.can_dlc;
    std::memcpy(frame.data, msg.data, frame.dlc);
    frame.timestampMs = nowMs;

    if (busId == CanBusId::Drivetrain500k) {
      lastDriveRxMs_ = nowMs;
    } else {
      lastComfortRxMs_ = nowMs;
    }

    if (onFrame_) {
      onFrame_(frame);
    }
  }

  const uint8_t eflg = controller.getErrorFlags();
  if (eflg & (MCP2515::EFLG_RX0OVR | MCP2515::EFLG_RX1OVR)) {
    controller.clearRXnOVRFlags();
  }
}

void IRAM_ATTR CanBusDriver::onDriveInterrupt() {
  driveIrqFlag_ = true;
}

void IRAM_ATTR CanBusDriver::onComfortInterrupt() {
  comfortIrqFlag_ = true;
}

}  // namespace openmfa::hal
