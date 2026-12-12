#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
OpenMFA++ — Faza 0: ELM327 USB CAN Sniffer & Probe (Passat B5 FL / 3B0 920 / EDC15P+)

Zapisuje każdy sniff do folderu Sniff/ z datą i godziną w nazwie pliku:
    Sniff/sniff_YYYY-MM-DD_HH-MM-SS.txt

Użycie:
    python Sniff/skrypt.py
    python Sniff/skrypt.py --port COM4
    python Sniff/skrypt.py --port COM4 --baud 38400
"""

import argparse
import datetime
import os
import re
import sys
import time
from collections import OrderedDict
from typing import Dict, List, Optional, Tuple

try:
    import serial
    import serial.tools.list_ports
except ImportError:
    print("BLAD: Brak biblioteki pyserial. Zainstaluj ja poleceniem:")
    print("    pip install pyserial")
    sys.exit(1)


BAUD_CANDIDATES = [38400, 115200, 500000, 9600, 230400]

# Typowe ID magistrali CAN Drivetrain (500 kbps) dla VW Passat B5 FL (3B0 920 / EDC15P+)
VAG_DRIVETRAIN_IDS = OrderedDict([
    ("280", "Motor_1 (RPM, pedal gazu, moment, status)"),
    ("288", "Motor_2 (temp. plynu, tempomat, hamulec)"),
    ("380", "Motor_3 (pedal, moment, dolot)"),
    ("480", "Motor_5 (ciagly licznik spalania uL, swiece, Check)"),
    ("488", "Motor_6 (moment / status ECU)"),
    ("580", "Motor_7 (rozne / paliwo / olej)"),
    ("588", "Motor_Flexia / inne ECU"),
    ("1A0", "Bremse_1 (ABS/ESP, predkosc)"),
    ("2A0", "Bremse_2 (status hamulcow)"),
    ("4A0", "Bremse_3 (predkosci 4 kol)"),
    ("5A0", "Bremse_5 (predkosc pojazdu / ABS)"),
    ("320", "Kombi_1 (licznik: predkosc, reczny, kontrolki)"),
    ("420", "Kombi_2 (licznik: poziom paliwa, temp. zewn. / olej)"),
    ("520", "Kombi_3 (licznik: przebieg, temp. oleju G266, czas)"),
    ("050", "Airbag_1 (status poduszek)"),
    ("5E0", "Climatronic / AC"),
])

# Typowe ID magistrali CAN Comfort (100 kbps) dla VW Passat B5 FL (1C0 959 799 / 3B0 920 829A)
VAG_COMFORT_IDS = OrderedDict([
    ("271", "Zaciski zasilania (KL15 / styk S / zaplon)"),
    ("291", "Centralny zamek / pilot"),
    ("381", "Drzwi LP (kierowca)"),
    ("383", "Drzwi PP (pasazer)"),
    ("385", "Drzwi LT"),
    ("387", "Drzwi PT"),
    ("470", "Kombi Comfort (drzwi / klapa / status)"),
    ("531", "Podswietlenie deski / sciemniacz"),
    ("571", "Zasilanie / komfort"),
    ("621", "Oswietlenie wnetrza / zewnetrzne"),
    ("635", "Podswietlenie / sciemniacz (wariant)"),
    ("651", "Licznik: czas / dane komfortu"),
    ("65D", "Licznik: zegar / przebieg / temp."),
    ("661", "Radio / audio"),
])

# Wzorzec linii z ramka 11-bit CAN po ATH1 + ATS1 (np. "280 09 20 12 00 40 00 00 11")
CAN_LINE_RE = re.compile(r"^\s*([0-9A-Fa-f]{3})\s+((?:[0-9A-Fa-f]{2}\s*){1,8})$")


class Logger:
    def __init__(self, filepath: str):
        self.filepath = filepath
        self._fp = open(filepath, "w", encoding="utf-8")

    def log(self, text: str = "", echo: bool = True) -> None:
        if echo:
            print(text)
        self._fp.write(text + "\n")
        self._fp.flush()

    def close(self) -> None:
        self._fp.close()


def choose_port(cli_port: Optional[str]) -> str:
    if cli_port:
        return cli_port

    ports = list(serial.tools.list_ports.comports())
    if not ports:
        print("Nie wykryto zadnego portu COM! Podepnij ELM327 USB i sprobuj ponownie.")
        sys.exit(1)

    print("\nWykryte porty COM:")
    for idx, p in enumerate(ports, start=1):
        print("  [{}] {} — {}".format(idx, p.device, p.description))

    if len(ports) == 1:
        default_port = ports[0].device
        ans = input("\nNacisnij Enter, aby uzyc {} (lub wpisz inny port, np. COM4): ".format(default_port)).strip()
        return ans if ans else default_port

    while True:
        ans = input("\nWybierz numer portu [1-{}] lub wpisz nazwe (np. COM4): ".format(len(ports))).strip()
        if ans.upper().startswith("COM"):
            return ans.upper()
        if ans.isdigit():
            i = int(ans)
            if 1 <= i <= len(ports):
                return ports[i - 1].device
        print("Nieprawidlowy wybor, sprobuj ponownie.")


def read_until_prompt(ser: serial.Serial, timeout: float = 2.0) -> str:
    deadline = time.time() + timeout
    chunks = []
    while time.time() < deadline:
        waiting = ser.in_waiting
        if waiting:
            data = ser.read(waiting).decode("ascii", errors="replace")
            chunks.append(data)
            if ">" in data:
                break
        else:
            time.sleep(0.01)
    return "".join(chunks)


def send_cmd(ser: serial.Serial, cmd: str, timeout: float = 2.0) -> str:
    ser.reset_input_buffer()
    ser.write((cmd + "\r").encode("ascii"))
    ser.flush()
    raw = read_until_prompt(ser, timeout=timeout)
    # Usun prompt '>' i znormalizuj znaki konca linii
    cleaned = raw.replace("\r", "\n").replace(">", "").strip()
    lines = [ln.strip() for ln in cleaned.splitlines() if ln.strip()]
    # Jesli echo bylo wlaczone, usun pierwsza linie jesli jest identyczna z komenda
    if lines and lines[0].upper() == cmd.upper():
        lines = lines[1:]
    return "\n".join(lines)


def abort_monitor(ser: serial.Serial) -> None:
    """Przerywa aktywny tryb ATMA i czeka na powrot promptu '>'."""
    ser.write(b"\r")
    ser.flush()
    time.sleep(0.15)
    resp = read_until_prompt(ser, timeout=1.0)
    if ">" not in resp:
        ser.write(b" \r")
        ser.flush()
        read_until_prompt(ser, timeout=1.0)
    ser.reset_input_buffer()


def connect_elm(port: str, forced_baud: Optional[int], logger: Logger) -> Tuple[serial.Serial, int, str]:
    bauds = [forced_baud] if forced_baud else BAUD_CANDIDATES
    for baud in bauds:
        logger.log("Proba polaczenia: {} @ {} bps...".format(port, baud))
        ser = None
        try:
            ser = serial.Serial(port=port, baudrate=baud, timeout=0.2, write_timeout=1.0)
            time.sleep(0.25)
            ser.reset_input_buffer()
            ser.write(b"\r")
            time.sleep(0.1)
            ser.reset_input_buffer()

            resp = send_cmd(ser, "ATZ", timeout=2.5)
            if "ELM" in resp.upper() or "STN" in resp.upper() or "OBD" in resp.upper():
                logger.log("Polaczono! Odpowiedz ATZ: {}".format(resp.replace("\n", " | ")))
                return ser, baud, resp

            # Czasem ATZ wymaga ponowienia lub wystarczy ATI
            resp_i = send_cmd(ser, "ATI", timeout=1.5)
            if "ELM" in resp_i.upper() or "STN" in resp_i.upper():
                logger.log("Polaczono! Odpowiedz ATI: {}".format(resp_i.replace("\n", " | ")))
                return ser, baud, resp_i

            ser.close()
        except Exception as exc:
            logger.log("  Nieudane ({} bps): {}".format(baud, exc))
            if ser is not None:
                try:
                    ser.close()
                except Exception:
                    pass

    logger.log("\nBLAD: Nie udalo sie skomunikowac z ELM327 na porcie {}.".format(port))
    logger.log("Sprawdz: czy wybrales dobry port COM, czy ELM327 jest wpiety w OBD i ma zasilanie.")
    sys.exit(1)


def capture_atma(ser: serial.Serial, duration: float, max_lines: int = 250) -> Tuple[List[str], bool]:
    """
    Uruchamia ATMA przez okreslony czas i zbiera surowe linie.
    Zwraca (lista_linii, czy_wystapil_buffer_full).
    """
    ser.reset_input_buffer()
    ser.write(b"ATMA\r")
    ser.flush()

    deadline = time.time() + duration
    buf = ""
    lines = []  # type: List[str]
    buffer_full = False

    while time.time() < deadline and len(lines) < max_lines:
        waiting = ser.in_waiting
        if waiting:
            chunk = ser.read(waiting).decode("ascii", errors="replace")
            buf += chunk
            while "\r" in buf or "\n" in buf:
                parts = re.split(r"[\r\n]+", buf, maxsplit=1)
                line = parts[0].strip()
                buf = parts[1] if len(parts) > 1 else ""
                if not line or line == ">":
                    continue
                upper = line.upper()
                if "BUFFER FULL" in upper:
                    buffer_full = True
                    break
                if "STOPPED" in upper or "NO DATA" in upper or "CAN ERROR" in upper:
                    lines.append(line)
                    break
                lines.append(line)
            if buffer_full or ">" in chunk:
                break
        else:
            time.sleep(0.005)

    abort_monitor(ser)
    return lines, buffer_full


def parse_can_lines(raw_lines: List[str]) -> Dict[str, List[str]]:
    found = OrderedDict()  # type: Dict[str, List[str]]
    for ln in raw_lines:
        m = CAN_LINE_RE.match(ln)
        if not m:
            continue
        can_id = m.group(1).upper()
        payload = " ".join(m.group(2).upper().split())
        if can_id not in found:
            found[can_id] = []
        found[can_id].append(payload)
    return found


def main() -> None:
    parser = argparse.ArgumentParser(description="OpenMFA++ ELM327 USB CAN Sniffer (Faza 0)")
    parser.add_argument("--port", help="Port COM, np. COM4", default=None)
    parser.add_argument("--baud", type=int, help="Wymus predkosc, np. 38400 lub 115200", default=None)
    parser.add_argument("--duration", type=float, help="Czas testu ATMA w sekundach (domyslnie 2.5)", default=2.5)
    parser.add_argument("--id-duration", type=float, help="Czas nasluchu na pojedyncze ID w sekundach (domyslnie 1.2)", default=1.2)
    parser.add_argument("--both", action="store_true", help="Zawsze sprawdz oba CAN (500k i 100k), nawet jesli 500k zadziala")
    args = parser.parse_args()

    # Zawsze zapisuj plik w folderze, w ktorym lezy ten skrypt (Sniff/)
    script_dir = os.path.dirname(os.path.abspath(__file__))
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d_%H-%M-%S")
    log_path = os.path.join(script_dir, "sniff_{}.txt".format(timestamp))

    port = choose_port(args.port)
    logger = Logger(log_path)

    logger.log("================================================================")
    logger.log("OpenMFA++ — ELM327 USB CAN Sniff (Faza 0)")
    logger.log("Data: {}".format(datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")))
    logger.log("Plik logu: {}".format(log_path))
    logger.log("================================================================\n")

    ser = None
    try:
        ser, baud, _ = connect_elm(port, args.baud, logger)

        # Podstawowa konfiguracja ELM327
        init_cmds = [
            ("ATE0", "Wylaczenie echa"),
            ("ATL0", "Wylaczenie dodatkowych LF"),
            ("ATS1", "Spacje miedzy bajtami"),
            ("ATH1", "Wyswietlanie naglowkow / ID CAN"),
            ("ATAL", "Dlugie ramki"),
            ("ATCAF0", "Surowy format CAN (bez ISO-TP)"),
            ("ATCSM1", "Cichy nasluch CAN Silent Mode (opcjonalny)"),
            ("ATI", "Wersja adaptera"),
            ("ATRV", "Napiecie akumulatora"),
            ("ATSP6", "Protokol: ISO 15765-4 CAN 11-bit 500 kbps"),
            ("ATDP", "Aktywny protokol"),
        ]

        logger.log("\n--- 1. Inicjalizacja ELM327 ---")
        for cmd, desc in init_cmds:
            resp = send_cmd(ser, cmd, timeout=1.5)
            logger.log("  {:<8} ({}) -> {}".format(cmd, desc, resp.replace("\n", " | ")))

        all_detected = OrderedDict()  # type: Dict[str, List[str]]

        # Test 1: Pelny ATMA (nasluch wszystkiego na 500 kbps)
        logger.log("\n--- 2. Test ATMA (CAN 500 kbps — wszystkie ramki, {} s) ---".format(args.duration))
        atma_lines, buf_full = capture_atma(ser, duration=args.duration, max_lines=300)
        atma_parsed = parse_can_lines(atma_lines)

        logger.log("  Odebrano linii: {} | Rozpoznano unikalnych ID: {} | BUFFER FULL: {}".format(
            len(atma_lines), len(atma_parsed), "TAK" if buf_full else "NIE"
        ))

        if atma_lines:
            logger.log("  Surowe probki z ATMA (max 40 pierwszych linii):", echo=False)
            for ln in atma_lines[:40]:
                logger.log("    " + ln, echo=False)

        for cid, payloads in atma_parsed.items():
            all_detected.setdefault(cid, []).extend(payloads)

        # Test 2: Celowany skan kluczowych ID VAG (bez BUFFER FULL!)
        logger.log("\n--- 3. Celowany skan ID VAG Drivetrain (AT CRA <ID>, {} s / ID) ---".format(args.id_duration))
        probe_ids = list(VAG_DRIVETRAIN_IDS.keys())
        # Dorzuc ewentualne dodatkowe ID znalezione w ATMA, ktorych nie bylo na liscie
        for cid in atma_parsed.keys():
            if cid not in probe_ids:
                probe_ids.append(cid)

        for cid in probe_ids:
            desc = VAG_DRIVETRAIN_IDS.get(cid, "Inne ID wykryte w ATMA")
            cra_resp = send_cmd(ser, "AT CRA " + cid, timeout=1.0)
            if "OK" not in cra_resp.upper():
                logger.log("  [{}] AT CRA odrzucone ({}) — pomijam.".format(cid, cra_resp))
                continue

            lines, bf = capture_atma(ser, duration=args.id_duration, max_lines=40)
            parsed = parse_can_lines(lines)
            payloads = parsed.get(cid, [])

            if payloads:
                all_detected.setdefault(cid, []).extend(payloads)
                unique_samples = list(OrderedDict.fromkeys(payloads))[:5]
                logger.log("  [{}] OK ({} ramek) — {}".format(cid, len(payloads), desc))
                for s in unique_samples:
                    logger.log("        {}".format(s))
            else:
                extra = " | ".join(lines[:2]) if lines else "brak ramek"
                logger.log("  [{}] --- ({}) — {}".format(cid, extra, desc))

        # Wyczysc filtr AT CRA
        send_cmd(ser, "AT AR", timeout=1.0)

        # Test 3: CAN Comfort 100 kbps (automatycznie jesli 500k bylo puste, albo wymuszone przez --both)
        comfort_detected = OrderedDict()  # type: Dict[str, List[str]]
        if not all_detected or args.both:
            logger.log("\n--- 4. Test CAN Comfort 100 kbps (User1 Protocol B: AT PB C0 05 + ATSPB) ---")
            r_pb = send_cmd(ser, "AT PB C0 05", timeout=1.5)
            r_spb = send_cmd(ser, "AT SP B", timeout=1.5)
            r_dpb = send_cmd(ser, "AT DP", timeout=1.5)
            logger.log("  AT PB C0 05 -> {}".format(r_pb.replace("\n", " | ")))
            logger.log("  AT SP B     -> {}".format(r_spb.replace("\n", " | ")))
            logger.log("  AT DP       -> {}".format(r_dpb.replace("\n", " | ")))

            if "?" in r_pb or "?" in r_spb:
                logger.log("  UWAGA: Ten adapter ELM327 nie obsluguje komendy AT PB / Protocol B (100 kbps).")
                logger.log("  Do CAN Comfort 100k potrzebny bedzie Twoj modul MCP2515 + ESP32-S3.")
            else:
                comfort_dur = max(args.duration, 4.0)
                logger.log("  Nasluch ATMA na 100 kbps przez {} s (mozesz w trakcie otworzyc drzwi / pokrecic sciemniaczem)...".format(comfort_dur))
                c_lines, c_bf = capture_atma(ser, duration=comfort_dur, max_lines=400)
                c_parsed = parse_can_lines(c_lines)
                logger.log("  Odebrano linii: {} | Unikalnych ID: {} | BUFFER FULL: {}".format(
                    len(c_lines), len(c_parsed), "TAK" if c_bf else "NIE"
                ))

                if c_lines:
                    logger.log("  Surowe probki z ATMA 100k (max 40 linii):", echo=False)
                    for ln in c_lines[:40]:
                        logger.log("    " + ln, echo=False)

                for cid, payloads in c_parsed.items():
                    comfort_detected.setdefault(cid, []).extend(payloads)

                # Jesli trafil sie BUFFER FULL albo chcemy upewnic sie co do kluczowych ID Comfort
                if c_bf or not comfort_detected:
                    logger.log("  Celowany skan ID CAN Comfort (AT CRA <ID>, {} s / ID)...".format(args.id_duration))
                    for cid, desc in VAG_COMFORT_IDS.items():
                        cra_resp = send_cmd(ser, "AT CRA " + cid, timeout=1.0)
                        if "OK" not in cra_resp.upper():
                            continue
                        lines, _ = capture_atma(ser, duration=args.id_duration, max_lines=30)
                        parsed = parse_can_lines(lines)
                        payloads = parsed.get(cid, [])
                        if payloads:
                            comfort_detected.setdefault(cid, []).extend(payloads)
                            logger.log("  [{}] OK ({} ramek) — {} | {}".format(cid, len(payloads), payloads[0], desc))
                    send_cmd(ser, "AT AR", timeout=1.0)

        # Jesli ZAROWNO 500k jak i 100k byly puste — szybki test K-Line (OBD auto)
        if not all_detected and not comfort_detected:
            logger.log("\n--- 5. Brak ramek CAN (500k i 100k) — szybki test K-Line / OBD Auto ---")
            send_cmd(ser, "ATCAF1", timeout=1.0)
            send_cmd(ser, "ATSP0", timeout=1.0)
            r_0100 = send_cmd(ser, "0100", timeout=6.0)
            r_dp = send_cmd(ser, "ATDP", timeout=1.5)
            r_rpm = send_cmd(ser, "010C", timeout=3.0)
            logger.log("  ATSP0 + 0100 -> {}".format(r_0100.replace("\n", " | ")))
            logger.log("  ATDP         -> {}".format(r_dp.replace("\n", " | ")))
            logger.log("  010C (RPM)   -> {}".format(r_rpm.replace("\n", " | ")))
            logger.log("\nWNIOSEK: Na pinach 6/14 OBD nie udalo sie odebrac ramek CAN przez ELM327.")
            logger.log("Mozliwe przyczyny:")
            logger.log("  1) Adapter ELM327 to klon bez obslugi 100k / AT PB albo bez transceivera fault-tolerant.")
            logger.log("  2) Piny 6/14 nie sa podlaczone do magistrali CAN (uzyj MCP2515 na T32a pin 19/20 i 8/9).")
            logger.log("  3) Zaplon byl wylaczony.")

        # Podsumowanie koncowe
        logger.log("\n================================================================")
        logger.log("PODSUMOWANIE WYKRYTYCH ID")
        logger.log("================================================================")
        logger.log("CAN Drivetrain 500 kbps (wykryto: {}):".format(len(all_detected)))
        if all_detected:
            for cid, payloads in all_detected.items():
                desc = VAG_DRIVETRAIN_IDS.get(cid, "Nieznane / inne")
                logger.log("  ID 0x{}: {:>4} ramek | przyklad: {:<23} | {}".format(
                    cid, len(payloads), payloads[0], desc
                ))
        else:
            logger.log("  (brak)")

        logger.log("\nCAN Comfort 100 kbps (wykryto: {}):".format(len(comfort_detected)))
        if comfort_detected:
            for cid, payloads in comfort_detected.items():
                desc = VAG_COMFORT_IDS.get(cid, "Nieznane / inne")
                logger.log("  ID 0x{}: {:>4} ramek | przyklad: {:<23} | {}".format(
                    cid, len(payloads), payloads[0], desc
                ))
        else:
            logger.log("  (brak lub nie testowano)")

        logger.log("\nZakonczono. Pelny log zapisano w:\n  {}".format(log_path))

    except KeyboardInterrupt:
        logger.log("\nPrzerwano przez uzytkownika (Ctrl+C).")
    finally:
        if ser is not None:
            try:
                abort_monitor(ser)
                ser.close()
            except Exception:
                pass
        logger.close()


if __name__ == "__main__":
    main()
