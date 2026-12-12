# OpenMFA++ — Zamysł projektu i architektura

Otwarty zamiennik wyświetlacza FIS/MFA+ dla **VW Passat B5 FL (3BG)** z licznikiem **1/2 FIS (`3B0 920 xxx` z CAN, IMMO3)** oraz silnikiem **1.9 TDI PD 8V (Bosch EDC15P+)**, oparty na **ESP32-S3 N16R8** i ekranie IPS 3.5" (`480×320`, ST7796, bez dotyku).

---

## 1. Główne założenia projektu

1. **Minimum = 100% funkcjonalności oryginalnego licznika:** wszystkie fabryczne kontrolki, ostrzeżenia (płyn spryskiwaczy, klocki hamulcowe, poziom/temp. oleju, płyn chłodniczy, rezerwa, otwarte drzwi itp.) oraz komputer pokładowy **MFA 1 (trip)** i **MFA 2 (pamięć stała)** muszą działać niezawodnie i natychmiastowo.
2. **Brak cięcia fabrycznych wiązek samochodu:** wszystkie sygnały fabryczne pobierane są bezinwazyjnie wewnątrz licznika (piny złączy `T32`/`T32a`, pady diod LED na PCB licznika). Jedynym dodatkowym przewodem spoza licznika jest niezależny **czujnik podciśnienia serwa hamulcowego**.
3. **Zachowanie oryginalnej płyty licznika:** fabryczne PCB licznika zostaje w obudowie — obsługuje immobilizer (IMMO3), 4 analogowe wskazówki, przebieg, brzęczyk oraz gateway CAN.
4. **Bezpieczeństwo i „Fallback Diagnosta” (SKP):** wbudowany tryb awaryjny/przeglądowy wiernie emulujący klasyczny, monochromatyczny czerwony wyświetlacz OEM FIS, aby uniknąć niepotrzebnych pytań podczas przeglądu technicznego.
5. **Pełna niezależność od karty SIM i abonamentów:** ograniczenia prędkości działają offline na bazie map OpenStreetMap (OSM) na karcie microSD + GPS `ATGM336H`.
6. **Łatwy rozwój i serwis:** aktualizacje oprogramowania przez **Wi-Fi OTA** (bez wyjmowania licznika z deski) oraz oddzielenie warstwy danych od UI (możliwość rozwijania interfejsu na biurku z symulatorem).

---

## 2. Funkcjonalności i widoki (UI / UX)

### Sterowanie
* **Oryginalna manetka wycieraczek z przyciskami MFA** (`GÓRA`, `DÓŁ`, `RESET` — krótkie i długie naciśnięcie).
* Ekran w wersji **bez dotyku** (brak warstwy dotykowej = mniejsza grubość, brak zbędnych refleksów za szybką licznika).

### Motywy wizualne (przełączalne w ustawieniach)
* **`SKP / OEM Classic` (Fallback Diagnosta):** wierna imitacja fabrycznego czerwono-czarnego FIS-a (tylko standardowe dane MFA i fabryczne piktogramy, brak wskaźników „tuningowych”; możliwość włączenia szybkim skrótem z manetki).
* **`OEM+ B5 FL`:** nowoczesny, czytelny układ dopasowany kolorystycznie do starego wnętrza Passata B5 FL (głęboka czerń + akcenty czerwone, białe i niebieskie).
* **`Modern Dark` / `Sport`:** alternatywne układy graficzne (m.in. z większym naciskiem na wskaźniki silnika).

### System alertów priorytetowych (Overlay)
Niezależnie od aktualnie wybranego ekranu, krytyczne zdarzenia natychmiast przerywają widok i wyświetlają czytelny komunikat:
* **Krytyczne (czerwone):**
  * **Niskie podciśnienie serwa hamulcowego („UWAGA: PODCIŚNIENIE / TWARDY HAMULEC!”)** — zabezpieczenie przed typową awarią pompy tandemowej / nieszczelnością podciśnienia w TDI PD 8V,
  * Niskie ciśnienie oleju, przegrzanie płynu chłodzącego, poziom płynu hamulcowego / usterka hamulców, brak ładowania.
