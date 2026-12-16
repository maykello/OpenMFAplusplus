# OpenMFA++ — Dokumentacja sprzętowa (`Rev v0.5`, KiCad 10, 1 arkusz A2)

Uproszczony, jednoarkuszowy schemat ideowy projektu **OpenMFA++** dla **VW Passat B5 FL (`3B0 920 829A` + `1C0 959 799` + `1.9 TDI PD ATJ / EDC15P+`)** — zbudowany wokół gotowych modułów z niezbędnym minimum elementów dyskretnych (tylko **6 kondensatorów**, **1 goły układ scalony `L9637D`**, bez `74HCT125`, bez `ADS1115`, bez osobnego LDO `3.3 V`, z pomiarem `VBAT` wprost przez `GPIO 3` ADC1) i pełnym wybudzaniem **CAN-Wake**.

Projekt przechodzi pełną kontrolę **KiCad 10 ERC (`--severity-all`: 0 błędów, 0 ostrzeżeń)**.

---

## Struktura schematu (`OpenMFAplusplus.kicad_sch`, format A2)

Całość znajduje się w jednym pliku **[OpenMFAplusplus.kicad_sch](OpenMFAplusplus.kicad_sch)**, podzielonym wizualnie na 4 bloki:

1. **Zasilanie Automotive, Power Latch i dzielniki:**
   - Wejścia z **niebieskiej wtyczki `T32`**: `KL30` (`pin 23`), `KL15` (`pin 1`), `Styk S` (`pin 30`), `GND` (`pin 9`).
   - Ochrona wejściowa: bezpiecznik `F1 (PTC 1.5A)`, dioda `D1 (SS36 60V/3A)`, TVS `D2 (SMBJ18A)`, elektrolit `C1 (470 µF/50V)`.
   - Klucz High-Side P-MOSFET **`Q1 (AO4421, -60V)`** + **`Q2 (AO3400A)`** wybudzany przez `KL15`, `Styk S`, `POWER_HOLD` (`GPIO 1`) oraz **CAN-Wake** (`Q3 AO3400A` z `BUS_CANH_COM` przez `100 kΩ` + zworka **`JP1`** + zatrzask startowy `1.3 s` na `C7 = 2.2 µF` dający ESP32 czas na zimny start i wystawienie `POWER_HOLD`).
   - Przetwornica `U2 (Buck 6–36V → 5.3V / 3A)` + dioda anty-USB **`D8 (SS36)`** → szyna **`+5V`** (`C2 = 100 µF/16V`); szynę **`+3V3`** (dla `microSD`, `MCP23017`, `DS3231` i `L9637D`) zasila wbudowany stabilizator `3V3_OUT` modułu `ESP32-S3-DevKitC-1`.
   - Proste dzielniki pomiarowe: `KL15_SENSE` (`33 kΩ / 12 kΩ`), `STYK_S_SENSE` (`33 kΩ / 12 kΩ`) i `VBAT_ADC` (`47 kΩ / 10 kΩ` + filtr `C5 = 100 nF` bezpośrednio na `GPIO 3` ADC1 ESP32-S3) — filtracja/debounce realizowane w oprogramowaniu.

