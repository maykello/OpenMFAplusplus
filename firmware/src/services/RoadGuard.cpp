#include "RoadGuard.h"

#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstring>

namespace openmfa::services {

namespace {
constexpr uint32_t kTileMagic = 0x314D534F;  // "OSM1"
constexpr uint8_t kTileVersion = 1;
constexpr size_t kMaxTileBytes = 256 * 1024;
constexpr double kDegToRad = 0.017453292519943295;
constexpr double kRadToDeg = 57.29577951308232;
constexpr double kEarthRadiusM = 6371000.0;
constexpr float kMaxRoadMatchDistM = 25.0f;
constexpr float kCameraApproachMaxM = 800.0f;
constexpr float kOppGateTriggerM = 30.0f;
}  // namespace

void RoadGuard::begin(hal::StorageSd& sd) {
  sd_ = &sd;
  tileLoaded_ = false;
  loadedTileLat_ = 32767;
  loadedTileLon_ = 32767;
  lastUpdateMs_ = 0;
}

void RoadGuard::update(uint32_t nowMs, VehicleSnapshot& state) {
  state.road.sdReady = sd_ && sd_->isMounted();

  const float dtSec =
      (lastUpdateMs_ == 0 || nowMs <= lastUpdateMs_) ? 0.0f : std::min((nowMs - lastUpdateMs_) / 1000.0f, 1.0f);
  lastUpdateMs_ = nowMs;

  if (state.settings.simulatorMode) {
    return;
  }

  if (state.gps.hasFix && state.road.sdReady) {
    ensureTileLoaded(state.gps.latitude, state.gps.longitude);
    if (tileLoaded_) {
      matchRoadAndSpeedLimit(state.gps, state.road);
      evaluatePointCameras(state.gps, state.road);
    }
  } else {
    state.road.pointAlertCount = 0;
  }

  updateOppZone(nowMs, dtSec, state.telemetry, state.gps, state.road);
}

void RoadGuard::ensureTileLoaded(double lat, double lon) {
  // 0.1-degree grid tiles keep SD lookups and RAM footprint small.
  const int16_t tileLat = static_cast<int16_t>(std::floor(lat * 10.0));
  const int16_t tileLon = static_cast<int16_t>(std::floor(lon * 10.0));
  if (tileLoaded_ && tileLat == loadedTileLat_ && tileLon == loadedTileLon_) {
    return;
  }

  loadedTileLat_ = tileLat;
  loadedTileLon_ = tileLon;
  tileLoaded_ = false;
  segments_.clear();
  cameras_.clear();
  oppZones_.clear();

  char path[48];
  std::snprintf(path, sizeof(path), "/osm/%d/%d.bin", static_cast<int>(tileLat), static_cast<int>(tileLon));

  std::vector<uint8_t> raw;
  if (!sd_ || !sd_->readFile(path, raw, kMaxTileBytes) || raw.size() < sizeof(OsmTileHeader)) {
    return;
  }

  OsmTileHeader hdr{};
  std::memcpy(&hdr, raw.data(), sizeof(hdr));
  if (hdr.magic != kTileMagic || hdr.version != kTileVersion) {
    return;
  }

  const size_t expectedSize = sizeof(OsmTileHeader) +
                              hdr.segmentCount * sizeof(OsmRoadSegment) +
                              hdr.cameraCount * sizeof(OsmCameraPoint) +
                              hdr.oppCount * sizeof(OsmOppZone);
  if (raw.size() < expectedSize) {
    return;
  }

  size_t offset = sizeof(OsmTileHeader);
  segments_.resize(hdr.segmentCount);
  if (hdr.segmentCount > 0) {
    std::memcpy(segments_.data(), raw.data() + offset, hdr.segmentCount * sizeof(OsmRoadSegment));
    offset += hdr.segmentCount * sizeof(OsmRoadSegment);
  }

  cameras_.resize(hdr.cameraCount);
  if (hdr.cameraCount > 0) {
    std::memcpy(cameras_.data(), raw.data() + offset, hdr.cameraCount * sizeof(OsmCameraPoint));
    offset += hdr.cameraCount * sizeof(OsmCameraPoint);
  }

  oppZones_.resize(hdr.oppCount);
  if (hdr.oppCount > 0) {
    std::memcpy(oppZones_.data(), raw.data() + offset, hdr.oppCount * sizeof(OsmOppZone));
  }

  tileLoaded_ = true;
}

void RoadGuard::matchRoadAndSpeedLimit(const GpsData& gps, RoadGuardData& out) {
  float bestScore = 1e9f;
  const OsmRoadSegment* bestSeg = nullptr;

  for (const auto& seg : segments_) {
    const double lat1 = seg.lat1E6 * 1e-6;
    const double lon1 = seg.lon1E6 * 1e-6;
    const double lat2 = seg.lat2E6 * 1e-6;
    const double lon2 = seg.lon2E6 * 1e-6;

    const float dist = pointToSegmentDistMeters(gps.latitude, gps.longitude, lat1, lon1, lat2, lon2);
    if (dist > kMaxRoadMatchDistM) {
      continue;
    }

    const float segBearing = bearingDegrees(lat1, lon1, lat2, lon2);
    float headingErr = angleDiffDegrees(gps.headingDeg, segBearing);
    const bool isOneway = (seg.flags & 0x01) != 0;
    if (!isOneway) {
      headingErr = std::min(headingErr, angleDiffDegrees(gps.headingDeg, segBearing + 180.0f));
    }
    if (headingErr > 65.0f) {
      continue;
    }

    const float continuityBonus = (seg.roadId != 0 && seg.roadId == matchedRoadId_) ? -6.0f : 0.0f;
    const float score = dist + (headingErr * 0.25f) + continuityBonus;
    if (score < bestScore) {
      bestScore = score;
      bestSeg = &seg;
    }
  }

  if (bestSeg) {
    matchedRoadId_ = bestSeg->roadId;
    matchedOppId_ = bestSeg->oppId;
    out.speedLimitKmh = bestSeg->maxSpeedKmh;
    out.speedLimitValid = bestSeg->maxSpeedKmh > 0;
  } else {
    matchedOppId_ = 0;
    out.speedLimitValid = false;
  }
}

void RoadGuard::evaluatePointCameras(const GpsData& gps, RoadGuardData& out) {
  out.pointAlertCount = 0;
  PointCameraAlert candidates[RoadGuardData::kMaxPointAlerts]{};
  uint8_t count = 0;

  for (const auto& cam : cameras_) {
    const double camLat = cam.latE6 * 1e-6;
    const double camLon = cam.lonE6 * 1e-6;
    const float dist = distanceMeters(gps.latitude, gps.longitude, camLat, camLon);
    if (dist > kCameraApproachMaxM || dist < 5.0f) {
      continue;
    }

    const float bearingToCam = bearingDegrees(gps.latitude, gps.longitude, camLat, camLon);
    if (angleDiffDegrees(gps.headingDeg, bearingToCam) > 35.0f) {
      continue;
    }
    if (cam.headingDeg < 360 && angleDiffDegrees(gps.headingDeg, cam.headingDeg) > 45.0f) {
      continue;
    }

    const PointCameraAlert alert{
        (cam.type == 1) ? RoadCameraType::RedLight : RoadCameraType::SpeedCamera,
        cam.maxSpeedKmh,
        dist,
    };

    if (count < RoadGuardData::kMaxPointAlerts) {
      candidates[count++] = alert;
    } else if (alert.distanceM < candidates[count - 1].distanceM) {
      candidates[count - 1] = alert;
    }
    std::sort(candidates, candidates + count, [](const PointCameraAlert& a, const PointCameraAlert& b) {
      return a.distanceM < b.distanceM;
    });
  }

  out.pointAlertCount = count;
  for (uint8_t i = 0; i < count; ++i) {
    out.pointAlerts[i] = candidates[i];
  }
}

void RoadGuard::updateOppZone(uint32_t nowMs, float dtSec, const TelemetryData& telemetry,
                              const GpsData& gps, RoadGuardData& out) {
  auto& opp = out.activeOpp;

  if (!opp.active && gps.hasFix && tileLoaded_) {
    for (const auto& zone : oppZones_) {
      const double startLat = zone.startLatE6 * 1e-6;
      const double startLon = zone.startLonE6 * 1e-6;
      const float distToStart = distanceMeters(gps.latitude, gps.longitude, startLat, startLon);
      if (distToStart <= kOppGateTriggerM &&
          angleDiffDegrees(gps.headingDeg, zone.startHeadingDeg) <= 45.0f) {
        opp.active = true;
        opp.oppId = zone.oppId;
        opp.limitKmh = zone.maxSpeedKmh;
        opp.totalDistM = static_cast<float>(zone.lengthM);
        opp.traveledM = 0.0f;
        opp.remainingDistM = opp.totalDistM;
        opp.elapsedSec = 0.0f;
        opp.averageSpeedKmh = telemetry.speedKmh;
        activeOppStartHeading_ = zone.startHeadingDeg;
        activeOppEndLat_ = zone.endLatE6 * 1e-6;
        activeOppEndLon_ = zone.endLonE6 * 1e-6;
        offCorridorSinceMs_ = 0;
        reverseHeadingSinceMs_ = 0;
        break;
      }
    }
    return;
  }

  if (!opp.active) {
    return;
  }

  // Integrate calibrated CAN speed so OPP continues seamlessly inside tunnels without GPS.
  const float speedMps = telemetry.speedKmh / 3.6f;
  opp.traveledM += speedMps * dtSec;
  opp.elapsedSec += dtSec;
  opp.remainingDistM = std::max(0.0f, opp.totalDistM - opp.traveledM);
  opp.averageSpeedKmh = (opp.elapsedSec > 0.5f) ? ((opp.traveledM / opp.elapsedSec) * 3.6f) : telemetry.speedKmh;

  if (opp.remainingDistM <= 0.0f) {
    opp.active = false;
    return;
  }

  if (gps.hasFix) {
    if (distanceMeters(gps.latitude, gps.longitude, activeOppEndLat_, activeOppEndLon_) <= kOppGateTriggerM) {
      opp.active = false;
      return;
    }

    if (matchedOppId_ != 0 && matchedOppId_ != opp.oppId) {
      if (offCorridorSinceMs_ == 0) {
        offCorridorSinceMs_ = nowMs;
      } else if (nowMs - offCorridorSinceMs_ >= 8000) {
        opp.active = false;
        return;
      }
    } else {
      offCorridorSinceMs_ = 0;
    }

    if (angleDiffDegrees(gps.headingDeg, activeOppStartHeading_) > 135.0f && telemetry.speedKmh > 10.0f) {
      if (reverseHeadingSinceMs_ == 0) {
        reverseHeadingSinceMs_ = nowMs;
      } else if (nowMs - reverseHeadingSinceMs_ >= 5000) {
        opp.active = false;
        return;
      }
    } else {
      reverseHeadingSinceMs_ = 0;
    }
  }
}

float RoadGuard::distanceMeters(double lat1, double lon1, double lat2, double lon2) {
  const double dLat = (lat2 - lat1) * kDegToRad;
  const double dLon = (lon2 - lon1) * kDegToRad;
  const double meanLat = ((lat1 + lat2) * 0.5) * kDegToRad;
  const double x = dLon * std::cos(meanLat);
  return static_cast<float>(std::sqrt(x * x + dLat * dLat) * kEarthRadiusM);
}

float RoadGuard::bearingDegrees(double lat1, double lon1, double lat2, double lon2) {
  const double meanLat = ((lat1 + lat2) * 0.5) * kDegToRad;
  const double y = (lat2 - lat1);
  const double x = (lon2 - lon1) * std::cos(meanLat);
  double deg = std::atan2(x, y) * kRadToDeg;
  if (deg < 0.0) {
    deg += 360.0;
  }
  return static_cast<float>(deg);
}

float RoadGuard::angleDiffDegrees(float a, float b) {
  float diff = std::fmod(std::fabs(a - b), 360.0f);
  return (diff > 180.0f) ? (360.0f - diff) : diff;
}

float RoadGuard::pointToSegmentDistMeters(double pLat, double pLon,
                                          double aLat, double aLon,
                                          double bLat, double bLon) {
  const double cosLat = std::cos(pLat * kDegToRad);
  const double ax = (aLon - pLon) * cosLat * kDegToRad * kEarthRadiusM;
  const double ay = (aLat - pLat) * kDegToRad * kEarthRadiusM;
  const double bx = (bLon - pLon) * cosLat * kDegToRad * kEarthRadiusM;
  const double by = (bLat - pLat) * kDegToRad * kEarthRadiusM;

  const double dx = bx - ax;
  const double dy = by - ay;
  const double lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) {
    return static_cast<float>(std::sqrt(ax * ax + ay * ay));
  }
  const double t = std::clamp(-(ax * dx + ay * dy) / lenSq, 0.0, 1.0);
  const double projX = ax + t * dx;
  const double projY = ay + t * dy;
  return static_cast<float>(std::sqrt(projX * projX + projY * projY));
}

}  // namespace openmfa::services
