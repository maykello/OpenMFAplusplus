#include "StorageSd.h"

#include <SD_MMC.h>

#include "config/HardwarePins.h"

namespace openmfa::hal {

bool StorageSd::begin() {
  if (mounted_) {
    return true;
  }
  SD_MMC.setPins(pins::kSdClk, pins::kSdCmd, pins::kSdD0);
  mounted_ = SD_MMC.begin("/sdcard", true);
  return mounted_;
}

void StorageSd::end() {
  if (mounted_) {
    SD_MMC.end();
    mounted_ = false;
  }
}

bool StorageSd::fileExists(const char* path) {
  return mounted_ && path && SD_MMC.exists(path);
}

bool StorageSd::readFile(const char* path, std::vector<uint8_t>& outBuffer, size_t maxBytes) {
  outBuffer.clear();
  if (!mounted_ || !path) {
    return false;
  }
  File file = SD_MMC.open(path, FILE_READ);
  if (!file || file.isDirectory()) {
    return false;
  }
  const size_t fileSize = file.size();
  if (fileSize == 0 || fileSize > maxBytes) {
    file.close();
    return false;
  }
  outBuffer.resize(fileSize);
  const size_t bytesRead = file.read(outBuffer.data(), fileSize);
  file.close();
  return bytesRead == fileSize;
}

bool StorageSd::writeFile(const char* path, const uint8_t* data, size_t len) {
  if (!mounted_ || !path || !data) {
    return false;
  }
  File file = SD_MMC.open(path, FILE_WRITE);
  if (!file) {
    return false;
  }
  const size_t written = file.write(data, len);
  file.close();
  return written == len;
}

bool StorageSd::ensureDirectory(const char* path) {
  if (!mounted_ || !path) {
    return false;
  }
  if (SD_MMC.exists(path)) {
    return true;
  }
  return SD_MMC.mkdir(path);
}

}  // namespace openmfa::hal
