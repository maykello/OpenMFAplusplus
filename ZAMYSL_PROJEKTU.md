# OpenMFA++ — Zamysł projektu i architektura

Otwarty zamiennik wyświetlacza FIS/MFA+ dla **VW Passat B5 FL (3BG)** z licznikiem **1/2 FIS (`3B0 920 xxx` z CAN, IMMO3)** oraz silnikiem **1.9 TDI PD 8V (`ATJ`, Bosch EDC15P+)**, oparty na **ESP32-S3 N16R8** i ekranie IPS 3.5" w orientacji pionowej (`320×480`, ST7796, bez dotyku).

---

## 1. Główne założenia projektu

1. **Minimum = 100% funkcjonalności oryginalnego licznika:** wszystkie fabryczne kontrolki, ostrzeżenia (płyn spryskiwaczy, klocki hamulcowe, poziom/temp. oleju, płyn chłodniczy, rezerwa, otwarte drzwi itp.) oraz komputer pokładowy 2 pamięci (1 trip resetowana co 2h druga stała usuwana przez użytkownika) - spalania, pokonanych kilometrów, czas trasy muszą działać niezawodnie i natychmiastowo.
2. **Brak cięcia fabrycznych wiązek samochodu:** wszystkie sygnały fabryczne pobierane są bezinwazyjnie wewnątrz licznika (piny złączy `T32`/`T32a`, pady diod LED na PCB licznika). Jedynym dodatkowym przewodem spoza licznika jest niezależny EWENTUALNY I DODATKOWY **czujnik podciśnienia serwa hamulcowego**.
3. **Zachowanie oryginalnej płyty licznika:** fabryczne PCB licznika zostaje w obudowie — obsługuje immobilizer (IMMO3), 4 analogowe wskazówki, przebieg, brzęczyk oraz gateway CAN.
4. **OE FALLBACK:** tryb legacy imitujący oryginalny MFA+/FULL FIS 
5. **Pełna niezależność od karty SIM i abonamentów:** ograniczenia prędkości, **fotoradary stacjonarne, kamery RedLight oraz odcinkowe pomiary prędkości (OPP z liczeniem średniej prędkości na żywo)** działają w 100% offline na bazie map OpenStreetMap (OSM) na karcie microSD + GPS `ATGM336H`.
6. **Łatwy rozwój i serwis:** aktualizacje oprogramowania przez **Wi-Fi OTA** (bez wyjmowania licznika z deski) oraz oddzielenie warstwy danych od UI (możliwość rozwijania interfejsu na biurku z symulatorem).

---

## 2. Funkcjonalności i widoki (UI / UX)

### Sterowanie (3 przyciski → 6 gestów)
* **Oryginalna manetka wycieraczek z przyciskami MFA** (`GÓRA`, `DÓŁ`, `RESET` — krótkie i długie naciśnięcie; pełna specyfikacja w `ui_prototype/UX_NAWIGACJA.md`):
  * Krótkie `GÓRA` / `DÓŁ` — nawigacja wewnątrz ekranu / przełączanie podkart / podgląd listy utworów.
  * Długie `GÓRA` (`0.45 s`) — poprzedni ekran główny (lub **Wstecz** w podmenu/edycji).
  * Długie `DÓŁ` (`0.45 s`) — następny ekran główny (lub szybki powrót na główny FIS).
  * Krótkie `RESET` — akcja główna (MFA 1↔2, zatwierdzenie utworu, Peak Hold, uzbrojenie stopera, OK, wyciszenie alertu).
  * Długie `RESET` (`0.9 s`) — zerowanie MFA / kasowanie DTC / skrót awaryjny `OE FALLBACK`.
  * Przy przytrzymaniu u dołu pojawia się sam czysty pasek postępu (bez zbędnych etykiet i wyskakujących nazw ekranów).