* **Ostrzegawcze (żółte/pomarańczowe):**
  * Niski poziom oleju (`G266`), niski poziom płynu spryskiwaczy, zużyte klocki hamulcowe, rezerwa paliwa, spalona żarówka (jeśli występuje w konfiguracji licznika), ostrzeżenie o gołoledzi (`≤ 4°C`).
* **Informacyjne:**
  * Rzut 2D samochodu z wizualizacją konkretnych otwartych drzwi (LP/PP/LT/PT), bagażnika i maski.

### Ekrany / Widoki
1. **Główny FIS (MFA 1 & MFA 2):**
   * **Górny pasek:** godzina, temp. zewnętrzna, aktualny **znak ograniczenia prędkości (OSM)**, skrócony pasek **utworu z emulatora zmieniarki**.
   * **Środek (przełączany manetką):** spalanie chwilowe (`l/h` na postoju, `l/100km` w ruchu), spalanie średnie, zasięg na baku, dystans, czas jazdy, średnia prędkość, prędkość cyfrowa, temperatura oleju.
   * **Dwie niezależne pamięci jak w OE:**
     * **MFA 1 (Trip):** zeruje się automatycznie po >2 h wyłączonego zapłonu lub ręcznie (długi `RESET`).
     * **MFA 2 (Stała):** przechowywana trwale w NVS/Flash, zerowana wyłącznie ręcznie przez użytkownika.
2. **Multi-Gauge (Parametry live):**
   * Rzeczywista temperatura płynu chłodzącego (bez fabrycznego „przyklejania” wskazówki do 90°C),
   * Temperatura i poziom oleju (z czujnika `G266`),
   * **Podciśnienie serwa hamulcowego** (w barach / wykres słupkowy + status OK/UWAGA),
   * Napięcie akumulatora / ładowania,
   * Ciśnienie doładowania turbo (z K-Line, gdy aktywny widok).
3. **Audio (Emulator zmieniarki):**
   * Pełny widok aktualnego utworu, artysty, czasu trwania i źródła.
   * Sterowanie emulatorem zmieniarki (Next / Prev / Play-Pause) bezpośrednio z manetki MFA.
4. **Performance (0–100 km/h, 80–120 km/h):**
   * Pomiar oparty o **prędkość licznikową z magistrali CAN** (powtarzalna, bez dryftu taniego GPS).
   * Konfigurowalny współczynnik kalibracji prędkości (np. `-4%` pod rozmiar kół/opon).
   * Zapis najlepszych czasów i historii przejazdów w pamięci nieulotnej / na karcie SD.
5. **Diagnostyka TDI PD (K-Line / KWP1281):**
   * Podgląd kluczowych bloków pomiarowych EDC15P+ na żywo:
     * **Blok 011:** ciśnienie doładowania (zadane vs rzeczywiste) + wysterowanie zaworu N75,
     * **Blok 013 / 023:** korekcje dawek 4 pompowtryskiwaczy + BIP-y,
     * **Blok 004:** kąt synchronizacji rozrządu,
     * **Blok 003 / 007:** przepływomierz (MAF), EGR, temp. paliwa i powietrza w dolocie (IAT).
   * Mini-skaner błędów DTC (odczyt i kasowanie) dla modułów: Silnik (`0x01`), ABS (`0x03`), Climatronic (`0x08`), Licznik (`0x17`), Komfort (`0x46`).
6. **Ustawienia i Serwis:**
   * **Jasność podświetlenia:** tryb **Auto** (powiązany z jasnością podświetlenia kokpitu `KL58d` / CAN jako punktem odniesienia + konfigurowalna krzywa min/max na dzień i noc) oraz tryb **Ręczny**.
   * Wybór motywu (w tym `SKP / OEM Classic`).
   * Kalibracja prędkości i spalania, próg alarmu podciśnienia serwa.
   * Sterowanie K-Line (`Auto na ekranach diag` / `Pauza dla VCDS`).
   * **Tryb serwisowy Wi-Fi:** aktualizacja firmware'u (OTA) + bezprzewodowe wgrywanie zaktualizowanych map OSM na kartę SD.

