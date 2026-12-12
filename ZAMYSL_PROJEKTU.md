# OpenMFA++ — Zamysł projektu i architektura

Otwarty zamiennik wyświetlacza FIS/MFA+ dla **VW Passat B5 FL (3BG)** z licznikiem **1/2 FIS (`3B0 920 xxx` z CAN, IMMO3)** oraz silnikiem **1.9 TDI PD 8V (`ATJ`, Bosch EDC15P+)**, oparty na **ESP32-S3 N16R8** i ekranie IPS 3.5" w orientacji pionowej (`320×480`, ST7796, bez dotyku).

---

## 1. Główne założenia projektu

1. **Minimum = 100% funkcjonalności oryginalnego licznika:** wszystkie fabryczne kontrolki, ostrzeżenia (płyn spryskiwaczy, klocki hamulcowe, poziom/temp. oleju, płyn chłodniczy, rezerwa, otwarte drzwi itp.) oraz komputer pokładowy 2 pamięci (1 trip resetowana co 2h druga stała usuwana przez użytkownika) - spalania, pokonanych kilometrów, czas trasy muszą działać niezawodnie i natychmiastowo.
2. **Brak cięcia fabrycznych wiązek samochodu:** wszystkie sygnały fabryczne pobierane są bezinwazyjnie wewnątrz licznika (piny złączy `T32`/`T32a`, pady diod LED na PCB licznika). Jedynym dodatkowym przewodem spoza licznika jest niezależny EWENTUALNY I DODATKOWY **czujnik podciśnienia serwa hamulcowego**.
3. **Zachowanie oryginalnej płyty licznika:** fabryczne PCB licznika zostaje w obudowie — obsługuje immobilizer (IMMO3), 4 analogowe wskazówki, przebieg, brzęczyk oraz gateway CAN.
4. **OE FALLBACK:** tryb legacy imitujący oryginalny MFA+/FULL FIS 
5. **Pełna niezależność od karty SIM i abonamentów:** ograniczenia prędkości działają offline na bazie map OpenStreetMap (OSM) na karcie microSD + GPS `ATGM336H`.
6. **Łatwy rozwój i serwis:** aktualizacje oprogramowania przez **Wi-Fi OTA** (bez wyjmowania licznika z deski) oraz oddzielenie warstwy danych od UI (możliwość rozwijania interfejsu na biurku z symulatorem).

---

## 2. Funkcjonalności i widoki (UI / UX)

### Sterowanie
* **Oryginalna manetka wycieraczek z przyciskami MFA** (`GÓRA`, `DÓŁ`, `RESET` — krótkie i długie naciśnięcie).
* Ekran w wersji **bez dotyku** (brak warstwy dotykowej = mniejsza grubość, brak zbędnych refleksów za szybką licznika).

