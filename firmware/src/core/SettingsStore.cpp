#include "SettingsStore.h"

#include <Preferences.h>

#include "config/AppConfig.h"

namespace openmfa {

namespace {
constexpr const char* kNamespace = "openmfa";
constexpr const char* kKeySettings = "settings_v1";
constexpr const char* kKeyMfa = "mfa_v1";
constexpr const char* kKeyRace = "race_v1";
}  // namespace

bool SettingsStore::begin() {
  Preferences prefs;
  initialized_ = prefs.begin(kNamespace, false);
  prefs.end();
  return initialized_;
}

bool SettingsStore::loadSettings(UserSettings& out) {
  out = UserSettings{};
  out.simulatorMode = config::kSimulatorDefaultEnabled;

  Preferences prefs;
  if (!prefs.begin(kNamespace, true)) {
    return false;
  }
  const size_t len = prefs.getBytesLength(kKeySettings);
  bool ok = false;
  if (len == sizeof(UserSettings)) {
    ok = (prefs.getBytes(kKeySettings, &out, sizeof(UserSettings)) == sizeof(UserSettings));
  }
  prefs.end();
  return ok;
}

bool SettingsStore::saveSettings(const UserSettings& settings) {
  Preferences prefs;
  if (!prefs.begin(kNamespace, false)) {
    return false;
  }
  const bool ok = (prefs.putBytes(kKeySettings, &settings, sizeof(UserSettings)) == sizeof(UserSettings));
  prefs.end();
  return ok;
}

bool SettingsStore::loadMfa(MfaPersistencePayload& out) {
  out = MfaPersistencePayload{};

  Preferences prefs;
  if (!prefs.begin(kNamespace, true)) {
    return false;
  }
  const size_t len = prefs.getBytesLength(kKeyMfa);
  bool ok = false;
  if (len == sizeof(MfaPersistencePayload)) {
    ok = (prefs.getBytes(kKeyMfa, &out, sizeof(MfaPersistencePayload)) == sizeof(MfaPersistencePayload));
  }
  prefs.end();
  return ok;
}

bool SettingsStore::saveMfa(const MfaPersistencePayload& payload) {
  Preferences prefs;
  if (!prefs.begin(kNamespace, false)) {
    return false;
  }
  const bool ok = (prefs.putBytes(kKeyMfa, &payload, sizeof(MfaPersistencePayload)) == sizeof(MfaPersistencePayload));
  prefs.end();
  return ok;
}

bool SettingsStore::loadRace(RacePersistencePayload& out) {
  out = RacePersistencePayload{};

  Preferences prefs;
  if (!prefs.begin(kNamespace, true)) {
    return false;
  }
  const size_t len = prefs.getBytesLength(kKeyRace);
  bool ok = false;
  if (len == sizeof(RacePersistencePayload)) {
    ok = (prefs.getBytes(kKeyRace, &out, sizeof(RacePersistencePayload)) == sizeof(RacePersistencePayload));
  }
  prefs.end();
  return ok;
}

bool SettingsStore::saveRace(const RacePersistencePayload& payload) {
  Preferences prefs;
  if (!prefs.begin(kNamespace, false)) {
    return false;
  }
  const bool ok = (prefs.putBytes(kKeyRace, &payload, sizeof(RacePersistencePayload)) == sizeof(RacePersistencePayload));
  prefs.end();
  return ok;
}

}  // namespace openmfa
