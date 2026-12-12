# OpenMFA++ — Dokumentacja sprzętowa (KiCad 10, Wariant A)

Kompletny, w pełni edytowalny 5-arkuszowy schemat ideowy projektu **OpenMFA++** dla **VW Passat B5 FL (`3B0 920 829A` + `1C0 959 799` + `1.9 TDI PD ATJ / EDC15P+`)** w **Wariancie A** (płytka bazowa pod gotowe moduły + dyskretna sekcja zasilania automotive, K-Line i zabezpieczenia).

Projekt przeszedł kontrolę **KiCad 10 ERC z wynikiem: 0 błędów, 0 ostrzeżeń**.

---

## Jak otworzyć w KiCadzie
1. Otwórz plik `hardware/OpenMFAplusplus.kicad_pro` w **KiCad 10** (lub KiCad 9).
2. Kliknij schemat główny `OpenMFAplusplus.kicad_sch` — z niego wejdziesz dwuklikiem w 4 arkusze podrzędne:
   - **`01_Power_Automotive.kicad_sch`** — wejście `KL30`/`KL15`/`Styk S`, PTC + SS34 + TVS `SMBJ18A` + filtr LC + `470 µF`, uniwersalny klucz **High-Side P-MOSFET (`AO4407A` + `2N7002`)** przed dowolną przetwornicą 12 V → 5 V bez pinu `EN`, stabilizator LDO 3.3 V (1 A), zworka **`JP1 (JP_CAN_WAKE)`** wybudzania z `CANH` Comfort oraz dzielniki detekcji (`KL15_SENSE`, `STYK_S_SENSE`, `VBAT_ADC`).
   - **`02_MCU_Display_SD_GPS.kicad_sch`** — `ESP32-S3-DevKitC-1 N16R8`, wyświetlacz `3.5" IPS 320×480 ST7796 SPI` + MOSFET `AO3400` (`BL_PWM`), slot `microSD` (SDMMC 1-bit + pull-upy 10k), GPS `ATGM336H` (UART2) oraz pull-upy szyny I2C (`4.7 kΩ`).
   - **`03_CAN_KLine.kicad_sch`** — `2× MCP2515 + TJA1050` (8 MHz, wspólne SPI3) z podwójnym zabezpieczeniem **fail-safe Read-Only** (`470 Ω` w szereg z `CANH`/`CANL`, zdjęta zworka `J1`, zablokowane `TXD` na `+5 V`), dzielniki `1 kΩ / 2 kΩ` na `MISO` i obu `INT` oraz interfejs K-Line **`L9637D`** (`VS = +12V_SW`, `VCC = +3V3`).
   - **`04_LEDs_MFA_Sensors_I2C.kicad_sch`** — `2× 4-kan. PC817` (8 zasłoniętych diod środka → Port A `MCP23017`), manetka MFA przez diody `BAT54` (→ Port B `MCP23017`), czujnik oleju `G266` (wejście High-Z `100k/33k`), ADC `ADS1115` (czujnik podciśnienia serwa `10k/20k` + `VBAT` + 2× zapas) oraz RTC `DS3231`.
3. Wszystkie symbole niestandardowe znajdują się w lokalnej bibliotece projektu `OpenMFAplusplus.kicad_sym` (zarejestrowanej automatycznie przez `sym-lib-table`).

---

## Mapa pinów `ESP32-S3-DevKitC-1 N16R8` (25 bezpiecznych GPIO)

> Piny strappingowe (`GPIO 0, 3, 45, 46`), USB (`19, 20`), Flash (`26–32`), Octal PSRAM (`33–37`) i UART0 (`43, 44`) pozostają **całkowicie wolne**.

