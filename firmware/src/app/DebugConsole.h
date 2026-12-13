#pragma once

#include <cstddef>
#include <cstdint>

#include "BackendFacade.h"

namespace openmfa {

class DebugConsole {
 public:
  explicit DebugConsole(BackendFacade& backend);
  void begin();
  void poll(uint32_t nowMs);

 private:
  void executeLine(const char* line);
  void printHelp();
  void printStatus();
  void printMfa();
  void printAudio();
  void printDiag();
  void printRoad();
  void printLocalMac();

  BackendFacade& backend_;
  char lineBuf_[96] = {};
  size_t lineLen_ = 0;
  bool watchEnabled_ = false;
  uint32_t lastWatchMs_ = 0;
};

}  // namespace openmfa