### Motywy wizualne (przełączalne w ustawieniach)
* **`OE FALLBACK`:** wierna imitacja fabrycznego czerwono-czarnego MFA+/FULL FIS-a (tylko standardowe dane MFA i fabryczne piktogramy, brak wskaźników „tuningowych").
* **`OEM+ B5 FL`:** nowoczesny, czytelny układ dopasowany kolorystycznie do starego wnętrza Passata B5 FL (głęboka czerń + akcenty czerwone, białe i niebieskie).
* **`Modern Dark` / `Sport`:** alternatywne układy graficzne (m.in. z większym naciskiem na wskaźniki silnika).

### System alertów priorytetowych (Overlay)
Niezależnie od aktualnie wybranego ekranu, krytyczne zdarzenia natychmiast przerywają widok i wyświetlają czytelny komunikat:
* **Krytyczne (czerwone):**
  * **Niskie podciśnienie serwa hamulcowego („UWAGA: PODCIŚNIENIE / TWARDY HAMULEC!”)** — zabezpieczenie przed typową awarią pompy tandemowej / nieszczelnością podciśnienia w TDI PD 8V,
  * Niskie ciśnienie oleju, przegrzanie płynu chłodzącego, poziom płynu hamulcowego / usterka hamulców, brak ładowania.
* **Ostrzegawcze (żółte/pomarańczowe):**
  * Niski poziom oleju (`G266`), niski poziom płynu spryskiwaczy, zużyte klocki hamulcowe, rezerwa paliwa, ostrzeżenie o gołoledzi (`≤ 4°C`).
* **Informacyjne:**
  * Rzut 2D samochodu z wizualizacją konkretnych otwartych drzwi (LP/PP/LT/PT), bagażnika i maski.

### Ekrany / Widoki
1. **Główny FIS (MFA 1 & MFA 2):**
   * **Górny pasek:** godzina, temp. zewnętrzna, aktualny **znak ograniczenia prędkości (OSM)**, skrócony pasek **utworu z emulatora zmieniarki**.
   * **Środek (przełączany manetką):** spalanie chwilowe (`l/h` na postoju, `l/100km` w ruchu), spalanie średnie, zasięg na baku, dystans, czas jazdy, średnia prędkość, prędkość cyfrowa, temperatura oleju.
   * **Dwie niezależne pamięci jak w OE:**
     * **MFA 1 (Trip):** zeruje się automatycznie po >2 h wyłączonego zapłonu (czas postoju liczony z zewnętrznego RTC `DS3231`) lub ręcznie (długi `RESET`).
     * **MFA 2 (Stała):** przechowywana trwale w NVS/Flash (bezpieczny zapis przy wyłączaniu zapłonu), zerowana wyłącznie ręcznie przez użytkownika.
2. **Multi-Gauge (Parametry live):**
   * Rzeczywista temperatura płynu chłodzącego (bez fabrycznego „przyklejania” wskazówki do 90°C),
   * Temperatura i poziom oleju (z czujnika `G266`),
   * **Podciśnienie serwa hamulcowego** (w barach / wykres słupkowy + status OK/UWAGA),
   * Napięcie akumulatora / ładowania,
   * Ciśnienie doładowania turbo (z K-Line, gdy aktywny widok — ~3–5 Hz z wygładzaniem w UI, po 2–3 s inicjalizacji KWP1281).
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
   * Mini-skaner błędów DTC w natywnym protokole VAG **`KWP1281`** (`0x07` odczyt / `0x05` kasowanie + polski słownik kodów VAG na SD/Flash — działa w pełni na `ATJ` mimo braku pełnego generic OBD-II) dla modułów: Silnik (`0x01`), ABS (`0x03`), Climatronic (`0x08`), Licznik (`0x17`), Komfort (`0x46`).
6. **Ustawienia i Serwis:**
   * **Jasność podświetlenia:** tryb **Auto** (powiązany z jasnością podświetlenia kokpitu `KL58d` / CAN jako punktem odniesienia + konfigurowalna krzywa min/max na dzień i noc) oraz tryb **Ręczny**.
   * Wybór motywu (w tym `OE FALLBACK`).
   * Kalibracja prędkości i spalania, próg alarmu podciśnienia serwa.
   * Sterowanie K-Line (`Auto na ekranach diag` / `Pauza dla VCDS`).
   * **Tryb serwisowy Wi-Fi:** aktualizacja firmware'u (OTA) + bezprzewodowe wgrywanie zaktualizowanych map OSM na kartę SD.

---

## 3. Źródła danych i integracja z autem (`3B0 920` / TDI PD 8V)

W Passacie B5 FL diagnostyka OBD/VAG odbywa się wyłącznie po **K-Line**, natomiast magistrale **CAN** służą do szybkiej, cyklicznej wymiany surowych ramek pomiędzy sterownikami. Projekt łączy **5 uzupełniających się źródeł danych**:

| Warstwa | Interfejs | Co pobieramy | Uwagi techniczne |
| :--- | :--- | :--- | :--- |
| **1. CAN Drivetrain (500 kbps)** | `MCP2515` + `TJA1050` (SPI3, 8 MHz) | Obroty (RPM), prędkość (w tym koła z ABS), temp. płynu, ciągły licznik dawki paliwa z EDC15P+, pedał gazu, moment obrotowy, tempomat, status ABS/ESP/Airbag/Check/świec, poziom paliwa z ramek `Kombi` | **Fail-safe Read-Only** (`MODE_LISTENONLY` + sprzętowo zablokowany pin `TXD` na `+5 V` + rezystory **`470 Ω`** w szereg na `CANH`/`CANL`, zdjęta zworka `J1`). 50–100 Hz, zerowe ryzyko zakłócenia magistrali |
| **2. CAN Comfort (100 kbps)** | `MCP2515` + `TJA1050` (wspólne SPI3, 8 MHz) | Otwarte drzwi (każde osobno + bagażnik), temp. zewnętrzna, poziom podświetlenia deski, stan centralnego zamka (opcjonalnie wybudzanie z `CANH`) | **Fail-safe Read-Only** (`MODE_LISTENONLY` + zablokowane `TXD` + rezystory **`470 Ω`** + zdjęta zworka `J1`). Odcinane zasilanie 5 V na postoju (`TJA1050` w stanie wysokiej impedancji). Do potwierdzenia brak błędów w VCDS `0x46`/`0x19` |
| **3. Czujnik oleju `G266` + oryginalne kontrolki LED** | GPIO/RMT (`G266`) + `2× 4-kan. PC817` → `MCP23017` (I2C, 16 wejść) | **G266 (Hella TOG PWM):** dokładna temp. oleju (°C) i poziom oleju. **Pady 6–8 zasłoniętych diod LED ze środka PCB:** płyn chłodniczy, klocki, rezerwa, spryskiwacze, **olej czerwony (ciśnienie) + olej żółty (poziom/czujnik)** + 2 kanały zapasowe (drzwi/bagażnik lub długie) | Oryginalny licznik sam filtruje chlupotanie płynów i progi czujników — wylutowane diody zastępują transoptory `PC817` (pełna izolacja galwaniczna; kontrolki na tarczach zostają fabryczne) |
| **4. K-Line (KWP1281 / KWP2000)** | UART + `L9637D` | Bloki pomiarowe EDC15P+ (boost, N75, korekcje wtrysków, synchro, MAF) oraz odczyt/kasowanie DTC | Aktywne wyłącznie na żądanie + detekcja ciszy na linii / ręczna pauza, aby nie kolidować z VCDS |
| **5. Czujnik podciśnienia serwa** | `ADS1115` (16-bit ADC po I2C) | Ciśnienie/podciśnienie w układzie wspomagania hamulców (+ napięcie akumulatora, 2 wolne kanały na przyszłość) | Alarm aktywny przy pracującym silniku (`RPM > 500`, po ustabilizowaniu po rozruchu) gdy podciśnienie spadnie poniżej progu; autokalibracja zera atmosferycznego przy `KL15 ON` i `RPM == 0` |

---

## 4. Architektura sprzętowa (Hardware)

### Lista głównych komponentów (BOM)
* **MCU:** `ESP32-S3 N16R8` (16 MB Flash, 8 MB Octal PSRAM, dual-core 240 MHz, Wi-Fi + BLE 5.0 + ESP-NOW).
* **Wyświetlacz:** `3.5" IPS LCD 320×480 (pion) ST7796 SPI` (**wersja bez dotyku**), podświetlenie sterowane tranzystorem MOSFET przez PWM (>2 kHz, niski próg minimalny na noc + opcjonalnie folia przyciemniająca dla głębszej czerni).
* **CAN Drivetrain (500k) + CAN Comfort (100k):** `2× moduł MCP2515 + TJA1050` (posiadane, kwarc **8 MHz** → w kodzie `MCP_8MHZ`) na wspólnym SPI3. Na obu modułach: zdjęta zworka `J1` (120 Ω), dzielniki `1 kΩ / 2 kΩ` na liniach powrotnych do ESP32 (`SO`/MISO, `INT_DRIVE`, `INT_COMFORT`), **fail-safe Read-Only** (przecięta ścieżka `TXD` pin 1 `TJA1050` podciągnięta przez `10 kΩ` do `+5 V` + rezystory zabezpieczające **`470 Ω`** w szereg z `CANH`/`CANL` tuż przy wtyczce licznika).
* **Zegar czasu rzeczywistego (RTC):** `DS3231` (I2C, bateryjka CR2032) — dokładna godzina (również w garażu bez GPS) i niezawodny pomiar 2 h postoju dla MFA 1 przy całkowicie wyłączonym zasilaniu ESP32.
* **K-Line:** transceiver `L9637D` (standard automotive 12V ↔ 3.3V UART).
* **Izolacja kontrolek LED i ekspander wejść:** `2× 4-kanałowy PC817` (8 kanałów z izolacją galwaniczną dla zasłoniętych diod środka — w tym osobno czerwona i żółta struktura konewki oleju) + `MCP23017` (I2C, 16 wejść: Port A = 8× LED przez PC817, Port B = manetka MFA przez diody szeregowe `BAT54` + zapas).
* **Przetwornik ADC:** `ADS1115` (I2C, 4 kanały 16-bit) — obsługa czujnika podciśnienia serwa, pomiaru napięcia zasilania + zapas na przyszłe czujniki (np. ciśnienie oleju).
* **GPS:** `ATGM336H` (UART) — wyłącznie pozycja i kierunek jazdy (`heading`) dla bazy ograniczeń prędkości OSM.
* **Pamięć masowa:** slot **microSD** (karta klasy **Industrial / High Endurance** odporna na mróz/upał; osobna linia SDMMC 1-bit, żeby odczyt map nie przycinał odświeżania ekranu).
* **Zasilanie samochodowe (samopodtrzymanie, ~0.01 mA na postoju):**
  * Zasilanie z `KL30` przez zabezpieczenie wejściowe (bezpiecznik polimerowy PTC, dioda przed odwrotną polaryzacją, dioda **TVS** `SMBJ18A` / `SMBJ24A`, filtr LC + kondensator podtrzymujący na spadki napięcia przy rozruchu TDI w mrozie).
  * Przetwornica **step-down (buck)** o szerokim zakresie wejściowym (min. 6–36 V) z pinem **`EN` (Enable)** sterowanym układem samopodtrzymania:
    * `KL15` (zapłon) przez diodę włącza `EN` → ESP32 wstaje (~0.5 s) i podtrzymuje `EN` swoim pinem `POWER_HOLD`.
    * Po zgaszeniu zapłonu ESP32 w ~0.5 s bezpiecznie zapisuje `MFA 1/2` i znacznik czasu z `DS3231` do NVS, odmontowuje microSD i zrzuca `POWER_HOLD = 0` → **cały układ (ESP32, LCD, GPS, oba `TJA1050`) zostaje całkowicie odcięty od zasilania (~0.01 mA poboru, zero ryzyka rozładowania akumulatora i zero wpływu na uśpione magistrale CAN)**.
    * **Opcjonalne wybudzanie po otwarciu drzwi (Faza 6):** wysokoimpedancyjny wyzwalacz (`100 kΩ` + dioda/tranzystor) na linii **`CANH` Comfort** (w uśpieniu 0 V, przy otwarciu pilota/drzwi impulsy +3.6 V) podpięty trzecią diodą do `EN` — budzi ekran powitalny jak Full FIS; po zamknięciu auta ekran gaśnie od razu, a ESP32 wyłącza przetwornicę po ustaniu ramek CAN Comfort.

### Wstępny budżet GPIO (`ESP32-S3 N16R8`)
> **Uwaga:** w wersji N16R8 z Octal PSRAM piny **GPIO 26–32** (Flash) oraz **GPIO 33–37** (Octal PSRAM) są zajęte. Piny **GPIO 19–20** zostają zarezerwowane na natywne USB (programowanie i debug). Unikać podpinania układów z zewnętrznym pull-up/pull-down do pinów strappingowych (**GPIO 0, 3, 45, 46**).

| Peryferium | Magistrala | Liczba pinów |
| :--- | :--- | :---: |
| Wyświetlacz ST7796 (`MOSI, SCLK, CS, DC, RST, BL_PWM`) | SPI2 (DMA) | 6 |
| Karta microSD (`CLK, CMD, D0`) | SDMMC 1-bit (niezależne od ekranu) | 3 |
| CAN Drivetrain 500k + CAN Comfort 100k (`2× MCP2515`) | Wspólne SPI3 (`MOSI, MISO, SCLK, CS1, INT1, CS2, INT2`) | 7 |
| K-Line (`L9637D`) | UART1 (`TX, RX`) | 2 |
| GPS `ATGM336H` | UART2 (`RX, TX`) | 2 |
| `MCP23017` + `ADS1115` + `DS3231` | I2C (`SDA, SCL, INT`) | 3 |
| Czujnik oleju `G266` (TOG PWM) | GPIO / RMT | 1 |
| Detekcja zapłonu `KL15` + podtrzymanie `POWER_HOLD` | GPIO | 2 |
| **Suma** | | **26 pinów** |

*(Manetka MFA wchodzi na Port B `MCP23017` przez diody szeregowe `BAT54` — nie zajmuje dodatkowych pinów ESP32).*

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
   * Upraszcza geometrię (np. algorytm Douglas-Peucker) i dzieli drogi na kompaktowe **binarne kafelki geograficzne** (np. siatka `0.05° × 0.05°`) ułożone w podkatalogach (np. `/osm/<lat>/<lon>.bin`), żeby nie zamulać systemu plików FAT32 przy mapie całej Europy.
   * Gotową paczkę kopiuje się na kartę microSD lub wgrywa przez tryb Wi-Fi.
2. **Wyszukiwanie na ESP32-S3:**
   * Na podstawie pozycji `(lat, lon)` z `ATGM336H` otwierany jest wyłącznie bieżący kafelek (i buforowany w PSRAM).
   * Dopasowanie do najbliższego odcinka drogi z uwzględnieniem **kierunku jazdy (`heading`)**, aby unikać łapania ograniczeń z wiaduktów i dróg równoległych.
   * Wygładzanie/histereza, żeby znak nie „migał” na skrzyżowaniach.

---

## 7. Stack programistyczny i architektura oprogramowania

### Narzędzia i biblioteki
* **IDE / Build:** **PlatformIO** z najnowszą platformą **`pioarduino`** (`Arduino-ESP32 3.x` oparte na najnowszym `ESP-IDF 5.x`) — łączy wygodę PlatformIO/Arduino z natywnym dostępem do nowoczesnych sterowników ESP-IDF (`esp_lcd` z DMA, RMT, FreeRTOS, ESP-NOW, OTA).
* **Grafika / UI:** **LVGL 9.x** + sterownik `esp_lcd` (SPI z DMA i *partial renderingiem* dla płynnych 30–60 FPS na `320×480`).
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
│ • CAN Drive (MCP2515 500k RO) │ │ • LVGL 9.x (SPI DMA)          │
│ • CAN Comfort (MCP2515 100k)  │ │ • Motywy (w tym OE FALLBACK)  │
│ • G266 PWM (RMT)              │ │ • Obsługa manetki MFA         │
│ • MCP23017 (diody LED OE)     │ │ • Kolejka alertów krytycznych │
│ • ADS1115 (podciśnienie + V)  │ │ • Kalkulator MFA 1 / MFA 2    │
│ • K-Line (KWP1281 na żądanie) │ │ • Stoper 0-100 / 80-120       │
│ • GPS ATGM336H + SD OSM       │ │ • Sterowanie jasnością PWM    │
│ • ESP-NOW (Zmieniarka Audio)  │ │ • Tryb serwisowy Wi-Fi OTA    │
│ • [Dev] Symulator biurkowy    │ │                               │
└───────────────────────────────┘ └───────────────────────────────┘
```

Dzięki odseparowaniu `VehicleState` od UI możemy uruchomić na ESP32 (na biurku, bez samochodu) moduł **Symulatora**, który zasila `VehicleState` realistycznymi danymi (jazda, przyspieszanie, spadek podciśnienia, otwieranie drzwi, utwory ze zmieniarki) i testować wszystkie ekrany oraz motywy przed montażem w aucie.

---

## 8. Checklista weryfikacyjna (zanim kupimy resztę gratów i zaczniemy ciąć)

1. **Przymiarka mechaniczna w liczniku-dawcy 1/2 FIS (`3B0 920`):**
   * Zmierz dokładnie suwmiarką zewnętrzne wymiary PCB upatrzonego modułu `3.5" ST7796` względem rozstawu silniczków wskazówek prędkościomierza i obrotomierza.
   * Jeśli PCB modułu będzie za szerokie — plan B to goły panel LCD z taśmą FPC (i własny mały adapter) lub ekran `2.8"–3.2"` o węższej ramce.
2. **Weryfikacja kontrolek w liczniku-dawcy (`3B0 920`):**
   * Kontrolki na tarczach zegarów zostają fabryczne; pod `2× 4-kan. PC817` + `MCP23017` trafiają wyłącznie zasłonięte diody ze środka (płyn chłodniczy, klocki, rezerwa, spryskiwacze, dwukolorowa konewka oleju: czerwona + żółta, opcjonalnie drzwi/bagażnik).
   * Sprawdzić na PCB dawcy polaryzację padów LED, czy pod konewką oleju są dwie struktury LED oraz czy górna krawędź ekranu 3.5" nie zasłoni niebieskiej kontrolki świateł drogowych.
   * Sprawdzić wartości rezystorów wejściowych na posiadanych modułach `PC817` (jeśli mają 3 kΩ pod 12–24 V, zmostkować przy podpinaniu w pady wylutowanych diod LED; wyjścia zasilić z 3.3 V).
3. **Specyfikacja zakupionego czujnika podciśnienia:**
   * Sprawdzić napięcie zasilania (5V czy 3.3V), zakres wyjściowy (np. `0.5–4.5 V`), czy jest absolutny czy względny (*gauge*) oraz dokładną skalę ciśnień (np. `-1.0` do `0` / `+1.0 bar`), żeby dobrze dobrać dzielnik przed `ADS1115` i wzór przeliczeniowy.
4. **Sniffing CAN i test VCDS w konkretnym Passacie B5 FL (`ATJ`):**
   * Zgrać 2-minutowy log z CAN Drivetrain (500k) i CAN Comfort (100k) na posiadanych modułach `MCP2515 + TJA1050` (`MODE_LISTENONLY`, `MCP_8MHZ`, zdjęta zworka `J1`, rezystory `470 Ω`) — otwieranie każdych drzwi, kręcenie ściemniaczem deski, włączanie świateł, przegazówka — żeby w 100% potwierdzić ID i bajty dla tego rocznika.
   * Po 5 minutach z podpiętym `TJA1050` na CAN Comfort sprawdzić w VCDS moduły `0x46` (Komfort) i `0x19` (Gateway), czy nie pojawia się błąd pracy jednoprzewodowej.

---

## 9. Plan etapów (Roadmapa)

* **Faza 0 — Weryfikacja i schemat:** przymiarka ekranu w liczniku-dawcy, inwentaryzacja kontrolek, schemat elektryczny w KiCad, zgranie logów CAN z auta.
* **Faza 1 — Szkielet projektu i UI na biurku:** konfiguracja PlatformIO (`pioarduino`) + LVGL 9 + ST7796 DMA + `VehicleState` + symulator biurkowy + podstawowe ekrany (MFA 1/2, Multi-Gauge, alerty, motyw `OE FALLBACK`).
* **Faza 2 — Integracja fizycznych sygnałów:** CAN 500k + CAN 100k, dekoder `G266` (olej), `MCP23017` (kontrolki LED OE), `ADS1115` (czujnik podciśnienia serwa + alarm twardego hamulca), manetka MFA.
* **Faza 3 — K-Line i Performance:** implementacja KWP1281 (bloki EDC15P+ + skaner DTC + detekcja VCDS) oraz stoper 0–100 / 80–120 z kalibracją.
* **Faza 4 — Emulator zmieniarki:** wspólny protokół ESP-NOW, ekran Audio, sterowanie muzyką z manetki.
* **Faza 5 — Offline ograniczenia prędkości (OSM):** skrypt Pythona do generowania kafelków z `.osm.pbf`, obsługa `ATGM336H` + microSD + dopasowanie z uwzględnieniem kierunku jazdy.
* **Faza 6 — Zasilanie automotive i montaż:** układ zasilania z samopodtrzymaniem na `EN` (`KL30`/`KL15`/`POWER_HOLD`) + RTC `DS3231` + opcjonalne wybudzanie z `CANH` Comfort, auto-jasność PWM (`KL58d`/CAN), OTA przez Wi-Fi, testy drogowe, elementy mocujące z ASA/ABS i (opcjonalnie) zamówienie finalnej płytki PCB z KiCada.