2. **MCU `ESP32-S3`, LCD `MSP3525`, `microSD` i `GPS`:**
   - **`U1` (`ESP32-S3-DevKitC-1 N16R8`)** zasilany z `+5V`; jego wyjście `3V3_OUT` zasila szynę `+3V3` peryferiów (`microSD`, `MCP23017`, `DS3231`, `L9637D`).
   - **`J2` (`LCDWiki MSP3525` 3.5" IPS `320×480` ST7796 SPI, 14-pin)**: zasilanie `+5V`, pin `8 (LED)` z pull-down `R12 = 1.5 kΩ` do `GND` (wygasza ekran podczas startu ESP32).
   - **`U4` (`microSD SDMMC 1-bit`)**: 3 pull-upy `10 kΩ` (`CMD`, `DAT0`, `CD/DAT3`) + `C4 (10 µF)`.
   - **`U5` (`ATGM336H-5N`, 5-pin)** — zasilany z **`+5V`** (ma własny wbudowany LDO `3.3 V`, logika UART `3.3 V` → odciąża szynę `+3V3` ESP32).

3. **`2× CAN Fail-Safe Read-Only` i `K-Line`:**
   - **`U7` (`CAN Drivetrain 500k`)** + **`U8` (`CAN Comfort 100k`)**: `2× MCP2515 + TJA1050 (8 MHz)` — linie wychodzące z ESP32 (`SCK`, `MOSI`, `CS_DRV`, `CS_COM` + 2 pull-upy `10 kΩ` do `+3V3` na `CS`) podłączone **bezpośrednio**, a na 3 liniach powrotnych (`MISO`, `INT_DRV`, `INT_COM`) obowiązkowe dzielniki **`2.7 kΩ / 4.7 kΩ`** chroniące wejścia `3.3 V` ESP32; na magistralach `CANH`/`CANL` rezystory szeregowe **`470 Ω`**.
   - **`U9` (`L9637D`, SOIC-8, `+3V3` + `C6 = 100 nF`)**: `VS/LI = +12V_SW`, pull-up `R28 (1.8 kΩ/1206)` + `D9 (1N4148W)` (bezpieczna równoległa praca z VCDS).

4. **Kontrolki LED (`PC817`), `MCP23017`, manetka MFA, `G266` i `DS3231`:**
   - **`U10`, `U11` (`2× 4-kan. PC817`)** podłączone **bezpośrednio** do Portu A **`U12` (`MCP23017`, `0x20`)** — wykorzystują wewnętrzne pull-upy `MCP23017` (`GPPUA = 0xFF`) i debounce w kodzie (brak 8 zewnętrznych filtrów RC).
   - **`J6` (manetka MFA)**: 3 diody blokujące `BAT54` (`D10–D12`) bezpośrednio do Portu B `MCP23017` (`GPPUB` ON + debounce w kodzie).
   - **`J8` (czujnik oleju `G266`, `T32a/18`)**: `D13 (BAT54)` + `R29 (47 kΩ)` → `GPIO 2` (filtr zakłóceń w peryferium RMT).
   - **`U14` (`DS3231 RTC`, `0x68`)**: bezpośrednio na magistrali I2C. *(Opcjonalny czujnik podciśnienia serwa + `ADS1115` `0x48` usunięty w `Rev v0.4` — firmware obsługuje go automatycznie, jeśli zostanie kiedyś dołożony po I2C).*

---

## Wszystkie 6 kondensatorów w projekcie

| Oznaczenie | Wartość | Rola |
| :---: | :---: | :--- |
| `C1` | `470 µF / 50V` | Podtrzymanie i filtracja na wejściu samochodowym `+12V_PROT` |
| `C2` | `100 µF / 16V` | Wygładzenie szyny `+5V` za diodą `D8` |
| `C4` | `10 µF` | Impulsy prądowe karty `microSD` i szyny `+3V3` (`U4`) |
| `C5` | `100 nF` | Filtracja RC na wejściu pomiaru akumulatora `VBAT_ADC` (`GPIO 3` ADC1) |
| `C6` | `100 nF` | Odsprzęganie gołego układu `L9637D` (`U9`) |
| `C7` | `2.2 µF / 25V` | Zatrzask czasowy `~1.3 s` układu **CAN-Wake** (podtrzymuje start ESP32 od pierwszej ramki CAN) |

---

## Mapa pinów `ESP32-S3-DevKitC-1 N16R8` (26 bezpiecznych GPIO)

> Piny strappingowe (`GPIO 0, 45, 46`), USB (`19, 20`), Flash (`26–32`), Octal PSRAM (`33–37`) i UART0 (`43, 44`) pozostają wolne. `GPIO 3` (`ADC1_CH2`) działa bezpiecznie jako wejście analogowe `VBAT_ADC` (eFuse JTAG nie jest wypalony).

| GPIO | Sygnał | Kierunek / Cel |
| :--- | :--- | :--- |
| `GPIO 1` | `POWER_HOLD` | Podtrzymanie klucza zasilania (`HIGH` na starcie firmware) |
| `GPIO 2` | `G266_PWM` | Czujnik poziomu i temp. oleju `G266` (RMT, przez `BAT54` + `47 kΩ`) |
| `GPIO 3` | `VBAT_ADC` | Pomiar napięcia akumulatora `ADC1_CH2` (dzielnik `47 kΩ / 10 kΩ` + `C5 100 nF`) |
| `GPIO 4` | `GPS_TX` | UART2 TX → `ATGM336H RXD` |
| `GPIO 5` | `LCD_DC` | `MSP3525` pin 5 (`LCD_RS`) |
| `GPIO 6` | `LCD_CS` | `MSP3525` pin 3 (`LCD_CS`) |
| `GPIO 7` | `LCD_SCK` | `MSP3525` pin 7 (`SCK`, SPI2 DMA) |
| `GPIO 8` | `I2C_SDA` | Magistrala I2C (`MCP23017` `0x20`, `DS3231` `0x68`) |
| `GPIO 9` | `CAN_COM_CS` | Bezpośrednio → `MCP2515` CAN Comfort 100k `CS` (pull-up `10 kΩ` do `+3V3`) |
| `GPIO 10` | `CAN_DRV_CS` | Bezpośrednio → `MCP2515` CAN Drivetrain 500k `CS` (pull-up `10 kΩ` do `+3V3`) |
| `GPIO 11` | `CAN_MOSI` | Bezpośrednio → wspólne SPI3 `SI` obu `MCP2515` |
| `GPIO 12` | `CAN_SCK` | Bezpośrednio → wspólne SPI3 `SCK` obu `MCP2515` |
| `GPIO 13` | `CAN_MISO` | Wspólne SPI3 `SO` obu `MCP2515` (dzielnik `2.7 kΩ / 4.7 kΩ`) |
| `GPIO 14` | `CAN_DRV_INT` | Przerwanie CAN Drivetrain 500k (dzielnik `2.7 kΩ / 4.7 kΩ`) |
| `GPIO 15` | `LCD_MOSI` | `MSP3525` pin 6 (`SDI/MOSI`, SPI2 DMA) |
| `GPIO 16` | `LCD_BL_PWM` | `MSP3525` pin 8 (`LED`, pull-down `1.5 kΩ`, PWM > 2 kHz) |
| `GPIO 17` | `MCP23017_INT` | Przerwanie `MCP23017 INTA` |
| `GPIO 18` | `I2C_SCL` | Magistrala I2C Clock |
| `GPIO 21` | `CAN_COM_INT` | Przerwanie CAN Comfort 100k (dzielnik `2.7 kΩ / 4.7 kΩ`) |
| `GPIO 38` | `SD_D0` | microSD SDMMC 1-bit `DAT0` (rozlutować zworkę `RGB` na DevKicie!) |
| `GPIO 39` | `SD_CLK` | microSD SDMMC 1-bit `CLK` |
| `GPIO 40` | `SD_CMD` | microSD SDMMC 1-bit `CMD` |
| `GPIO 41` | `KLINE_TX` | UART1 TX → `L9637D TX` |
| `GPIO 42` | `KLINE_RX` | UART1 RX ← `L9637D RX` |
| `GPIO 47` | `GPS_RX` | UART2 RX ← `ATGM336H TXD` |
| `GPIO 48` | `LCD_RST` | `MSP3525` pin 4 (`LCD_RST`) |

---

## Wpięcie w wiązki licznika `3B0 920 829A` (nomenklatura VW ELSA)

- **Niebieska wtyczka `T32`:** `pin 23` = `KL30`, `pin 1` = `KL15`, `pin 30` = `Styk S`, `pin 9` (lub `24`) = `GND` (**nigdy nie wpinać w `pin 7` = masę czujników!**), `pin 25` = `K-Line`.
- **Zielona wtyczka `T32a`:** `pin 19/20` = `CAN Drivetrain 500k` (`H/L`), `pin 8/9` = `CAN Comfort 100k` (`H/L`), `pin 18` = `G266`, `pin 23/24/25` = manetka MFA (`UP/DOWN/RESET`).

---

## Obowiązkowa checklista przed uruchomieniem

1. **`ESP32-S3-DevKitC-1`:** rozlutować zworkę `RGB` (koliduje z `GPIO 38` lub `GPIO 48`); pin `3V3_OUT` zasila szynę `+3V3` peryferiów (`microSD`, `MCP23017`, `DS3231`, `L9637D`).
2. **`DS3231` (`ZS-042`):** wylutować rezystor ładowania `200 Ω` (lub diodę) przy zwykłej baterii `CR2032`.
3. **`2× MCP2515 + TJA1050`:** zdjąć zworki `J1` (`120 Ω`), przeciąć ścieżkę `TXD` (`pin 1 TJA1050`) i podciągnąć `pin 1` przez `10 kΩ` do `+5 V` (sprzętowy Read-Only).
4. **`MCP23017` w firmware:** włączyć wewnętrzne pull-upy `GPPUA` / `GPPUB` i programowy debounce dla kontrolek LED i manetki MFA.
5. **Zworka `JP1` (`JP_CAN_WAKE`):** pierwsze uruchomienie wykonać ze **zdjętą** zworką `JP1` (start z `KL15` / `Styk S`), a po sprawdzeniu działania założyć zworkę, aby aktywować wybudzanie z `CANH` Comfort.
6. **I2C:** sprawdzić omomierzem rezystancję `SDA/SCL → +3V3` z wpiętym modułem `DS3231` (ma własne pull-upy `4.7 kΩ`).
