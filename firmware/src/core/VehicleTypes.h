#pragma once

#include <array>
#include <cstdint>

#include <UnlinkProtocol.h>

namespace openmfa {

enum class ThemeId : uint8_t {
  OemPlus = 0,
  OeFallback = 1,
  ModernDark = 2,
  Sport = 3,
};

enum class Language : uint8_t {
  Pl = 0,
  En = 1,
};

enum class BodyType : uint8_t {
  Variant = 0,
  Sedan = 1,
};

enum class BrightnessMode : uint8_t {
  AutoKl58d = 0,
  Manual = 1,
};

enum class KlineMode : uint8_t {
  Auto = 0,
  PausedForVcds = 1,
};

enum class PowerState : uint8_t {
  Booting = 0,
  CanWakePreview = 1,
  IgnitionOn = 2,
  ShuttingDown = 3,
};

enum class AudioBrowserView : uint8_t {
  Tracks = 0,
  Folders = 1,
};

enum class RaceMode : uint8_t {
  ZeroTo100 = 0,
  EightyTo120 = 1,
};

enum class RaceRunState : uint8_t {
  Idle = 0,
  Armed = 1,
  Running = 2,
  Finished = 3,
};

enum class RoadCameraType : uint8_t {
  SpeedCamera = 0,
  RedLight = 1,
};

enum class AlertSeverity : uint8_t {
  None = 0,
  Warning = 1,
  Critical = 2,
};

enum class AlertCode : uint8_t {
  None = 0,
  BrakeServoVacuumLow,
  OilPressureCritical,
  CoolantCritical,
  BrakeSystemFault,
  OilLevelLow,
  WasherFluidLow,
  BrakePadsWorn,
  FuelReserveLow,
  IceRisk,
};

struct DoorStatus {
  bool frontLeft = false;
  bool frontRight = false;
  bool rearLeft = false;
  bool rearRight = false;
  bool trunk = false;
  bool hood = false;

  bool anyOpen() const {
    return frontLeft || frontRight || rearLeft || rearRight || trunk || hood;
  }
};

struct FaultFlags {
  bool oilPressure = false;
  bool coolantCrit = false;
  bool brakeFluid = false;
  bool brakeServoVacuum = false;
  bool oilLevel = false;
  bool washerFluid = false;
  bool brakePads = false;
  bool fuelReserve = false;
  bool iceWarning = false;
};

struct ClusterLamps {
  bool cruiseActive = false;
  bool glowPlugs = false;
  bool checkEngine = false;
  bool absFault = false;
  bool espFault = false;
  bool airbagFault = false;
  bool handbrake = false;
};

struct TelemetryData {
  bool kl15On = false;
  bool stykSOn = false;
  bool canDriveAlive = false;
  bool canComfortAlive = false;
  bool oilSensorValid = false;

  float speedRawKmh = 0.0f;
  float speedKmh = 0.0f;
  uint16_t rpm = 0;
  float coolantC = 0.0f;
  float oilTempC = 0.0f;
  float oilLevelMm = 0.0f;
  float fuelPercent = 0.0f;
  float extTempC = 0.0f;
  uint8_t dashDimmerPct = 80;
  float throttlePct = 0.0f;
  float vacuumBar = 0.0f;
  float batteryVolt = 12.6f;
  uint32_t fuelCounterUl = 0;
  bool fuelCounterValid = false;
  uint32_t odometerKm = 0;
  uint8_t cruiseSetKmh = 0;
};

struct MfaMemoryData {
  float distanceKm = 0.0f;
  float fuelUsedLiters = 0.0f;
  uint32_t driveTimeSec = 0;
  float avgLPer100 = 0.0f;
  float avgSpeedKmh = 0.0f;
};

struct MfaComputedData {
  float instLPer100 = 0.0f;
  float instLPerHour = 0.0f;
  bool instInLPerHour = true;
  uint16_t rangeKm = 0;
  uint8_t activeMemory = 1;
  MfaMemoryData mfa1{};
  MfaMemoryData mfa2{};
};

struct PeakValues {
  float maxCoolantC = 0.0f;
  float maxOilC = 0.0f;
  float maxBoostBar = 0.0f;
  float worstVacuumBar = -1.0f;
  float minBatteryVolt = 16.0f;
};

struct VacuumScopeBuffer {
  static constexpr size_t kCapacity = 64;
  std::array<float, kCapacity> samples{};
  uint8_t head = 0;
  uint8_t count = 0;

  void push(float bar) {
    samples[head] = bar;
    head = static_cast<uint8_t>((head + 1) % kCapacity);
    if (count < kCapacity) {
      ++count;
    }
  }
};

struct GpsData {
  bool hasFix = false;
  uint8_t satellites = 0;
  double latitude = 0.0;
  double longitude = 0.0;
  float speedKmh = 0.0f;
  float headingDeg = 0.0f;
  uint32_t lastFixMs = 0;
};

struct OppZoneState {
  bool active = false;
  uint32_t oppId = 0;
  uint8_t limitKmh = 0;
  float totalDistM = 0.0f;
  float traveledM = 0.0f;
  float remainingDistM = 0.0f;
  float elapsedSec = 0.0f;
  float averageSpeedKmh = 0.0f;
};

struct PointCameraAlert {
  RoadCameraType type = RoadCameraType::SpeedCamera;
  uint8_t limitKmh = 0;
  float distanceM = 0.0f;
};

struct RoadGuardData {
  static constexpr size_t kMaxPointAlerts = 4;
  bool sdReady = false;
  uint8_t speedLimitKmh = 0;
  bool speedLimitValid = false;
  OppZoneState activeOpp{};
  uint8_t pointAlertCount = 0;
  std::array<PointCameraAlert, kMaxPointAlerts> pointAlerts{};
};

struct AudioFolderItem {
  uint8_t folderIdx = 0;
  uint8_t trackCount = 0;
  char name[unlink_api::kFolderNameMaxLen] = {};
};

struct AudioTrackItem {
  uint8_t trackIdx = 0;
  uint16_t durationSec = 0;
  char name[unlink_api::kTrackNameMaxLen] = {};
};

struct AudioData {
  bool linkConnected = false;
  unlink_api::PlaybackState playbackState = unlink_api::PlaybackState::Stopped;
  AudioBrowserView browserView = AudioBrowserView::Tracks;

