# OpenMFA++ — Specyfikacja UX i mapowanie manetki MFA (3 przyciski → 6 akcji)

Sterowanie odbywa się wyłącznie fabryczną manetką wycieraczek MFA (bez dotyku), co daje **6 rozróżnialnych gestów**:
* **Krótkie naciśnięcie** (`< 450 ms`, wyzwalane przy puszczeniu): `UP`, `DOWN`, `RESET`
* **Długie naciśnięcie nawigacyjne** (`450 ms`, wyzwalane natychmiast z subtelnym wskaźnikiem): `LONG UP`, `LONG DOWN`
* **Długie naciśnięcie akcji/kasowania** (`900 ms`, z paskiem postępu na ekranie): `LONG RESET`

---

## 1. Złota zasada (spójność podczas jazdy bez patrzenia)

| Gest | Globalne znaczenie (ekrany główne) | Wewnątrz podmenu / trybu edycji |
| :--- | :--- | :--- |
| **`UP` (krótko)** | Poprzednia pozycja / strona na ekranie | W górę / zwiększ wartość |
| **`DOWN` (krótko)** | Następna pozycja / strona na ekranie | W dół / zmniejsz wartość |
| **`RESET` (krótko)** | Główna akcja kontekstowa ekranu (OK / przełącz) | Wybierz / zatwierdź wartość |
| **`LONG UP` (0.45 s)** | **Poprzedni ekran główny** (karuzela w lewo) | **Wstecz** (wyjście z edycji / podmenu) |
| **`LONG DOWN` (0.45 s)** | **Następny ekran główny** (karuzela w prawo) | **Wyjście do ekranu głównego FIS** (szybki powrót na trasę) |
| **`LONG RESET` (0.9 s)** | Akcja drugorzędna / zerowanie (z paskiem postępu) | Reset do wartości domyślnej / kasowanie DTC |

> **Dlaczego to działa w aucie?**
> Kierowca nigdy nie musi się zastanawiać „jak wyjść z tego ekranu”. Na każdym ekranie `LONG UP` / `LONG DOWN` zawsze przesuwa karuzelę ekranów (a w podmenu `LONG UP` cofa o poziom wyżej, `LONG DOWN` wraca od razu na FIS). Krótkie `UP`/`DOWN` zawsze operuje *wewnątrz* aktualnego widoku.

---

## 2. Mapa akcji dla każdego z 6 ekranów

### 1. Główny FIS (MFA 1 & MFA 2)
* `UP` / `DOWN` — przełączanie 8 pozycji MFA (Chwilowe, Średnie, Zasięg, Dystans, Czas jazdy, Śr. prędkość, Prędkość cyfrowa, Temp. oleju)
* `RESET` — przełącz **MFA 1 (Trip)** ↔ **MFA 2 (Stała)** *(identycznie jak w OE)*
* `LONG RESET` — zerowanie aktualnej pamięci MFA *(pasek postępu 0.9 s chroni przed przypadkowym skasowaniem MFA 2)*
* `LONG UP` / `LONG DOWN` — poprzedni / następny ekran

### 2. Multi-Gauge (Parametry Live)
* `UP` / `DOWN` — przełączanie 3 podstron:
  1. **Główne 2×2** (Płyn chłodzący, Olej G266, Podciśnienie serwa, Akumulator)
  2. **Turbo & Silnik** (Doładowanie K-Line + temp. płynu, oleju, napięcie)
  3. **Wykres podciśnienia serwa** (live oscyloskop + próg alarmu)
* `RESET` — pokaż / ukryj wartości szczytowe (**Peak Hold**)
* `LONG RESET` — zeruj zapamiętane wartości Peak Hold
* `LONG UP` / `LONG DOWN` — poprzedni / następny ekran

### 3. Audio (Emulator zmieniarki ESP-NOW)
* `UP` — **Poprzedni utwór (⏮)**
* `DOWN` — **Następny utwór (⏭)**
* `RESET` — **Play / Pauza (⏯)**
* `LONG RESET` — zmiana źródła (`BT` → `SD` → `AUX`)
* `LONG UP` / `LONG DOWN` — wyjście na poprzedni / następny ekran *(brak kolizji ze sterowaniem muzyką!)*

### 4. Performance (0–100 / 80–120 km/h)
* `UP` / `DOWN` — zmiana trybu (`0–100 km/h` ↔ `80–120 km/h` ↔ `Historia najlepszych`)
* `RESET` — uzbrój stoper (`GOTOWY`) / przerwij pomiar
* `LONG RESET` — wyzeruj aktualny wynik / historię
* `LONG UP` / `LONG DOWN` — poprzedni / następny ekran

### 5. Diagnostyka TDI PD (K-Line / KWP1281)
* `UP` / `DOWN` — przełączanie bloków: `011 Boost/N75`, `013/023 Wtryski/BIP`, `004 Synchro`, `003/007 MAF/EGR/IAT`, `Skaner DTC`
* `RESET` — pauza/wznowienie K-Line (dla VCDS), a na karcie `Skaner DTC` wejście do skanera modułów (`01`, `03`, `08`, `17`, `46`)
* `LONG RESET` — w skanerze DTC: skasuj błędy wybranego modułu (z potwierdzeniem przytrzymaniem)
* `LONG UP` / `LONG DOWN` — wyjście z DTC (wstecz) lub przełączenie ekranu głównego

### 6. Ustawienia i Serwis
* `UP` / `DOWN` — nawigacja po liście (lub zmiana wartości w trybie edycji)
* `RESET` — wejdź w edycję / przełącz opcję / zatwierdź
* `LONG UP` — anuluj/wstecz z edycji (na poziomie listy: poprzedni ekran)
* `LONG DOWN` — szybki powrót na Główny FIS
* `LONG RESET` — skrót awaryjny: natychmiastowe przełączenie **`OE FALLBACK`**

---

## 3. Alerty priorytetowe (Overlay)

1. **Krytyczne (Czerwone)** — np. niskie podciśnienie serwa, ciśnienie oleju, przegrzanie:
   * Natychmiast przerywają każdy ekran (poza trybem OTA).
   * Krótkie `RESET` wycisza pełnoekranowy alert na 15 s (zostawia pulsujący czerwony pasek u góry), po czym alert wraca, jeśli usterka nie ustąpiła.
2. **Ostrzegawcze (Żółte)** — np. płyn spryskiwaczy, klocki, rezerwa, niski poziom oleju, gołoledź ≤ 4°C:
   * Krótkie `RESET` zamyka planszę i zostawia małą żółtą ikonę w pasku statusu (aż do ustąpienia przyczyny lub ponownego zapłonu).
3. **Informacyjne (Drzwi 2D)** — otwarte drzwi / maska / klapa:
   * Pojawiają się automatycznie po otwarciu, znikają natychmiast po zamknięciu. Krótkie `RESET` chowa planszę podczas jazdy z niedomkniętą klapą (zostawia ikonkę w pasku).