---

## 3. Źródła danych i integracja z autem (`3B0 920` / TDI PD 8V)

W Passacie B5 FL diagnostyka OBD/VAG odbywa się wyłącznie po **K-Line**, natomiast magistrale **CAN** służą do szybkiej, cyklicznej wymiany surowych ramek pomiędzy sterownikami. Projekt łączy **5 uzupełniających się źródeł danych**:

| Warstwa | Interfejs | Co pobieramy | Uwagi techniczne |
| :--- | :--- | :--- | :--- |
| **1. CAN Drivetrain (500 kbps)** | Wbudowany TWAI (`TJA1051T/3`) | Obroty (RPM), prędkość (w tym koła z ABS), temp. płynu, ciągły licznik dawki paliwa z EDC15P+, pedał gazu, moment obrotowy, tempomat, status ABS/ESP/Airbag/Check/świec, poziom paliwa z ramek `Kombi` | Pasywny nasłuch 10–100 Hz, zero ingerencji w pracę sterowników |
| **2. CAN Comfort (100 kbps)** | `MCP2515` (SPI) | Otwarte drzwi (każde osobno + bagażnik + maska), temp. zewnętrzna, poziom podświetlenia deski, stan centralnego zamka (wybudzanie) | Pasywny nasłuch |
| **3. Czujnik oleju `G266` + oryginalne kontrolki LED** | GPIO/RMT (`G266`) + `MCP23017` (I2C, 16 wejść) | **G266 (Hella TOG PWM):** dokładna temp. oleju (°C) i poziom oleju. **Pady diod LED z PCB licznika:** spryskiwacze, klocki, płyn chłodniczy, rezerwa itd. | Oryginalny licznik sam filtruje chlupotanie płynów i progi czujników — my przechwytujemy gotowy stan zasłoniętych diod |
| **4. K-Line (KWP1281 / KWP2000)** | UART + `L9637D` | Bloki pomiarowe EDC15P+ (boost, N75, korekcje wtrysków, synchro, MAF) oraz odczyt/kasowanie DTC | Aktywne wyłącznie na żądanie + detekcja ciszy na linii / ręczna pauza, aby nie kolidować z VCDS |
| **5. Czujnik podciśnienia serwa** | `ADS1115` (16-bit ADC po I2C) | Ciśnienie/podciśnienie w układzie wspomagania hamulców (+ napięcie akumulatora, 2 wolne kanały na przyszłość) | Alarm aktywny przy pracującym silniku (`RPM > 500`, po ustabilizowaniu po rozruchu) gdy podciśnienie spadnie poniżej progu |

---

## 4. Architektura sprzętowa (Hardware)

### Lista głównych komponentów (BOM)
* **MCU:** `ESP32-S3 N16R8` (16 MB Flash, 8 MB Octal PSRAM, dual-core 240 MHz, Wi-Fi + BLE 5.0 + ESP-NOW).
* **Wyświetlacz:** `3.5" IPS LCD 480×320 ST7796 SPI` (**wersja bez dotyku**), podświetlenie sterowane tranzystorem MOSFET przez PWM.
* **CAN Drivetrain (500k):** transceiver `TJA1051T/3` (pod wbudowany kontroler TWAI w ESP32-S3).
* **CAN Comfort (100k):** moduł/układ `MCP2515` + transceiver CAN (np. `TJA1051T/3` lub `SN65HVD230`).
* **K-Line:** transceiver `L9637D` (standard automotive 12V ↔ 3.3V UART).
* **Ekspander kontrolek LED / wejść:** `MCP23017` (I2C, 16 wejść z zabezpieczeniem rezystorowym/diodowym).
* **Przetwornik ADC:** `ADS1115` (I2C, 4 kanały 16-bit) — obsługa czujnika podciśnienia serwa, pomiaru napięcia zasilania + zapas na przyszłe czujniki (np. ciśnienie oleju).
* **GPS:** `ATGM336H` (UART) — wyłącznie pozycja i kierunek jazdy (`heading`) dla bazy ograniczeń prędkości OSM.
* **Pamięć masowa:** slot **microSD** (na osobnej linii SDMMC 1-bit lub osobnym SPI, żeby odczyt map nie przycinał odświeżania ekranu).
* **Zasilanie samochodowe (krytyczne):**
  * Wejście `KL30` (stałe +12V) + sygnał `KL15` (zapłon, przez dzielnik + diody zabezpieczające na pin wybudzający RTC).
  * Zabezpieczenie wejściowe: bezpiecznik polimerowy PTC, dioda przed odwrotną polaryzacją, dioda **TVS** (`SMBJ18A` / `SMBJ24A`), filtr LC.
  * Przetwornica **step-down (buck)** o szerokim zakresie wejściowym (min. 6–36 V, odporna na spadki przy rozruchu i przepięcia) oraz niskim prądzie spoczynkowym ($I_q$), aby w trybie Deep Sleep pobór nie rozładowywał akumulatora (cel: `< 2 mA`).