* Ekran w wersji **bez dotyku** (brak warstwy dotykowej = mniejsza grubość, brak zbędnych refleksów za szybką licznika).
* **Wielojęzyczność (słownik `i18n`):** przełączalny w ustawieniach język interfejsu (**Polski / English** + słownik kodów DTC), oparty o centralną tablicę tłumaczeń (`i18n.h`), łatwy do rozszerzenia o kolejne języki (np. DE).
* **Czysty język użytkownika:** na ekranie nie wyświetlamy technicznych nazw protokołów i czujników (`CAN`, `KWP1281`, `G266`, `ADS1115`, `ESP-NOW`) — wyłącznie zrozumiałe dla kierowcy parametry.

### Motywy wizualne (przełączalne w ustawieniach)
* **`OE FALLBACK`:** autentyczny, osobny 3-strefowy układ fabrycznego czerwono-czarnego VDO Full FIS (góra: tytuł audio / piktogramy ostrzegawcze / OPP; środek: pojedynczy duży odczyt klasycznego MFA z ramką pamięci `1`/`2` lub tekstowe menu z odwróconym podświetleniem; dół: duża temperatura zewnętrzna, bez zegara).
* **`OEM+ B5 FL`:** nowoczesny, minimalistyczny układ na czystej czerni `#000000` dopasowany do oryginalnego podświetlenia Passata B5 FL — diody **465–470 nm VW Indigo Blue (`#0A3BFF` / `#2E6BFF`)** + **625–630 nm VW Super Red (`#FF1A24`)**, z możliwością dostrojenia **temperatury barwowej (`-5..+5`, 5500K–7500K)** pod konkretny egzemplarz panelu IPS.
* **`Modern Dark` / `Sport`:** alternatywne motywy (surowy srebrno-biały minimalizm oraz wariant sportowy z czerwonymi akcentami i 20-segmentowymi bargrafami).

### System alertów priorytetowych i kontroli drogowych
Niezależnie od aktualnie wybranego ekranu, zdarzenia obsługiwane są według priorytetów (z oryginalnymi wektorowymi piktogramami VAG dla 7 przeniesionych kontrolek środka):
* **Krytyczne (czerwone Overlay):**
  * **Niskie podciśnienie serwa hamulcowego („UWAGA: PODCIŚNIENIE / TWARDY HAMULEC”)** — zabezpieczenie przed typową awarią pompy tandemowej / nieszczelnością podciśnienia w TDI PD 8V,
  * Niskie ciśnienie oleju (czerwona konewka), przegrzanie / brak płynu chłodzącego, usterka hamulców.
  * Krótkie `RESET` wycisza planszę na 15 s, zostawiając pulsującą czerwoną ikonę w górnym pasku.
* **Ostrzegawcze (żółte Overlay → deterministyczne ikony na górnym pasku):**
  * Niski poziom oleju, płyn spryskiwaczy, zużyte klocki hamulcowe, rezerwa paliwa, ostrzeżenie o gołoledzi (`≤ 4°C`).
  * Po zamknięciu planszy przez `RESET` w górnym pasku pozostają **wyłącznie deterministyczne ikony VAG** (bez tekstowych dopisków).
* **Informacyjne i drogowe (Offline OSM + GPS):**
  * Rzut 2D Passata B5 FL (**Variant** lub **Sedan**, przełączalne w ustawieniach) z wizualizacją konkretnych otwartych drzwi (LP/PP/LT/PT), klapy bagażnika i maski.
  * **Fotoradary stacjonarne i kamery RedLight:** nieinwazyjna belka pod górnym paskiem z ikoną, limitem i odliczaniem dystansu (czerwony puls przy przekroczeniu limitu).
  * **Odcinkowy Pomiar Prędkości (OPP):** belka z **bieżącą średnią prędkością na odcinku** (zielona w limicie / czerwona przy przekroczeniu), limitem i paskiem dystansu do bramki końcowej; przy nakładaniu się z RedLight/fotoradarem OPP spada do cienkiego paska tła i liczy średnią bez przerwy.

