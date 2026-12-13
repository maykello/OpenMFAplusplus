#include "VehicleState.h"

namespace openmfa {

VehicleState::VehicleState() : mutex_(xSemaphoreCreateMutex()) {}

VehicleState::~VehicleState() {
  if (mutex_) {
    vSemaphoreDelete(mutex_);
  }
}

VehicleSnapshot VehicleState::snapshot() const {
  VehicleSnapshot copy{};
  if (mutex_ && xSemaphoreTake(mutex_, portMAX_DELAY) == pdTRUE) {
    copy = state_;
    xSemaphoreGive(mutex_);
  }
  return copy;
}

void VehicleState::mutate(const std::function<void(VehicleSnapshot&)>& fn) {
  if (!fn) {
    return;
  }
  if (mutex_ && xSemaphoreTake(mutex_, portMAX_DELAY) == pdTRUE) {
    fn(state_);
    xSemaphoreGive(mutex_);
  }
}

}  // namespace openmfa
