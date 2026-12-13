#pragma once

#include <WebServer.h>
#include <memory>

#include "hal/StorageSd.h"

namespace openmfa::services {

class OtaService {
 public:
  void begin(hal::StorageSd& sd);
  bool startAccessPoint();
  void stopAccessPoint();
  void tick();

  bool isActive() const { return active_; }

 private:
  void registerRoutes();

  hal::StorageSd* sd_ = nullptr;
  std::unique_ptr<WebServer> server_;
  bool active_ = false;
  bool rebootPending_ = false;
  uint32_t rebootAtMs_ = 0;
};

}  // namespace openmfa::services