### Ekrany / Widoki (6 głównych ekranów)
1. **Główny FIS (MFA 1 & MFA 2):**
   * **Górny pasek:** duża temperatura zewnętrzna (bez godziny — zegar zostaje w lewej tarczy licznika), strefa deterministycznych ikon ostrzegawczych, aktualny **znak ograniczenia prędkości (OSM)**; pod spodem pasek aktualnie grającego utworu (z płynnym marquee) lub aktywna belka kontroli drogowej.
   * **Środek (przełączany manetką):** spalanie chwilowe (`l/h` na postoju, `l/100km` w ruchu), spalanie średnie, zasięg na baku, dystans, czas jazdy, średnia prędkość, prędkość cyfrowa, temperatura oleju.
   * **Dolna czwórka podglądu:** `Olej`, `Temp. płynu`, `Zasięg`, `Prędkość`.
   * **Dwie niezależne pamięci jak w OE:**
     * **MFA 1 (Trip):** zeruje się automatycznie po >2 h wyłączonego zapłonu (czas postoju z `DS3231`) lub ręcznie (długi `RESET`).
     * **MFA 2 (Stała):** przechowywana trwale w NVS/Flash, zerowana wyłącznie ręcznie.
2. **Parametry (Multi-Gauge — 3 podkarty: `SILNIK | TURBO | SERWO`):**
   * **Silnik:** rzeczywista temperatura płynu chłodzącego (bez fabrycznego „przyklejania” wskazówki do 90°C), temperatura i poziom oleju, podciśnienie serwa hamulcowego, napięcie akumulatora (+ tryb `Peak Hold`).
   * **Turbo:** ciśnienie doładowania na żywo + wysterowanie N75.
   * **Serwo:** live oscyloskop podciśnienia serwa hamulcowego z linią progu alarmowego.
3. **Audio (Dwupoziomowa przeglądarka: Foldery → Utwory, bez metadanych):**
   * U góry w obu widokach zostaje equalizer i pasek postępu aktualnie grającego utworu; cała reszta ekranu to lista nazw (bez autora, bez źródeł BT/SD/AUX i bez licznika `X/Y`, z płynnym marquee długich nazw).
   * **Widok utworów:** 7-wierszowa lista plików `.mp3` w otwartym folderze; `GÓRA` / `DÓŁ` przewija podgląd **bez przerywania muzyki**, krótkie `RESET` zatwierdza i odtwarza, a **długie `RESET` wychodzi poziom wyżej (lista 14 folderów)**.
   * **Widok folderów:** 14 folderów/płyt; wybrany folder ma marquee, a folder z aktualnie grającą piosenką wyświetla **podtytuł z nazwą grającego utworu**; krótkie `RESET` wchodzi w wybrany folder (nadal bez przerywania muzyki aż do wyboru utworu).
4. **`MFA++RACE` (3 podkarty: `0–100 | 80–120 | HISTORIA`):**
   * Stoper przyspieszenia oparty o kalibrowaną prędkość z CAN + zapis rekordów i historii przejazdów w NVS/SD.
5. **Diagnostyka (5 podkart: `TURBO | WTRYSK | ROZRZ. | DOLOT | BŁĘDY`):**
   * Podgląd parametrów silnika TDI PD na żywo (doładowanie zadane/rzeczywiste + N75, korekcje 4 pompowtryskiwaczy + BIP, kąt synchronizacji rozrządu, przepływomierz + EGR + temp. paliwa/dolotu).
   * Skaner błędów (natywny `KWP1281` `0x07`/`0x05`, słownik PL/EN) z zakładkami modułów (`SILNIK`, `ABS`, `KLIMA`, `LICZNIK`, `KOMFORT`) i znacznikami aktywnych błędów.
6. **Ustawienia:**
   * Motyw wizualny (w tym `OE FALLBACK`), **Język (`POLSKI` / `ENGLISH`)**, Nadwozie 2D (`Variant` / `Sedan`), Jasność (`Auto KL58d` / `Ręczna`), **Temp. barwowa (`-5..+5`, 5500K–7500K)**, Próg alarmu serwa, Kalibracja prędkości, Diagnostyka (`Auto` / `Pauza VCDS`), **Aktualizacja Wi-Fi (OTA + mapy OSM)**.

---

## 3. Źródła danych i integracja z autem (`3B0 920` / TDI PD 8V)

