# OpenMFA++ — Specyfikacja UX i mapowanie manetki MFA (3 przyciski → 6 akcji)

Sterowanie odbywa się wyłącznie fabryczną manetką wycieraczek MFA (bez dotyku), co daje **6 rozróżnialnych gestów**:
* **Krótkie naciśnięcie** (`< 450 ms`, wyzwalane przy puszczeniu): `UP`, `DOWN`, `RESET`
* **Długie naciśnięcie nawigacyjne** (`450 ms`, sam pasek postępu u dołu bez zbędnego tekstu): `LONG UP`, `LONG DOWN`
* **Długie naciśnięcie akcji/kasowania** (`900 ms`, pasek postępu u dołu): `LONG RESET`

---

## 1. Złota zasada (spójność podczas jazdy bez patrzenia)

| Gest | Globalne znaczenie (ekrany główne) | Wewnątrz podmenu / trybu edycji |
| :--- | :--- | :--- |
| **`UP` (krótko)** | Poprzednia pozycja / strona / podgląd utworu | W górę / zwiększ wartość |
| **`DOWN` (krótko)** | Następna pozycja / strona / podgląd utworu | W dół / zmniejsz wartość |
| **`RESET` (krótko)** | Główna akcja kontekstowa ekranu (MFA 1/2, Odtwórz, OK) | Wybierz / zatwierdź wartość |
| **`LONG UP` (0.45 s)** | **Poprzedni ekran główny** (karuzela w lewo) | **Wstecz** (wyjście z edycji / podmenu) |
| **`LONG DOWN` (0.45 s)** | **Następny ekran główny** (karuzela w prawo) | **Powrót na Główny FIS** |
| **`LONG RESET` (0.9 s)** | Akcja drugorzędna / zerowanie | Reset / kasowanie DTC / skrót OE FALLBACK |

---

## 2. Mapa akcji dla każdego z 6 ekranów

### 1. Główny FIS (MFA 1 & MFA 2)
* Górny pasek: **duża temperatura zewnętrzna** (bez godziny — zegar jest w lewej tarczy licznika) + ikony ostrzeżeń + znak ograniczenia prędkości OSM.
* `UP` / `DOWN` — przełączanie 8 pozycji MFA
* `RESET` — przełącz **MFA 1 (Trip)** ↔ **MFA 2 (Stała)** *(jak w OE)*
* `LONG RESET` — zerowanie aktualnej pamięci MFA
* `LONG UP` / `LONG DOWN` — poprzedni / następny ekran

### 2. Multi-Gauge (Parametry Live)
* `UP` / `DOWN` — przełączanie 3 podstron (Główne 2×2, Doładowanie Turbo, Oscyloskop podciśnienia serwa)
* `RESET` — pokaż / ukryj wartości szczytowe (**Peak Hold**)
* `LONG RESET` — zeruj zapamiętane wartości Peak Hold
* `LONG UP` / `LONG DOWN` — poprzedni / następny ekran

### 3. Audio (Przeglądarka utworów — bez metadanych, same nazwy plików + marquee)
* Brak zbędnych informacji o źródle (BT/SD/AUX), ESP-NOW, autorze oraz numeracji `X/Y`.
* `UP` / `DOWN` — **przewijanie podglądu listy utworów (w przód / w tył) BEZ przerywania aktualnie grającej piosenki** (długie nazwy przewijają się płynnie jako marquee).
* `RESET` — **zatwierdź i odtwórz** podświetlony utwór z listy.
* `LONG RESET` — powrót kursorem na aktualnie grający utwór (lub restart od `00:00`, gdy kursor już na nim stoi).
* `LONG UP` / `LONG DOWN` — wyjście na poprzedni / następny ekran.

### 4. Performance (0–100 / 80–120 km/h)
* `UP` / `DOWN` — zmiana trybu (`0–100 km/h` ↔ `80–120 km/h` ↔ `Historia`)
* `RESET` — uzbrój stoper / przerwij pomiar
* `LONG RESET` — wyzeruj aktualny wynik
* `LONG UP` / `LONG DOWN` — poprzedni / następny ekran

### 5. Diagnostyka TDI PD (K-Line / KWP1281)
* `UP` / `DOWN` — bloki `011`, `013/023`, `004`, `003/007`, `Skaner DTC`
* `RESET` — pauza/wznowienie K-Line (dla VCDS) lub wejście do skanera DTC
* `LONG RESET` — w skanerze DTC: skasuj błędy wybranego modułu
* `LONG UP` / `LONG DOWN` — wyjście z DTC (wstecz) lub przełączenie ekranu głównego

### 6. Ustawienia i Serwis
* `UP` / `DOWN` — nawigacja po liście / zmiana wartości w edycji
* `RESET` — wejdź w edycję / przełącz / zatwierdź
* `LONG UP` — wstecz z edycji lub poprzedni ekran
* `LONG DOWN` — szybki powrót na Główny FIS
* `LONG RESET` — skrót awaryjny: natychmiastowe przełączenie **`OE FALLBACK`**