### Wstępny budżet GPIO (`ESP32-S3 N16R8`)
> **Uwaga:** w wersji N16R8 z Octal PSRAM piny **GPIO 26–32** (Flash) oraz **GPIO 33–37** (Octal PSRAM) są zajęte. Piny **GPIO 19–20** zostają zarezerwowane na natywne USB (programowanie i debug).

| Peryferium | Magistrala | Liczba pinów |
| :--- | :--- | :---: |
| Wyświetlacz ST7796 (`MOSI, SCLK, CS, DC, RST, BL_PWM`) | SPI2 (DMA) | 6 |
| Karta microSD (`CLK, CMD, D0`) | SDMMC 1-bit (niezależne od ekranu) | 3 |
| CAN Drivetrain 500k (`TX, RX`) | Wbudowany TWAI | 2 |
| CAN Comfort 100k (`MCP2515`) | SPI3 (`MOSI, MISO, SCLK, CS, INT`) | 5 |
| K-Line (`L9637D`) | UART1 (`TX, RX`) | 2 |
| GPS `ATGM336H` | UART2 (`RX, TX`) | 2 |
| `MCP23017` + `ADS1115` | I2C (`SDA, SCL, INT`) | 3 |
| Czujnik oleju `G266` (TOG PWM) | GPIO / RMT | 1 |
| Zapłon `KL15` (wybudzanie z Deep Sleep) | RTC GPIO | 1 |
| **Suma** | | **~25 pinów** |

*(W razie potrzeby manetka MFA wchodzi na `MCP23017`, a `MCP2515` może współdzielić SPI z dodatkowymi peryferiami, zwalniając kolejne piny).*

### Schemat i wykonanie mechaniczne (KiCad + obudowa)
* **Etap 1 (schemat + prototyp w obudowie):** pełny schemat elektryczny w **KiCad** + prototyp upchnięty w obudowie testowego licznika 1/2 FIS (zakupionego jako dawca do przymiarek).
* **Etap 2 (docelowo):** zaprojektowanie na bazie tego samego schematu KiCad kompaktowej, jednopłytkowej **carrier PCB** montowanej bezpośrednio w obudowie licznika (odporność na wibracje, mróz i łatwy serwis).

---

## 5. Synchronizacja z emulatorem zmieniarki (ESP32-S3 ↔ ESP32-S3)

Ponieważ oba urządzenia pracują na **ESP32-S3**, komunikacja będzie realizowana bezprzewodowo przez **ESP-NOW**:
* **Zalety:** zero dodatkowych kabli między radiem a licznikiem, brak parowania jak w Bluetooth, czas reakcji ~2–5 ms, minimalne zużycie RAM-u, a moduł BLE pozostaje wolny na przyszłe funkcje.
* **Wspólny protokół:** współdzielony plik nagłówkowy `changer_protocol.h` z prostymi, wersjonowanymi strukturami binarnymi:
  * **Emulator → OpenMFA++:** status połączenia, źródło (`BT` / `SD` / `AUX`), stan (`PLAY` / `PAUSE`), tytuł, wykonawca, czas utworu (`elapsed` / `total`), numer ścieżki.
  * **OpenMFA++ → Emulator:** komendy z manetki MFA (`NEXT`, `PREV`, `PLAY_PAUSE`, `SOURCE_NEXT`).