W Passacie B5 FL diagnostyka OBD/VAG odbywa się wyłącznie po **K-Line**, natomiast magistrale **CAN** służą do szybkiej, cyklicznej wymiany surowych ramek pomiędzy sterownikami. Projekt łączy **5 uzupełniających się źródeł danych**:

| Warstwa | Interfejs | Co pobieramy | Uwagi techniczne |
| :--- | :--- | :--- | :--- |
| **1. CAN Drivetrain (500 kbps)** | `MCP2515` + `TJA1050` (SPI3, 8 MHz) | Obroty (RPM), prędkość (w tym koła z ABS), temp. płynu, ciągły licznik dawki paliwa z EDC15P+, pedał gazu, moment obrotowy, tempomat, status ABS/ESP/Airbag/Check/świec, poziom paliwa z ramek `Kombi` | **Fail-safe Read-Only** (`MODE_LISTENONLY` + sprzętowo zablokowany pin `TXD` na `+5 V` + rezystory **`470 Ω`** w szereg na `CANH`/`CANL`, zdjęta zworka `J1`). 50–100 Hz, zerowe ryzyko zakłócenia magistrali |
| **2. CAN Comfort (100 kbps)** | `MCP2515` + `TJA1050` (wspólne SPI3, 8 MHz) | Otwarte drzwi (każde osobno + bagażnik), temp. zewnętrzna, poziom podświetlenia deski, stan centralnego zamka (opcjonalnie wybudzanie z `CANH`) | **Fail-safe Read-Only** (`MODE_LISTENONLY` + zablokowane `TXD` + rezystory **`470 Ω`** + zdjęta zworka `J1`). Odcinane zasilanie 5 V na postoju (`TJA1050` w stanie wysokiej impedancji). Do potwierdzenia brak błędów w VCDS `0x46`/`0x19` |
| **3. Czujnik oleju `G266` + oryginalne kontrolki LED** | GPIO/RMT (`G266`) + `2× 4-kan. PC817` → `MCP23017` (I2C, 16 wejść) | **G266 (Hella TOG PWM):** dokładna temp. oleju (°C) i poziom oleju. **Pady 6–8 zasłoniętych diod LED ze środka PCB:** płyn chłodniczy, klocki, rezerwa, spryskiwacze, **olej czerwony (ciśnienie) + olej żółty (poziom/czujnik)** + 2 kanały zapasowe (drzwi/bagażnik lub długie) | Oryginalny licznik sam filtruje chlupotanie płynów i progi czujników — wylutowane diody zastępują transoptory `PC817` (pełna izolacja galwaniczna; kontrolki na tarczach zostają fabryczne) |
| **4. K-Line (KWP1281 / KWP2000)** | UART + `L9637D` | Bloki pomiarowe EDC15P+ (boost, N75, korekcje wtrysków, synchro, MAF) oraz odczyt/kasowanie DTC | Aktywne wyłącznie na żądanie + detekcja ciszy na linii / ręczna pauza, aby nie kolidować z VCDS |
| **5. Pomiar napięcia akumulatora (`VBAT`)** | Wbudowany ADC1 ESP32-S3 (`GPIO 3`) | Napięcie akumulatora przez dzielnik `47 kΩ / 10 kΩ` + `100 nF` (fabryczna kalibracja eFuse `analogReadMilliVolts()`) | Bez `ADS1115` w `Rev v0.4`. Opcjonalny czujnik podciśnienia serwa (`ADS1115` `0x48`) jest obsługiwany automatycznie w firmware, jeśli kiedyś zostanie dołożony po I2C |

---

## 4. Architektura sprzętowa (Hardware)

