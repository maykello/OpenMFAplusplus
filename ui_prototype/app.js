/* ==========================================================================
   OpenMFA++ — HIL UI Bench & Authentic 320x480 Automotive Display Engine
   Zero emojis. True OE FALLBACK (VW 3B0 Full FIS) + OEM+ / Modern / Sport.
   ========================================================================== */

(() => {
  'use strict';

  // ---------- 0. ISO 2575 / VW AUTOMOTIVE VECTOR ICONS (ZERO EMOJI) ----------
  function iconSvg(name, size = 16, stroke = 'currentColor') {
    const s = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" class="ico"`;
    switch (name) {
      case 'snow':
        return `<svg ${s}><line x1="12" y1="2" x2="12" y2="22"/><line x1="3.3" y1="7" x2="20.7" y2="17"/><line x1="20.7" y1="7" x2="3.3" y2="17"/><polyline points="9,4 12,7 15,4"/><polyline points="9,20 12,17 15,20"/></svg>`;
      case 'oil':
        return `<svg ${s}><path d="M3 14h11l4-4 3 1-5 6H4z"/><path d="M7 14v-3h4v3"/><line x1="6" y1="11" x2="12" y2="11"/><path d="M20 15c0 1.8 1.5 2.5 1.5 3.5a1.5 1.5 0 0 1-3 0c0-1 1.5-1.7 1.5-3.5z" fill="${stroke}" stroke="none"/></svg>`;
      case 'coolant':
        return `<svg ${s}><line x1="12" y1="3" x2="12" y2="14"/><circle cx="12" cy="15" r="2" fill="${stroke}"/><line x1="12" y1="6" x2="16" y2="6"/><line x1="12" y1="9" x2="16" y2="9"/><path d="M4 19c2-1.5 4 1.5 6 0s4 1.5 6 0 4 1.5 4 0"/></svg>`;
      case 'brake':
        return `<svg ${s}><circle cx="12" cy="12" r="6"/><path d="M4.5 6.5a10 10 0 0 0 0 11"/><path d="M19.5 6.5a10 10 0 0 1 0 11"/><line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="15.5" r="0.8" fill="${stroke}"/></svg>`;
      case 'vacuum':
        return `<svg ${s}><circle cx="12" cy="12" r="8"/><path d="M8 12h8"/><path d="M12 8l-4 4 4 4"/><line x1="3" y1="4" x2="21" y2="20"/></svg>`;
      case 'pads':
        return `<svg ${s}><circle cx="12" cy="12" r="6"/><path d="M4.5 6.5a10 10 0 0 0 0 11" stroke-dasharray="2.5 2.5"/><path d="M19.5 6.5a10 10 0 0 1 0 11" stroke-dasharray="2.5 2.5"/></svg>`;
      case 'washer':
        return `<svg ${s}><path d="M3 15c3-5 15-5 18 0l-2 5H5l-2-5z"/><line x1="12" y1="12" x2="12" y2="5"/><path d="M12 5c-2 0-3.5 1-4.5 2.5"/><path d="M12 5c2 0 3.5 1 4.5 2.5"/></svg>`;
      case 'fuel':
        return `<svg ${s}><rect x="4" y="4" width="10" height="16"/><rect x="6.5" y="7" width="5" height="4"/><path d="M14 9h3l2 2v6a1.5 1.5 0 0 1-3 0v-4h-2"/><line x1="3" y1="20" x2="15" y2="20"/></svg>`;
      case 'music':
        return `<svg ${s}><path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>`;
      case 'wifi':
        return `<svg ${s}><path d="M3 9a13 13 0 0 1 18 0"/><path d="M6.5 13a8 8 0 0 1 11 0"/><path d="M10 17a3 3 0 0 1 4 0"/><circle cx="12" cy="20" r="1" fill="${stroke}"/></svg>`;
      case 'diag':
        return `<svg ${s}><rect x="3" y="6" width="18" height="12"/><line x1="7" y1="10" x2="7" y2="14"/><line x1="11" y1="10" x2="11" y2="14"/><line x1="15" y1="10" x2="17" y2="10"/><line x1="15" y1="14" x2="17" y2="14"/></svg>`;
      case 'clock':
        return `<svg ${s}><circle cx="12" cy="12" r="9"/><polyline points="12,7 12,12 16,14"/></svg>`;
      default:
        return '';
    }
  }

  // ---------- 1. CENTRALNY STAN POJAZDU (VehicleState) ----------
  const vehicle = {
    speedKmh: 0,
    rpm: 860,
    coolantC: 88,
    oilC: 92,
    vacuumBar: -0.84,
    boostBar: 0.05,
    boostTargetBar: 0.08,
    n75Pct: 28,
    voltageV: 14.2,
    extTempC: 6.5,
    osmLimit: 50,
    fuelRangeKm: 640,
    klinePausedForVcds: false,

    mfa1: { avgL100: 6.4, distKm: 34.8, timeMin: 42, avgKmh: 50 },
    mfa2: { avgL100: 5.9, distKm: 1248.4, timeMin: 1185, avgKmh: 63 },

    injCorr: [-0.18, 0.24, -0.09, 0.03],
    injBip: [-12, -8, -15, -10],
    synchroDeg: 0.0,
    mafSpec: 285,
    mafAct: 290,
    egrPct: 48,
    fuelTempC: 46,
    iatTempC: 29,

    doors: { fl: false, fr: false, rl: false, rr: false, hood: false, trunk: false },

    faults: {
      oilPressure: false,
      coolantCrit: false,
      brakeFluid: false,
      oilLevel: false,
      washer: false,
      brakePads: false,
      fuelReserve: false,
    },

    audio: {
      playing: true,
      sourceIdx: 0,
      sources: ['BT', 'SD', 'AUX'],
      trackIdx: 0,
      elapsedSec: 94,
      tracks: [
        { title: 'Autobahn Night Drive', artist: 'Passat Synth Club', totalSec: 234 },
        { title: '1.9 TDI Groove (ATJ)', artist: 'VAG Lo-Fi Sessions', totalSec: 198 },
        { title: 'B5 FL Midnight Blue', artist: 'Wolfsburg Echo', totalSec: 261 },
        { title: 'K-Line Diagnostics', artist: 'EDC15P+ Mix', totalSec: 185 },
      ],
    },

    dtcModules: [
      {
        addr: '01', name: 'SILNIK EDC15P+',
        codes: [{ code: '17965', desc: 'Regulacja ciśnienia doładowania: przekroczona górna granica (sporadyczny)' }],
      },
      { addr: '03', name: 'ABS / ESP', codes: [] },
      {
        addr: '08', name: 'CLIMATRONIC',
        codes: [{ code: '01274', desc: 'Silnik klapy spiętrzającej V71 — zablokowany lub brak napięcia' }],
      },
      { addr: '17', name: 'LICZNIK 3B0 920', codes: [] },
      {
        addr: '46', name: 'KOMFORT 1C0',
        codes: [{ code: '00928', desc: 'Siłownik zamka centralnego LP (F220) — niezrozumiały sygnał' }],
      },
    ],

    vacuumHistory: Array.from({ length: 64 }, () => -0.84),
  };

  // ---------- 2. STAN UI / UX ----------
  const SCREENS = ['FIS', 'GAUGE', 'AUDIO', 'PERF', 'DIAG', 'UST'];
  const SCREEN_FULL_NAMES = ['FIS / MFA', 'MULTI-GAUGE', 'AUDIO ESP-NOW', 'PERFORMANCE', 'DIAGNOSTYKA TDI', 'USTAWIENIA'];
  const MFA_ITEMS = [
    { id: 'inst', label: 'Spalanie chwilowe', oeTag: 'CHWILOWE' },
    { id: 'avg', label: 'Spalanie średnie', oeTag: 'Ø SPALANIE' },
    { id: 'range', label: 'Zasięg na baku', oeTag: 'ZASIĘG' },
    { id: 'dist', label: 'Dystans trasy', oeTag: 'DYSTANS' },
    { id: 'time', label: 'Czas jazdy', oeTag: 'CZAS JAZDY' },
    { id: 'avgSpd', label: 'Średnia prędkość', oeTag: 'Ø PRĘDKOŚĆ' },
    { id: 'digSpd', label: 'Prędkość cyfrowa', oeTag: 'PRĘDKOŚĆ' },
    { id: 'oil', label: 'Temperatura oleju', oeTag: 'TEMP. OLEJU' },
  ];

  const ui = {
    screenIdx: 0,
    mfaMemory: 1,
    mfaItemIdx: 0,
    gaugePage: 0,
    peakHold: false,
    peaks: { coolant: 88, oil: 92, boost: 0.05, minVac: -0.84, minVolt: 14.2 },

    perfMode: 0,
    perfState: 'IDLE',
    perfStartMs: 0,
    perfElapsedMs: 0,
    perfBest0100: 10.84,
    perfBest80120: 8.12,
    perfHistory: [
      { mode: '0-100', time: 10.84, date: 'DZIŚ' },
      { mode: '80-120', time: 8.12, date: 'WCZORAJ' },
      { mode: '0-100', time: 11.15, date: '10.12' },
    ],

    diagPage: 0,
    inDtcSubmenu: false,
    dtcModuleIdx: 0,

    settingsCursor: 0,
    settingsEditing: false,
    inOtaView: false,
    settings: {
      theme: 'oem-plus',
      bodyType: 'variant',
      brightnessMode: 'AUTO',
      brightnessManualPct: 80,
      vacuumThreshold: -0.45,
      speedCalibPct: -4,
      klineMode: 'AUTO',
    },

    criticalMutedUntil: 0,
    dismissedWarnings: new Set(),
    doorsDismissed: false,

    autoDrive: false,
    launchSimActive: false,
    ambient: 'night',
    scaleMode: 1.15,
    showBezel: true,
    screenToastTimer: null,
  };

  // ---------- 3. DOM ----------
  const el = {
    lcdScreen: document.getElementById('lcdScreen'),
    lcdRoot: document.getElementById('lcdRoot'),
    lcdScreenToast: document.getElementById('lcdScreenToast'),
    lcdHoldBar: document.getElementById('lcdHoldBar'),
    lcdHoldLabel: document.getElementById('lcdHoldLabel'),
    lcdHoldFill: document.getElementById('lcdHoldFill'),
    lcdOverlay: document.getElementById('lcdOverlay'),
    gestureToast: document.getElementById('gestureToast'),
    contextCheatsheet: document.getElementById('contextCheatsheet'),
    clusterShell: document.getElementById('clusterShell'),
    screenScaleWrap: document.getElementById('screenScaleWrap'),
    brightnessMeta: document.getElementById('brightnessMeta'),
    screenIndexMeta: document.getElementById('screenIndexMeta'),
    rpmNeedle: document.getElementById('rpmNeedle'),
    speedNeedle: document.getElementById('speedNeedle'),
    dialRpmText: document.getElementById('dialRpmText'),
    dialSpeedText: document.getElementById('dialSpeedText'),
  };

  // ---------- 4. RYSOWANIE REALISTYCZNYCH TARCZ PASSATA B5 FL (3B0 920) ----------
  function buildClusterDials() {
    // Obrotomierz 1.9 TDI (0..5 × 1000, redline od 4.5)
    const rpmSvg = document.getElementById('svgRpmDial');
    let rHtml = `<circle cx="110" cy="110" r="98" fill="none" stroke="#1b2333" stroke-width="1"/>`;
    for (let i = 0; i <= 25; i++) {
      const deg = -125 + (i / 25) * 250;
      const rad = (deg - 90) * Math.PI / 180;
      const major = i % 5 === 0;
      const isRed = i >= 22;
      const r1 = major ? 80 : 88;
      const r2 = 96;
      const x1 = 110 + Math.cos(rad) * r1;
      const y1 = 110 + Math.sin(rad) * r1;
      const x2 = 110 + Math.cos(rad) * r2;
      const y2 = 110 + Math.sin(rad) * r2;
      rHtml += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isRed ? '#e5202e' : (major ? '#3b82f6' : '#2c4170')}" stroke-width="${major ? 2.4 : 1.2}"/>`;
      if (major) {
        const tx = 110 + Math.cos(rad) * 65;
        const ty = 110 + Math.sin(rad) * 65 + 4;
        rHtml += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" fill="${isRed ? '#e5202e' : '#60a5fa'}" font-family="Segoe UI, sans-serif" font-size="14" font-weight="700">${i / 5}</text>`;
      }
    }
    rHtml += `<text x="110" y="74" text-anchor="middle" fill="#4b6ca8" font-family="Consolas, monospace" font-size="9" font-weight="700">1/min ×1000</text>`;
    rpmSvg.innerHTML = rHtml;

    // Prędkościomierz 0..260 km/h
    const spdSvg = document.getElementById('svgSpdDial');
    let sHtml = `<circle cx="110" cy="110" r="98" fill="none" stroke="#1b2333" stroke-width="1"/>`;
    for (let v = 0; v <= 260; v += 10) {
      const deg = -125 + (v / 260) * 250;
      const rad = (deg - 90) * Math.PI / 180;
      const major = v % 20 === 0;
      const r1 = major ? 82 : 89;
      const r2 = 96;
      const x1 = 110 + Math.cos(rad) * r1;
      const y1 = 110 + Math.sin(rad) * r1;
      const x2 = 110 + Math.cos(rad) * r2;
      const y2 = 110 + Math.sin(rad) * r2;
      const markRed = v === 30 || v === 50;
      sHtml += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${markRed ? '#e5202e' : (major ? '#3b82f6' : '#25365e')}" stroke-width="${major ? 2.2 : 1.1}"/>`;
      if (v % 40 === 0) {
        const tx = 110 + Math.cos(rad) * 65;
        const ty = 110 + Math.sin(rad) * 65 + 4;
        sHtml += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" fill="#60a5fa" font-family="Segoe UI, sans-serif" font-size="12" font-weight="700">${v}</text>`;
      }
    }
    sHtml += `<text x="110" y="74" text-anchor="middle" fill="#4b6ca8" font-family="Consolas, monospace" font-size="9" font-weight="700">km/h</text>`;
    spdSvg.innerHTML = sHtml;
  }

  // ---------- 5. OBLICZENIA I POMOCNIKI ----------
  function getCalibratedSpeed() {
    return Math.max(0, Math.round(vehicle.speedKmh * (1 + ui.settings.speedCalibPct / 100)));
  }

  function getInstantFuel() {
    if (vehicle.rpm < 200) return { val: '0.0', unit: 'l/h' };
    if (vehicle.speedKmh < 3) {
      const lh = 0.55 + (vehicle.rpm - 800) * 0.0005 + (vehicle.coolantC < 60 ? 0.2 : 0);
      return { val: Math.max(0.4, lh).toFixed(1), unit: 'l/h' };
    }
    const base = 3.8 + (vehicle.speedKmh / 100) * 1.9 + Math.max(0, vehicle.boostBar) * 3.4;
    return { val: Math.min(28.0, base).toFixed(1), unit: 'l/100km' };
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function formatDriveTime(totalMin) {
    return `${Math.floor(totalMin / 60)}:${String(Math.floor(totalMin % 60)).padStart(2, '0')}`;
  }

  function getClockHHMM() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }

  function isVacuumCritical() {
    return vehicle.rpm > 500 && vehicle.vacuumBar > ui.settings.vacuumThreshold;
  }

  function getActiveCriticalAlert() {
    if (isVacuumCritical()) {
      return {
        id: 'vacuum',
        icon: 'vacuum',
        title: 'UWAGA: PODCIŚNIENIE',
        oeTitle: 'STOP! PODCIŚNIENIE',
        desc: `TWARDY HAMULEC. Serwo: ${vehicle.vacuumBar.toFixed(2)} bar (próg ${ui.settings.vacuumThreshold.toFixed(2)} bar). Sprawdź pompę tandemową / przewody.`,
        short: `TWARDY HAMULEC • SERWO ${vehicle.vacuumBar.toFixed(2)} BAR`,
      };
    }
    if (vehicle.faults.oilPressure) {
      return {
        id: 'oilPressure',
        icon: 'oil',
        title: 'CIŚNIENIE OLEJU — STOP',
        oeTitle: 'STOP! CIŚNIENIE OLEJU',
        desc: 'Krytycznie niskie ciśnienie oleju. Natychmiast zatrzymaj pojazd i wyłącz silnik.',
        short: 'STOP — NISKIE CIŚNIENIE OLEJU',
      };
    }
    if (vehicle.faults.coolantCrit || vehicle.coolantC >= 112) {
      return {
        id: 'coolantCrit',
        icon: 'coolant',
        title: 'PRZEGRZANIE PŁYNU',
        oeTitle: 'STOP! PŁYN CHŁODZĄCY',
        desc: `Temperatura płynu chłodzącego: ${vehicle.coolantC} °C. Zatrzymaj pojazd i sprawdź poziom płynu.`,
        short: `PRZEGRZANIE PŁYNU (${vehicle.coolantC} °C)`,
      };
    }
    if (vehicle.faults.brakeFluid) {
      return {
        id: 'brakeFluid',
        icon: 'brake',
        title: 'USTERKA HAMULCÓW',
        oeTitle: 'STOP! USTERKA HAMULCÓW',
        desc: 'Niski poziom płynu hamulcowego lub usterka układu ABS/hamulców.',
        short: 'STOP — USTERKA UKŁADU HAMULCOWEGO',
      };
    }
    return null;
  }

  function getActiveWarnings() {
    const list = [];
    if (vehicle.faults.oilLevel) {
      list.push({ id: 'oilLevel', badge: 'OLEJ', icon: 'oil', title: 'SPRAWDŹ POZIOM OLEJU', desc: 'Czujnik G266 zgłasza niski poziom oleju silnikowego.' });
    }
    if (vehicle.faults.brakePads) {
      list.push({ id: 'brakePads', badge: 'KLOCKI', icon: 'pads', title: 'SPRAWDŹ KLOCKI HAMULCOWE', desc: 'Zużyte okładziny klocków hamulcowych przedniej osi.' });
    }
    if (vehicle.faults.washer) {
      list.push({ id: 'washer', badge: 'SPRYSK', icon: 'washer', title: 'UZUPEŁNIJ PŁYN SPRYSKIWACZY', desc: 'Niski poziom płynu w zbiorniku spryskiwaczy.' });
    }
    if (vehicle.faults.fuelReserve) {
      list.push({ id: 'fuelReserve', badge: 'REZ', icon: 'fuel', title: 'ZATANKUJ PALIWO', desc: `Rezerwa paliwa. Szacowany zasięg: ~${Math.min(vehicle.fuelRangeKm, 75)} km.` });
    }
    return list;
  }

  function anyDoorOpen() {
    return Object.values(vehicle.doors).some(Boolean);
  }

  function getCurrentOverlay() {
    if (ui.inOtaView) return null;
    const crit = getActiveCriticalAlert();
    if (crit && Date.now() >= ui.criticalMutedUntil) {
      return { kind: 'critical', data: crit };
    }
    const warns = getActiveWarnings();
    const undismissed = warns.find(w => !ui.dismissedWarnings.has(w.id));
    if (undismissed) {
      return { kind: 'warning', data: undismissed };
    }
    if (anyDoorOpen() && !ui.doorsDismissed) {
      return { kind: 'doors' };
    }
    return null;
  }

  function getMfaReadout(itemId) {
    const mfa = ui.mfaMemory === 1 ? vehicle.mfa1 : vehicle.mfa2;
    const calSpd = getCalibratedSpeed();
    switch (itemId) {
      case 'inst': return getInstantFuel();
      case 'avg': return { val: mfa.avgL100.toFixed(1), unit: 'l/100km' };
      case 'range': return { val: String(vehicle.fuelRangeKm), unit: 'km' };
      case 'dist': return { val: mfa.distKm.toFixed(1), unit: 'km' };
      case 'time': return { val: formatDriveTime(mfa.timeMin), unit: 'h:mm' };
      case 'avgSpd': return { val: String(mfa.avgKmh), unit: 'km/h' };
      case 'digSpd': return { val: String(calSpd), unit: 'km/h' };
      case 'oil': return { val: String(vehicle.oilC), unit: '°C' };
      default: return { val: '--', unit: '' };
    }
  }

  // Segmented 20-block LED bar (LVGL-friendly)
  function renderSegBar(ratio, mode = 'accent') {
    const total = 20;
    const lit = Math.max(0, Math.min(total, Math.round(ratio * total)));
    let html = '<div class="seg-bar">';
    for (let i = 0; i < total; i++) {
      let cls = '';
      if (i < lit) {
        if (mode === 'sport-ramp') {
          cls = i >= 16 ? 'on-crit' : i >= 12 ? 'on-warn' : 'on-ok';
        } else {
          cls = `on-${mode}`;
        }
      }
      html += `<i class="${cls}"></i>`;
    }
    html += '</div>';
    return html;
  }

  // ---------- 6. SILNIK 6 GESTÓW MANETKI MFA ----------
  const HOLD_NAV_MS = 450;
  const HOLD_RESET_MS = 900;
  let activeHold = null;

  function showGestureToast(text) {
    el.gestureToast.textContent = text;
  }

  function flashScreenToast(label) {
    clearTimeout(ui.screenToastTimer);
    el.lcdScreenToast.textContent = label;
    el.lcdScreenToast.classList.remove('hidden');
    ui.screenToastTimer = setTimeout(() => {
      el.lcdScreenToast.classList.add('hidden');
    }, 1100);
  }

  function getHoldDescription(key) {
    if (key === 'UP') {
      if (ui.inOtaView || ui.inDtcSubmenu || ui.settingsEditing) return 'WSTECZ';
      return `EKRAN ← ${SCREENS[(ui.screenIdx + SCREENS.length - 1) % SCREENS.length]}`;
    }
    if (key === 'DOWN') {
      if (ui.inOtaView || ui.inDtcSubmenu || ui.settingsEditing) return 'POWRÓT → FIS';
      return `EKRAN → ${SCREENS[(ui.screenIdx + 1) % SCREENS.length]}`;
    }
    if (key === 'RESET') {
      if (ui.screenIdx === 0) return `ZEROWANIE MFA ${ui.mfaMemory}`;
      if (ui.screenIdx === 1) return 'ZEROWANIE PEAK HOLD';
      if (ui.screenIdx === 2) return 'ZMIANA ŹRÓDŁA AUDIO';
      if (ui.screenIdx === 3) return 'RESET STOPERA';
      if (ui.screenIdx === 4 && ui.inDtcSubmenu) return 'KASOWANIE DTC (KWP1281)';
      if (ui.screenIdx === 5) return 'PRZEŁĄCZ OE FALLBACK';
      return 'RESET';
    }
    return '';
  }

  function startStalkPress(key) {
    if (activeHold) return;
    const btnMap = { UP: 'btnStalkUp', DOWN: 'btnStalkDown', RESET: 'btnStalkReset' };
    document.getElementById(btnMap[key])?.classList.add('pressed');

    const threshold = key === 'RESET' ? HOLD_RESET_MS : HOLD_NAV_MS;
    activeHold = { key, startMs: performance.now(), threshold, firedLong: false, rafId: null };

    const tick = (now) => {
      if (!activeHold) return;
      const elapsed = now - activeHold.startMs;
      const pct = Math.min(100, (elapsed / activeHold.threshold) * 100);

      if (elapsed > 140) {
        el.lcdHoldBar.classList.remove('hidden');
        el.lcdHoldLabel.textContent = getHoldDescription(activeHold.key);
        el.lcdHoldFill.style.width = `${pct}%`;
      }

      if (elapsed >= activeHold.threshold && !activeHold.firedLong) {
        activeHold.firedLong = true;
        el.lcdHoldBar.classList.add('hidden');
        handleStalkGesture(`${activeHold.key}_LONG`);
        return;
      }
      activeHold.rafId = requestAnimationFrame(tick);
    };
    activeHold.rafId = requestAnimationFrame(tick);
  }

  function endStalkPress(key) {
    const btnMap = { UP: 'btnStalkUp', DOWN: 'btnStalkDown', RESET: 'btnStalkReset' };
    document.getElementById(btnMap[key])?.classList.remove('pressed');

    if (!activeHold || activeHold.key !== key) return;
    cancelAnimationFrame(activeHold.rafId);
    el.lcdHoldBar.classList.add('hidden');
    const wasLong = activeHold.firedLong;
    activeHold = null;

    if (!wasLong) {
      handleStalkGesture(`${key}_SHORT`);
    }
  }

  function handleStalkGesture(gesture) {
    // 1. Aktywny Overlay alertu
    const ov = getCurrentOverlay();
    if (ov) {
      if (gesture === 'RESET_SHORT') {
        if (ov.kind === 'critical') {
          ui.criticalMutedUntil = Date.now() + 15000;
          showGestureToast('RESET_SHORT -> MUTE_CRIT_15S');
        } else if (ov.kind === 'warning') {
          ui.dismissedWarnings.add(ov.data.id);
          showGestureToast(`RESET_SHORT -> ACK_${ov.data.badge}`);
        } else if (ov.kind === 'doors') {
          ui.doorsDismissed = true;
          showGestureToast('RESET_SHORT -> HIDE_DOORS');
        }
        render();
        return;
      }
      if (ov.kind === 'critical') {
        showGestureToast('CRIT_LOCKED -> PRESS RESET_SHORT');
        return;
      }
    }

    // 2. Tryb Wi-Fi OTA
    if (ui.inOtaView) {
      if (gesture === 'UP_LONG' || gesture === 'RESET_SHORT' || gesture === 'DOWN_LONG') {
        ui.inOtaView = false;
        if (gesture === 'DOWN_LONG') ui.screenIdx = 0;
        showGestureToast(`${gesture} -> EXIT_OTA`);
        render();
      }
      return;
    }

    // 3. Skaner DTC
    if (ui.screenIdx === 4 && ui.inDtcSubmenu) {
      if (gesture === 'UP_SHORT') {
        ui.dtcModuleIdx = (ui.dtcModuleIdx + vehicle.dtcModules.length - 1) % vehicle.dtcModules.length;
        showGestureToast('UP_SHORT -> DTC_MOD_PREV');
      } else if (gesture === 'DOWN_SHORT') {
        ui.dtcModuleIdx = (ui.dtcModuleIdx + 1) % vehicle.dtcModules.length;
        showGestureToast('DOWN_SHORT -> DTC_MOD_NEXT');
      } else if (gesture === 'UP_LONG') {
        ui.inDtcSubmenu = false;
        showGestureToast('UP_LONG -> BACK_DIAG');
      } else if (gesture === 'DOWN_LONG') {
        ui.inDtcSubmenu = false;
        ui.screenIdx = 0;
        flashScreenToast(SCREEN_FULL_NAMES[0]);
        showGestureToast('DOWN_LONG -> JUMP_FIS');
      } else if (gesture === 'RESET_LONG') {
        const mod = vehicle.dtcModules[ui.dtcModuleIdx];
        mod.codes = [];
        showGestureToast(`RESET_LONG -> DTC_CLEAR_${mod.addr}`);
      } else if (gesture === 'RESET_SHORT') {
        showGestureToast('RESET_SHORT -> KWP1281_READ_0x07');
      }
      render();
      return;
    }

    // 4. Edycja w Ustawieniach
    if (ui.screenIdx === 5 && ui.settingsEditing) {
      if (gesture === 'UP_SHORT') {
        adjustSetting(ui.settingsCursor, +1);
        showGestureToast('UP_SHORT -> VAL_INC');
      } else if (gesture === 'DOWN_SHORT') {
        adjustSetting(ui.settingsCursor, -1);
        showGestureToast('DOWN_SHORT -> VAL_DEC');
      } else if (gesture === 'RESET_SHORT' || gesture === 'UP_LONG') {
        ui.settingsEditing = false;
        showGestureToast(gesture === 'RESET_SHORT' ? 'RESET_SHORT -> SAVE' : 'UP_LONG -> BACK');
      } else if (gesture === 'DOWN_LONG') {
        ui.settingsEditing = false;
        ui.screenIdx = 0;
        flashScreenToast(SCREEN_FULL_NAMES[0]);
        showGestureToast('DOWN_LONG -> JUMP_FIS');
      }
      render();
      return;
    }

    // 5. Globalna karuzela ekranów
    if (gesture === 'UP_LONG') {
      ui.screenIdx = (ui.screenIdx + SCREENS.length - 1) % SCREENS.length;
      flashScreenToast(SCREEN_FULL_NAMES[ui.screenIdx]);
      showGestureToast(`UP_LONG -> SCR_${SCREENS[ui.screenIdx]}`);
      render();
      return;
    }
    if (gesture === 'DOWN_LONG') {
      ui.screenIdx = (ui.screenIdx + 1) % SCREENS.length;
      flashScreenToast(SCREEN_FULL_NAMES[ui.screenIdx]);
      showGestureToast(`DOWN_LONG -> SCR_${SCREENS[ui.screenIdx]}`);
      render();
      return;
    }

    // 6. Kontekstowe akcje ekranu
    switch (ui.screenIdx) {
      case 0:
        if (gesture === 'UP_SHORT') {
          ui.mfaItemIdx = (ui.mfaItemIdx + MFA_ITEMS.length - 1) % MFA_ITEMS.length;
          showGestureToast(`UP_SHORT -> MFA_${MFA_ITEMS[ui.mfaItemIdx].id.toUpperCase()}`);
        } else if (gesture === 'DOWN_SHORT') {
          ui.mfaItemIdx = (ui.mfaItemIdx + 1) % MFA_ITEMS.length;
          showGestureToast(`DOWN_SHORT -> MFA_${MFA_ITEMS[ui.mfaItemIdx].id.toUpperCase()}`);
        } else if (gesture === 'RESET_SHORT') {
          ui.mfaMemory = ui.mfaMemory === 1 ? 2 : 1;
          showGestureToast(`RESET_SHORT -> MFA_${ui.mfaMemory}`);
        } else if (gesture === 'RESET_LONG') {
          const target = ui.mfaMemory === 1 ? vehicle.mfa1 : vehicle.mfa2;
          target.avgL100 = 0.0; target.distKm = 0.0; target.timeMin = 0; target.avgKmh = 0;
          showGestureToast(`RESET_LONG -> CLEAR_MFA_${ui.mfaMemory}`);
        }
        break;

      case 1:
        if (gesture === 'UP_SHORT') {
          ui.gaugePage = (ui.gaugePage + 2) % 3;
          showGestureToast(`UP_SHORT -> GAUGE_P${ui.gaugePage + 1}`);
        } else if (gesture === 'DOWN_SHORT') {
          ui.gaugePage = (ui.gaugePage + 1) % 3;
          showGestureToast(`DOWN_SHORT -> GAUGE_P${ui.gaugePage + 1}`);
        } else if (gesture === 'RESET_SHORT') {
          ui.peakHold = !ui.peakHold;
          showGestureToast(`RESET_SHORT -> PEAK_${ui.peakHold ? 'ON' : 'OFF'}`);
        } else if (gesture === 'RESET_LONG') {
          ui.peaks = { coolant: vehicle.coolantC, oil: vehicle.oilC, boost: vehicle.boostBar, minVac: vehicle.vacuumBar, minVolt: vehicle.voltageV };
          showGestureToast('RESET_LONG -> PEAK_RESET');
        }
        break;

      case 2:
        if (gesture === 'UP_SHORT') {
          vehicle.audio.trackIdx = (vehicle.audio.trackIdx + vehicle.audio.tracks.length - 1) % vehicle.audio.tracks.length;
          vehicle.audio.elapsedSec = 0;
          showGestureToast('UP_SHORT -> AUDIO_PREV');
        } else if (gesture === 'DOWN_SHORT') {
          vehicle.audio.trackIdx = (vehicle.audio.trackIdx + 1) % vehicle.audio.tracks.length;
          vehicle.audio.elapsedSec = 0;
          showGestureToast('DOWN_SHORT -> AUDIO_NEXT');
        } else if (gesture === 'RESET_SHORT') {
          vehicle.audio.playing = !vehicle.audio.playing;
          showGestureToast(`RESET_SHORT -> AUDIO_${vehicle.audio.playing ? 'PLAY' : 'PAUSE'}`);
        } else if (gesture === 'RESET_LONG') {
          vehicle.audio.sourceIdx = (vehicle.audio.sourceIdx + 1) % vehicle.audio.sources.length;
          showGestureToast(`RESET_LONG -> SRC_${vehicle.audio.sources[vehicle.audio.sourceIdx]}`);
        }
        break;

      case 3:
        if (gesture === 'UP_SHORT') {
          ui.perfMode = (ui.perfMode + 2) % 3;
          ui.perfState = 'IDLE';
          showGestureToast(`UP_SHORT -> PERF_M${ui.perfMode}`);
        } else if (gesture === 'DOWN_SHORT') {
          ui.perfMode = (ui.perfMode + 1) % 3;
          ui.perfState = 'IDLE';
          showGestureToast(`DOWN_SHORT -> PERF_M${ui.perfMode}`);
        } else if (gesture === 'RESET_SHORT' && ui.perfMode < 2) {
          if (ui.perfState === 'IDLE' || ui.perfState === 'DONE') {
            ui.perfState = 'ARMED';
            ui.perfElapsedMs = 0;
            showGestureToast('RESET_SHORT -> PERF_ARMED');
          } else {
            ui.perfState = 'IDLE';
            showGestureToast('RESET_SHORT -> PERF_ABORT');
          }
        } else if (gesture === 'RESET_LONG') {
          ui.perfState = 'IDLE';
          ui.perfElapsedMs = 0;
          showGestureToast('RESET_LONG -> PERF_CLEAR');
        }
        break;

      case 4:
        if (gesture === 'UP_SHORT') {
          ui.diagPage = (ui.diagPage + 4) % 5;
          showGestureToast(`UP_SHORT -> DIAG_P${ui.diagPage + 1}`);
        } else if (gesture === 'DOWN_SHORT') {
          ui.diagPage = (ui.diagPage + 1) % 5;
          showGestureToast(`DOWN_SHORT -> DIAG_P${ui.diagPage + 1}`);
        } else if (gesture === 'RESET_SHORT') {
          if (ui.diagPage === 4) {
            ui.inDtcSubmenu = true;
            showGestureToast('RESET_SHORT -> ENTER_DTC');
          } else {
            vehicle.klinePausedForVcds = !vehicle.klinePausedForVcds;
            showGestureToast(`RESET_SHORT -> KLINE_${vehicle.klinePausedForVcds ? 'VCDS_PAUSE' : 'ACTIVE'}`);
          }
        }
        break;

      case 5: {
        const numSettings = 7;
        if (gesture === 'UP_SHORT') {
          ui.settingsCursor = (ui.settingsCursor + numSettings - 1) % numSettings;
          showGestureToast('UP_SHORT -> SET_UP');
        } else if (gesture === 'DOWN_SHORT') {
          ui.settingsCursor = (ui.settingsCursor + 1) % numSettings;
          showGestureToast('DOWN_SHORT -> SET_DOWN');
        } else if (gesture === 'RESET_SHORT') {
          if (ui.settingsCursor === 6) {
            ui.inOtaView = true;
            showGestureToast('RESET_SHORT -> START_OTA');
          } else if ([0, 1, 2, 5].includes(ui.settingsCursor)) {
            adjustSetting(ui.settingsCursor, +1);
            showGestureToast('RESET_SHORT -> SET_TOGGLE');
          } else {
            ui.settingsEditing = true;
            showGestureToast('RESET_SHORT -> SET_EDIT');
          }
        } else if (gesture === 'RESET_LONG') {
          setTheme(ui.settings.theme === 'oe-fallback' ? 'oem-plus' : 'oe-fallback');
          showGestureToast(`RESET_LONG -> THEME_${ui.settings.theme.toUpperCase()}`);
        }
        break;
      }
    }

    render();
  }

  function adjustSetting(idx, dir) {
    const themes = ['oem-plus', 'oe-fallback', 'modern-dark', 'sport'];
    switch (idx) {
      case 0: {
        const i = (themes.indexOf(ui.settings.theme) + dir + themes.length) % themes.length;
        setTheme(themes[i]);
        break;
      }
      case 1:
        setBodyType(ui.settings.bodyType === 'variant' ? 'sedan' : 'variant');
        break;
      case 2:
        ui.settings.brightnessMode = ui.settings.brightnessMode === 'AUTO' ? 'MANUAL' : 'AUTO';
        break;
      case 3:
        ui.settings.vacuumThreshold = Math.max(-0.70, Math.min(-0.20, +(ui.settings.vacuumThreshold + dir * 0.05).toFixed(2)));
        break;
      case 4:
        ui.settings.speedCalibPct = Math.max(-10, Math.min(10, ui.settings.speedCalibPct + dir));
        break;
      case 5:
        ui.settings.klineMode = ui.settings.klineMode === 'AUTO' ? 'PAUSE_VCDS' : 'AUTO';
        vehicle.klinePausedForVcds = ui.settings.klineMode === 'PAUSE_VCDS';
        break;
    }
  }

  function setTheme(theme) {
    ui.settings.theme = theme;
    el.lcdScreen.className = `lcd-screen theme-${theme}`;
    document.querySelectorAll('#themeQuickSwitch button').forEach(b => {
      b.classList.toggle('active', b.dataset.theme === theme);
    });
  }

  function setBodyType(type) {
    ui.settings.bodyType = type;
    document.querySelectorAll('.inline-switch .sw-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.body === type);
    });
  }

  // ---------- 7A. AUTENTYCZNY RENDERER: OE FALLBACK (2001 VW 3B0 FULL FIS) ----------
  function renderOeFallback() {
    const tr = vehicle.audio.tracks[vehicle.audio.trackIdx];
    const src = vehicle.audio.sources[vehicle.audio.sourceIdx];
    const crit = getActiveCriticalAlert();
    const warns = getActiveWarnings();
    const isIce = vehicle.extTempC <= 4.0;
    const tempSign = vehicle.extTempC > 0 ? '+' : '';

    // STREFA 1 (GÓRA): RDS Radio/Audio LUB klasyczny piktogram ostrzegawczy
    let topHtml = '';
    if (crit && Date.now() < ui.criticalMutedUntil) {
      topHtml = `
        <div class="oe-warn-box crit">
          ${iconSvg(crit.icon, 36, '#ff2414')}
          <div style="font-size:15px;font-weight:700;line-height:1.2;">${crit.oeTitle}</div>
        </div>`;
    } else if (warns.length > 0 && warns.some(w => ui.dismissedWarnings.has(w.id))) {
      const w = warns.find(x => ui.dismissedWarnings.has(x.id));
      topHtml = `
        <div class="oe-warn-box">
          ${iconSvg(w.icon, 34, '#ff9500')}
          <div style="font-size:14px;font-weight:700;line-height:1.2;">${w.title}</div>
        </div>`;
    } else if (vehicle.audio.playing) {
      topHtml = `
        <div class="oe-rds-line1">
          <span>${src} CHANGER</span>
          <span>TR ${String(vehicle.audio.trackIdx + 1).padStart(2, '0')}</span>
        </div>
        <div class="oe-rds-line2">${tr.title.toUpperCase()}</div>`;
    } else {
      topHtml = `
        <div class="oe-rds-line1"><span>VW PASSAT 3BG</span><span>OK</span></div>
        <div class="oe-rds-line2">AUDIO PAUSE</div>`;
    }

    // STREFA 2 (ŚRODEK): Klasyczny MFA (jeden duży odczyt!) lub czysto tekstowa lista menu
    let midHtml = '';
    if (ui.screenIdx === 0) {
      const item = MFA_ITEMS[ui.mfaItemIdx];
      const rd = getMfaReadout(item.id);
      midHtml = `
        <div class="oe-mfa-icon">${item.oeTag}</div>
        <div class="oe-mfa-mem">${ui.mfaMemory}</div>
        <div class="oe-mfa-row">
          <span class="oe-mfa-val">${rd.val}</span>
          <span class="oe-mfa-unit">${rd.unit}</span>
        </div>
        <div class="oe-mfa-sub">${ui.mfaMemory === 1 ? 'PAMIĘĆ 1 (TRIP)' : 'PAMIĘĆ 2 (STAŁA)'}</div>
      `;
    } else if (ui.screenIdx === 5) {
      // Ustawienia w stylu oryginalnego czerwonego menu tekstowego VW FIS
      if (ui.inOtaView) {
        midHtml = `
          <div class="oe-list">
            <div class="oe-list-title">SERWIS WI-FI OTA</div>
            <div class="oe-list-row"><span>AP</span><span>OpenMFA_B5FL</span></div>
            <div class="oe-list-row"><span>IP</span><span>192.168.4.1</span></div>
            <div class="oe-list-row sel"><span>POWRÓT</span><span>[RESET]</span></div>
          </div>`;
      } else {
        const themeNames = { 'oem-plus': 'OEM+ B5', 'oe-fallback': 'OE FIS', 'modern-dark': 'MODERN', 'sport': 'SPORT' };
        const rows = [
          ['MOTYW', themeNames[ui.settings.theme]],
          ['NADWOZIE', ui.settings.bodyType === 'variant' ? 'VARIANT' : 'SEDAN'],
          ['JASNOŚĆ', ui.settings.brightnessMode === 'AUTO' ? 'AUTO' : `${ui.settings.brightnessManualPct}%`],
          ['SERWO', `${ui.settings.vacuumThreshold.toFixed(2)}`],
          ['KALIBR.', `${ui.settings.speedCalibPct}%`],
          ['K-LINE', ui.settings.klineMode === 'AUTO' ? 'AUTO' : 'VCDS'],
          ['WI-FI OTA', '>'],
        ];
        midHtml = `<div class="oe-list"><div class="oe-list-title">USTAWIENIA</div>` +
          rows.map((r, i) => `<div class="oe-list-row ${i === ui.settingsCursor ? 'sel' : ''}"><span>${r[0]}</span><span>${r[1]}</span></div>`).join('') +
          `</div>`;
      }
    } else if (ui.screenIdx === 2) {
      midHtml = `
        <div class="oe-list">
          <div class="oe-list-title">AUDIO • ${src}</div>
          <div class="oe-list-row sel"><span>${tr.title.slice(0, 20).toUpperCase()}</span></div>
          <div class="oe-list-row"><span>${tr.artist.slice(0, 20).toUpperCase()}</span></div>
          <div class="oe-list-row"><span>${vehicle.audio.playing ? 'PLAY' : 'PAUSE'}</span><span>${formatMMSS(vehicle.audio.elapsedSec)}</span></div>
        </div>`;
    } else if (ui.screenIdx === 1) {
      midHtml = `
        <div class="oe-list">
          <div class="oe-list-title">STATUS POJAZDU</div>
          <div class="oe-list-row"><span>PŁYN CHŁ.</span><span>${vehicle.coolantC} °C</span></div>
          <div class="oe-list-row"><span>OLEJ G266</span><span>${vehicle.oilC} °C</span></div>
          <div class="oe-list-row"><span>SERWO HAM.</span><span>${vehicle.vacuumBar.toFixed(2)} bar</span></div>
          <div class="oe-list-row"><span>AKUMULATOR</span><span>${vehicle.voltageV.toFixed(1)} V</span></div>
        </div>`;
    } else if (ui.screenIdx === 3) {
      midHtml = `
        <div class="oe-list">
          <div class="oe-list-title">STOPER ${ui.perfMode === 0 ? '0-100' : '80-120'}</div>
          <div class="oe-mfa-row" style="justify-content:center;margin:16px 0;">
            <span class="oe-mfa-val" style="font-size:52px;">${(ui.perfElapsedMs / 1000).toFixed(2)}</span>
            <span class="oe-mfa-unit">s</span>
          </div>
          <div class="oe-list-row"><span>STATUS</span><span>${ui.perfState}</span></div>
        </div>`;
    } else {
      // Diagnostyka w trybie OE text
      const mod = vehicle.dtcModules[ui.dtcModuleIdx];
      midHtml = ui.inDtcSubmenu
        ? `<div class="oe-list">
            <div class="oe-list-title">DTC ${mod.addr} ${mod.name.slice(0, 12)}</div>
            ${mod.codes.length
              ? mod.codes.map(c => `<div class="oe-list-row sel"><span>${c.code}</span></div><div style="font-size:11px;padding:4px 0;">${c.desc.toUpperCase()}</div>`).join('')
              : `<div class="oe-list-row"><span>BRAK BŁĘDÓW</span><span>OK</span></div>`}
          </div>`
        : `<div class="oe-list">
            <div class="oe-list-title">DIAGNOSTYKA KWP1281</div>
            <div class="oe-list-row"><span>BOOST 011</span><span>${vehicle.boostBar.toFixed(2)} bar</span></div>
            <div class="oe-list-row"><span>SYNCHRO 004</span><span>${vehicle.synchroDeg.toFixed(1)} KW</span></div>
            <div class="oe-list-row"><span>C1/C2 013</span><span>${vehicle.injCorr[0].toFixed(2)}/${vehicle.injCorr[1].toFixed(2)}</span></div>
            <div class="oe-list-row ${ui.diagPage === 4 ? 'sel' : ''}"><span>SKANER DTC</span><span>[RESET]</span></div>
          </div>`;
    }

    // STREFA 3 (DÓŁ): Temperatura zewnętrzna + Zegar (klasyczny VDO Full FIS)
    const botHtml = `
      <div class="oe-temp-row">
        <div class="oe-temp-val">
          ${isIce ? iconSvg('snow', 24, '#ff2414') : ''}
          <span>${tempSign}${vehicle.extTempC.toFixed(1)}°C</span>
        </div>
        <div class="oe-clock-val">${getClockHHMM()}</div>
      </div>
      <div class="oe-bot-status">
        <span>3B0 920 • OE FIS</span>
        <span>${anyDoorOpen() ? 'DRZWI OTWARTE' : 'OK'}</span>
      </div>
    `;

    return `
      <div class="oe-shell">
        <div class="oe-zone-top">${topHtml}</div>
        <div class="oe-zone-mid">${midHtml}</div>
        <div class="oe-zone-bot">${botHtml}</div>
      </div>
    `;
  }

  // ---------- 7B. AUTOMOTIVE RENDERER: OEM+ B5 FL / MODERN DARK / SPORT ----------
  function renderModernTopbar() {
    const isIce = vehicle.extTempC <= 4.0;
    const calSpd = getCalibratedSpeed();
    const overspeed = vehicle.osmLimit > 0 && calSpd > vehicle.osmLimit + 5;

    const warns = getActiveWarnings().filter(w => ui.dismissedWarnings.has(w.id));
    let flags = warns.map(w => `<span class="au-mini-flag">${iconSvg(w.icon, 12, 'var(--amber)')}${w.badge}</span>`).join('');
    if (anyDoorOpen() && ui.doorsDismissed) {
      flags += `<span class="au-mini-flag">DRZWI</span>`;
    }

    const osmHtml = vehicle.osmLimit > 0
      ? `<div class="au-osm-sign ${overspeed ? 'overspeed' : ''}">${vehicle.osmLimit}</div>`
      : `<div class="au-osm-sign none">--</div>`;

    let html = `
      <div class="au-top">
        <div class="au-top-left">
          <div class="au-clock">${getClockHHMM()}</div>
          <div class="au-temp ${isIce ? 'ice' : ''}">
            ${isIce ? iconSvg('snow', 13, 'var(--amber)') : ''}
            <span>${vehicle.extTempC.toFixed(1)} °C</span>
          </div>
        </div>
        <div class="au-top-warns">${flags}</div>
        ${osmHtml}
      </div>
    `;

    const crit = getActiveCriticalAlert();
    if (crit && Date.now() < ui.criticalMutedUntil) {
      html += `<div class="au-crit-strip">${crit.short}</div>`;
    }

    if (ui.screenIdx === 0 && vehicle.audio.playing) {
      const tr = vehicle.audio.tracks[vehicle.audio.trackIdx];
      const src = vehicle.audio.sources[vehicle.audio.sourceIdx];
      html += `
        <div class="au-audio-line">
          <span class="track">${iconSvg('music', 12, 'var(--accent)')} ${tr.artist} — ${tr.title}</span>
          <span class="src">${src}</span>
        </div>`;
    }
    return html;
  }

  function renderModernFIS() {
    const item = MFA_ITEMS[ui.mfaItemIdx];
    const rd = getMfaReadout(item.id);
    const calSpd = getCalibratedSpeed();
    const vacCrit = isVacuumCritical();
    const vacWarn = !vacCrit && vehicle.vacuumBar > -0.58;
    const ticks = MFA_ITEMS.map((_, i) => `<i class="${i === ui.mfaItemIdx ? 'on' : ''}"></i>`).join('');

    return `
      <div class="fis-layout">
        <div class="fis-mem-bar">
          <span class="fis-mem-tag">
            <span class="fis-mem-num ${ui.mfaMemory === 2 ? 'm2' : ''}">${ui.mfaMemory}</span>
            <span>${ui.mfaMemory === 1 ? 'MFA TRIP' : 'MFA STAŁA'}</span>
          </span>
          <span style="color:var(--dim);">${ui.mfaItemIdx + 1} / ${MFA_ITEMS.length}</span>
        </div>

        <div class="fis-center">
          <div class="fis-label">${item.label}</div>
          <div class="fis-big-val">${rd.val}</div>
          <div class="fis-big-unit">${rd.unit}</div>
          <div class="fis-ticks">${ticks}</div>
        </div>

        <div class="fis-data-grid">
          <div class="fis-datum">
            <span>Olej G266</span>
            <strong>${vehicle.oilC}<small> °C</small></strong>
          </div>
          <div class="fis-datum ${vacCrit ? 'crit' : vacWarn ? 'warn' : ''}">
            <span>Serwo ham.</span>
            <strong>${vehicle.vacuumBar.toFixed(2)}<small> bar</small></strong>
          </div>
          <div class="fis-datum">
            <span>Zasięg</span>
            <strong>${vehicle.fuelRangeKm}<small> km</small></strong>
          </div>
          <div class="fis-datum">
            <span>Prędkość CAN</span>
            <strong>${calSpd}<small> km/h</small></strong>
          </div>
        </div>
      </div>
    `;
  }

  function renderModernGauge() {
    const meta = ui.peakHold ? 'PEAK HOLD' : `STR ${ui.gaugePage + 1}/3`;
    const isSport = ui.settings.theme === 'sport';

    if (ui.gaugePage === 0) {
      const coolRatio = (vehicle.coolantC - 40) / 80;
      const oilRatio = (vehicle.oilC - 40) / 100;
      const vacRatio = Math.abs(vehicle.vacuumBar) / 1.0;
      const voltRatio = (vehicle.voltageV - 11.0) / 4.2;

      const vacSt = isVacuumCritical() ? 'crit' : vehicle.vacuumBar > -0.58 ? 'warn' : 'ok';
      const coolSt = vehicle.coolantC > 105 ? 'crit' : vehicle.coolantC > 96 ? 'warn' : (isSport ? 'sport-ramp' : 'accent');
      const oilSt = vehicle.oilC > 125 ? 'crit' : vehicle.oilC > 112 ? 'warn' : (isSport ? 'sport-ramp' : 'accent');
      const voltSt = vehicle.voltageV < 12.2 || vehicle.voltageV > 14.9 ? 'warn' : 'accent';

      return `
        <div class="au-head">
          <span class="au-head-title">Parametry silnika</span>
          <span class="au-head-meta ${ui.peakHold ? 'hi' : ''}">${meta}</span>
        </div>
        <div class="inst-stack">
          <div class="inst-row">
            <div class="inst-row-top">
              <span class="inst-name">${iconSvg('coolant', 13)} Płyn chłodzący (real)</span>
              <span class="inst-readout ${coolSt === 'crit' ? 'crit' : coolSt === 'warn' ? 'warn' : ''}">${vehicle.coolantC}<small>°C</small></span>
            </div>
            ${renderSegBar(coolRatio, coolSt)}
            <div class="inst-sub"><span>40°</span><span>${ui.peakHold ? 'MAX ' + ui.peaks.coolant + '°C' : 'CAN EDC15'}</span><span>120°</span></div>
          </div>

          <div class="inst-row">
            <div class="inst-row-top">
              <span class="inst-name">${iconSvg('oil', 13)} Olej G266 (TOG)</span>
              <span class="inst-readout ${oilSt === 'crit' ? 'crit' : oilSt === 'warn' ? 'warn' : ''}">${vehicle.oilC}<small>°C</small></span>
            </div>
            ${renderSegBar(oilRatio, oilSt)}
            <div class="inst-sub"><span>40°</span><span>${ui.peakHold ? 'MAX ' + ui.peaks.oil + '°C' : (vehicle.faults.oilLevel ? 'POZIOM NISKI' : 'POZIOM OK')}</span><span>140°</span></div>
          </div>

          <div class="inst-row">
            <div class="inst-row-top">
              <span class="inst-name">${iconSvg('brake', 13)} Podciśnienie serwa</span>
              <span class="inst-readout ${vacSt === 'crit' ? 'crit' : vacSt === 'warn' ? 'warn' : ''}">${vehicle.vacuumBar.toFixed(2)}<small>bar</small></span>
            </div>
            ${renderSegBar(vacRatio, vacSt)}
            <div class="inst-sub"><span>0.0</span><span>${ui.peakHold ? 'MIN ' + ui.peaks.minVac.toFixed(2) + ' bar' : 'PRÓG ' + ui.settings.vacuumThreshold.toFixed(2)}</span><span>-1.0</span></div>
          </div>

          <div class="inst-row">
            <div class="inst-row-top">
              <span class="inst-name">Napięcie instalacji</span>
              <span class="inst-readout ${voltSt === 'warn' ? 'warn' : ''}">${vehicle.voltageV.toFixed(1)}<small>V</small></span>
            </div>
            ${renderSegBar(voltRatio, voltSt)}
            <div class="inst-sub"><span>11.0V</span><span>${ui.peakHold ? 'MIN ' + ui.peaks.minVolt.toFixed(1) + 'V' : 'ADS1115'}</span><span>15.2V</span></div>
          </div>
        </div>
      `;
    }

    if (ui.gaugePage === 1) {
      const boostRatio = (vehicle.boostBar + 0.1) / 1.9;
      return `
        <div class="au-head">
          <span class="au-head-title">Doładowanie Turbo</span>
          <span class="au-head-meta ${vehicle.klinePausedForVcds ? 'hi' : ''}">${vehicle.klinePausedForVcds ? 'PAUZA VCDS' : 'KWP1281 • 4Hz'}</span>
        </div>
        <div class="boost-main">
          <div class="inst-sub"><span>BLOK 011 • ATJ 1.9 TDI PD</span><span>N75: ${vehicle.n75Pct}%</span></div>
          <div class="boost-big">
            <span class="num">${vehicle.klinePausedForVcds ? '---' : vehicle.boostBar.toFixed(2)}</span>
            <span class="unit">BAR</span>
          </div>
          ${renderSegBar(vehicle.klinePausedForVcds ? 0 : boostRatio, isSport ? 'sport-ramp' : (vehicle.boostBar > 1.45 ? 'warn' : 'accent'))}
          <div class="inst-sub" style="margin-top:5px;"><span>0.0</span><span>${ui.peakHold ? 'PEAK ' + ui.peaks.boost.toFixed(2) + ' BAR' : 'ZADANE ' + vehicle.boostTargetBar.toFixed(2) + ' BAR'}</span><span>1.8</span></div>
        </div>
        <div class="fis-data-grid" style="border-top:none;padding-top:4px;">
          <div class="fis-datum"><span>Obroty</span><strong>${vehicle.rpm}<small> rpm</small></strong></div>
          <div class="fis-datum"><span>Płyn / Olej</span><strong>${vehicle.coolantC}° / ${vehicle.oilC}°</strong></div>
          <div class="fis-datum"><span>Serwo ham.</span><strong>${vehicle.vacuumBar.toFixed(2)}<small> bar</small></strong></div>
          <div class="fis-datum"><span>Ładowanie</span><strong>${vehicle.voltageV.toFixed(1)}<small> V</small></strong></div>
        </div>
      `;
    }

    return `
      <div class="au-head">
        <span class="au-head-title">Oscyloskop Podciśnienia</span>
        <span class="au-head-meta ${isVacuumCritical() ? 'hi' : ''}">${isVacuumCritical() ? 'ALARM' : 'SERWO OK'}</span>
      </div>
      <div class="scope-wrap">
        <div class="boost-big" style="margin:0;">
          <span class="num" style="font-size:42px;color:${isVacuumCritical() ? 'var(--red)' : 'var(--fg)'}">${vehicle.vacuumBar.toFixed(2)}</span>
          <span class="unit">BAR</span>
        </div>
        <canvas class="scope-canvas" id="vacSparkCanvas" width="288" height="175"></canvas>
        <div class="inst-sub">
          <span>ZAKRES -1.00 .. 0.00 BAR</span>
          <span style="color:var(--red);">PRÓG ${ui.settings.vacuumThreshold.toFixed(2)} BAR</span>
        </div>
      </div>
    `;
  }

  function renderModernAudio() {
    const tr = vehicle.audio.tracks[vehicle.audio.trackIdx];
    const src = vehicle.audio.sources[vehicle.audio.sourceIdx];
    const pct = Math.min(100, (vehicle.audio.elapsedSec / tr.totalSec) * 100);
    const t = performance.now() / 180;
    const eqHeights = vehicle.audio.playing
      ? [0, 1, 2, 3, 4, 5, 6].map(i => Math.round(5 + (Math.sin(t * (1.1 + i * 0.23) + i * 1.1) * 0.5 + 0.5) * 20))
      : [4, 4, 4, 4, 4, 4, 4];

    return `
      <div class="audio-view">
        <div class="au-head">
          <span class="au-head-title">Audio • ESP-NOW</span>
          <span class="au-head-meta hi">${src} • ${String(vehicle.audio.trackIdx + 1).padStart(2, '0')}/${String(vehicle.audio.tracks.length).padStart(2, '0')}</span>
        </div>

        <div class="audio-center">
          <div class="audio-eq">${eqHeights.map(h => `<span style="height:${h}px"></span>`).join('')}</div>
          <div class="audio-track-title">${tr.title}</div>
          <div class="audio-track-artist">${tr.artist}</div>
          <div>
            <div class="audio-prog-track"><div class="audio-prog-fill" style="width:${pct}%"></div></div>
            <div class="audio-time-row">
              <span>${formatMMSS(vehicle.audio.elapsedSec)}</span>
              <span>${vehicle.audio.playing ? 'PLAY' : 'PAUSE'}</span>
              <span>${formatMMSS(tr.totalSec)}</span>
            </div>
          </div>
        </div>

        <div class="audio-key-map">
          <div><strong>UP</strong>POPRZEDNI</div>
          <div><strong>RESET</strong>${vehicle.audio.playing ? 'PAUZA' : 'GRAJ'}</div>
          <div><strong>DOWN</strong>NASTĘPNY</div>
        </div>
      </div>
    `;
  }

  function renderModernPerf() {
    const calSpd = getCalibratedSpeed();
    const titles = ['0–100 km/h', '80–120 km/h', 'Historia'];

    if (ui.perfMode === 2) {
      return `
        <div class="perf-view">
          <div class="au-head">
            <span class="au-head-title">Performance • Historia</span>
            <span class="au-head-meta">KALIB ${ui.settings.speedCalibPct}%</span>
          </div>
          <div class="kv-table" style="flex:1;">
            ${ui.perfHistory.map((r, i) => `<div class="kv-row"><span>#${i + 1} • ${r.mode} km/h (${r.date})</span><strong>${r.time.toFixed(2)} s</strong></div>`).join('')}
          </div>
          <div class="inst-sub"><span>ŹRÓDŁO: CAN ABS/LICZNIK</span><span>UP/DOWN TRYB</span></div>
        </div>
      `;
    }

    const best = ui.perfMode === 0 ? ui.perfBest0100 : ui.perfBest80120;
    let stText = 'RESET ABY UZBROIĆ';
    if (ui.perfState === 'ARMED') {
      stText = ui.perfMode === 0
        ? (calSpd > 2 ? 'ZATRZYMAJ AUTO (0 KM/H)' : 'GOTOWY — RUSZ GAZEM')
        : (calSpd > 78 ? 'ZWOLNIJ PONIŻEJ 78 KM/H' : 'GOTOWY — PRZYSPIESZ DO 80');
    } else if (ui.perfState === 'RUNNING') stText = 'POMIAR W TOKU';
    else if (ui.perfState === 'DONE') stText = 'POMIAR ZAKOŃCZONY';

    return `
      <div class="perf-view">
        <div class="au-head">
          <span class="au-head-title">Performance • ${titles[ui.perfMode]}</span>
          <span class="au-head-meta">KALIB ${ui.settings.speedCalibPct}%</span>
        </div>

        <div class="perf-hero">
          <div class="perf-status ${ui.perfState.toLowerCase()}">${stText}</div>
          <div class="perf-digits">${(ui.perfElapsedMs / 1000).toFixed(2)}<small> s</small></div>
        </div>

        <div class="kv-table">
          <div class="kv-row"><span>Prędkość skalibrowana (CAN)</span><strong>${calSpd} km/h</strong></div>
          <div class="kv-row"><span>Najlepszy czas (${titles[ui.perfMode]})</span><strong>${best.toFixed(2)} s</strong></div>
          <div class="kv-row"><span>Obroty / Doładowanie</span><strong>${vehicle.rpm} / ${vehicle.boostBar.toFixed(2)} bar</strong></div>
        </div>
      </div>
    `;
  }

  function renderModernDiag() {
    const klineMeta = vehicle.klinePausedForVcds ? 'PAUZA VCDS' : 'KWP1281';

    if (ui.inDtcSubmenu) {
      const mod = vehicle.dtcModules[ui.dtcModuleIdx];
      return `
        <div class="au-head">
          <span class="au-head-title">DTC ${mod.addr} • ${mod.name}</span>
          <span class="au-head-meta">${ui.dtcModuleIdx + 1}/${vehicle.dtcModules.length}</span>
        </div>
        <div class="dtc-list">
          ${mod.codes.length
            ? mod.codes.map(c => `<div class="dtc-entry"><strong>${c.code}</strong>${c.desc}</div>`).join('')
            : `<div class="dtc-entry ok"><strong>BRAK BŁĘDÓW DTC</strong>Sterownik ${mod.addr} nie zgłasza usterek.</div>`}
        </div>
        <div class="inst-sub"><span>RESET [0.9s] KASUJ 0x05</span><span>UP [0.45s] WSTECZ</span></div>
      `;
    }

    if (ui.diagPage === 0) {
      const req = Math.round((vehicle.boostTargetBar + 1.0) * 1000);
      const act = Math.round((vehicle.boostBar + 1.0) * 1000);
      return `
        <div class="au-head"><span class="au-head-title">TDI PD • Blok 011 Turbo</span><span class="au-head-meta ${vehicle.klinePausedForVcds ? 'hi' : ''}">${klineMeta}</span></div>
        <div class="kv-table" style="flex:1;">
          <div class="kv-row"><span>Ciśnienie zadane</span><strong>${req} mbar</strong></div>
          <div class="kv-row"><span>Ciśnienie rzeczywiste</span><strong>${act} mbar</strong></div>
          <div class="kv-row"><span>Zawór N75</span><strong>${vehicle.n75Pct} %</strong></div>
          <div class="kv-row"><span>Obroty ECU</span><strong>${vehicle.rpm} rpm</strong></div>
        </div>
        ${renderSegBar(vehicle.n75Pct / 100, 'accent')}
      `;
    }

    if (ui.diagPage === 1) {
      return `
        <div class="au-head"><span class="au-head-title">Blok 013 / 023 • Wtryski + BIP</span><span class="au-head-meta">${klineMeta}</span></div>
        <div class="inst-sub" style="margin-bottom:8px;"><span>KOREKCJE [mg/skok] (±2.8)</span><span>BIP</span></div>
        <div class="inj-grid" style="flex:1;">
          ${vehicle.injCorr.map((val, i) => {
            const pct = Math.min(48, (Math.abs(val) / 2.8) * 50);
            const left = val >= 0 ? 50 : 50 - pct;
            const col = Math.abs(val) > 1.5 ? 'var(--red)' : Math.abs(val) > 0.8 ? 'var(--amber)' : 'var(--green)';
            return `
              <div class="inj-line">
                <span>CYL ${i + 1}</span>
                <div class="inj-track"><div class="inj-zero"></div><div class="inj-bar" style="left:${left}%;width:${pct}%;background:${col};"></div></div>
                <span style="text-align:right;">${val >= 0 ? '+' : ''}${val.toFixed(2)}</span>
                <span style="text-align:right;color:var(--dim);">${vehicle.injBip[i]}</span>
              </div>`;
          }).join('')}
        </div>
        <div class="inst-sub"><span>ATJ POMPOWTRYSKIWACZE</span><span style="color:var(--green);">W NORMIE</span></div>
      `;
    }

    if (ui.diagPage === 2) {
      const ok = Math.abs(vehicle.synchroDeg) <= 1.0;
      return `
        <div class="au-head"><span class="au-head-title">Blok 004 • Synchro rozrządu</span><span class="au-head-meta">${klineMeta}</span></div>
        <div class="fis-center" style="flex:1;">
          <div class="fis-label">Kąt synchronizacji wałka</div>
          <div class="fis-big-val" style="font-size:56px;color:${ok ? 'var(--green)' : 'var(--amber)'}">
            ${vehicle.synchroDeg >= 0 ? '+' : ''}${vehicle.synchroDeg.toFixed(1)}°
          </div>
          <div class="fis-big-unit">KW (IDEAŁ -1.0° .. +1.0°)</div>
        </div>
      `;
    }

    if (ui.diagPage === 3) {
      return `
        <div class="au-head"><span class="au-head-title">Blok 003 / 007 • MAF & Temp</span><span class="au-head-meta">${klineMeta}</span></div>
        <div class="kv-table" style="flex:1;">
          <div class="kv-row"><span>MAF zadany</span><strong>${vehicle.mafSpec} mg/skok</strong></div>
          <div class="kv-row"><span>MAF rzeczywisty</span><strong>${vehicle.mafAct} mg/skok</strong></div>
          <div class="kv-row"><span>Wysterowanie EGR</span><strong>${vehicle.egrPct} %</strong></div>
          <div class="kv-row"><span>Temp. paliwa</span><strong>${vehicle.fuelTempC} °C</strong></div>
          <div class="kv-row"><span>Temp. dolotu (IAT)</span><strong>${vehicle.iatTempC} °C</strong></div>
        </div>
      `;
    }

    const totalDtc = vehicle.dtcModules.reduce((acc, m) => acc + m.codes.length, 0);
    return `
      <div class="au-head"><span class="au-head-title">Skaner Błędów DTC</span><span class="au-head-meta">KWP1281</span></div>
      <div class="fis-center" style="flex:1;gap:10px;text-align:center;">
        ${iconSvg('diag', 44, 'var(--accent)')}
        <div style="font-size:15px;font-weight:700;">Natywny skaner VAG (0x07 / 0x05)</div>
        <div style="font-size:11.5px;color:var(--dim);">01 Silnik • 03 ABS • 08 Klima • 17 Licznik • 46 Komfort</div>
        <div style="font-family:var(--font-mono);font-size:13px;font-weight:700;color:${totalDtc ? 'var(--amber)' : 'var(--green)'};">
          ZAPISANE BŁĘDY: ${totalDtc}
        </div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--dim);margin-top:8px;">NACIŚNIJ RESET ABY OTWORZYĆ</div>
      </div>
    `;
  }

  function renderModernSettings() {
    if (ui.inOtaView) {
      return `
        <div class="au-head"><span class="au-head-title">Serwis Wi-Fi OTA / OSM</span><span class="au-head-meta hi">AP ON</span></div>
        <div class="fis-center" style="flex:1;gap:10px;text-align:center;">
          ${iconSvg('wifi', 44, 'var(--accent)')}
          <div style="font-family:var(--font-mono);font-size:15px;font-weight:700;">SSID: OpenMFA_B5FL</div>
          <div style="font-family:var(--font-mono);font-size:14px;color:var(--accent);">http://192.168.4.1</div>
          <div style="font-size:11.5px;color:var(--dim);line-height:1.4;">Wgraj firmware .bin lub zaktualizowane kafelki OSM na microSD.</div>
          <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--amber);margin-top:10px;">RESET ABY ZAKOŃCZYĆ</div>
        </div>
      `;
    }

    const themeNames = { 'oem-plus': 'OEM+ B5 FL', 'oe-fallback': 'OE FALLBACK', 'modern-dark': 'MODERN DARK', 'sport': 'SPORT' };
    const rows = [
      ['Motyw wizualny', themeNames[ui.settings.theme]],
      ['Nadwozie (2D)', ui.settings.bodyType === 'variant' ? 'VARIANT' : 'SEDAN'],
      ['Jasność LCD', ui.settings.brightnessMode === 'AUTO' ? 'AUTO CAN' : `RĘCZNA ${ui.settings.brightnessManualPct}%`],
      ['Próg serwa', `${ui.settings.vacuumThreshold.toFixed(2)} bar`],
      ['Kalibracja pręd.', `${ui.settings.speedCalibPct >= 0 ? '+' : ''}${ui.settings.speedCalibPct}%`],
      ['K-Line (VCDS)', ui.settings.klineMode === 'AUTO' ? 'AUTO DIAG' : 'PAUZA VCDS'],
      ['Tryb Wi-Fi OTA', 'URUCHOM'],
    ];

    return `
      <div class="au-head">
        <span class="au-head-title">Ustawienia i Serwis</span>
        <span class="au-head-meta ${ui.settingsEditing ? 'hi' : ''}">${ui.settingsEditing ? 'EDYCJA' : 'RESET ZMIEŃ'}</span>
      </div>
      <div class="set-list">
        ${rows.map((r, i) => {
          const sel = i === ui.settingsCursor;
          const cls = sel ? (ui.settingsEditing ? 'edit' : 'sel') : '';
          return `<div class="set-row ${cls}"><span>${r[0]}</span><span class="set-val">${sel && ui.settingsEditing ? '< ' : ''}${r[1]}${sel && ui.settingsEditing ? ' >' : ''}</span></div>`;
        }).join('')}
      </div>
    `;
  }

  function renderModernShell() {
    const bodyRenderers = [
      renderModernFIS,
      renderModernGauge,
      renderModernAudio,
      renderModernPerf,
      renderModernDiag,
      renderModernSettings,
    ];
    const footBars = SCREENS.map((_, i) => `<i class="${i === ui.screenIdx ? 'on' : ''}"></i>`).join('');
    return `
      <div class="au-shell">
        ${renderModernTopbar()}
        <div class="au-body">${bodyRenderers[ui.screenIdx]()}</div>
        <div class="au-foot">${footBars}</div>
      </div>
    `;
  }

  // ---------- 8. SPARKLINE PODCIŚNIENIA I RZUT 2D PASSATA B5 FL ----------
  function drawVacuumSparkline() {
    const canvas = document.getElementById('vacSparkCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = '#1b202a';
    ctx.lineWidth = 1;
    [0.2, 0.4, 0.6, 0.8].forEach(f => {
      const y = Math.round(h * f) + 0.5;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    });

    const mapY = (bar) => Math.max(6, Math.min(h - 6, ((0 - bar) / 1.0) * (h - 14) + 7));
    const threshY = mapY(ui.settings.vacuumThreshold);
    ctx.strokeStyle = '#e5202e';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(0, threshY); ctx.lineTo(w, threshY); ctx.stroke();
    ctx.setLineDash([]);

    const hist = vehicle.vacuumHistory;
    ctx.strokeStyle = ui.settings.theme === 'sport' ? '#ff2a2a' : (ui.settings.theme === 'modern-dark' ? '#e2e8f0' : '#3b82f6');
    ctx.lineWidth = 2;
    ctx.beginPath();
    hist.forEach((v, i) => {
      const x = (i / (hist.length - 1)) * w;
      const y = mapY(v);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  function renderCar2DSvg(monochromeOe = false) {
    const d = vehicle.doors;
    const isVariant = ui.settings.bodyType === 'variant';
    const openCol = monochromeOe ? '#ff2414' : '#e5202e';
    const closedCol = monochromeOe ? '#4a0b06' : '#2c3442';
    const strokeCol = monochromeOe ? '#ff2414' : '#8591a6';
    const fillBody = monochromeOe ? '#080101' : '#0a0d12';
    const glassCol = monochromeOe ? '#1d0402' : '#161c26';

    const rearRoofY = isVariant ? 182 : 162;
    const rearGlassY = isVariant ? 176 : 154;

    return `
      <svg viewBox="0 0 180 230" width="174" height="222" aria-label="Rzut 2D Passat B5 FL">
        <path d="M52,24 Q90,12 128,24 L136,52 L136,192 Q134,212 118,214 L62,214 Q46,212 44,192 L44,52 Z"
              fill="${fillBody}" stroke="${strokeCol}" stroke-width="2.2"/>
        <path d="M55,66 Q90,58 125,66 L120,88 L60,88 Z" fill="${glassCol}" stroke="${closedCol}" stroke-width="1.3"/>
        <rect x="60" y="90" width="60" height="${rearGlassY - 90}" rx="4" fill="${fillBody}" stroke="${closedCol}" stroke-width="1"/>
        <path d="M60,${rearGlassY} L120,${rearGlassY} L124,${rearRoofY + 14} L56,${rearRoofY + 14} Z" fill="${glassCol}" stroke="${closedCol}" stroke-width="1.3"/>

        <path d="M54,26 Q90,17 126,26 L124,60 L56,60 Z"
              fill="${d.hood ? openCol : 'transparent'}" fill-opacity="${d.hood ? '0.65' : '0'}"
              stroke="${d.hood ? openCol : closedCol}" stroke-width="${d.hood ? '2.8' : '1.1'}"/>

        <path d="M54,${rearRoofY + 14} L126,${rearRoofY + 14} L124,211 L56,211 Z"
              fill="${d.trunk ? openCol : 'transparent'}" fill-opacity="${d.trunk ? '0.65' : '0'}"
              stroke="${d.trunk ? openCol : closedCol}" stroke-width="${d.trunk ? '2.8' : '1.1'}"/>

        <path d="${d.fl ? 'M44,72 L16,104 L23,128 L44,126 Z' : 'M42,72 L46,72 L46,126 L42,126 Z'}"
              fill="${d.fl ? openCol : closedCol}"/>
        <path d="${d.fr ? 'M136,72 L164,104 L157,128 L136,126 Z' : 'M134,72 L138,72 L138,126 L134,126 Z'}"
              fill="${d.fr ? openCol : closedCol}"/>
        <path d="${d.rl ? 'M44,128 L18,158 L25,180 L44,176 Z' : 'M42,128 L46,128 L46,176 L42,176 Z'}"
              fill="${d.rl ? openCol : closedCol}"/>
        <path d="${d.rr ? 'M136,128 L162,158 L155,180 L136,176 Z' : 'M134,128 L138,128 L138,176 L134,176 Z'}"
              fill="${d.rr ? openCol : closedCol}"/>
      </svg>
    `;
  }

  let lastOverlayKey = '';
  function renderOverlay() {
    const ov = getCurrentOverlay();
    if (!ov) {
      if (lastOverlayKey !== 'NONE') {
        el.lcdOverlay.className = 'lcd-overlay hidden';
        el.lcdOverlay.innerHTML = '';
        lastOverlayKey = 'NONE';
      }
      return;
    }

    const isOe = ui.settings.theme === 'oe-fallback';
    let cls = '';
    let html = '';

    if (ov.kind === 'critical') {
      cls = 'lcd-overlay type-critical';
      html = `
        <span class="ov-tag">${isOe ? 'STOP' : 'ALERT KRYTYCZNY'}</span>
        ${iconSvg(ov.data.icon, 74, '#e5202e')}
        <div>
          <div class="ov-title" style="color:${isOe ? '#ff2414' : '#ffffff'};">${isOe ? ov.data.oeTitle : ov.data.title}</div>
          <div class="ov-desc" style="color:${isOe ? '#d61c0e' : '#a6b0c2'};">${ov.data.desc}</div>
        </div>
        <div class="ov-foot">RESET (KRÓTKO) — WYCISZ NA 15 S</div>
      `;
    } else if (ov.kind === 'warning') {
      cls = 'lcd-overlay type-warning';
      html = `
        <span class="ov-tag">OSTRZEŻENIE</span>
        ${iconSvg(ov.data.icon, 72, '#f0a018')}
        <div>
          <div class="ov-title" style="color:${isOe ? '#ff9500' : '#ffffff'};">${ov.data.title}</div>
          <div class="ov-desc" style="color:${isOe ? '#d98a16' : '#a6b0c2'};">${ov.data.desc}</div>
        </div>
        <div class="ov-foot">RESET — ZAMKNIJ PLANSZĘ</div>
      `;
    } else if (ov.kind === 'doors') {
      const openNames = [];
      if (vehicle.doors.hood) openNames.push('MASKA');
      if (vehicle.doors.fl) openNames.push('LP');
      if (vehicle.doors.fr) openNames.push('PP');
      if (vehicle.doors.rl) openNames.push('LT');
      if (vehicle.doors.rr) openNames.push('PT');
      if (vehicle.doors.trunk) openNames.push('BAGAŻNIK');

      cls = 'lcd-overlay type-doors';
      html = `
        <span class="ov-tag">OTWARTE: ${openNames.join(' / ')}</span>
        ${renderCar2DSvg(isOe)}
        <div style="font-family:var(--font-mono);font-size:11px;color:${isOe ? '#ff2414' : '#8a94a6'};">PASSAT B5 FL ${ui.settings.bodyType === 'variant' ? 'VARIANT' : 'SEDAN'}</div>
        <div class="ov-foot">RESET — UKRYJ PODGLĄD</div>
      `;
    }

    const key = cls + '|' + html;
    if (key !== lastOverlayKey) {
      el.lcdOverlay.className = cls;
      el.lcdOverlay.innerHTML = html;
      lastOverlayKey = key;
    }
  }

  let lastCheatsheet = '';
  function renderBenchContext() {
    const cheatMap = [
      `<span><strong>UP/DOWN</strong>: 8 pozycji MFA</span><span><strong>RESET</strong>: MFA 1/2</span><span><strong>RESET 0.9s</strong>: Zeruj MFA</span><span><strong>UP/DOWN 0.45s</strong>: Karuzela ekranów</span>`,
      `<span><strong>UP/DOWN</strong>: Strona 1-3</span><span><strong>RESET</strong>: Peak Hold</span><span><strong>RESET 0.9s</strong>: Zeruj Peak</span><span><strong>UP/DOWN 0.45s</strong>: Ekran</span>`,
      `<span><strong>UP</strong>: Poprzedni</span><span><strong>DOWN</strong>: Następny</span><span><strong>RESET</strong>: Play/Pauza</span><span><strong>RESET 0.9s</strong>: Źródło BT/SD/AUX</span><span><strong>UP/DOWN 0.45s</strong>: Wyjdź</span>`,
      `<span><strong>UP/DOWN</strong>: 0-100 / 80-120 / Hist.</span><span><strong>RESET</strong>: Uzbrój/Stop</span><span><strong>RESET 0.9s</strong>: Zeruj</span><span><strong>UP/DOWN 0.45s</strong>: Ekran</span>`,
      `<span><strong>UP/DOWN</strong>: Bloki 011/013/004/003/DTC</span><span><strong>RESET</strong>: Pauza VCDS / DTC</span><span><strong>RESET 0.9s</strong>: Kasuj DTC</span><span><strong>UP 0.45s</strong>: Wstecz</span>`,
      `<span><strong>UP/DOWN</strong>: Lista / Edycja</span><span><strong>RESET</strong>: Zmień / Zapisz</span><span><strong>RESET 0.9s</strong>: Skrót OE FALLBACK</span><span><strong>DOWN 0.45s</strong>: Powrót na FIS</span>`,
    ];
    if (cheatMap[ui.screenIdx] !== lastCheatsheet) {
      el.contextCheatsheet.innerHTML = cheatMap[ui.screenIdx];
      lastCheatsheet = cheatMap[ui.screenIdx];
    }

    // Zegary B5 FL
    const rpmAngle = -125 + (Math.min(5000, vehicle.rpm) / 5000) * 250;
    const spdAngle = -125 + (Math.min(260, vehicle.speedKmh) / 260) * 250;
    el.rpmNeedle.style.transform = `rotate(${rpmAngle}deg)`;
    el.speedNeedle.style.transform = `rotate(${spdAngle}deg)`;
    el.dialRpmText.textContent = String(vehicle.rpm).padStart(4, '0');
    el.dialSpeedText.textContent = String(vehicle.speedKmh).padStart(3, '0');

    const pwm = ui.settings.brightnessMode === 'AUTO'
      ? (ui.ambient === 'night' ? 35 : 95)
      : ui.settings.brightnessManualPct;
    el.brightnessMeta.textContent = `BL_PWM ${pwm}% (${ui.settings.brightnessMode})`;
    el.screenIndexMeta.textContent = `SCR ${ui.screenIdx + 1}/6 [${SCREENS[ui.screenIdx]}]`;
    el.lcdScreen.style.filter = `brightness(${0.68 + (pwm / 100) * 0.36})`;
  }

  function render() {
    el.lcdRoot.innerHTML = ui.settings.theme === 'oe-fallback'
      ? renderOeFallback()
      : renderModernShell();

    if (ui.settings.theme !== 'oe-fallback' && ui.screenIdx === 1 && ui.gaugePage === 2) {
      drawVacuumSparkline();
    }
    renderOverlay();
    renderBenchContext();
  }

  // ---------- 9. SYMULATOR I ZDARZENIA ----------
  function syncSlidersFromVehicle() {
    const map = [
      ['rngSpeed', 'valSpeed', vehicle.speedKmh, v => `${v} km/h`],
      ['rngRpm', 'valRpm', vehicle.rpm, v => `${v} rpm`],
      ['rngVac', 'valVac', vehicle.vacuumBar, v => `${Number(v).toFixed(2)} bar`],
      ['rngBoost', 'valBoost', vehicle.boostBar, v => `${Number(v).toFixed(2)} bar`],
      ['rngCoolant', 'valCoolant', vehicle.coolantC, v => `${v} °C`],
      ['rngOil', 'valOil', vehicle.oilC, v => `${v} °C`],
      ['rngVolt', 'valVolt', vehicle.voltageV, v => `${Number(v).toFixed(1)} V`],
      ['rngExtTemp', 'valExtTemp', vehicle.extTempC, v => `${Number(v).toFixed(1)} °C`],
    ];
    map.forEach(([rId, vId, val, fmt]) => {
      document.getElementById(rId).value = val;
      document.getElementById(vId).textContent = fmt(val);
    });
    document.getElementById('valOsm').textContent = vehicle.osmLimit ? `${vehicle.osmLimit} km/h` : 'BRAK';
    document.querySelectorAll('#osmPills button').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.limit) === vehicle.osmLimit);
    });
    document.querySelectorAll('[data-fault]').forEach(chk => {
      chk.checked = !!vehicle.faults[chk.dataset.fault];
    });
  }

  function updatePeaks() {
    ui.peaks.coolant = Math.max(ui.peaks.coolant, vehicle.coolantC);
    ui.peaks.oil = Math.max(ui.peaks.oil, vehicle.oilC);
    ui.peaks.boost = Math.max(ui.peaks.boost, vehicle.boostBar);
    ui.peaks.minVac = Math.max(ui.peaks.minVac, vehicle.vacuumBar);
    ui.peaks.minVolt = Math.min(ui.peaks.minVolt, vehicle.voltageV);
  }

  function updatePerfStopwatch() {
    const calSpd = getCalibratedSpeed();
    if (ui.perfMode === 0) {
      if (ui.perfState === 'ARMED' && calSpd >= 2) {
        ui.perfState = 'RUNNING';
        ui.perfStartMs = performance.now();
      } else if (ui.perfState === 'RUNNING') {
        ui.perfElapsedMs = performance.now() - ui.perfStartMs;
        if (calSpd >= 100) {
          ui.perfState = 'DONE';
          const sec = +(ui.perfElapsedMs / 1000).toFixed(2);
          ui.perfBest0100 = Math.min(ui.perfBest0100, sec);
          ui.perfHistory.unshift({ mode: '0-100', time: sec, date: 'TERAZ' });
          ui.perfHistory = ui.perfHistory.slice(0, 5);
        }
      }
    } else if (ui.perfMode === 1) {
      if (ui.perfState === 'ARMED' && calSpd >= 80) {
        ui.perfState = 'RUNNING';
        ui.perfStartMs = performance.now();
      } else if (ui.perfState === 'RUNNING') {
        ui.perfElapsedMs = performance.now() - ui.perfStartMs;
        if (calSpd >= 120) {
          ui.perfState = 'DONE';
          const sec = +(ui.perfElapsedMs / 1000).toFixed(2);
          ui.perfBest80120 = Math.min(ui.perfBest80120, sec);
          ui.perfHistory.unshift({ mode: '80-120', time: sec, date: 'TERAZ' });
          ui.perfHistory = ui.perfHistory.slice(0, 5);
        }
      }
    }
  }

  function applyScenario(name) {
    ui.launchSimActive = false;
    ui.criticalMutedUntil = 0;
    Object.keys(vehicle.faults).forEach(k => { vehicle.faults[k] = false; });
    ui.dismissedWarnings.clear();

    if (name === 'idle') {
      vehicle.speedKmh = 0; vehicle.rpm = 860; vehicle.vacuumBar = -0.84;
      vehicle.boostBar = 0.04; vehicle.coolantC = 88; vehicle.oilC = 90; vehicle.osmLimit = 50;
    } else if (name === 'city') {
      vehicle.speedKmh = 54; vehicle.rpm = 1850; vehicle.vacuumBar = -0.82;
      vehicle.boostBar = 0.35; vehicle.coolantC = 90; vehicle.oilC = 94; vehicle.osmLimit = 50;
    } else if (name === 'highway') {
      vehicle.speedKmh = 124; vehicle.rpm = 2450; vehicle.vacuumBar = -0.86;
      vehicle.boostBar = 0.92; vehicle.coolantC = 91; vehicle.oilC = 104; vehicle.osmLimit = 120;
    } else if (name === 'vacuum-fail') {
      vehicle.speedKmh = 72; vehicle.rpm = 2100; vehicle.vacuumBar = -0.26;
      vehicle.boostBar = 0.40;
      vehicle.vacuumHistory.push(-0.55, -0.40, -0.30, -0.26);
      vehicle.vacuumHistory.splice(0, 4);
    } else if (name === 'winter') {
      vehicle.speedKmh = 48; vehicle.rpm = 1900; vehicle.extTempC = -2.0;
      vehicle.coolantC = 64; vehicle.oilC = 58; vehicle.faults.fuelReserve = true;
      vehicle.fuelRangeKm = 65;
    } else if (name === 'launch') {
      ui.screenIdx = 3; ui.perfMode = 0; ui.perfState = 'ARMED'; ui.perfElapsedMs = 0;
      vehicle.speedKmh = 0; vehicle.rpm = 1400; ui.launchSimActive = true;
      showGestureToast('SIM -> LAUNCH_0_100');
    }

    syncSlidersFromVehicle();
    updatePeaks();
    render();
  }

  function bindEvents() {
    ['UP', 'DOWN', 'RESET'].forEach(key => {
      const id = key === 'UP' ? 'btnStalkUp' : key === 'DOWN' ? 'btnStalkDown' : 'btnStalkReset';
      const btn = document.getElementById(id);
      btn.addEventListener('pointerdown', (e) => { e.preventDefault(); startStalkPress(key); });
      btn.addEventListener('pointerup', () => endStalkPress(key));
      btn.addEventListener('pointerleave', () => endStalkPress(key));
      btn.addEventListener('pointercancel', () => endStalkPress(key));
    });

    const keyMap = { ArrowUp: 'UP', KeyW: 'UP', ArrowDown: 'DOWN', KeyS: 'DOWN', Enter: 'RESET', Space: 'RESET' };
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      const k = keyMap[e.code];
      if (!k) return;
      e.preventDefault();
      if (!e.repeat) startStalkPress(k);
    });
    window.addEventListener('keyup', (e) => {
      const k = keyMap[e.code];
      if (!k) return;
      e.preventDefault();
      endStalkPress(k);
    });

    document.querySelectorAll('#themeQuickSwitch button').forEach(btn => {
      btn.addEventListener('click', () => { setTheme(btn.dataset.theme); render(); });
    });

    document.getElementById('btnAmbient').addEventListener('click', (e) => {
      ui.ambient = ui.ambient === 'night' ? 'day' : 'night';
      document.body.className = `ambient-${ui.ambient}`;
      e.target.textContent = ui.ambient === 'night' ? 'NOC (KL58d)' : 'DZIEŃ';
      e.target.classList.toggle('active', ui.ambient === 'night');
      render();
    });

    const scales = [1.0, 1.15, 1.3];
    document.getElementById('btnScale').addEventListener('click', (e) => {
      ui.scaleMode = scales[(scales.indexOf(ui.scaleMode) + 1) % scales.length];
      el.screenScaleWrap.style.transform = `scale(${ui.scaleMode})`;
      e.target.textContent = `SKALA ${ui.scaleMode === 1 ? '1:1' : ui.scaleMode + '×'}`;
    });
    el.screenScaleWrap.style.transform = `scale(${ui.scaleMode})`;

    document.getElementById('btnBezel').addEventListener('click', (e) => {
      ui.showBezel = !ui.showBezel;
      el.clusterShell.classList.toggle('no-bezel', !ui.showBezel);
      e.target.classList.toggle('active', ui.showBezel);
    });

    document.querySelectorAll('.hil-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.hil-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.hil-pane').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`pane-${tab.dataset.tab}`).classList.add('active');
      });
    });

    document.querySelectorAll('#quickScreenJump button').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.inDtcSubmenu = false; ui.inOtaView = false; ui.settingsEditing = false;
        ui.screenIdx = Number(btn.dataset.screen);
        flashScreenToast(SCREEN_FULL_NAMES[ui.screenIdx]);
        showGestureToast(`JUMP -> SCR_${SCREENS[ui.screenIdx]}`);
        render();
      });
    });

    const bindSlider = (id, prop, valId, fmt) => {
      document.getElementById(id).addEventListener('input', (e) => {
        vehicle[prop] = Number(e.target.value);
        document.getElementById(valId).textContent = fmt(vehicle[prop]);
        if (prop === 'vacuumBar') {
          vehicle.vacuumHistory.push(vehicle.vacuumBar);
          vehicle.vacuumHistory.shift();
        }
        updatePeaks();
        updatePerfStopwatch();
        render();
      });
    };
    bindSlider('rngSpeed', 'speedKmh', 'valSpeed', v => `${v} km/h`);
    bindSlider('rngRpm', 'rpm', 'valRpm', v => `${v} rpm`);
    bindSlider('rngVac', 'vacuumBar', 'valVac', v => `${v.toFixed(2)} bar`);
    bindSlider('rngBoost', 'boostBar', 'valBoost', v => `${v.toFixed(2)} bar`);
    bindSlider('rngCoolant', 'coolantC', 'valCoolant', v => `${v} °C`);
    bindSlider('rngOil', 'oilC', 'valOil', v => `${v} °C`);
    bindSlider('rngVolt', 'voltageV', 'valVolt', v => `${v.toFixed(1)} V`);
    bindSlider('rngExtTemp', 'extTempC', 'valExtTemp', v => `${v.toFixed(1)} °C`);

    document.querySelectorAll('#osmPills button').forEach(b => {
      b.addEventListener('click', () => {
        vehicle.osmLimit = Number(b.dataset.limit);
        syncSlidersFromVehicle();
        render();
      });
    });

    document.querySelectorAll('.inline-switch .sw-btn').forEach(b => {
      b.addEventListener('click', () => { setBodyType(b.dataset.body); render(); });
    });

    document.querySelectorAll('[data-door]').forEach(chk => {
      chk.addEventListener('change', () => {
        vehicle.doors[chk.dataset.door] = chk.checked;
        if (chk.checked || !anyDoorOpen()) ui.doorsDismissed = false;
        render();
      });
    });

    document.querySelectorAll('[data-fault]').forEach(chk => {
      chk.addEventListener('change', () => {
        vehicle.faults[chk.dataset.fault] = chk.checked;
        if (chk.checked) {
          ui.dismissedWarnings.delete(chk.dataset.fault);
          ui.criticalMutedUntil = 0;
        }
        render();
      });
    });

    document.getElementById('chkAutoDrive').addEventListener('change', (e) => {
      ui.autoDrive = e.target.checked;
    });

    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => applyScenario(btn.dataset.scenario));
    });
  }

  // Pętla 200 ms
  setInterval(() => {
    if (vehicle.audio.playing) {
      const tr = vehicle.audio.tracks[vehicle.audio.trackIdx];
      vehicle.audio.elapsedSec += 0.2;
      if (vehicle.audio.elapsedSec >= tr.totalSec) {
        vehicle.audio.elapsedSec = 0;
        vehicle.audio.trackIdx = (vehicle.audio.trackIdx + 1) % vehicle.audio.tracks.length;
      }
    }

    if (ui.launchSimActive) {
      if (vehicle.speedKmh < 106) {
        vehicle.speedKmh = Math.min(106, +(vehicle.speedKmh + 2.1).toFixed(1));
        vehicle.rpm = Math.min(4300, Math.round(1600 + (vehicle.speedKmh % 32) * 82));
        vehicle.boostBar = +(Math.min(1.38, 0.35 + (vehicle.rpm / 4200) * 1.05)).toFixed(2);
        syncSlidersFromVehicle();
        updatePerfStopwatch();
      } else {
        ui.launchSimActive = false;
      }
    }

    if (ui.autoDrive && !ui.launchSimActive) {
      const t = performance.now() / 1000;
      if (vehicle.speedKmh > 5) {
        vehicle.boostBar = +(Math.max(0.05, 0.45 + Math.sin(t * 1.4) * 0.35)).toFixed(2);
        vehicle.n75Pct = Math.round(45 + Math.sin(t * 1.4) * 20);
      }
      const vacJitter = vehicle.vacuumBar + (Math.random() - 0.5) * 0.02;
      vehicle.vacuumHistory.push(Math.max(-1.0, Math.min(0.0, vacJitter)));
      vehicle.vacuumHistory.shift();
    } else if (ui.screenIdx === 1 && ui.gaugePage === 2) {
      vehicle.vacuumHistory.push(vehicle.vacuumBar + (Math.random() - 0.5) * 0.01);
      vehicle.vacuumHistory.shift();
    }

    if (ui.perfState === 'RUNNING') updatePerfStopwatch();
    render();
  }, 200);

  buildClusterDials();
  bindEvents();
  syncSlidersFromVehicle();
  render();
})();
