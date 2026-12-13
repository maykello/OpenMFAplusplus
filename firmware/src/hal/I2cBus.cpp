#include "I2cBus.h"

#include <Wire.h>

namespace openmfa::hal {

I2cBus::I2cBus() : mutex_(xSemaphoreCreateMutex()) {}

I2cBus::~I2cBus() {
  if (mutex_) {
    vSemaphoreDelete(mutex_);
  }
}

bool I2cBus::begin(uint8_t sdaPin, uint8_t sclPin, uint32_t freqHz) {
  if (!mutex_) {
    return false;
  }
  xSemaphoreTake(mutex_, portMAX_DELAY);
  initialized_ = Wire.begin(sdaPin, sclPin, freqHz);
  xSemaphoreGive(mutex_);
  return initialized_;
}

bool I2cBus::probe(uint8_t address) {
  if (!initialized_) {
    return false;
  }
  xSemaphoreTake(mutex_, portMAX_DELAY);
  Wire.beginTransmission(address);
  const uint8_t err = Wire.endTransmission();
  xSemaphoreGive(mutex_);
  return err == 0;
}

bool I2cBus::writeRegister(uint8_t address, uint8_t reg, uint8_t value) {
  const uint8_t payload[2] = {reg, value};
  return writeBytes(address, payload, sizeof(payload));
}

bool I2cBus::writeBytes(uint8_t address, const uint8_t* data, size_t len) {
  if (!initialized_ || !data || len == 0) {
    return false;
  }
  xSemaphoreTake(mutex_, portMAX_DELAY);
  Wire.beginTransmission(address);
  const size_t written = Wire.write(data, len);
  const uint8_t err = Wire.endTransmission();
  xSemaphoreGive(mutex_);
  return (written == len) && (err == 0);
}

bool I2cBus::readRegisters(uint8_t address, uint8_t startReg, uint8_t* buffer, size_t len) {
  if (!initialized_ || !buffer || len == 0) {
    return false;
  }
  xSemaphoreTake(mutex_, portMAX_DELAY);
  Wire.beginTransmission(address);
  Wire.write(startReg);
  const uint8_t err = Wire.endTransmission(false);
  size_t readCount = 0;
  if (err == 0) {
    readCount = Wire.requestFrom(address, static_cast<uint8_t>(len));
    for (size_t i = 0; i < readCount && Wire.available(); ++i) {
      buffer[i] = static_cast<uint8_t>(Wire.read());
    }
  }
  xSemaphoreGive(mutex_);
  return (err == 0) && (readCount == len);
}

}  // namespace openmfa::hal