  uint8_t folderCount = 0;
  uint8_t playingFolderIdx = 0;
  uint8_t playingTrackIdx = 0;
  uint16_t elapsedSec = 0;
  uint16_t totalSec = 0;
  char playingFolderName[unlink_api::kFolderNameMaxLen] = {};
  char playingTrackName[unlink_api::kTrackNameMaxLen] = {};

  uint8_t browsedFolderIdx = 0;
  uint8_t previewFolderIdx = 0;
  uint8_t previewTrackIdx = 0;
  uint8_t browsedFolderTrackCount = 0;
  uint8_t windowStartIdx = 0;
  uint8_t windowCount = 0;

  std::array<AudioFolderItem, unlink_api::kMaxFolders> folders{};
  std::array<AudioTrackItem, unlink_api::kVisibleWindowSize> trackWindow{};
};

struct DtcCodeEntry {
  uint16_t code = 0;
  uint8_t statusByte = 0;
};

struct DtcModuleResult {
  static constexpr size_t kMaxCodesPerModule = 12;
  uint8_t address = 0;
  bool scanned = false;
  bool reachable = false;
  uint8_t codeCount = 0;
  std::array<DtcCodeEntry, kMaxCodesPerModule> codes{};
};

struct DiagnosticsData {
  static constexpr size_t kModuleCount = 5;
  bool klineActive = false;
  bool klinePausedForVcds = false;
  bool vcdsTrafficDetected = false;
  bool liveDataValid = false;

  float boostSpecBar = 0.0f;
  float boostActualBar = 0.0f;
  float n75DutyPct = 0.0f;
  std::array<float, 4> injCorrectionMg{};
  std::array<int8_t, 4> injBip{};
  float synchroAngleDeg = 0.0f;
  float mafSpecMg = 0.0f;
  float mafActualMg = 0.0f;
  float egrDutyPct = 0.0f;
  float fuelTempC = 0.0f;
  float intakeTempC = 0.0f;

  std::array<DtcModuleResult, kModuleCount> dtcModules{};
};

struct RaceRecord {
  RaceMode mode = RaceMode::ZeroTo100;
  uint32_t elapsedMs = 0;
  uint32_t epochSec = 0;
};

struct RaceData {
  static constexpr size_t kHistoryCapacity = 10;
  RaceMode mode = RaceMode::ZeroTo100;
  RaceRunState state = RaceRunState::Idle;
  uint32_t currentElapsedMs = 0;
  uint32_t best0To100Ms = 0;
  uint32_t best80To120Ms = 0;
  uint8_t historyCount = 0;
  std::array<RaceRecord, kHistoryCapacity> history{};
};

struct AlertState {
  AlertCode activeOverlay = AlertCode::None;
  AlertSeverity activeSeverity = AlertSeverity::None;
  bool criticalMuted = false;
  uint32_t criticalMutedRemainingMs = 0;
  uint16_t activeIconMask = 0;
};

struct UserSettings {
  ThemeId theme = ThemeId::OemPlus;
  Language language = Language::Pl;
  BodyType bodyType = BodyType::Variant;
  BrightnessMode brightnessMode = BrightnessMode::AutoKl58d;
  uint8_t manualBrightnessPct = 80;
  int8_t colorTempStep = 0;
  float vacuumAlarmBar = -0.45f;
  int8_t speedCalibPct = 0;
  KlineMode klineMode = KlineMode::Auto;
  bool simulatorMode = false;
};

struct SystemHealth {
  PowerState powerState = PowerState::Booting;
  bool otaServiceActive = false;
  bool i2cMcp23017Ok = false;
  bool i2cAds1115Ok = false;
  bool i2cDs3231Ok = false;
  bool canDriveOk = false;
  bool canComfortOk = false;
  bool sdCardOk = false;
  uint32_t rtcEpochSec = 0;
  uint32_t uptimeMs = 0;
  uint8_t backlightPct = 0;
  uint8_t activeHoldPercent = 0;
};

struct VehicleSnapshot {
  TelemetryData telemetry{};
  DoorStatus doors{};
  FaultFlags faults{};
  ClusterLamps lamps{};
  MfaComputedData mfa{};
  PeakValues peaks{};
  VacuumScopeBuffer vacuumScope{};
  GpsData gps{};
  RoadGuardData road{};
  AudioData audio{};
  DiagnosticsData diag{};
  RaceData race{};
  AlertState alerts{};
  UserSettings settings{};
  SystemHealth system{};
};

}  // namespace openmfa
