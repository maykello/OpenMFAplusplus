#pragma once

#include <cstdint>
#include <vector>

#include "core/VehicleTypes.h"
#include "hal/StorageSd.h"

namespace openmfa::services {

// Compact binary tile format stored at /osm/<latFloor>/<lonFloor>.bin
struct __attribute__((packed)) OsmTileHeader {
  uint32_t magic;
  uint8_t version;
  uint8_t reserved;
  uint16_t segmentCount;
  uint16_t cameraCount;
  uint16_t oppCount;
};

struct __attribute__((packed)) OsmRoadSegment {
  int32_t lat1E6;
  int32_t lon1E6;
  int32_t lat2E6;
  int32_t lon2E6;
  uint8_t maxSpeedKmh;
  uint8_t flags;  // bit0 = oneway
  uint16_t roadId;
  uint32_t oppId;
};

struct __attribute__((packed)) OsmCameraPoint {
  int32_t latE6;
  int32_t lonE6;
  uint16_t headingDeg;
  uint8_t type;  // 0=SpeedCamera, 1=RedLight
  uint8_t maxSpeedKmh;
};

struct __attribute__((packed)) OsmOppZone {
  uint32_t oppId;
  int32_t startLatE6;
  int32_t startLonE6;
  int32_t endLatE6;
  int32_t endLonE6;
  uint16_t startHeadingDeg;
  uint8_t maxSpeedKmh;
  uint8_t reserved;
  uint32_t lengthM;
};

class RoadGuard {
 public:
  void begin(hal::StorageSd& sd);
  void update(uint32_t nowMs, VehicleSnapshot& state);

 private:
  void ensureTileLoaded(double lat, double lon);
  void matchRoadAndSpeedLimit(const GpsData& gps, RoadGuardData& out);
  void evaluatePointCameras(const GpsData& gps, RoadGuardData& out);
  void updateOppZone(uint32_t nowMs, float dtSec, const TelemetryData& telemetry,
                     const GpsData& gps, RoadGuardData& out);

  static float distanceMeters(double lat1, double lon1, double lat2, double lon2);
  static float bearingDegrees(double lat1, double lon1, double lat2, double lon2);
  static float angleDiffDegrees(float a, float b);
  static float pointToSegmentDistMeters(double pLat, double pLon,
                                        double aLat, double aLon,
                                        double bLat, double bLon);

  hal::StorageSd* sd_ = nullptr;
  int16_t loadedTileLat_ = 32767;
  int16_t loadedTileLon_ = 32767;
  bool tileLoaded_ = false;

  std::vector<OsmRoadSegment> segments_;
  std::vector<OsmCameraPoint> cameras_;
  std::vector<OsmOppZone> oppZones_;

  uint16_t matchedRoadId_ = 0;
  uint32_t matchedOppId_ = 0;
  uint32_t lastUpdateMs_ = 0;
  uint32_t offCorridorSinceMs_ = 0;
  uint32_t reverseHeadingSinceMs_ = 0;
  uint16_t activeOppStartHeading_ = 0;
  double activeOppEndLat_ = 0.0;
  double activeOppEndLon_ = 0.0;
};

}  // namespace openmfa::services