### Lista głównych komponentów (BOM)
* **MCU:** `ESP32-S3 N16R8` (16 MB Flash, 8 MB Octal PSRAM, dual-core 240 MHz, Wi-Fi + BLE 5.0 + ESP-NOW).
* **Wyświetlacz:** `3.5" IPS LCD 320×480 (pion) ST7796 SPI` (**wersja bez dotyku**), podświetlenie sterowane tranzystorem MOSFET przez PWM (>2 kHz, niski próg minimalny na noc + opcjonalnie folia przyciemniająca dla głębszej czerni).
* **CAN Drivetrain (500k) + CAN Comfort (100k):** `2× moduł MCP2515 + TJA1050` (posiadane, kwarc **8 MHz** → w kodzie `MCP_8MHZ`) na wspólnym SPI3. Na obu modułach: zdjęta zworka `J1` (120 Ω), dzielniki `1 kΩ / 2 kΩ` na liniach powrotnych do ESP32 (`SO`/MISO, `INT_DRIVE`, `INT_COMFORT`), **fail-safe Read-Only** (przecięta ścieżka `TXD` pin 1 `TJA1050` podciągnięta przez `10 kΩ` do `+5 V` + rezystory zabezpieczające **`470 Ω`** w szereg z `CANH`/`CANL` tuż przy wtyczce licznika).
* **Zegar czasu rzeczywistego (RTC):** `DS3231` (I2C, bateryjka CR2032) — dokładna godzina (również w garażu bez GPS) i niezawodny pomiar 2 h postoju dla MFA 1 przy całkowicie wyłączonym zasilaniu ESP32.
* **K-Line:** transceiver `L9637D` (standard automotive 12V ↔ 3.3V UART).
* **Izolacja kontrolek LED i ekspander wejść:** `2× 4-kanałowy PC817` (8 kanałów z izolacją galwaniczną dla zasłoniętych diod środka — w tym osobno czerwona i żółta struktura konewki oleju) + `MCP23017` (I2C, 16 wejść: Port A = 8× LED przez PC817, Port B = manetka MFA przez diody szeregowe `BAT54` + zapas).
* **Pomiar napięcia akumulatora (`VBAT`):** dzielnik `47 kΩ / 10 kΩ` + filtr `100 nF` bezpośrednio na `GPIO 3` (`ADC1_CH2` ESP32-S3, skalibrowany fabrycznie). *(Moduł `ADS1115` + czujnik podciśnienia serwa odłożone jako opcjonalna rozbudowa po I2C).*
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
* **Wspólny protokół:** współdzielony plik nagłówkowy `changer_protocol.h` z prostymi, wersjonowanymi strukturami binarnymi pod przeglądarkę utworów (14 płyt × 99 plików `.mp3`, bez metadanych artysty):
  * **Emulator → OpenMFA++:** status połączenia, nazwa aktualnie odtwarzanego pliku `.mp3`, czas utworu (`elapsed` / `total`) oraz okno 7 sąsiednich nazw plików wokół kursora podglądu (`preview_window[7]`).
  * **OpenMFA++ → Emulator:** komendy z manetki MFA (`PREVIEW_PREV`, `PREVIEW_NEXT`, `PLAY_PREVIEW`, `RESTART_CURRENT`).

---

## 6. Offline ograniczenia prędkości, fotoradary, RedLight i OPP (OpenStreetMap)

Brak karty SIM i brak zależności od telefonu dzięki własnej, lekkiej bazie kafelkowej na karcie microSD:

1. **Generator map na PC (skrypt Python w tym repozytorium):**
   * Pobiera darmowe pliki `.osm.pbf` z Geofabrik (np. Polska + wybrane kraje / cała Europa).
   * Wyciąga:
     * drogi z tagiem `maxspeed` (z uzupełnianiem domyślnych limitów kraju wg klasy drogi), flagą `oneway` oraz opcjonalnym `opp_id` i kilometrażem odcinka,
     * **fotoradary stacjonarne** (`highway=speed_camera` + `maxspeed` + azymut `direction` wyliczany z geometrii drogi, jeśli brak w tagu),
     * **kamery przejazdu na czerwonym świetle — RedLight** (`enforcement=red_light` / `enforcement=traffic_signals`),
     * **odcinkowe pomiary prędkości — OPP** (relacje `type=enforcement` + `enforcement=average_speed` wraz z bramkami `device`/`from`/`to` i odcinkami `section`).
   * Obsługuje opcjonalny lokalny plik nadpisań **`custom_cameras.csv`** (np. do ręcznego dopisania świeżo uruchomionych skrzyżowań RedLight lub nowych odcinków OPP przed aktualizacją OSM).
   * Upraszcza geometrię (Douglas-Peucker) i pakuje drogi oraz punkty/odcinki kontroli w kompaktowe **binarne kafelki geograficzne** (`/osm/<lat>/<lon>.bin`), żeby nie zamulać FAT32.
   * Gotową paczkę kopiuje się na kartę microSD lub wgrywa przez tryb Wi-Fi.