---

## 6. Offline ograniczenia prędkości z OpenStreetMap (Europa)

Brak karty SIM i brak zależności od telefonu dzięki własnej, lekkiej bazie kafelkowej na karcie microSD:

1. **Generator map na PC (skrypt Python w tym repozytorium):**
   * Pobiera darmowe pliki `.osm.pbf` z Geofabrik (np. Polska + wybrane kraje / cała Europa).
   * Wyciąga wyłącznie drogi z tagiem `maxspeed` oraz uzupełnia brakujące limity domyślnymi wartościami kraju wg klasy drogi (`motorway`, `trunk`, `primary`, `residential` itd.).
   * Upraszcza geometrię (np. algorytm Douglas-Peucker) i dzieli drogi na kompaktowe **binarne kafelki geograficzne** (np. siatka `0.05° × 0.05°`).
   * Gotową paczkę kopiuje się na kartę microSD lub wgrywa przez tryb Wi-Fi.
2. **Wyszukiwanie na ESP32-S3:**
   * Na podstawie pozycji `(lat, lon)` z `ATGM336H` otwierany jest wyłącznie bieżący kafelek (i buforowany w PSRAM).
   * Dopasowanie do najbliższego odcinka drogi z uwzględnieniem **kierunku jazdy (`heading`)**, aby unikać łapania ograniczeń z wiaduktów i dróg równoległych.
   * Wygładzanie/histereza, żeby znak nie „migał” na skrzyżowaniach.

---

## 7. Stack programistyczny i architektura oprogramowania

### Narzędzia i biblioteki
* **IDE / Build:** **PlatformIO** z najnowszą platformą **`pioarduino`** (`Arduino-ESP32 3.x` oparte na najnowszym `ESP-IDF 5.x`) — łączy wygodę PlatformIO/Arduino z natywnym dostępem do nowoczesnych sterowników ESP-IDF (`esp_lcd` z DMA, TWAI, RMT, FreeRTOS, ESP-NOW, OTA).
* **Grafika / UI:** **LVGL 9.x** + sterownik `esp_lcd` (SPI z DMA i *partial renderingiem* dla płynnych 30–60 FPS na 480×320).
* **Projektowanie ekranów:** **EEZ Studio** (darmowe, open-source, generuje czysty kod LVGL).
* **Narzędzia PC:** **Python 3** (generator map OSM → kafelki binarne + opcjonalny generator danych symulatora).

### Podział architektury (FreeRTOS — 2 rdzenie)
```text
┌─────────────────────────────────────────────────────────────────┐
│                     VehicleState (Thread-Safe)                  │
│   Centralny stan auta: CAN, G266, LEDs, K-Line, ADC, GPS, Audio │
└───────────────▲─────────────────────────────────┬───────────────┘
                │ zapis                           │ odczyt
┌───────────────┴───────────────┐ ┌───────────────┴───────────────┐
│      CORE 0: IO & Comms       │ │        CORE 1: UI / UX        │
├───────────────────────────────┤ ├───────────────────────────────┤
│ • CAN Drivetrain (TWAI 500k)  │ │ • LVGL 9.x (SPI DMA)          │
│ • CAN Comfort (MCP2515 100k)  │ │ • Silnik motywów (w tym SKP)  │
│ • G266 PWM (RMT)              │ │ • Obsługa manetki MFA         │
│ • MCP23017 (diody LED OE)     │ │ • Kolejka alertów krytycznych │
│ • ADS1115 (podciśnienie + V)  │ │ • Kalkulator MFA 1 / MFA 2    │
│ • K-Line (KWP1281 na żądanie) │ │ • Stoper 0-100 / 80-120       │
│ • GPS ATGM336H + SD OSM       │ │ • Sterowanie jasnością PWM    │
│ • ESP-NOW (Emulator zmieniarki)│ │ • Tryb serwisowy Wi-Fi OTA    │
│ • [Dev] Symulator biurkowy    │ │                               │
└───────────────────────────────┘ └───────────────────────────────┘
```

