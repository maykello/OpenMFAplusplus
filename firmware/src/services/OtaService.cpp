#include "OtaService.h"

#include <Arduino.h>
#include <SD_MMC.h>
#include <Update.h>
#include <WiFi.h>

#include "config/AppConfig.h"

namespace openmfa::services {

namespace {
File uploadFile;
}

void OtaService::begin(hal::StorageSd& sd) {
  sd_ = &sd;
}

bool OtaService::startAccessPoint() {
  if (active_) {
    return true;
  }

  WiFi.mode(WIFI_AP);
  if (!WiFi.softAP(config::kOtaApSsid, config::kOtaApPass)) {
    return false;
  }

  server_.reset(new WebServer(80));
  registerRoutes();
  server_->begin();
  active_ = true;
  return true;
}

void OtaService::stopAccessPoint() {
  if (!active_) {
    return;
  }
  if (server_) {
    server_->stop();
    server_.reset();
  }
  WiFi.softAPdisconnect(true);
  WiFi.mode(WIFI_STA);
  active_ = false;
}

void OtaService::tick() {
  if (!active_ || !server_) {
    return;
  }
  server_->handleClient();

  if (rebootPending_ && millis() >= rebootAtMs_) {
    ESP.restart();
  }
}

void OtaService::registerRoutes() {
  server_->on("/status", HTTP_GET, [this]() {
    char json[128];
    std::snprintf(json, sizeof(json),
                  "{\"service\":\"openmfa\",\"sd\":%s,\"heap\":%lu}",
                  (sd_ && sd_->isMounted()) ? "true" : "false",
                  static_cast<unsigned long>(ESP.getFreeHeap()));
    server_->send(200, "application/json", json);
  });

  server_->on(
      "/update", HTTP_POST,
      [this]() {
        const bool ok = !Update.hasError();
        server_->send(ok ? 200 : 500, "text/plain", ok ? "OK" : "UPDATE_FAIL");
        if (ok) {
          rebootPending_ = true;
          rebootAtMs_ = millis() + 800;
        }
      },
      [this]() {
        HTTPUpload& upload = server_->upload();
        if (upload.status == UPLOAD_FILE_START) {
          Update.begin(UPDATE_SIZE_UNKNOWN);
        } else if (upload.status == UPLOAD_FILE_WRITE) {
          Update.write(upload.buf, upload.currentSize);
        } else if (upload.status == UPLOAD_FILE_END) {
          Update.end(true);
        }
      });

  server_->on(
      "/osm", HTTP_POST,
      [this]() {
        server_->send(200, "text/plain", "UPLOADED");
      },
      [this]() {
        if (!sd_ || !sd_->isMounted()) {
          return;
        }
        HTTPUpload& upload = server_->upload();
        if (upload.status == UPLOAD_FILE_START) {
          String path = server_->hasArg("path") ? server_->arg("path") : ("/osm/" + upload.filename);
          if (!path.startsWith("/")) {
            path = "/" + path;
          }
          sd_->ensureDirectory("/osm");
          uploadFile = SD_MMC.open(path.c_str(), FILE_WRITE);
        } else if (upload.status == UPLOAD_FILE_WRITE) {
          if (uploadFile) {
            uploadFile.write(upload.buf, upload.currentSize);
          }
        } else if (upload.status == UPLOAD_FILE_END) {
          if (uploadFile) {
            uploadFile.close();
          }
        }
      });
}

}  // namespace openmfa::services
