#include <Arduino.h>

#include "app/BackendApp.h"
#include "app/DebugConsole.h"

namespace {
openmfa::BackendApp gBackend;
openmfa::DebugConsole gConsole(gBackend.facade());
}  // namespace

void setup() {
  Serial.begin(115200);
  delay(250);

  gBackend.begin();
  gBackend.startTasks();
  gConsole.begin();
}

void loop() {
  gConsole.poll(millis());
  delay(10);
}
