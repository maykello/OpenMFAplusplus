#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
OpenMFA++ — Faza 0: Rejestrator logow CAN z ESP32-S3 + MCP2515

Odbiera wszystkie ramki po USB z Sniff/esp32_can_sniffer i zapisuje je do:
    Sniff/can_500k_YYYY-MM-DD_HH-MM-SS.txt
    Sniff/can_100k_YYYY-MM-DD_HH-MM-SS.txt

W trakcie nagrywania mozesz wpisywac znaczniki akcji i wciskac Enter, np.:
    drzwi lp
    bagaznik
    sciemniacz min
    sciemniacz max
    przegazowka
    q  (lub Ctrl+C) — konczy nagrywanie i wypisuje podsumowanie wykrytych ID.

Uzycie:
    python Sniff/zapisz_log.py
    python Sniff/zapisz_log.py --port COM5 --speed 500
    python Sniff/zapisz_log.py --port COM5 --speed 100
"""

import argparse
import datetime
import os
import sys
import threading
import time
from collections import OrderedDict
from typing import Dict, List, Optional

try:
    import serial
    import serial.tools.list_ports
except ImportError:
    print("BLAD: Brak biblioteki pyserial. Zainstaluj: pip install pyserial")
    sys.exit(1)


def choose_port(cli_port: Optional[str]) -> str:
    if cli_port:
        return cli_port

    ports = list(serial.tools.list_ports.comports())
    if not ports:
        print("Nie wykryto zadnego portu COM! Podepnij ESP32-S3 przez USB i sprobuj ponownie.")
        sys.exit(1)

    print("\nWykryte porty COM:")
    for idx, p in enumerate(ports, start=1):
        print("  [{}] {} — {}".format(idx, p.device, p.description))

    if len(ports) == 1:
        default_port = ports[0].device
        ans = input("\nEnter = uzyj {} (lub wpisz np. COM5): ".format(default_port)).strip()
        return ans if ans else default_port

    while True:
        ans = input("\nWybierz numer portu [1-{}] lub wpisz COMx: ".format(len(ports))).strip()
        if ans.upper().startswith("COM"):
            return ans.upper()
        if ans.isdigit():
            i = int(ans)
            if 1 <= i <= len(ports):
                return ports[i - 1].device
        print("Nieprawidlowy wybor.")


def choose_speed(cli_speed: Optional[int]) -> int:
    if cli_speed in (100, 500):
        return cli_speed
    while True:
        ans = input("\nWybierz magistrale: [5] = 500 kbps (Drivetrain) | [1] = 100 kbps (Comfort): ").strip()
        if ans in ("5", "500"):
            return 500
        if ans in ("1", "100"):
            return 100
        print("Wpisz 5 lub 1.")


def main() -> None:
    parser = argparse.ArgumentParser(description="OpenMFA++ Rejestrator logow CAN z ESP32-S3")
    parser.add_argument("--port", default=None, help="Port COM ESP32-S3, np. COM5")
    parser.add_argument("--speed", type=int, choices=[100, 500], default=None, help="Predkosc CAN: 500 lub 100")
    parser.add_argument("--baud", type=int, default=500000, help="Predkosc USB Serial (domyslnie 500000)")
    args = parser.parse_args()

    port = choose_port(args.port)
    speed = choose_speed(args.speed)

    script_dir = os.path.dirname(os.path.abspath(__file__))
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d_%H-%M-%S")
    bus_tag = "500k" if speed == 500 else "100k"
    log_path = os.path.join(script_dir, "can_{}_{}.txt".format(bus_tag, timestamp))

    print("\nOtwieranie {} @ {} bps...".format(port, args.baud))
    ser = serial.Serial(port=port, baudrate=args.baud, timeout=0.1)
    time.sleep(0.5)
    ser.reset_input_buffer()

    # Przelacz ESP32-S3 na wybrana predkosc CAN
    cmd_char = b"5" if speed == 500 else b"1"
    ser.write(cmd_char)
    ser.flush()

    fp = open(log_path, "w", encoding="utf-8")
    fp.write("# OpenMFA++ CAN Sniff ({} kbps)\n".format(speed))
    fp.write("# Data: {}\n".format(datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")))
    fp.write("# Format: ms,ID_HEX,DLC,DATA_HEX\n")
    fp.flush()

    stop_event = threading.Event()
    file_lock = threading.Lock()
    stats_ids = OrderedDict()  # type: Dict[str, List[str]]
    total_frames = [0]
    start_time = time.time()

    def reader_loop() -> None:
        last_status = time.time()
        while not stop_event.is_set():
            try:
                raw = ser.readline()
            except Exception:
                break
            if not raw:
                continue
            line = raw.decode("ascii", errors="replace").strip()
            if not line:
                continue

            with file_lock:
                fp.write(line + "\n")

            if line.startswith("#"):
                print("\n[ESP32] " + line)
            else:
                parts = line.split(",", 3)
                if len(parts) == 4:
                    can_id = parts[1].upper()
                    payload = parts[3]
                    total_frames[0] += 1
                    if can_id not in stats_ids:
                        stats_ids[can_id] = [payload, payload, "1"]
                    else:
                        stats_ids[can_id][1] = payload
                        stats_ids[can_id][2] = str(int(stats_ids[can_id][2]) + 1)

            now = time.time()
            if now - last_status >= 2.0:
                last_status = now
                elapsed = int(now - start_time)
                print("[{:>3}s] Odebrano ramek: {:>6} | Unikalne ID ({}): {}".format(
                    elapsed, total_frames[0], len(stats_ids), " ".join(stats_ids.keys())
                ))
                with file_lock:
                    fp.flush()

    t = threading.Thread(target=reader_loop, daemon=True)
    t.start()

    print("\n================================================================")
    print("NAGRYWANIE AKTYWNE -> {}".format(log_path))
    print("Wpisuj znaczniki i wciskaj Enter (np. 'drzwi lp', 'sciemniacz', 'gaz').")
    print("Wpisz 'q' + Enter (lub Ctrl+C), aby zakonczyc i zobaczyc podsumowanie.")
    print("================================================================\n")

    try:
        while not stop_event.is_set():
            try:
                marker = input()
            except EOFError:
                break
            marker = marker.strip()
            if marker.lower() in ("q", "quit", "exit"):
                break
            if marker:
                elapsed_ms = int((time.time() - start_time) * 1000)
                tag_line = "# MARKER [{} ms]: {}".format(elapsed_ms, marker)
                with file_lock:
                    fp.write(tag_line + "\n")
                    fp.flush()
                print("  >>> Zapisano znacznik: " + marker)
    except KeyboardInterrupt:
        pass
    finally:
        # Popros ESP32 o finalne statystyki
        try:
            ser.write(b"s")
            ser.flush()
            time.sleep(0.25)
        except Exception:
            pass
        stop_event.set()
        t.join(timeout=1.0)

        with file_lock:
            fp.write("\n# === PODSUMOWANIE ===\n")
            fp.write("# Lacznie ramek: {} | Unikalnych ID: {}\n".format(total_frames[0], len(stats_ids)))
            for cid, info in stats_ids.items():
                fp.write("# ID 0x{}: {:>6} ramek | pierwsza: {:<23} | ostatnia: {}\n".format(
                    cid, info[2], info[0], info[1]
                ))
            fp.flush()
            fp.close()

        try:
            ser.close()
        except Exception:
            pass

    print("\n================================================================")
    print("ZAKONCZONO. Lacznie ramek: {} | Unikalnych ID: {}".format(total_frames[0], len(stats_ids)))
    for cid, info in stats_ids.items():
        print("  ID 0x{}: {:>6} ramek | przyklad: {}".format(cid, info[2], info[1]))
    print("\nPlik zapisany w:\n  {}".format(log_path))
    print("================================================================")


if __name__ == "__main__":
    main()