| GPIO | Sygnał | Funkcja / Peryferium |
| :--- | :--- | :--- |
| `GPIO 1` | `POWER_HOLD` | Podtrzymanie klucza P-MOSFET (wyjście HIGH natychmiast w `setup()`) |
| `GPIO 2` | `G266_PWM` | Czujnik poziomu i temp. oleju `G266` (RMT, przez dzielnik `100k/33k`) |
| `GPIO 4` | `GPS_TX` | UART2 TX → `ATGM336H RXD` |
| `GPIO 5` | `LCD_DC` | Wyświetlacz `ST7796` Data/Command |
| `GPIO 6` | `LCD_CS` | Wyświetlacz `ST7796` Chip Select |
| `GPIO 7` | `LCD_SCK` | Wyświetlacz `ST7796` SPI2 Clock |
| `GPIO 8` | `I2C_SDA` | Magistrala I2C (`MCP23017` `0x20`, `ADS1115` `0x48`, `DS3231` `0x68`) |
| `GPIO 9` | `CAN_COM_CS` | `MCP2515` CAN Comfort 100k Chip Select |
| `GPIO 10` | `CAN_DRV_CS` | `MCP2515` CAN Drivetrain 500k Chip Select *(zgodne ze snifferem Fazy 0!)* |
| `GPIO 11` | `CAN_MOSI` | Wspólne SPI3 `SI` dla obu `MCP2515` |
| `GPIO 12` | `CAN_SCK` | Wspólne SPI3 `SCK` dla obu `MCP2515` |
| `GPIO 13` | `CAN_MISO` | Wspólne SPI3 `SO` dla obu `MCP2515` *(przez dzielnik `1k/2k`!)* |
| `GPIO 14` | `CAN_DRV_INT` | Przerwanie CAN Drivetrain 500k *(przez dzielnik `1k/2k`!)* |
| `GPIO 15` | `LCD_MOSI` | Wyświetlacz `ST7796` SPI2 MOSI |
| `GPIO 16` | `LCD_BL_PWM` | Podświetlenie LCD (bramka N-MOSFET `AO3400`, PWM > 2 kHz) |
| `GPIO 17` | `MCP23017_INT` | Przerwanie `MCP23017` (diody LED + manetka MFA + `KL15` + `Styk S`) |
| `GPIO 18` | `I2C_SCL` | Magistrala I2C Clock |
| `GPIO 21` | `CAN_COM_INT` | Przerwanie CAN Comfort 100k *(przez dzielnik `1k/2k`!)* |
| `GPIO 38` | `SD_D0` | microSD SDMMC 1-bit `D0` (pull-up `10k`) |
| `GPIO 39` | `SD_CLK` | microSD SDMMC 1-bit `CLK` |
| `GPIO 40` | `SD_CMD` | microSD SDMMC 1-bit `CMD` (pull-up `10k`) |
| `GPIO 41` | `KLINE_TX` | UART1 TX → `L9637D TX` |
| `GPIO 42` | `KLINE_RX` | UART1 RX ← `L9637D RX` |
| `GPIO 47` | `GPS_RX` | UART2 RX ← `ATGM336H TXD` |
| `GPIO 48` | `LCD_RST` | Wyświetlacz `ST7796` Reset (impuls raz przy starcie) |

---

## Mapa ekspandera `MCP23017` (`0x20`)

- **Port A (`GPA0..GPA7` — 8× LED przez `2× 4-kan. PC817`):**
  - `GPA0`: Płyn chłodniczy (`LED_COOLANT`)
  - `GPA1`: Klocki hamulcowe (`LED_BRAKE_PAD`)
  - `GPA2`: Rezerwa paliwa (`LED_FUEL_RES`)
  - `GPA3`: Płyn spryskiwaczy (`LED_WASHER`)
  - `GPA4`: **Olej CZERWONY — krytyczne ciśnienie** (`LED_OIL_RED`)
  - `GPA5`: **Olej ŻÓŁTY — niski poziom / G266** (`LED_OIL_YEL`)
  - `GPA6`, `GPA7`: 2 kanały zapasowe (np. światła długie / drzwi / klapa)
- **Port B (`GPB0..GPB7` — manetka + detekcja zasilania):**
  - `GPB0..GPB2`: Manetka MFA `UP`, `DOWN`, `RESET` (przez diody `BAT54` katodą w stronę manetki; włączyć wewnętrzne pull-upy 3.3 V)
  - `GPB3`: `KL15_SENSE` (zapłon)
  - `GPB4`: `STYK_S_SENSE` (kluczyk w stacyjce)
  - `GPB5..GPB7`: 3 wejścia wolne

---

## Wpięcie w wiązki licznika `3B0 920 829A` (Passat B5 FL)

- **Niebieska wtyczka `T32a`:** `pin 23` (`KL30`), `pin 1` (`KL15`), `pin 30` (`Styk S`), `pin 9/24` (`GND`), `pin 25` (`K-Line`).
- **Zielona wtyczka `T32b`:** `pin 19/20` (`CAN Drivetrain 500k`), `pin 8/9` (`CAN Comfort 100k`), `pin 18` (`G266` — opcjonalnie, jeśli brak na CAN), `pin 23/24/25` (`Manetka MFA`).

---

## Checklista bezpieczeństwa przed podłączeniem do auta
1. Na **obu modułach `MCP2515`**: zdjąć zworkę **`J1` (120 Ω)**, przeciąć ścieżkę **`TXD` (pin 1 `TJA1050`)** i podciągnąć `TXD` przez `10 kΩ` do `+5 V` (fizyczny Read-Only), a w szereg z `CANH`/`CANL` wstawić rezystory **`470 Ω`**.
2. Na **gotowych płytkach `PC817`**: sprawdzić rezystory wejściowe — jeśli mają `3 kΩ` (pod 12–24 V), przy wpinaniu w pady wylutowanych diod LED licznika należy je zmostkować, a wyjścia zasilić wyłącznie z **`+3V3`**.
3. **Zworka `JP1` (`JP_CAN_WAKE`)**: na pierwsze testy uruchomić projekt ze **zdjętą** zworką (tylko `KL15` / `Styk S`), a założyć ją po zweryfikowaniu czasu usypiania CAN Comfort w Fazie 0.