2. **Map Matching i logika wielozdarzeniowa na ESP32-S3 (GPS `ATGM336H` + CAN 50 Hz):**
   * **Dopasowanie do właściwej drogi (Scoring):** ocena odcinków z buforowanego kafelka (`< 25 m`) na bazie: (a) odległości prostopadłej, (b) zgodności azymutu `heading` z kierunkiem drogi (odrzuca wiadukty ~90° i przeciwną nitkę `oneway` ~180°), (c) histerezy ciągłości („lepkość” bieżącej drogi chroniąca przed przeskokiem na drogę serwisową).
   * **Detekcja kamer punktowych przed autem:** dodatni iloczyn skalarny wektora `GPS → Kamera` z kierunkiem jazdy (`< ±35°`), odległość od dopasowanej polilinii `< 15 m` oraz zgodność azymutu kamery (`±45°`); natychmiastowe wygaszenie po minięciu lub skręcie w bok.
   * **Dwa niezależne kanały w `VehicleState` (`ActiveOPP` + `UpcomingCameras[]`):**
     * Aktywny OPP działa w tle bez przerywania liczenia średniej; gdy podczas OPP zbliżamy się do **RedLight** lub **fotoradaru**, główna belka pokazuje pilne zdarzenie punktowe, a bezpośrednio pod nią cienki pasek tła wyświetla bieżącą średnią prędkość i dystans OPP (po minięciu punktu belka wraca do pełnego widoku OPP).
   * **Tunelowe liczenie OPP z prędkości CAN:** po wykryciu wjazdu przez bramkę startową (`< 30 m`, zgodny azymut) dystans całkujemy z kalibrowanej prędkości CAN (`50 Hz`, $\Delta s = v_{\text{CAN}} \cdot \Delta t$) z korekcją GPS pod otwartym niebem — dzięki temu **OPP działa bezbłędnie także w tunelach** (gdzie GPS traci zasięg).
   * **Zakończenie / anulowanie OPP:** (1) przejazd przez bramkę końcową lub `remDist <= 0`, (2) zjazd z trasy (ważny fix GPS poza korytarzem `opp_id` `> 40 m` przez `~8 s`), (3) zawrócenie (`Δheading > 135°` i oddalanie przez `> 5 s`).

---

## 7. Stack programistyczny i architektura oprogramowania

### Narzędzia i biblioteki
* **IDE / Build:** **PlatformIO** z platformą **`pioarduino`** (`Arduino-ESP32 3.x` oparte na `ESP-IDF 5.x`) — łączy wygodę PlatformIO z natywnym dostępem do sterowników ESP-IDF (`esp_lcd` z DMA, RMT, FreeRTOS, ESP-NOW, OTA).
* **Grafika / UI:** **LVGL 9.x** + sterownik `esp_lcd` (SPI z DMA i *partial renderingiem* dla płynnych 30–60 FPS na `320×480`), maski alfa A8 wygenerowane z wektorowych ikonek VAG, natywny marquee (`LV_LABEL_LONG_SCROLL_CIRCULAR`) oraz moduł wielojęzyczności **`i18n.h` (`PL` / `EN`)**.
* **Prototypowanie UX/UI:** interaktywny symulator kokpitu `3B0 920` + `320×480` w katalogu `ui_prototype/` (zgodny 1:1 z docelowym układem LVGL 9).
* **Narzędzia PC:** **Python 3** (generator kafelków OSM + fotoradary/RedLight/OPP, konwerter SVG → maski A8 LVGL, analizator logów CAN).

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

## 9. Aktualny plan rozwoju (Roadmapa)

> Legenda: `[x]` ukończone • `[~]` w toku / czeka na testy w aucie • `[ ]` do realizacji

