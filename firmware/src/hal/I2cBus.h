#pragma once

#include <cstddef>
#include <cstdint>

#include <freertos/FreeRTOS.h>
#include <freertos/semphr.h>

namespace openmfa::hal {

class I2cBus {
 public:
  I2cBus();
  ~I2cBus();

  bool begin(uint8_t sdaPin, uint8_t sclPin, uint32_t freqHz);
  bool probe(uint8_t address);
  bool writeRegister(uint8_t address, uint8_t reg, uint8_t value);
  bool writeBytes(uint8_t address, const uint8_t* data, size_t len);
  bool readRegisters(uint8_t address, uint8_t startReg, uint8_t* buffer, size_t len);

 private:
  SemaphoreHandle_t mutex_ = nullptr;
  bool initialized_ = false;
};

}  // namespace openmfa::hal
