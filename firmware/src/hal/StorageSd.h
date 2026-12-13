#pragma once

#include <cstddef>
#include <cstdint>
#include <vector>

namespace openmfa::hal {

class StorageSd {
 public:
  bool begin();
  void end();

  bool isMounted() const { return mounted_; }
  bool fileExists(const char* path);
  bool readFile(const char* path, std::vector<uint8_t>& outBuffer, size_t maxBytes);
  bool writeFile(const char* path, const uint8_t* data, size_t len);
  bool ensureDirectory(const char* path);

 private:
  bool mounted_ = false;
};

}  // namespace openmfa::hal