* **[~] Faza 0 — Hardware, schemat i sniff CAN:**
  * `[x]` Uproszczony, 1-arkuszowy schemat elektryczny w KiCad 10 (`hardware/OpenMFAplusplus.kicad_sch`, Rev v0.4, 0 błędów ERC — bez `74HCT125` i `ADS1115`, `VBAT` na `GPIO 3` ADC1).
  * `[x]` Gotowy firmware sniffera CAN `MCP2515` (`Sniff/esp32_can_sniffer/`, `500k`/`100k`, `LISTEN_ONLY`).
  * `[ ]` Przymiarka mechaniczna ekranu w liczniku-dawcy `3B0 920` i inwentaryzacja padów LED.
  * `[ ]` Zgranie logów CAN Drivetrain (`500k`, w tym tempomat `0x288`) i CAN Comfort (`100k`) bezpośrednio za licznikiem + korekta schematu pod wyniki sniffa.
* **[x] Faza 1A — Projekt UX/UI i symulator kokpitu (`ui_prototype/`):**
  * `[x]` Mapa 6 gestów manetki MFA (`UX_NAWIGACJA.md`), 6 ekranów (`FIS`, `Parametry`, `Audio`, `MFA++RACE`, `Diagnostyka`, `Ustawienia`), 4 motywy (w tym autentyczny 3-strefowy `OE FALLBACK` i `OEM+ B5 FL` 465–470 nm z kalibracją barwy).
  * `[x]` 7 oryginalnych ikonek VAG, rzut 2D `Variant`/`Sedan`, dwukanałowe alerty drogowe (`OPP` + `RedLight`/`Fotoradar`), słownik **`i18n` (`PL` / `EN`)**.
* **[ ] Faza 1B — Docelowy firmware `firmware/` (LVGL 9 na biurku):**
  * Konfiguracja PlatformIO (`pioarduino`) + LVGL 9 + `esp_lcd` ST7796 DMA + `VehicleState` + `i18n.h` + symulator biurkowy + przeniesienie 1:1 zatwierdzonego UI (z automatyczną konwersją ikonek VAG SVG → maski A8).
* **[ ] Faza 2 — Integracja fizycznych sygnałów (po wynikach sniffa):**
  * Dekoder CAN `500k` + `100k` (w tym tempomat `0x288`, jeśli Bajt 4 dostępny), `G266` (olej), `MCP23017` (7 diod LED OE + manetka MFA), `ADS1115` (podciśnienie serwa + alarm twardego hamulca + VBAT).
* **[ ] Faza 3 — K-Line i `MFA++RACE`:**
  * Implementacja `KWP1281` (bloki pomiarowe EDC15P+ + skaner DTC ze słownikiem `PL`/`EN` + pauza pod VCDS) oraz stoper `0–100` / `80–120` z zapisem historii w NVS/SD.
* **[ ] Faza 4 — Emulator zmieniarki (ESP-NOW):**
  * Wspólny protokół `changer_protocol.h` pod 7-wierszową przeglądarkę `.mp3` (podgląd bez przerywania + zatwierdzanie `RESET`, obsługa 14 płyt × 99 utworów).
* **[ ] Faza 5 — Offline mapy, fotoradary, RedLight i OPP (OSM):**
  * Generator kafelków binarnych w Pythonie (`.osm.pbf` + `custom_cameras.csv`), obsługa GPS `ATGM336H` + microSD, lekki Map Matching na ESP32-S3, dwukanałowa kolejka kamer oraz tunelowy kalkulator średniej prędkości OPP z CAN 50 Hz.
* **[ ] Faza 6 — Zasilanie automotive, OTA i montaż w aucie:**
  * Układ samopodtrzymania na `EN` (`KL30`/`KL15`/`POWER_HOLD`) + RTC `DS3231` + opcjonalne wybudzanie z `CANH` Comfort, auto-jasność PWM (`KL58d`), serwis Wi-Fi (OTA + wgrywanie map), testy drogowe, mocowanie z ASA/ABS i (opcjonalnie) finalna płytka carrier PCB z KiCada.
