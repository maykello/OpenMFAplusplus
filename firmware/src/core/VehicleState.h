#pragma once

#include <functional>

#include <freertos/FreeRTOS.h>
#include <freertos/semphr.h>

#include "VehicleTypes.h"

namespace openmfa {

class VehicleState {
 public:
  VehicleState();
  ~VehicleState();

  VehicleState(const VehicleState&) = delete;
  VehicleState& operator=(const VehicleState&) = delete;

  VehicleSnapshot snapshot() const;

  void mutate(const std::function<void(VehicleSnapshot&)>& fn);

 private:
  mutable SemaphoreHandle_t mutex_ = nullptr;
  VehicleSnapshot state_{};
};

}  // namespace openmfa