Dzięki odseparowaniu `VehicleState` od UI możemy uruchomić na ESP32 (na biurku, bez samochodu) moduł **Symulatora**, który zasila `VehicleState` realistycznymi danymi (jazda, przyspieszanie, spadek podciśnienia, otwieranie drzwi, utwory ze zmieniarki) i testować wszystkie ekrany oraz motywy przed montażem w aucie.

---

## 8. Checklista weryfikacyjna (zanim kupimy resztę gratów i zaczniemy ciąć)

1. **Przymiarka mechaniczna w liczniku-dawcy 1/2 FIS (`3B0 920`):**
   * Zmierz dokładnie suwmiarką zewnętrzne wymiary PCB upatrzonego modułu `3.5" ST7796` względem rozstawu silniczków wskazówek prędkościomierza i obrotomierza.
   * Jeśli PCB modułu będzie za szerokie — plan B to goły panel LCD z taśmą FPC (i własny mały adapter) lub ekran `2.8"–3.2"` o węższej ramce.
2. **Inwentaryzacja kontrolek w Twoim konkretnym liczniku:**
   * Spisać dokładnie, które kontrolki są na tarczach zegarów (zostają fabryczne), a które wypadają pod nowym ekranem (te podpinamy pod `MCP23017`).
3. **Specyfikacja zakupionego czujnika podciśnienia:**
   * Sprawdzić napięcie zasilania (5V czy 3.3V), zakres wyjściowy (np. `0.5–4.5 V`) oraz dokładną skalę ciśnień (np. `-1.0` do `0` / `+1.0 bar`), żeby dobrze dobrać dzielnik przed `ADS1115` i wzór przeliczeniowy.
4. **Sniffing CAN w konkretnym Passacie B5 FL:**
   * Zgrać 2-minutowy log z CAN Drivetrain i CAN Comfort (otwieranie każdych drzwi, kręcenie ściemniaczem deski, włączanie świateł, przegazówka), żeby w 100% potwierdzić dokładne ID i bajty dla tego rocznika.

---

## 9. Plan etapów (Roadmapa)

* **Faza 0 — Weryfikacja i schemat:** przymiarka ekranu w liczniku-dawcy, inwentaryzacja kontrolek, schemat elektryczny w KiCad, zgranie logów CAN z auta.
* **Faza 1 — Szkielet projektu i UI na biurku:** konfiguracja PlatformIO (`pioarduino`) + LVGL 9 + ST7796 DMA + `VehicleState` + symulator biurkowy + podstawowe ekrany (MFA 1/2, Multi-Gauge, alerty, motyw `SKP / OEM Classic`).
* **Faza 2 — Integracja fizycznych sygnałów:** CAN 500k + CAN 100k, dekoder `G266` (olej), `MCP23017` (kontrolki LED OE), `ADS1115` (czujnik podciśnienia serwa + alarm twardego hamulca), manetka MFA.
* **Faza 3 — K-Line i Performance:** implementacja KWP1281 (bloki EDC15P+ + skaner DTC + detekcja VCDS) oraz stoper 0–100 / 80–120 z kalibracją.
* **Faza 4 — Emulator zmieniarki:** wspólny protokół ESP-NOW, ekran Audio, sterowanie muzyką z manetki.
* **Faza 5 — Offline ograniczenia prędkości (OSM):** skrypt Pythona do generowania kafelków z `.osm.pbf`, obsługa `ATGM336H` + microSD + dopasowanie z uwzględnieniem kierunku jazdy.
* **Faza 6 — Zasilanie automotive i montaż:** układ zasilania + Deep Sleep (`KL30`/`KL15`), auto-jasność PWM (`KL58d`/CAN), OTA przez Wi-Fi, testy drogowe i (opcjonalnie) zamówienie finalnej płytki PCB z KiCada.
