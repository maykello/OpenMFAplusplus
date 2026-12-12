/**
 * OpenMFA++ — Faza 0: Sniffer CAN dla ESP32-S3 N16R8 + MCP2515 (8 MHz, TJA1050)
 *
 * TRYB: WYLACZNIE NASLUCH (MODE_LISTENONLY) — zero nadawania (nawet bitow ACK).
 *
 * ============================================================================
 * PODLACZENIE (ESP32-S3 DevKit -> niebieski modul MCP2515 + TJA1050):
 * ============================================================================
 *   ESP32-S3 5V      ->  VCC  (modul wymaga 5 V dla TJA1050!)
 *   ESP32-S3 GND     ->  GND  (+ wspolna masa z autem!)
 *   GPIO 10          ->  CS
 *   GPIO 11          ->  SI   (MOSI)
 *   GPIO 12          ->  SCK
 *   GPIO 13  <--[dzielnik 1k/2k]--  SO   (MISO, 5V -> 3.3V!)
 *   GPIO 14  <--[dzielnik 1k/2k]--  INT  (5V -> 3.3V!)
 *
 * BEZPIECZENSTWO PRZY PODPINANIU DO AUTA (zielona wtyczka T32b):
 *   1. ZDEJMIJ zworke J1 (terminator 120 Ohm) na module MCP2515!
 *   2. Wstaw rezystory 470 Ohm w szereg z CANH i CANL (fail-safe przed zwarciem).
 *   3. CAN Drivetrain (500k): zielona T32b pin 19 (CAN-H) i pin 20 (CAN-L).
 *   4. CAN Comfort    (100k): zielona T32b pin 8  (CAN-H) i pin 9  (CAN-L).
 *
 * KOMENDY PO USB SERIAL (500000 bps):
 *   '5' -> przelacz na 500 kbps (CAN Drivetrain, LISTEN_ONLY)
 *   '1' -> przelacz na 100 kbps (CAN Comfort,    LISTEN_ONLY)
 *   's' -> wypisz statystyki (liczba ramek / bledy)
 *   'r' -> wyzeruj licznik czasu i statystyki
 */

#include <Arduino.h>
#include <SPI.h>
#include <mcp2515.h>

static constexpr uint8_t PIN_CS   = 10;
static constexpr uint8_t PIN_MOSI = 11;
static constexpr uint8_t PIN_SCK  = 12;
static constexpr uint8_t PIN_MISO = 13;
static constexpr uint8_t PIN_INT  = 14;

// Domyslna predkosc po starcie (mozna przelaczac w locie '5' / '1')
static CAN_SPEED currentSpeed = CAN_500KBPS;

MCP2515 mcp2515(PIN_CS);

volatile bool mcpInterruptFlag = false;
uint32_t frameCount = 0;
uint32_t errorCount = 0;
uint32_t startMillis = 0;

void IRAM_ATTR onMcpInterrupt() {
  mcpInterruptFlag = true;
}

bool initCan(CAN_SPEED speed) {
  currentSpeed = speed;
  mcp2515.reset();

  MCP2515::ERROR err = mcp2515.setBitrate(speed, MCP_8MHZ);
  if (err != MCP2515::ERROR_OK) {
    Serial.printf("# ERR setBitrate failed (%d)\n", (int)err);
    return false;
  }

  // Zawsze TYLKO NASLUCH (zero ingerencji w magistrale samochodu)
  err = mcp2515.setListenOnlyMode();
  if (err != MCP2515::ERROR_OK) {
    Serial.printf("# ERR setListenOnlyMode failed (%d)\n", (int)err);
    return false;
  }

  frameCount = 0;
  errorCount = 0;
  startMillis = millis();
  mcpInterruptFlag = false;

  const char* label = (speed == CAN_500KBPS) ? "500kbps (Drivetrain)" : "100kbps (Comfort)";
  Serial.printf("# READY CAN=%s MODE=LISTEN_ONLY XTAL=8MHz\n", label);
  return true;
}

void printStats() {
  uint8_t eflg = mcp2515.getErrorFlags();
  Serial.printf("# STATS uptime=%lums frames=%lu errs=%lu EFLG=0x%02X\n",
                (unsigned long)(millis() - startMillis),
                (unsigned long)frameCount,
                (unsigned long)errorCount,
                eflg);
}

void handleSerialCommands() {
  while (Serial.available()) {
    char c = (char)Serial.read();
    if (c == '5') {
      initCan(CAN_500KBPS);
    } else if (c == '1') {
      initCan(CAN_100KBPS);
    } else if (c == 's' || c == 'S') {
      printStats();
    } else if (c == 'r' || c == 'R') {
      initCan(currentSpeed);
    }
  }
}

void setup() {
  Serial.begin(500000);
  delay(800);

  Serial.println("# ==========================================");
  Serial.println("# OpenMFA++ Phase 0 CAN Sniffer (ESP32-S3)");
  Serial.println("# Komendy: '5'=500k, '1'=100k, 's'=stats");
  Serial.println("# ==========================================");

  pinMode(PIN_INT, INPUT_PULLUP);
  SPI.begin(PIN_SCK, PIN_MISO, PIN_MOSI, PIN_CS);

  if (!initCan(CAN_500KBPS)) {
    Serial.println("# BLAD: Sprawdz polaczenie SPI / zasilanie 5V / dzielnik na MISO!");
  }

  attachInterrupt(digitalPinToInterrupt(PIN_INT), onMcpInterrupt, FALLING);
}

void loop() {
  handleSerialCommands();

  // Odczytuj dopoki sa ramki w buforach RXB0/RXB1 (sprawdzaj tez bez przerwania na wszelki wypadek)
  if (mcpInterruptFlag || digitalRead(PIN_INT) == LOW) {
    mcpInterruptFlag = false;

    struct can_frame msg;
    while (mcp2515.readMessage(&msg) == MCP2515::ERROR_OK) {
      frameCount++;
      uint32_t ts = millis() - startMillis;

      bool isExt = (msg.can_id & CAN_EFF_FLAG) != 0;
      uint32_t id = isExt ? (msg.can_id & CAN_EFF_MASK) : (msg.can_id & CAN_SFF_MASK);
      uint8_t dlc = msg.can_dlc > 8 ? 8 : msg.can_dlc;

      char line[64];
      int pos = snprintf(line, sizeof(line),
                         isExt ? "%lu,%08lX,%u," : "%lu,%03lX,%u,",
                         (unsigned long)ts, (unsigned long)id, (unsigned)dlc);

      for (uint8_t i = 0; i < dlc; i++) {
        pos += snprintf(line + pos, sizeof(line) - pos,
                        (i + 1 < dlc) ? "%02X " : "%02X", msg.data[i]);
      }
      Serial.println(line);
    }

    // Jesli pojawily sie bledy odbioru (np. overflow lub zla predkosc), policz i wyczysc flagi RX OVF
    uint8_t eflg = mcp2515.getErrorFlags();
    if (eflg != 0) {
      errorCount++;
      if (eflg & (MCP2515::EFLG_RX0OVR | MCP2515::EFLG_RX1OVR)) {
        mcp2515.clearRXnOVRFlags();
      }
    }
  }
}
