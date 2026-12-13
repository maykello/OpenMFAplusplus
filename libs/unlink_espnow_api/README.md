# unlink_espnow_api

Współdzielona biblioteka ESP-NOW łącząca **OpenMFA++** (`UnlinkClient`) oraz **Unlinkplusplus** (`UnlinkHost` — emulator Sony Unilink) na `ESP32-S3`.

## Założenia
- Stałe pakiety binarne z `CRC-8` i wersjonowaniem (`<= 250 B` — kompatybilne z ESP-NOW v1 i v2).
- Łączenie po statycznym adresie MAC partnera na wspólnym kanale Wi-Fi (zero discovery).
- Przeglądanie 14 folderów i okien po 7 utworów bez przerywania aktualnie grającej piosenki.

## Podpięcie w PlatformIO (`Unlinkplusplus` i `OpenMFAplusplus`)

```ini
lib_extra_dirs = ../OpenMFAplusplus/libs
```
albo:
```ini
lib_deps =
  symlink://../OpenMFAplusplus/libs/unlink_espnow_api
```

## Przykład po stronie `Unlinkplusplus` (`UnlinkHost`)

```cpp
#include <UnlinkHost.h>

class SonyUnilinkAdapter : public unlink_api::IUnlinkHostAdapter {
  void fillPlaybackStatus(unlink_api::PlaybackStatusPayload& out) override { /* ... */ }
  uint8_t folderCount() const override { return 14; }
  bool fillFolderEntry(uint8_t folderIdx, unlink_api::FolderEntry& out) override { /* ... */ }
  uint8_t trackCount(uint8_t folderIdx) const override { /* ... */ }
  bool fillTrackEntry(uint8_t folderIdx, uint8_t trackIdx, unlink_api::TrackEntry& out) override { /* ... */ }
  unlink_api::AckResult onPlayTrack(uint8_t folderIdx, uint8_t trackIdx) override { /* ... */ }
  unlink_api::AckResult onNextTrack() override { /* ... */ }
  unlink_api::AckResult onPrevTrack() override { /* ... */ }
  unlink_api::AckResult onNextFolder() override { /* ... */ }
  unlink_api::AckResult onPrevFolder() override { /* ... */ }
  unlink_api::AckResult onRestartTrack() override { /* ... */ }
  unlink_api::AckResult onTogglePlayPause() override { /* ... */ }
};

unlink_api::UnlinkHost host;
SonyUnilinkAdapter adapter;

void setup() {
  unlink_api::TransportConfig cfg{};
  cfg.peerMac = {0xAA, 0xBB, 0xCC, 0xDD, 0xEE, 0x01};  // MAC OpenMFA++
  cfg.wifiChannel = 1;
  host.begin(cfg, adapter);
}

void loop() {
  host.tick(millis());
}
```
