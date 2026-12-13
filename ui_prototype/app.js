/* ==========================================================================
   OpenMFA++ — Realistyczny Symulator Kokpitu VW Passat B5 FL (3B0 920)
   + 7 oryginalnych ikonek VAG w FIS + kontrolki na tarczach + 60fps animacje
   ========================================================================== */

(() => {
  'use strict';

  // ---------- 0. ORYGINALNE WEKTOROWE IKONKI VAG (ODWZOROWANE ZE ZDJĘĆ) ----------
  // 7 ikonek środka (FIS) + 16 kontrolek bocznych tarcz i góry licznika
  function vagIconPaths(name) {
    switch (name) {
      // === 7 ORYGINALNYCH IKONEK ŚRODKA (ZDJĘCIE 3, BEZ ŻARÓWKI) ===
      case 'coolant': // Rząd 1, kol 1: Termometr z 2 kreskami po prawej nad 2 falami
        return `
          <path d="M12 3.5v10.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <circle cx="12" cy="15.2" r="2.1" fill="currentColor"/>
          <line x1="12.5" y1="6.2" x2="16" y2="6.2" stroke="currentColor" stroke-width="1.8"/>
          <line x1="12.5" y1="9.2" x2="16" y2="9.2" stroke="currentColor" stroke-width="1.8"/>
          <path d="M3.5 15.8c1.4-1.2 2.8-1.2 4.2 0 .6.5 1.1.7 1.6.7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M14.7 16.5c.5 0 1-.2 1.6-.7 1.4-1.2 2.8-1.2 4.2 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M4.2 19.6c1.6-1.2 3.2 1.2 4.8 0s3.2 1.2 4.8 0 3.2 1.2 4.8 0 1.4.4 1.6.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        `;
      case 'pads': // Rząd 1, kol 2: Okrąg + lewy/prawy łuk podzielony na 3 klocki
        return `
          <circle cx="12" cy="12" r="6.2" fill="none" stroke="currentColor" stroke-width="2"/>
          <path d="M4.6 5.8a10 10 0 0 0-1.6 3.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="butt"/>
          <path d="M2.6 10.7a10 10 0 0 0 0 2.6" fill="none" stroke="currentColor" stroke-width="2.1"/>
          <path d="M3 14.7a10 10 0 0 0 1.6 3.5" fill="none" stroke="currentColor" stroke-width="2.1"/>
          <path d="M19.4 5.8a10 10 0 0 1 1.6 3.5" fill="none" stroke="currentColor" stroke-width="2.1"/>
          <path d="M21.4 10.7a10 10 0 0 1 0 2.6" fill="none" stroke="currentColor" stroke-width="2.1"/>
          <path d="M21 14.7a10 10 0 0 1-1.6 3.5" fill="none" stroke="currentColor" stroke-width="2.1"/>
        `;
      case 'trunk': // Rząd 1, kol 3: Profil auta w prawo z podniesioną klapą bagażnika z lewej
        return `
          <path d="M2.5 9.2l4.8 2.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <path d="M7.3 11.6l3.2-3.4h5.2l2.6 3.2 2.7.7c.7.2 1 .8 1 1.5v2.3h-2.1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M6.4 15.9H4.2v-2.4l3.1-1.9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <line x1="9.6" y1="15.9" x2="16.2" y2="15.9" stroke="currentColor" stroke-width="1.8"/>
          <circle cx="8" cy="16.2" r="1.8" fill="none" stroke="currentColor" stroke-width="1.7"/>
          <circle cx="18" cy="16.2" r="1.8" fill="none" stroke="currentColor" stroke-width="1.7"/>
        `;
      case 'fuel': // Rząd 1, kol 4: Klasyczny pełny dystrybutor VAG z wężem po prawej
        return `
          <rect x="5" y="4" width="9.2" height="16" rx="1.2" fill="currentColor"/>
          <rect x="6.7" y="5.8" width="5.8" height="4.4" rx="0.5" fill="#000"/>
          <line x1="3.8" y1="20" x2="15.4" y2="20" stroke="currentColor" stroke-width="2"/>
          <path d="M14.2 8.2h2.2l1.8 2.2v6.6a1.4 1.4 0 0 1-2.8 0v-4.2h-1.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M16.4 6l2.4 2.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        `;
      case 'oil': // Rząd 2, kol 1: Oryginalna konewka VAG z uchwytem, korkiem T, długim dziobkiem i kroplą
        return `
          <path d="M2.2 10.6h3.2v3.6H2.2z" fill="none" stroke="currentColor" stroke-width="1.6"/>
          <path d="M5.4 12.2h8.2l5.8-2.4 1.2 1.2-6.2 5.4H5.4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <line x1="9.5" y1="12.2" x2="9.5" y2="8.8" stroke="currentColor" stroke-width="1.8"/>
          <line x1="7.2" y1="8.8" x2="11.8" y2="8.8" stroke="currentColor" stroke-width="1.8"/>
          <path d="M20.6 13.8c0 1.4 1.3 2.2 1.3 3.1a1.3 1.3 0 0 1-2.6 0c0-.9 1.3-1.7 1.3-3.1z" fill="currentColor"/>
        `;
      case 'door': // Rząd 2, kol 2: Rzut auta z góry (poziomo jak na zdjęciu 3) z otwartymi drzwiami
        return `
          <rect x="4" y="7" width="16" height="9" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <rect x="7.8" y="8.8" width="2.4" height="5.4" fill="currentColor"/>
          <rect x="14.2" y="8.8" width="2.2" height="5.4" fill="currentColor"/>
          <path d="M9.5 16l3.4 4.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        `;
      case 'washer': // Rząd 2, kol 3: Szyba trapezowa z wycieraczką i dwiema fontannami płynu
        return `
          <path d="M3.2 11.4c4.8-2.4 12.8-2.4 17.6 0l-3 8.2c-3.8-1.4-7.8-1.4-11.6 0z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <line x1="12" y1="17.8" x2="12" y2="8.2" stroke="currentColor" stroke-width="1.7" stroke-dasharray="1.8 1.6"/>
          <path d="M12 8.2c0-2.6-2-4-4.2-3.4-1.2.3-1.8 1.2-2 2.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-dasharray="1.8 1.4"/>
          <path d="M12 8.2c0-2.6 2-4 4.2-3.4 1.2.3 1.8 1.2 2 2.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-dasharray="1.8 1.4"/>
        `;

      // === DODATKOWE IKONY FIS ===
      case 'vacuum': // Podciśnienie serwa hamulcowego (twardy hamulec)
        return `
          <circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2"/>
          <path d="M7.5 12h9M11 8.5L7.5 12l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" stroke-width="2.2"/>
        `;
      case 'snow':
        return `
          <line x1="12" y1="2.5" x2="12" y2="21.5" stroke="currentColor" stroke-width="1.8"/>
          <line x1="3.8" y1="7.2" x2="20.2" y2="16.8" stroke="currentColor" stroke-width="1.8"/>
          <line x1="20.2" y1="7.2" x2="3.8" y2="16.8" stroke="currentColor" stroke-width="1.8"/>
          <polyline points="9.5,4.8 12,7.2 14.5,4.8" fill="none" stroke="currentColor" stroke-width="1.6"/>
          <polyline points="9.5,19.2 12,16.8 14.5,19.2" fill="none" stroke="currentColor" stroke-width="1.6"/>
        `;
      case 'music':
        return `<path d="M9 18V5l10-2v13" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor"/><circle cx="16.5" cy="16" r="2.5" fill="currentColor"/>`;
      case 'wifi':
        return `<path d="M3 9a13 13 0 0 1 18 0M6.5 13a8 8 0 0 1 11 0M10 17a3 3 0 0 1 4 0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="20" r="1.2" fill="currentColor"/>`;
      case 'diag':
        return `<rect x="3" y="6" width="18" height="12" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="7" y1="10" x2="7" y2="14" stroke="currentColor" stroke-width="2"/><line x1="11" y1="10" x2="11" y2="14" stroke="currentColor" stroke-width="2"/><line x1="15" y1="10" x2="18" y2="10" stroke="currentColor" stroke-width="2"/><line x1="15" y1="14" x2="18" y2="14" stroke="currentColor" stroke-width="2"/>`;

      // === KONTROLKI BOCZNYCH TARCZ I GÓRY LICZNIKA (ZDJĘCIE 2) ===
      case 'highBeam': // Niebieskie światła drogowe ≡D
        return `
          <path d="M12.5 6.2h2.2c3.4 0 6 2.6 6 5.8s-2.6 5.8-6 5.8h-2.2c-.8-3.8-.8-7.8 0-11.6z" fill="none" stroke="currentColor" stroke-width="2"/>
          <line x1="3.2" y1="7.4" x2="9.8" y2="7.4" stroke="currentColor" stroke-width="1.8"/>
          <line x1="2.4" y1="10.4" x2="9.5" y2="10.4" stroke="currentColor" stroke-width="1.8"/>
          <line x1="2.4" y1="13.6" x2="9.5" y2="13.6" stroke="currentColor" stroke-width="1.8"/>
          <line x1="3.2" y1="16.6" x2="9.8" y2="16.6" stroke="currentColor" stroke-width="1.8"/>
        `;
      case 'turnLeft':
        return `<polygon points="3,12 12,5 12,9.2 21,9.2 21,14.8 12,14.8 12,19" fill="currentColor"/>`;
      case 'turnRight':
        return `<polygon points="21,12 12,5 12,9.2 3,9.2 3,14.8 12,14.8 12,19" fill="currentColor"/>`;
      case 'cruise': // Tempomat (zielony zegarek + strzałka)
        return `
          <path d="M5 17a8 8 0 1 1 14 0" fill="none" stroke="currentColor" stroke-width="1.9"/>
          <line x1="12" y1="15" x2="16.5" y2="9.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <circle cx="12" cy="15" r="1.5" fill="currentColor"/>
          <polyline points="2.5,11 6,11 4.5,8.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
        `;
      case 'rearFog': // Przeciwmgielne tylne
        return `
          <path d="M11 6.2H8.8c-3.2 0-5.4 2.6-5.4 5.8s2.2 5.8 5.4 5.8H11c.7-3.8.7-7.8 0-11.6z" fill="none" stroke="currentColor" stroke-width="1.9"/>
          <line x1="13.5" y1="8" x2="21" y2="8" stroke="currentColor" stroke-width="1.7"/>
          <line x1="13.5" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="1.7"/>
          <line x1="13.5" y1="16" x2="21" y2="16" stroke="currentColor" stroke-width="1.7"/>
          <path d="M17.2 5.2c-1 2 1 3.4 0 5.4s1 3.4 0 5.4 1 2.2 0 3.2" fill="none" stroke="currentColor" stroke-width="1.7"/>
        `;
      case 'trailer': // ◄ 1 ►
        return `
          <polygon points="2,12 7.5,7.5 7.5,16.5" fill="none" stroke="currentColor" stroke-width="1.7"/>
          <polygon points="22,12 16.5,7.5 16.5,16.5" fill="none" stroke="currentColor" stroke-width="1.7"/>
          <path d="M12 7.5v9M10.5 9.2L12 7.5" fill="none" stroke="currentColor" stroke-width="1.9"/>
        `;
      case 'glowPlugs': // Świece żarowe TDI (podwójna pętla)
        return `
          <path d="M3 16.5h3.5c2.2 0 3.5-1.8 3.5-4.5 0-2.2-1-3.8-2.2-3.8-1.2 0-2.1 1.6-2.1 3.8 0 2.7 1.5 4.5 3.8 4.5h5c2.3 0 3.8-1.8 3.8-4.5 0-2.2-.9-3.8-2.1-3.8-1.2 0-2.2 1.6-2.2 3.8 0 2.7 1.3 4.5 3.5 4.5H21"
                fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
        `;
      case 'airbag':
        return `
          <circle cx="15.5" cy="5.5" r="2.1" fill="currentColor"/>
          <path d="M15.5 9.2l-2.6 5.8h4.5l1.2 4.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="8.2" cy="11.2" r="3.6" fill="none" stroke="currentColor" stroke-width="1.9"/>
          <line x1="12" y1="15.5" x2="18.2" y2="15.5" stroke="currentColor" stroke-width="1.6"/>
        `;
      case 'epc':
        return `<text x="12" y="16" text-anchor="middle" fill="currentColor" font-family="Segoe UI, sans-serif" font-size="11" font-weight="900">EPC</text>`;
      case 'abs':
        return `
          <circle cx="12" cy="12" r="6.8" fill="none" stroke="currentColor" stroke-width="1.6"/>
          <path d="M4.2 6.8a9.6 9.6 0 0 0 0 10.4M19.8 6.8a9.6 9.6 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <text x="12" y="14.4" text-anchor="middle" fill="currentColor" font-family="Segoe UI, sans-serif" font-size="6.4" font-weight="900">ABS</text>
        `;
      case 'immo': // Samochód z kluczykiem
        return `
          <path d="M4 13.5l2-4h10l2 4h2v3.5h-2.2M6.2 17H4v-3.5M8.5 17h7" fill="none" stroke="currentColor" stroke-width="1.6"/>
          <circle cx="7.4" cy="17.2" r="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="16.6" cy="17.2" r="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="9.2" cy="12.5" r="1.3" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <line x1="10.5" y1="12.5" x2="15.2" y2="12.5" stroke="currentColor" stroke-width="1.4"/>
          <line x1="14" y1="12.5" x2="14" y2="14" stroke="currentColor" stroke-width="1.4"/>
        `;
      case 'brakeSys': // (!)
        return `
          <circle cx="12" cy="12" r="6.6" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <path d="M4.2 6.8a9.6 9.6 0 0 0 0 10.4M19.8 6.8a9.6 9.6 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.9"/>
          <line x1="12" y1="8.2" x2="12" y2="13.2" stroke="currentColor" stroke-width="2.1"/>
          <circle cx="12" cy="15.6" r="1.1" fill="currentColor"/>
        `;
      case 'esp': // Trójkąt w strzałce kołowej
        return `
          <path d="M19.2 12a7.2 7.2 0 1 1-2.2-5.2" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <polyline points="17.5,3.8 17.5,7.4 14,7.4" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <polygon points="12,7.8 16,15.2 8,15.2" fill="none" stroke="currentColor" stroke-width="1.6"/>
          <line x1="12" y1="10.4" x2="12" y2="12.8" stroke="currentColor" stroke-width="1.6"/>
          <circle cx="12" cy="14" r="0.7" fill="currentColor"/>
        `;
      case 'battery':
        return `
          <rect x="3.5" y="7.5" width="17" height="11" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <rect x="6" y="5.2" width="2.8" height="2.3" fill="currentColor"/>
          <rect x="15.2" y="5.2" width="2.8" height="2.3" fill="currentColor"/>
          <line x1="6.2" y1="12.5" x2="9.4" y2="12.5" stroke="currentColor" stroke-width="1.8"/>
          <line x1="14.6" y1="12.5" x2="17.8" y2="12.5" stroke="currentColor" stroke-width="1.8"/>
          <line x1="16.2" y1="10.9" x2="16.2" y2="14.1" stroke="currentColor" stroke-width="1.8"/>
        `;
      case 'checkEngine':
        return `
          <path d="M6.5 9.5h8.5l2 2h2.2v-1.8H21v6.6h-1.8v-1.8H17l-1.8 2.2H8.2l-1.7-2H4.2v-3.2h2.3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
          <line x1="9" y1="6.8" x2="13.5" y2="6.8" stroke="currentColor" stroke-width="1.8"/>
          <line x1="11.2" y1="6.8" x2="11.2" y2="9.5" stroke="currentColor" stroke-width="1.8"/>
        `;
      case 'seatbelt':
        return `
          <circle cx="12" cy="5.5" r="2.1" fill="currentColor"/>
          <path d="M7.5 18.5v-5.2c0-2.1 1.6-3.5 4.5-3.5s4.5 1.4 4.5 3.5v5.2" fill="none" stroke="currentColor" stroke-width="1.9"/>
          <line x1="7.2" y1="10.2" x2="16.8" y2="17.8" stroke="currentColor" stroke-width="2.1"/>
        `;
      default:
        return '';
    }
  }

  function vagIcon(name, size = 18, color = 'currentColor') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="ico" style="color:${color}">${vagIconPaths(name)}</svg>`;
  }

  // ---------- 1. STAN POJAZDU (VehicleState) + KONTROLKI TARCZ ----------
  const vehicle = {
    kl15: true,
    speedKmh: 0,
    rpm: 860,
    coolantC: 88,
    fuelPct: 68,
    oilC: 92,
    vacuumBar: -0.84,
    boostBar: 0.05,
    boostTargetBar: 0.08,
    n75Pct: 28,
    voltageV: 14.2,
    extTempC: 6.5,
    osmLimit: 50,
    fuelRangeKm: 640,
    odoKm: 284120,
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

    // Drzwi + Klapa + Maska
    doors: { fl: false, fr: false, rl: false, rr: false, hood: false, trunk: false },

    // 7 kontrolek przeniesionych do FIS (PC817 + CAN)
    faults: {
      oilPressure: false,
      coolantCrit: false,
      brakeFluid: false,
      oilLevel: false,
      washer: false,
      brakePads: false,
      fuelReserve: false,
    },

    // Kontrolki na bocznych tarczach i górze licznika (pozostają fabrycznymi LED)
    lamps: {
      turnLeft: false,
      turnRight: false,
      hazards: false,
      highBeam: false,
      cruise: false,
      rearFog: false,
      trailer: false,
      glowPlugs: false,
      airbag: false,
      epc: false,
      abs: false,
      immo: false,
      brakeSys: false,
      esp: false,
      battery: false,
      checkEngine: false,
      seatbelt: false,
    },

    audio: {
      trackIdx: 0,
      previewIdx: 0,
      elapsedSec: 94,
      tracks: [
        { title: '01_Kavinsky_-_Nightcall_(Original_Drive_Mix).mp3', totalSec: 258 },
        { title: '02_Linkin_Park_-_Numb_Remastered_20th_Anniversary.mp3', totalSec: 187 },
        { title: '03_Daft_Punk_-_Instant_Crush.mp3', totalSec: 337 },
        { title: '04_ATB_-_9PM_Till_I_Come_(Sequential_One_Club_Mix).mp3', totalSec: 314 },
        { title: '05_Rammstein_-_Sonne.mp3', totalSec: 272 },
        { title: '06_Robert_Miles_-_Children_(Dream_Version_Extended).mp3', totalSec: 425 },
        { title: '07_Prodigy_-_Breathe_Live_Brixton_1997.mp3', totalSec: 335 },
        { title: '08_Tiesto_-_Adagio_For_Strings_(Original_LP_Version).mp3', totalSec: 467 },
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

  // ---------- 2. STAN UI / ANIMACJI ----------
  const SCREENS = ['FIS', 'GAUGE', 'AUDIO', 'PERF', 'DIAG', 'UST'];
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
      colorTempStep: 0,    // -5 (5500K / 462nm głęboki indygo) .. 0 (6500K / 468nm VW OEM) .. +5 (7500K / 476nm)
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
    viewMode: 'cockpit', // 'cockpit' | 'zoom'

    // Fizyka wskazówek (płynna interpolacja 60 fps)
    needles: { rpmDeg: -130, spdDeg: -130, coolDeg: 0, fuelDeg: 20 },
    stagingPhase: 0, // 0=off, 1=sweep up, 2=sweep down
    ignitionBusy: false,
    bootSplash: false,
    blinkerOn: false,
  };

  // ---------- 3. DOM ----------
  const el = {
    cockpitViewport: document.getElementById('cockpitViewport'),
    cockpitCanvas: document.getElementById('cockpitCanvas'),
    clusterSvg: document.getElementById('clusterSvg'),
    needleRpm: document.getElementById('needleRpm'),
    needleSpd: document.getElementById('needleSpd'),
    needleCool: document.getElementById('needleCool'),
    needleFuel: document.getElementById('needleFuel'),
    subLcdClock: document.getElementById('subLcdClock'),
    subLcdOdo: document.getElementById('subLcdOdo'),
    odoTotal: document.getElementById('odoTotal'),
    odoTrip: document.getElementById('odoTrip'),
    lcdScreen: document.getElementById('lcdScreen'),
    lcdRoot: document.getElementById('lcdRoot'),
    lcdHoldBar: document.getElementById('lcdHoldBar'),
    lcdHoldFill: document.getElementById('lcdHoldFill'),
    lcdOverlay: document.getElementById('lcdOverlay'),
    lcdPowerCurtain: document.getElementById('lcdPowerCurtain'),
    gestureToast: document.getElementById('gestureToast'),
    contextCheatsheet: document.getElementById('contextCheatsheet'),
    brightnessMeta: document.getElementById('brightnessMeta'),
    screenIndexMeta: document.getElementById('screenIndexMeta'),
    kl15Led: document.getElementById('kl15Led'),
  };

  // ---------- 4. BUDOWA REALISTYCZNEGO LICZNIKA PASSAT B5 FL (3B0 920) W SVG ----------
  function speedToAngleDeg(kmh) {
    // Dokładna nieliniowa skala VAG B5 FL: 0 -> -130°, 100 -> 0° (góra!), 260 -> +130°
    const v = Math.max(0, Math.min(260, kmh));
    if (v <= 100) return -130 + (v / 100) * 130;
    return ((v - 100) / 160) * 130;
  }

  function rpmToAngleDeg(rpm) {
    // 0 -> -130°, 5500 -> +130° (skala 1/min x100: 10..50 + czerwone pole 45..55)
    const r = Math.max(0, Math.min(5500, rpm));
    return -130 + (r / 5500) * 260;
  }

  function coolantToAngleDeg(tempC) {
    // Realistyczne VW 90°C plateau! Między 75°C a 107°C wskazówka stoi prosto na 90°C (0°)!
    // Poza plateau (50..75 oraz 107..130) przesuwa się płynnie.
    let disp = tempC;
    if (tempC >= 75 && tempC <= 107) disp = 90;
    else if (tempC < 75) disp = 50 + ((tempC - 50) / 25) * 40;
    else disp = 90 + ((tempC - 107) / 23) * 40;
    const clamped = Math.max(50, Math.min(130, disp));
    return -58 + ((clamped - 50) / 80) * 116;
  }

  function fuelToAngleDeg(pct) {
    const p = Math.max(0, Math.min(100, pct));
    return -58 + (p / 100) * 116;
  }

  function polar(cx, cy, r, degFromTop) {
    const rad = (degFromTop - 90) * Math.PI / 180;
    return { x: cx + Math.cos(rad) * r, y: cy + Math.sin(rad) * r };
  }

  function arcPath(cx, cy, r, deg1, deg2) {
    const p1 = polar(cx, cy, r, deg1);
    const p2 = polar(cx, cy, r, deg2);
    const large = Math.abs(deg2 - deg1) > 180 ? 1 : 0;
    return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  function buildClusterSvg() {
    let svg = `
      <defs>
        <linearGradient id="housingGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22252b"/>
          <stop offset="18%" stop-color="#15171c"/>
          <stop offset="85%" stop-color="#0d0f13"/>
          <stop offset="100%" stop-color="#191c22"/>
        </linearGradient>
        <linearGradient id="chromeRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e5e9f0"/>
          <stop offset="22%" stop-color="#8b929e"/>
          <stop offset="48%" stop-color="#f3f5f8"/>
          <stop offset="72%" stop-color="#5d6470"/>
          <stop offset="100%" stop-color="#cfd5de"/>
        </linearGradient>
        <linearGradient id="chromeInner" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2a2f38"/>
          <stop offset="50%" stop-color="#b4bcc8"/>
          <stop offset="100%" stop-color="#1a1d24"/>
        </linearGradient>
        <radialGradient id="dialFace" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#16181d"/>
          <stop offset="70%" stop-color="#0b0c10"/>
          <stop offset="100%" stop-color="#050608"/>
        </radialGradient>
      </defs>

      <!-- ZEWNĘTRZNA OBUDOWA LICZNIKA VW PASSAT B5 FL (ZDJĘCIE 1) -->
      <path d="M 38 418
               C 26 245, 76 112, 232 62
               C 385 14, 695 14, 848 62
               C 1004 112, 1054 245, 1042 418
               C 1039 456, 1008 474, 962 474
               L 725 474 C 668 474, 650 482, 540 482
               C 430 482, 412 474, 355 474
               L 118 474 C 72 474, 41 456, 38 418 Z"
            fill="url(#housingGrad)" stroke="#323742" stroke-width="3"/>

      <!-- Wewnętrzne wgłębienie matowe -->
      <path d="M 52 412
               C 42 250, 90 124, 240 76
               C 390 28, 690 28, 840 76
               C 990 124, 1038 250, 1028 412
               C 1025 445, 998 462, 956 462
               L 124 462 C 82 462, 55 445, 52 412 Z"
            fill="#0c0e12" stroke="#1e222a" stroke-width="2"/>

      <!-- Dwa czarne bolce (zegarek + reset trip) pod ramką FIS -->
      <circle cx="408" cy="442" r="10" fill="#181b21" stroke="#343a46" stroke-width="1.5"/>
      <circle cx="408" cy="442" r="5" fill="#090b0e"/>
      <circle cx="672" cy="442" r="10" fill="#181b21" stroke="#343a46" stroke-width="1.5"/>
      <circle cx="672" cy="442" r="5" fill="#090b0e"/>
    `;

    // Helper: chromowany ring zegara
    const chromeDial = (cx, cy, rOuter, rFace) => `
      <circle cx="${cx}" cy="${cy}" r="${rOuter}" fill="url(#chromeRing)"/>
      <circle cx="${cx}" cy="${cy}" r="${rOuter - 5}" fill="url(#chromeInner)"/>
      <circle cx="${cx}" cy="${cy}" r="${rFace}" fill="url(#dialFace)" stroke="#050608" stroke-width="2"/>
    `;

    svg += chromeDial(228, 268, 176, 165); // Lewy: Obrotomierz
    svg += chromeDial(852, 268, 176, 165); // Prawy: Prędkościomierz
    svg += chromeDial(478, 108, 56, 49);   // Góra lewy: Płyn 50-90-130
    svg += chromeDial(602, 108, 56, 49);   // Góra prawy: Paliwo 0-1/2-1/1

    // === 1. LEWA TARCZA: OBROTOMIERZ (1/min x100: 10, 20, 30, 40, 50 + redline 45-55) ===
    const tCx = 228, tCy = 268;
    const redStartDeg = rpmToAngleDeg(4500);
    // Zewnętrzna podwójna szyna skali (jak na zdjęciu 1 i 2)
    svg += `<path d="${arcPath(tCx, tCy, 150, -130, redStartDeg)}" class="dial-lit-stroke" stroke-width="2.2"/>`;
    svg += `<path d="${arcPath(tCx, tCy, 141, -130, redStartDeg)}" class="dial-lit-stroke" stroke-width="1.4" opacity="0.85"/>`;
    // Czerwone pole 4500..5500
    svg += `<path d="${arcPath(tCx, tCy, 150, redStartDeg, 130)}" fill="none" stroke="#e51d2a" stroke-width="2.6"/>`;
    svg += `<path d="${arcPath(tCx, tCy, 141, redStartDeg, 130)}" fill="none" stroke="#e51d2a" stroke-width="1.8"/>`;

    for (let rpm = 0; rpm <= 5500; rpm += 250) {
      const deg = rpmToAngleDeg(rpm);
      const isMajor = rpm % 1000 === 0 && rpm > 0;
      const isHalf = rpm % 500 === 0 && !isMajor;
      const isRed = rpm >= 4500;
      const rIn = isMajor ? 131 : isHalf ? 137 : 141;
      const p1 = polar(tCx, tCy, rIn, deg);
      const p2 = polar(tCx, tCy, 150, deg);
      svg += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}"
              ${isRed ? 'stroke="#e51d2a"' : 'class="dial-lit-stroke"'} stroke-width="${isMajor ? 2.6 : isHalf ? 1.8 : 1.1}"/>`;

      if (isMajor) {
        const pt = polar(tCx, tCy, 113, deg);
        svg += `<text x="${pt.x.toFixed(1)}" y="${(pt.y + 6).toFixed(1)}" text-anchor="middle"
                class="dial-lit-text" font-family="Segoe UI, sans-serif" font-size="22" font-weight="600">${rpm / 100}</text>`;
      }
    }
    svg += `<text x="148" y="330" text-anchor="middle" class="dial-lit-text" font-family="Segoe UI, sans-serif" font-size="11" font-weight="600">1/min</text>`;
    svg += `<text x="148" y="343" text-anchor="middle" class="dial-lit-text" font-family="Segoe UI, sans-serif" font-size="11" font-weight="600">x100</text>`;

    // === 2. PRAWA TARCZA: PRĘDKOŚCIOMIERZ (nieliniowy VAG 0..260 km/h) ===
    const sCx = 852, sCy = 268;
    svg += `<path d="${arcPath(sCx, sCy, 150, -130, 130)}" class="dial-lit-stroke" stroke-width="2.2"/>`;
    svg += `<path d="${arcPath(sCx, sCy, 142, -130, 130)}" class="dial-lit-stroke" stroke-width="1.3" opacity="0.8"/>`;

    const spdMajor = [0, 20, 40, 60, 80, 100, 140, 180, 220, 260];
    const spdMinorLbl = [30, 50, 70, 90, 120, 160, 200, 240];
    for (let v = 0; v <= 260; v += 5) {
      if (v > 100 && v % 10 !== 0) continue;
      const deg = speedToAngleDeg(v);
      const isMaj = spdMajor.includes(v);
      const isMid = spdMinorLbl.includes(v);
      const isRedMark = v === 30 || v === 50;
      const rIn = isMaj ? 132 : isMid ? 137 : 142;
      const p1 = polar(sCx, sCy, rIn, deg);
      const p2 = polar(sCx, sCy, 150, deg);
      svg += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}"
              ${isRedMark ? 'stroke="#e51d2a"' : 'class="dial-lit-stroke"'} stroke-width="${isMaj ? 2.4 : isRedMark ? 2.4 : isMid ? 1.6 : 1.0}"/>`;

      if (isMaj) {
        const pt = polar(sCx, sCy, 114, deg);
        svg += `<text x="${pt.x.toFixed(1)}" y="${(pt.y + 6).toFixed(1)}" text-anchor="middle"
                class="dial-lit-text" font-family="Segoe UI, sans-serif" font-size="19" font-weight="600">${v}</text>`;
      } else if (isMid) {
        const pt = polar(sCx, sCy, 121, deg);
        svg += `<text x="${pt.x.toFixed(1)}" y="${(pt.y + 4).toFixed(1)}" text-anchor="middle"
                class="dial-lit-text" font-family="Segoe UI, sans-serif" font-size="12" font-weight="600" opacity="0.88">${v}</text>`;
      }
    }
    svg += `<text x="768" y="334" text-anchor="middle" class="dial-lit-text" font-family="Segoe UI, sans-serif" font-size="12" font-weight="600">km/h</text>`;

    // === 3. GÓRNY LEWY MAŁY ZEGAR: TEMPERATURA PŁYNU (50, 90, 130 °C) ===
    const cCx = 478, cCy = 120;
    svg += `<path d="${arcPath(cCx, cCy, 44, -58, 36)}" class="dial-lit-stroke" stroke-width="2"/>`;
    svg += `<path d="${arcPath(cCx, cCy, 44, 36, 58)}" fill="none" stroke="#e51d2a" stroke-width="2.8"/>`;
    for (let i = 0; i <= 8; i++) {
      const deg = -58 + (i / 8) * 116;
      const maj = i === 0 || i === 4 || i === 8;
      const red = i >= 7;
      const p1 = polar(cCx, cCy, maj ? 36 : 39, deg);
      const p2 = polar(cCx, cCy, 44, deg);
      svg += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}"
              ${red ? 'stroke="#e51d2a"' : 'class="dial-lit-stroke"'} stroke-width="${maj ? 2 : 1.2}"/>`;
    }
    svg += `<text x="450" y="109" text-anchor="middle" class="dial-lit-text" font-size="10" font-weight="600">50</text>`;
    svg += `<text x="478" y="96"  text-anchor="middle" class="dial-lit-text" font-size="10" font-weight="600">90</text>`;
    svg += `<text x="506" y="109" text-anchor="middle" class="dial-lit-text" font-size="10" font-weight="600">130</text>`;
    svg += `<text x="504" y="131" text-anchor="middle" class="dial-lit-text" font-size="9.5" font-weight="600">°C</text>`;
    svg += `<g transform="translate(445,118) scale(0.68)" class="dial-lit-icon">${vagIconPaths('coolant')}</g>`;

    // === 4. GÓRNY PRAWY MAŁY ZEGAR: POZIOM PALIWA (0, 1/2, 1/1) ===
    const fCx = 602, fCy = 120;
    svg += `<path d="${arcPath(fCx, fCy, 44, -58, -36)}" fill="none" stroke="#e51d2a" stroke-width="2.8"/>`;
    svg += `<path d="${arcPath(fCx, fCy, 44, -36, 58)}" class="dial-lit-stroke" stroke-width="2"/>`;
    for (let i = 0; i <= 8; i++) {
      const deg = -58 + (i / 8) * 116;
      const maj = i === 0 || i === 4 || i === 8;
      const red = i <= 1;
      const p1 = polar(fCx, fCy, maj ? 36 : 39, deg);
      const p2 = polar(fCx, fCy, 44, deg);
      svg += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}"
              ${red ? 'stroke="#e51d2a"' : 'class="dial-lit-stroke"'} stroke-width="${maj ? 2 : 1.2}"/>`;
    }
    svg += `<text x="574" y="109" text-anchor="middle" class="dial-lit-text" font-size="10" font-weight="600">0</text>`;
    svg += `<text x="602" y="96"  text-anchor="middle" class="dial-lit-text" font-size="10" font-weight="600">1/2</text>`;
    svg += `<text x="630" y="109" text-anchor="middle" class="dial-lit-text" font-size="10" font-weight="600">1/1</text>`;
    svg += `<g transform="translate(572,118) scale(0.68)" class="dial-lit-icon">${vagIconPaths('fuel')}</g>`;

    // === 5. KONTROLKI LED NA TARCZACH BOCZNYCH I GÓRZE (DOKŁADNE POZYCJE ZE ZDJĘCIA 2) ===
    const placeLamp = (id, iconName, x, y, scale = 1.0) =>
      `<g id="lamp_${id}" class="telltale-off" transform="translate(${x},${y}) scale(${scale})">${vagIconPaths(iconName)}</g>`;

    // Góra: kierunki i światła drogowe nad oknem FIS
    svg += placeLamp('turnLeft', 'turnLeft', 392, 118, 1.05);
    svg += placeLamp('turnRight', 'turnRight', 662, 118, 1.05);
    svg += placeLamp('highBeam', 'highBeam', 528, 152, 1.0);

    // Lewa tarcza (Obrotomierz) — układ 1:1 ze zdjęcia 2
    svg += placeLamp('cruise', 'cruise', 184, 198, 0.92);
    svg += placeLamp('rearFog', 'rearFog', 248, 198, 0.92);
    svg += placeLamp('trailer', 'trailer', 148, 250, 0.92);
    svg += placeLamp('glowPlugs', 'glowPlugs', 284, 240, 0.96);
    svg += placeLamp('airbag', 'airbag', 158, 294, 0.92);
    svg += placeLamp('epc', 'epc', 282, 288, 0.92);

    // Prawa tarcza (Prędkościomierz) — układ 1:1 ze zdjęcia 2
    svg += placeLamp('abs', 'abs', 812, 200, 0.92);
    svg += placeLamp('immo', 'immo', 840, 186, 0.92);
    svg += placeLamp('brakeSys', 'brakeSys', 868, 200, 0.92);
    svg += placeLamp('esp', 'esp', 784, 244, 0.92);
    svg += placeLamp('battery', 'battery', 894, 244, 0.92);
    svg += placeLamp('checkEngine', 'checkEngine', 784, 286, 0.92);
    svg += placeLamp('seatbelt', 'seatbelt', 896, 286, 0.92);

    el.clusterSvg.innerHTML = svg;
  }

  function updateClusterLamps() {
    const colorMap = {
      turnLeft: 'green', turnRight: 'green', highBeam: 'blue',
      cruise: 'green', rearFog: 'amber', trailer: 'green',
      glowPlugs: 'amber', airbag: 'red', epc: 'amber',
      abs: 'amber', immo: 'amber', brakeSys: 'red',
      esp: 'amber', battery: 'red', checkEngine: 'amber', seatbelt: 'red',
    };

    Object.keys(colorMap).forEach(id => {
      const node = document.getElementById(`lamp_${id}`);
      if (!node) return;
      let on = false;
      if (vehicle.kl15 || id === 'turnLeft' || id === 'turnRight') {
        if (id === 'turnLeft') on = (vehicle.lamps.turnLeft || vehicle.lamps.hazards) && ui.blinkerOn;
        else if (id === 'turnRight') on = (vehicle.lamps.turnRight || vehicle.lamps.hazards) && ui.blinkerOn;
        else if (id === 'battery') on = vehicle.lamps.battery || (vehicle.kl15 && vehicle.rpm < 200);
        else if (id === 'brakeSys') on = vehicle.lamps.brakeSys || vehicle.faults.brakeFluid;
        else on = !!vehicle.lamps[id];
      }
      node.setAttribute('class', on ? `telltale-on-${colorMap[id]}` : 'telltale-off');
    });

    // Podświetlenie tarcz i sub-LCD przy KL15 OFF
    el.subLcdClock.classList.toggle('kl15-off', !vehicle.kl15);
    el.subLcdOdo.classList.toggle('kl15-off', !vehicle.kl15);
    el.kl15Led.classList.toggle('off', !vehicle.kl15);
    el.clusterSvg.querySelectorAll('.dial-lit-stroke, .dial-lit-text, .dial-lit-icon').forEach(n => n.classList.toggle('kl15-off', !vehicle.kl15));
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
    return vehicle.kl15 && vehicle.rpm > 500 && vehicle.vacuumBar > ui.settings.vacuumThreshold;
  }

  function getActiveCriticalAlert() {
    if (!vehicle.kl15) return null;
    if (isVacuumCritical()) {
      return {
        id: 'vacuum', icon: 'vacuum',
        title: 'UWAGA: PODCIŚNIENIE', oeTitle: 'STOP! PODCIŚNIENIE',
        desc: `TWARDY HAMULEC. Serwo: ${vehicle.vacuumBar.toFixed(2)} bar (próg ${ui.settings.vacuumThreshold.toFixed(2)} bar). Sprawdź pompę tandemową.`,
        short: `TWARDY HAMULEC • SERWO ${vehicle.vacuumBar.toFixed(2)} BAR`,
      };
    }
    if (vehicle.faults.oilPressure) {
      return {
        id: 'oilPressure', icon: 'oil',
        title: 'CIŚNIENIE OLEJU — STOP', oeTitle: 'STOP! CIŚNIENIE OLEJU',
        desc: 'Krytycznie niskie ciśnienie oleju. Natychmiast zatrzymaj pojazd i wyłącz silnik.',
        short: 'STOP — NISKIE CIŚNIENIE OLEJU',
      };
    }
    if (vehicle.faults.coolantCrit || vehicle.coolantC >= 115) {
      return {
        id: 'coolantCrit', icon: 'coolant',
        title: 'PRZEGRZANIE PŁYNU', oeTitle: 'STOP! PŁYN CHŁODZĄCY',
        desc: `Temperatura płynu chłodzącego: ${vehicle.coolantC} °C. Zatrzymaj pojazd i sprawdź poziom płynu.`,
        short: `PRZEGRZANIE PŁYNU (${vehicle.coolantC} °C)`,
      };
    }
    if (vehicle.faults.brakeFluid) {
      return {
        id: 'brakeFluid', icon: 'brakeSys',
        title: 'USTERKA HAMULCÓW', oeTitle: 'STOP! USTERKA HAMULCÓW',
        desc: 'Niski poziom płynu hamulcowego lub usterka układu ABS/hamulców.',
        short: 'STOP — USTERKA UKŁADU HAMULCOWEGO',
      };
    }
    return null;
  }

  function getActiveWarnings() {
    if (!vehicle.kl15) return [];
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
    if (vehicle.faults.fuelReserve || vehicle.fuelPct <= 14) {
      list.push({ id: 'fuelReserve', badge: 'REZ', icon: 'fuel', title: 'ZATANKUJ PALIWO', desc: `Rezerwa paliwa. Szacowany zasięg: ~${Math.min(vehicle.fuelRangeKm, 75)} km.` });
    }
    return list;
  }

  function anyDoorOpen() {
    return Object.values(vehicle.doors).some(Boolean);
  }

  function getCurrentOverlay() {
    if (!vehicle.kl15 || ui.bootSplash || ui.inOtaView) return null;
    const crit = getActiveCriticalAlert();
    if (crit && Date.now() >= ui.criticalMutedUntil) return { kind: 'critical', data: crit };
    const warns = getActiveWarnings();
    const undismissed = warns.find(w => !ui.dismissedWarnings.has(w.id));
    if (undismissed) return { kind: 'warning', data: undismissed };
    if (anyDoorOpen() && !ui.doorsDismissed) return { kind: 'doors' };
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

  function renderSegBar(ratio, mode = 'accent') {
    const total = 20;
    const lit = Math.max(0, Math.min(total, Math.round(ratio * total)));
    let html = '<div class="seg-bar">';
    for (let i = 0; i < total; i++) {
      let cls = '';
      if (i < lit) {
        cls = mode === 'sport-ramp'
          ? (i >= 16 ? 'on-crit' : i >= 12 ? 'on-warn' : 'on-ok')
          : `on-${mode}`;
      }
      html += `<i class="${cls}"></i>`;
    }
    html += '</div>';
    return html;
  }

  function renderMarquee(text) {
    const safe = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `<div class="mq-box"><div class="mq-inner"><span class="mq-seg">${safe}</span><span class="mq-dup hidden"><span class="mq-gap"></span><span class="mq-seg">${safe}</span></span></div></div>`;
  }

  function updateMarquees(nowMs) {
    const boxes = el.lcdRoot.querySelectorAll('.mq-box');
    for (let i = 0; i < boxes.length; i++) {
      const box = boxes[i];
      const inner = box.firstElementChild;
      if (!inner) continue;
      const seg = inner.firstElementChild;
      const dup = seg.nextElementSibling;
      const segW = seg.offsetWidth;
      const boxW = box.clientWidth;
      if (segW > boxW + 2 && boxW > 0) {
        if (dup.classList.contains('hidden')) dup.classList.remove('hidden');
        const cycle = segW + 36;
        const offset = ((nowMs / 1000) * 34) % cycle;
        inner.style.transform = `translateX(-${offset.toFixed(1)}px)`;
      } else {
        if (!dup.classList.contains('hidden')) dup.classList.add('hidden');
        inner.style.transform = 'translateX(0px)';
      }
    }
  }

  // ---------- 6. SILNIK 6 GESTÓW MANETKI MFA ----------
  const HOLD_NAV_MS = 450;
  const HOLD_RESET_MS = 900;
  let activeHold = null;

  function showGestureToast(text) {
    el.gestureToast.textContent = text;
  }

  function startStalkPress(key) {
    if (activeHold || !vehicle.kl15) return;
    const btnMap = { UP: 'btnStalkUp', DOWN: 'btnStalkDown', RESET: 'btnStalkReset' };
    document.getElementById(btnMap[key])?.classList.add('pressed');

    const threshold = key === 'RESET' ? HOLD_RESET_MS : HOLD_NAV_MS;
    activeHold = { key, startMs: performance.now(), threshold, firedLong: false, rafId: null };
    el.lcdHoldBar.classList.toggle('hold-reset', key === 'RESET');

    const tick = (now) => {
      if (!activeHold) return;
      const elapsed = now - activeHold.startMs;
      const pct = Math.min(100, (elapsed / activeHold.threshold) * 100);
      if (elapsed > 140) {
        el.lcdHoldBar.classList.remove('hidden');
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
    if (!wasLong) handleStalkGesture(`${key}_SHORT`);
  }

  function handleStalkGesture(gesture) {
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

    if (ui.inOtaView) {
      if (['UP_LONG', 'RESET_SHORT', 'DOWN_LONG'].includes(gesture)) {
        ui.inOtaView = false;
        if (gesture === 'DOWN_LONG') ui.screenIdx = 0;
        showGestureToast(`${gesture} -> EXIT_OTA`);
        render();
      }
      return;
    }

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
        ui.inDtcSubmenu = false; ui.screenIdx = 0;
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

    if (ui.screenIdx === 5 && ui.settingsEditing) {
      if (gesture === 'UP_SHORT') { adjustSetting(ui.settingsCursor, +1); showGestureToast('UP_SHORT -> VAL_INC'); }
      else if (gesture === 'DOWN_SHORT') { adjustSetting(ui.settingsCursor, -1); showGestureToast('DOWN_SHORT -> VAL_DEC'); }
      else if (gesture === 'RESET_SHORT' || gesture === 'UP_LONG') {
        ui.settingsEditing = false;
        showGestureToast(gesture === 'RESET_SHORT' ? 'RESET_SHORT -> SAVE' : 'UP_LONG -> BACK');
      } else if (gesture === 'DOWN_LONG') {
        ui.settingsEditing = false; ui.screenIdx = 0;
        showGestureToast('DOWN_LONG -> JUMP_FIS');
      }
      render();
      return;
    }

    if (gesture === 'UP_LONG') {
      ui.screenIdx = (ui.screenIdx + SCREENS.length - 1) % SCREENS.length;
      showGestureToast(`UP_LONG -> SCR_${SCREENS[ui.screenIdx]}`);
      render();
      return;
    }
    if (gesture === 'DOWN_LONG') {
      ui.screenIdx = (ui.screenIdx + 1) % SCREENS.length;
      showGestureToast(`DOWN_LONG -> SCR_${SCREENS[ui.screenIdx]}`);
      render();
      return;
    }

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
        if (gesture === 'UP_SHORT') { ui.gaugePage = (ui.gaugePage + 2) % 3; showGestureToast(`UP_SHORT -> GAUGE_P${ui.gaugePage + 1}`); }
        else if (gesture === 'DOWN_SHORT') { ui.gaugePage = (ui.gaugePage + 1) % 3; showGestureToast(`DOWN_SHORT -> GAUGE_P${ui.gaugePage + 1}`); }
        else if (gesture === 'RESET_SHORT') { ui.peakHold = !ui.peakHold; showGestureToast(`RESET_SHORT -> PEAK_${ui.peakHold ? 'ON' : 'OFF'}`); }
        else if (gesture === 'RESET_LONG') {
          ui.peaks = { coolant: vehicle.coolantC, oil: vehicle.oilC, boost: vehicle.boostBar, minVac: vehicle.vacuumBar, minVolt: vehicle.voltageV };
          showGestureToast('RESET_LONG -> PEAK_RESET');
        }
        break;

      case 2: {
        const len = vehicle.audio.tracks.length;
        if (gesture === 'UP_SHORT') {
          vehicle.audio.previewIdx = (vehicle.audio.previewIdx + len - 1) % len;
          showGestureToast('UP_SHORT -> AUDIO_PREVIEW_PREV');
        } else if (gesture === 'DOWN_SHORT') {
          vehicle.audio.previewIdx = (vehicle.audio.previewIdx + 1) % len;
          showGestureToast('DOWN_SHORT -> AUDIO_PREVIEW_NEXT');
        } else if (gesture === 'RESET_SHORT') {
          if (vehicle.audio.previewIdx !== vehicle.audio.trackIdx) {
            vehicle.audio.trackIdx = vehicle.audio.previewIdx;
            vehicle.audio.elapsedSec = 0;
            showGestureToast('RESET_SHORT -> AUDIO_PLAY_SELECTED');
          } else {
            vehicle.audio.elapsedSec = 0;
            showGestureToast('RESET_SHORT -> AUDIO_RESTART');
          }
        } else if (gesture === 'RESET_LONG') {
          if (vehicle.audio.previewIdx !== vehicle.audio.trackIdx) {
            vehicle.audio.previewIdx = vehicle.audio.trackIdx;
            showGestureToast('RESET_LONG -> BACK_TO_CURRENT');
          } else {
            vehicle.audio.elapsedSec = 0;
            showGestureToast('RESET_LONG -> RESTART_TRACK');
          }
        }
        break;
      }

      case 3:
        if (gesture === 'UP_SHORT') { ui.perfMode = (ui.perfMode + 2) % 3; ui.perfState = 'IDLE'; showGestureToast(`UP_SHORT -> PERF_M${ui.perfMode}`); }
        else if (gesture === 'DOWN_SHORT') { ui.perfMode = (ui.perfMode + 1) % 3; ui.perfState = 'IDLE'; showGestureToast(`DOWN_SHORT -> PERF_M${ui.perfMode}`); }
        else if (gesture === 'RESET_SHORT' && ui.perfMode < 2) {
          if (ui.perfState === 'IDLE' || ui.perfState === 'DONE') {
            ui.perfState = 'ARMED'; ui.perfElapsedMs = 0; showGestureToast('RESET_SHORT -> PERF_ARMED');
          } else { ui.perfState = 'IDLE'; showGestureToast('RESET_SHORT -> PERF_ABORT'); }
        } else if (gesture === 'RESET_LONG') { ui.perfState = 'IDLE'; ui.perfElapsedMs = 0; showGestureToast('RESET_LONG -> PERF_CLEAR'); }
        break;

      case 4:
        if (gesture === 'UP_SHORT') { ui.diagPage = (ui.diagPage + 4) % 5; showGestureToast(`UP_SHORT -> DIAG_P${ui.diagPage + 1}`); }
        else if (gesture === 'DOWN_SHORT') { ui.diagPage = (ui.diagPage + 1) % 5; showGestureToast(`DOWN_SHORT -> DIAG_P${ui.diagPage + 1}`); }
        else if (gesture === 'RESET_SHORT') {
          if (ui.diagPage === 4) { ui.inDtcSubmenu = true; showGestureToast('RESET_SHORT -> ENTER_DTC'); }
          else { vehicle.klinePausedForVcds = !vehicle.klinePausedForVcds; showGestureToast(`RESET_SHORT -> KLINE_${vehicle.klinePausedForVcds ? 'VCDS_PAUSE' : 'ACTIVE'}`); }
        }
        break;

      case 5: {
        const numSettings = 8;
        if (gesture === 'UP_SHORT') { ui.settingsCursor = (ui.settingsCursor + numSettings - 1) % numSettings; showGestureToast('UP_SHORT -> SET_UP'); }
        else if (gesture === 'DOWN_SHORT') { ui.settingsCursor = (ui.settingsCursor + 1) % numSettings; showGestureToast('DOWN_SHORT -> SET_DOWN'); }
        else if (gesture === 'RESET_SHORT') {
          if (ui.settingsCursor === 7) { ui.inOtaView = true; showGestureToast('RESET_SHORT -> START_OTA'); }
          else if ([0, 1, 2, 6].includes(ui.settingsCursor)) { adjustSetting(ui.settingsCursor, +1); showGestureToast('RESET_SHORT -> SET_TOGGLE'); }
          else { ui.settingsEditing = true; showGestureToast('RESET_SHORT -> SET_EDIT'); }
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
      case 0: setTheme(themes[(themes.indexOf(ui.settings.theme) + dir + themes.length) % themes.length]); break;
      case 1: setBodyType(ui.settings.bodyType === 'variant' ? 'sedan' : 'variant'); break;
      case 2: ui.settings.brightnessMode = ui.settings.brightnessMode === 'AUTO' ? 'MANUAL' : 'AUTO'; break;
      case 3:
        ui.settings.colorTempStep = Math.max(-5, Math.min(5, ui.settings.colorTempStep + dir));
        applyColorCalibration();
        break;
      case 4: ui.settings.vacuumThreshold = Math.max(-0.70, Math.min(-0.20, +(ui.settings.vacuumThreshold + dir * 0.05).toFixed(2))); break;
      case 5: ui.settings.speedCalibPct = Math.max(-10, Math.min(10, ui.settings.speedCalibPct + dir)); break;
      case 6:
        ui.settings.klineMode = ui.settings.klineMode === 'AUTO' ? 'PAUSE_VCDS' : 'AUTO';
        vehicle.klinePausedForVcds = ui.settings.klineMode === 'PAUSE_VCDS';
        break;
    }
  }

  function getColorTempLabel() {
    const s = ui.settings.colorTempStep;
    const kelvin = 6500 + s * 200;
    return `${s > 0 ? '+' : ''}${s} (${kelvin}K)`;
  }

  function applyColorCalibration() {
    // Kalibracja temperatury barwowej IPS ST7796 pod fizyczne diody 465-470nm licznika B5 FL
    const s = ui.settings.colorTempStep; // -5..+5
    if (ui.settings.theme === 'oem-plus') {
      // Korygujemy balans R/G w odcieniu niebieskiego VW (od głębokiego 462nm indygo po chłodniejszy 476nm)
      const deepR = Math.max(0, Math.min(48, Math.round(10 - s * 4)));
      const deepG = Math.max(24, Math.min(115, Math.round(59 + s * 10)));
      const txtR  = Math.max(18, Math.min(82, Math.round(46 - s * 5)));
      const txtG  = Math.max(72, Math.min(155, Math.round(107 + s * 9)));
      el.lcdScreen.style.setProperty('--accent-deep', `rgb(${deepR}, ${deepG}, 255)`);
      el.lcdScreen.style.setProperty('--accent', `rgb(${txtR}, ${txtG}, 255)`);
      el.lcdScreen.style.setProperty('--rule-grad', `linear-gradient(90deg, rgba(${deepR},${deepG},255,0) 0%, rgba(${deepR},${deepG},255,0.92) 50%, rgba(${deepR},${deepG},255,0) 100%)`);
    } else {
      el.lcdScreen.style.removeProperty('--accent-deep');
      el.lcdScreen.style.removeProperty('--accent');
      el.lcdScreen.style.removeProperty('--rule-grad');
    }
  }

  function setTheme(theme) {
    ui.settings.theme = theme;
    el.lcdScreen.className = `lcd-screen theme-${theme}`;
    applyColorCalibration();
    document.querySelectorAll('#themeQuickSwitch button').forEach(b => b.classList.toggle('active', b.dataset.theme === theme));
  }

  function setBodyType(type) {
    ui.settings.bodyType = type;
    document.querySelectorAll('.inline-switch .sw-btn').forEach(b => b.classList.toggle('active', b.dataset.body === type));
  }

  // ---------- 7A. RENDERER: OE FALLBACK (AUTENTYCZNY VDO 3B0 FULL FIS) ----------
  function renderOeFallback() {
    const tr = vehicle.audio.tracks[vehicle.audio.trackIdx];
    const crit = getActiveCriticalAlert();
    const warns = getActiveWarnings();
    const isIce = vehicle.extTempC <= 4.0;
    const tempSign = vehicle.extTempC > 0 ? '+' : '';

    let topHtml = '';
    const activeTopIcons = [];
    if (crit && Date.now() < ui.criticalMutedUntil) {
      activeTopIcons.push(`<span class="oe-warn-box crit">${vagIcon(crit.icon, 44, '#ff2414')}</span>`);
    }
    warns.filter(w => ui.dismissedWarnings.has(w.id)).forEach(w => {
      activeTopIcons.push(`<span class="oe-warn-box">${vagIcon(w.icon, 40, '#ff9d00')}</span>`);
    });
    if (anyDoorOpen() && ui.doorsDismissed) {
      if (vehicle.doors.fl || vehicle.doors.fr || vehicle.doors.rl || vehicle.doors.rr || vehicle.doors.hood) {
        activeTopIcons.push(`<span class="oe-warn-box">${vagIcon('door', 40, '#ff9d00')}</span>`);
      }
      if (vehicle.doors.trunk) {
        activeTopIcons.push(`<span class="oe-warn-box">${vagIcon('trunk', 40, '#ff9d00')}</span>`);
      }
    }

    if (activeTopIcons.length > 0) {
      topHtml = `<div style="display:flex;align-items:center;justify-content:center;gap:18px;">${activeTopIcons.join('')}</div>`;
    } else {
      topHtml = `
        <div class="oe-rds-line1"><span>AUDIO</span><span>${formatMMSS(vehicle.audio.elapsedSec)}</span></div>
        <div class="oe-rds-line2">${renderMarquee(tr.title.toUpperCase())}</div>`;
    }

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
      if (ui.inOtaView) {
        midHtml = `<div class="oe-list"><div class="oe-list-title">SERWIS WI-FI OTA</div><div class="oe-list-row"><span>AP</span><span>OpenMFA_B5FL</span></div><div class="oe-list-row"><span>IP</span><span>192.168.4.1</span></div><div class="oe-list-row sel"><span>POWRÓT</span><span>[RESET]</span></div></div>`;
      } else {
        const themeNames = { 'oem-plus': 'OEM+ B5', 'oe-fallback': 'OE FIS', 'modern-dark': 'MODERN', 'sport': 'SPORT' };
        const rows = [
          ['MOTYW', themeNames[ui.settings.theme]],
          ['NADWOZIE', ui.settings.bodyType === 'variant' ? 'VARIANT' : 'SEDAN'],
          ['JASNOŚĆ', ui.settings.brightnessMode === 'AUTO' ? 'AUTO' : `${ui.settings.brightnessManualPct}%`],
          ['BARWA LCD', `${6500 + ui.settings.colorTempStep * 200}K`],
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
      const len = vehicle.audio.tracks.length;
      const rows = [];
      for (let off = -2; off <= 2; off++) {
        const idx = (vehicle.audio.previewIdx + off + len) % len;
        const isCur = idx === vehicle.audio.previewIdx;
        const isPlay = idx === vehicle.audio.trackIdx;
        const name = vehicle.audio.tracks[idx].title.toUpperCase();
        rows.push(`<div class="oe-list-row ${isCur ? 'sel' : ''}"><span style="width:14px;flex-shrink:0;">${isPlay ? '>' : ' '}</span>${isCur ? renderMarquee(name) : `<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${name}</span>`}</div>`);
      }
      const browsing = vehicle.audio.previewIdx !== vehicle.audio.trackIdx;
      midHtml = `<div class="oe-list"><div class="oe-list-title">${browsing ? 'PODGLĄD [RESET=GRAJ]' : 'LISTA UTWORÓW'}</div>${rows.join('')}</div>`;
    } else if (ui.screenIdx === 1) {
      midHtml = `<div class="oe-list"><div class="oe-list-title">STATUS POJAZDU</div><div class="oe-list-row"><span>PŁYN CHŁ.</span><span>${vehicle.coolantC} °C</span></div><div class="oe-list-row"><span>OLEJ G266</span><span>${vehicle.oilC} °C</span></div><div class="oe-list-row"><span>SERWO HAM.</span><span>${vehicle.vacuumBar.toFixed(2)} bar</span></div><div class="oe-list-row"><span>AKUMULATOR</span><span>${vehicle.voltageV.toFixed(1)} V</span></div></div>`;
    } else if (ui.screenIdx === 3) {
      midHtml = `<div class="oe-list"><div class="oe-list-title">STOPER ${ui.perfMode === 0 ? '0-100' : '80-120'}</div><div class="oe-mfa-row" style="justify-content:center;margin:16px 0;"><span class="oe-mfa-val" style="font-size:52px;">${(ui.perfElapsedMs / 1000).toFixed(2)}</span><span class="oe-mfa-unit">s</span></div><div class="oe-list-row"><span>STATUS</span><span>${ui.perfState}</span></div></div>`;
    } else {
      const mod = vehicle.dtcModules[ui.dtcModuleIdx];
      midHtml = ui.inDtcSubmenu
        ? `<div class="oe-list"><div class="oe-list-title">DTC ${mod.addr} ${mod.name.slice(0, 12)}</div>${mod.codes.length ? mod.codes.map(c => `<div class="oe-list-row sel"><span>${c.code}</span></div><div style="font-size:11px;padding:4px 0;">${c.desc.toUpperCase()}</div>`).join('') : `<div class="oe-list-row"><span>BRAK BŁĘDÓW</span><span>OK</span></div>`}</div>`
        : `<div class="oe-list"><div class="oe-list-title">DIAGNOSTYKA KWP1281</div><div class="oe-list-row"><span>BOOST 011</span><span>${vehicle.boostBar.toFixed(2)} bar</span></div><div class="oe-list-row"><span>SYNCHRO 004</span><span>${vehicle.synchroDeg.toFixed(1)} KW</span></div><div class="oe-list-row"><span>C1/C2 013</span><span>${vehicle.injCorr[0].toFixed(2)}/${vehicle.injCorr[1].toFixed(2)}</span></div><div class="oe-list-row ${ui.diagPage === 4 ? 'sel' : ''}"><span>SKANER DTC</span><span>[RESET]</span></div></div>`;
    }

    const botHtml = `
      <div class="oe-temp-row">
        <div class="oe-temp-val">${isIce ? vagIcon('snow', 28, '#ff2414') : ''}<span>${tempSign}${vehicle.extTempC.toFixed(1)}°C</span></div>
      </div>
      <div class="oe-bot-status">
        <span>3B0 920 • OE FIS</span>
        <span>${vehicle.doors.trunk ? vagIcon('trunk', 16, '#ff2414') : ''}${anyDoorOpen() ? ' DRZWI' : 'OK'}</span>
      </div>`;

    return `<div class="oe-shell"><div class="oe-zone-top">${topHtml}</div><div class="oe-zone-mid">${midHtml}</div><div class="oe-zone-bot">${botHtml}</div></div>`;
  }

  // ---------- 7B. RENDERER: OEM+ B5 FL / MODERN DARK / SPORT ----------
  function renderModernTopbar() {
    const isIce = vehicle.extTempC <= 4.0;
    const calSpd = getCalibratedSpeed();
    const overspeed = vehicle.osmLimit > 0 && calSpd > vehicle.osmLimit + 5;

    // Górny pasek ostrzeżeń: WYŁĄCZNIE deterministyczne ikonki VAG (zero napisów!)
    const icons = [];
    const crit = getActiveCriticalAlert();
    if (crit && Date.now() < ui.criticalMutedUntil) {
      icons.push(`<span class="au-warn-ico crit" title="${crit.title}">${vagIcon(crit.icon, 22, 'currentColor')}</span>`);
    }

    const warns = getActiveWarnings().filter(w => ui.dismissedWarnings.has(w.id));
    warns.forEach(w => {
      icons.push(`<span class="au-warn-ico" title="${w.title}">${vagIcon(w.icon, 20, 'currentColor')}</span>`);
    });

    if (anyDoorOpen() && ui.doorsDismissed) {
      if (vehicle.doors.fl || vehicle.doors.fr || vehicle.doors.rl || vehicle.doors.rr || vehicle.doors.hood) {
        icons.push(`<span class="au-warn-ico" title="Otwarte drzwi">${vagIcon('door', 20, 'currentColor')}</span>`);
      }
      if (vehicle.doors.trunk) {
        icons.push(`<span class="au-warn-ico" title="Otwarta klapa">${vagIcon('trunk', 20, 'currentColor')}</span>`);
      }
    }

    const osmHtml = vehicle.osmLimit > 0
      ? `<div class="au-osm-sign ${overspeed ? 'overspeed' : ''}">${vehicle.osmLimit}</div>`
      : `<div class="au-osm-sign none">--</div>`;

    let html = `
      <div class="au-top">
        <div class="au-top-left">
          <div class="au-temp-big ${isIce ? 'ice' : ''}">
            ${isIce ? vagIcon('snow', 19, 'var(--amber)') : ''}
            <span>${vehicle.extTempC.toFixed(1)}<small> °C</small></span>
          </div>
        </div>
        <div class="au-top-warns">${icons.join('')}</div>
        ${osmHtml}
      </div>`;

    if (ui.screenIdx === 0) {
      const tr = vehicle.audio.tracks[vehicle.audio.trackIdx];
      html += `<div class="au-audio-line">${vagIcon('music', 13, 'var(--accent)')}${renderMarquee(tr.title)}</div>`;
    }
    return html;
  }

  function renderModernFIS() {
    const item = MFA_ITEMS[ui.mfaItemIdx];
    const rd = getMfaReadout(item.id);
    const calSpd = getCalibratedSpeed();
    const coolCrit = vehicle.coolantC >= 108;
    const coolWarn = !coolCrit && vehicle.coolantC > 96;
    const oilCrit = vehicle.oilC >= 125;
    const oilWarn = !oilCrit && vehicle.oilC > 112;
    const ticks = MFA_ITEMS.map((_, i) => `<i class="${i === ui.mfaItemIdx ? 'on' : ''}"></i>`).join('');

    return `
      <div class="fis-layout">
        <div class="fis-mem-bar">
          <span class="fis-mem-tag"><span class="fis-mem-num ${ui.mfaMemory === 2 ? 'm2' : ''}">${ui.mfaMemory}</span><span>${ui.mfaMemory === 1 ? 'MFA TRIP' : 'MFA STAŁA'}</span></span>
          <span style="color:var(--dim);">${ui.mfaItemIdx + 1} / ${MFA_ITEMS.length}</span>
        </div>
        <div class="fis-center">
          <div class="fis-label">${item.label}</div>
          <div class="fis-big-val">${rd.val}</div>
          <div class="fis-big-unit">${rd.unit}</div>
          <div class="fis-ticks">${ticks}</div>
        </div>
        <div class="fis-data-grid">
          <div class="fis-datum ${oilCrit ? 'crit' : oilWarn ? 'warn' : ''}"><span>Olej</span><strong>${vehicle.oilC}<small> °C</small></strong></div>
          <div class="fis-datum ${coolCrit ? 'crit' : coolWarn ? 'warn' : ''}"><span>Temp. płynu</span><strong>${vehicle.coolantC}<small> °C</small></strong></div>
          <div class="fis-datum"><span>Zasięg</span><strong>${vehicle.fuelRangeKm}<small> km</small></strong></div>
          <div class="fis-datum"><span>Prędkość</span><strong>${calSpd}<small> km/h</small></strong></div>
        </div>
      </div>`;
  }

  function renderModernGauge() {
    const meta = ui.peakHold ? 'PEAK HOLD' : `STR ${ui.gaugePage + 1}/3`;
    const isSport = ui.settings.theme === 'sport';

    if (ui.gaugePage === 0) {
      const coolSt = vehicle.coolantC > 108 ? 'crit' : vehicle.coolantC > 96 ? 'warn' : (isSport ? 'sport-ramp' : 'accent');
      const oilSt = vehicle.oilC > 125 ? 'crit' : vehicle.oilC > 112 ? 'warn' : (isSport ? 'sport-ramp' : 'accent');
      const vacSt = isVacuumCritical() ? 'crit' : vehicle.vacuumBar > -0.58 ? 'warn' : 'ok';
      const voltSt = vehicle.voltageV < 12.2 || vehicle.voltageV > 14.9 ? 'warn' : 'accent';

      return `
        <div class="au-head"><span class="au-head-title">Parametry silnika</span><span class="au-head-meta ${ui.peakHold ? 'hi' : ''}">${meta}</span></div>
        <div class="inst-stack">
          <div class="inst-row">
            <div class="inst-row-top"><span class="inst-name">${vagIcon('coolant', 14)} Płyn (real CAN)</span><span class="inst-readout ${coolSt === 'crit' ? 'crit' : coolSt === 'warn' ? 'warn' : ''}">${vehicle.coolantC}<small>°C</small></span></div>
            ${renderSegBar((vehicle.coolantC - 45) / 85, coolSt)}
            <div class="inst-sub"><span>45°</span><span>${ui.peakHold ? 'MAX ' + ui.peaks.coolant + '°C' : 'BEZ PLATEAU 90°'}</span><span>130°</span></div>
          </div>
          <div class="inst-row">
            <div class="inst-row-top"><span class="inst-name">${vagIcon('oil', 14)} Olej G266</span><span class="inst-readout ${oilSt === 'crit' ? 'crit' : oilSt === 'warn' ? 'warn' : ''}">${vehicle.oilC}<small>°C</small></span></div>
            ${renderSegBar((vehicle.oilC - 40) / 100, oilSt)}
            <div class="inst-sub"><span>40°</span><span>${ui.peakHold ? 'MAX ' + ui.peaks.oil + '°C' : (vehicle.faults.oilLevel ? 'POZIOM NISKI' : 'POZIOM OK')}</span><span>140°</span></div>
          </div>
          <div class="inst-row">
            <div class="inst-row-top"><span class="inst-name">${vagIcon('brakeSys', 14)} Serwo ham.</span><span class="inst-readout ${vacSt === 'crit' ? 'crit' : vacSt === 'warn' ? 'warn' : ''}">${vehicle.vacuumBar.toFixed(2)}<small>bar</small></span></div>
            ${renderSegBar(Math.abs(vehicle.vacuumBar), vacSt)}
            <div class="inst-sub"><span>0.0</span><span>${ui.peakHold ? 'MIN ' + ui.peaks.minVac.toFixed(2) : 'PRÓG ' + ui.settings.vacuumThreshold.toFixed(2)}</span><span>-1.0</span></div>
          </div>
          <div class="inst-row">
            <div class="inst-row-top"><span class="inst-name">${vagIcon('battery', 14)} Napięcie</span><span class="inst-readout ${voltSt === 'warn' ? 'warn' : ''}">${vehicle.voltageV.toFixed(1)}<small>V</small></span></div>
            ${renderSegBar((vehicle.voltageV - 11.0) / 4.2, voltSt)}
            <div class="inst-sub"><span>11.0V</span><span>${ui.peakHold ? 'MIN ' + ui.peaks.minVolt.toFixed(1) + 'V' : 'ADS1115'}</span><span>15.2V</span></div>
          </div>
        </div>`;
    }

    if (ui.gaugePage === 1) {
      return `
        <div class="au-head"><span class="au-head-title">Doładowanie Turbo</span><span class="au-head-meta ${vehicle.klinePausedForVcds ? 'hi' : ''}">${vehicle.klinePausedForVcds ? 'PAUZA VCDS' : 'KWP1281 • 4Hz'}</span></div>
        <div class="boost-main">
          <div class="inst-sub"><span>BLOK 011 • ATJ 1.9 TDI PD</span><span>N75: ${vehicle.n75Pct}%</span></div>
          <div class="boost-big"><span class="num">${vehicle.klinePausedForVcds ? '---' : vehicle.boostBar.toFixed(2)}</span><span class="unit">BAR</span></div>
          ${renderSegBar(vehicle.klinePausedForVcds ? 0 : (vehicle.boostBar + 0.1) / 1.9, isSport ? 'sport-ramp' : (vehicle.boostBar > 1.45 ? 'warn' : 'accent'))}
          <div class="inst-sub" style="margin-top:5px;"><span>0.0</span><span>${ui.peakHold ? 'PEAK ' + ui.peaks.boost.toFixed(2) + ' BAR' : 'ZADANE ' + vehicle.boostTargetBar.toFixed(2)}</span><span>1.8</span></div>
        </div>
        <div class="fis-data-grid" style="border-top:none;padding-top:4px;">
          <div class="fis-datum"><span>Obroty</span><strong>${vehicle.rpm}<small> rpm</small></strong></div>
          <div class="fis-datum"><span>Płyn / Olej</span><strong>${vehicle.coolantC}° / ${vehicle.oilC}°</strong></div>
          <div class="fis-datum"><span>Serwo ham.</span><strong>${vehicle.vacuumBar.toFixed(2)}<small> bar</small></strong></div>
          <div class="fis-datum"><span>Ładowanie</span><strong>${vehicle.voltageV.toFixed(1)}<small> V</small></strong></div>
        </div>`;
    }

    return `
      <div class="au-head"><span class="au-head-title">Oscyloskop Podciśnienia</span><span class="au-head-meta ${isVacuumCritical() ? 'hi' : ''}">${isVacuumCritical() ? 'ALARM' : 'SERWO OK'}</span></div>
      <div class="scope-wrap">
        <div class="boost-big" style="margin:0;"><span class="num" style="font-size:42px;color:${isVacuumCritical() ? 'var(--red)' : 'var(--fg)'}">${vehicle.vacuumBar.toFixed(2)}</span><span class="unit">BAR</span></div>
        <canvas class="scope-canvas" id="vacSparkCanvas" width="288" height="175"></canvas>
        <div class="inst-sub"><span>ZAKRES -1.00 .. 0.00 BAR</span><span style="color:var(--red);">PRÓG ${ui.settings.vacuumThreshold.toFixed(2)} BAR</span></div>
      </div>`;
  }

  function renderModernAudio() {
    const tr = vehicle.audio.tracks[vehicle.audio.trackIdx];
    const pct = Math.min(100, (vehicle.audio.elapsedSec / tr.totalSec) * 100);
    const t = performance.now() / 180;
    const eqH = [0, 1, 2, 3, 4, 5, 6].map(i => Math.round(4 + (Math.sin(t * (1.1 + i * 0.27) + i * 1.1) * 0.5 + 0.5) * 12));
    const len = vehicle.audio.tracks.length;
    const browsing = vehicle.audio.previewIdx !== vehicle.audio.trackIdx;

    const listRows = [];
    for (let off = -3; off <= 3; off++) {
      const idx = (vehicle.audio.previewIdx + off + len) % len;
      const isCursor = idx === vehicle.audio.previewIdx;
      const isPlaying = idx === vehicle.audio.trackIdx;
      const itemTitle = vehicle.audio.tracks[idx].title;
      const cls = `audio-row${isPlaying ? ' playing' : ''}${isCursor ? ' cursor' : ''}${isCursor && !isPlaying ? ' pending' : ''}`;
      const marker = isPlaying ? vagIcon('music', 12, 'var(--accent)') : (isCursor ? '>' : '');
      const titleHtml = isCursor
        ? renderMarquee(itemTitle)
        : `<div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${itemTitle.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</div>`;
      listRows.push(`<div class="${cls}"><span class="audio-row-marker">${marker}</span>${titleHtml}</div>`);
    }

    return `
      <div class="audio-view">
        <div class="au-head" style="margin-bottom:8px;">
          <span class="au-head-title">Audio</span>
          <div class="audio-eq">${eqH.map(h => `<span style="height:${h}px"></span>`).join('')}</div>
        </div>

        <div class="audio-top-prog">
          <div class="audio-prog-track"><div class="audio-prog-fill" style="width:${pct}%"></div></div>
          <div class="audio-time-row">
            <span>${formatMMSS(vehicle.audio.elapsedSec)}</span>
            <span class="${browsing ? 'audio-browse-hint' : ''}">${browsing ? 'RESET — ODTWÓRZ' : formatMMSS(tr.totalSec)}</span>
          </div>
        </div>

        <div class="audio-playlist">${listRows.join('')}</div>
      </div>`;
  }

  function renderModernPerf() {
    const calSpd = getCalibratedSpeed();
    const titles = ['0–100 km/h', '80–120 km/h', 'Historia'];
    if (ui.perfMode === 2) {
      return `
        <div class="perf-view">
          <div class="au-head"><span class="au-head-title">Performance • Historia</span><span class="au-head-meta">KALIB ${ui.settings.speedCalibPct}%</span></div>
          <div class="kv-table" style="flex:1;">${ui.perfHistory.map((r, i) => `<div class="kv-row"><span>#${i + 1} • ${r.mode} km/h (${r.date})</span><strong>${r.time.toFixed(2)} s</strong></div>`).join('')}</div>
          <div class="inst-sub"><span>ŹRÓDŁO: CAN ABS/LICZNIK</span><span>UP/DOWN TRYB</span></div>
        </div>`;
    }
    const best = ui.perfMode === 0 ? ui.perfBest0100 : ui.perfBest80120;
    let stText = 'RESET ABY UZBROIĆ';
    if (ui.perfState === 'ARMED') stText = ui.perfMode === 0 ? (calSpd > 2 ? 'ZATRZYMAJ AUTO (0 KM/H)' : 'GOTOWY — RUSZ GAZEM') : (calSpd > 78 ? 'ZWOLNIJ PONIŻEJ 78 KM/H' : 'GOTOWY — PRZYSPIESZ DO 80');
    else if (ui.perfState === 'RUNNING') stText = 'POMIAR W TOKU';
    else if (ui.perfState === 'DONE') stText = 'POMIAR ZAKOŃCZONY';
    return `
      <div class="perf-view">
        <div class="au-head"><span class="au-head-title">Performance • ${titles[ui.perfMode]}</span><span class="au-head-meta">KALIB ${ui.settings.speedCalibPct}%</span></div>
        <div class="perf-hero"><div class="perf-status ${ui.perfState.toLowerCase()}">${stText}</div><div class="perf-digits">${(ui.perfElapsedMs / 1000).toFixed(2)}<small> s</small></div></div>
        <div class="kv-table">
          <div class="kv-row"><span>Prędkość skalibrowana (CAN)</span><strong>${calSpd} km/h</strong></div>
          <div class="kv-row"><span>Najlepszy czas (${titles[ui.perfMode]})</span><strong>${best.toFixed(2)} s</strong></div>
          <div class="kv-row"><span>Obroty / Doładowanie</span><strong>${vehicle.rpm} / ${vehicle.boostBar.toFixed(2)} bar</strong></div>
        </div>
      </div>`;
  }

  function renderModernDiag() {
    const klineMeta = vehicle.klinePausedForVcds ? 'PAUZA VCDS' : 'KWP1281';
    if (ui.inDtcSubmenu) {
      const mod = vehicle.dtcModules[ui.dtcModuleIdx];
      return `
        <div class="au-head"><span class="au-head-title">DTC ${mod.addr} • ${mod.name}</span><span class="au-head-meta">${ui.dtcModuleIdx + 1}/${vehicle.dtcModules.length}</span></div>
        <div class="dtc-list">${mod.codes.length ? mod.codes.map(c => `<div class="dtc-entry"><strong>${c.code}</strong>${c.desc}</div>`).join('') : `<div class="dtc-entry ok"><strong>BRAK BŁĘDÓW DTC</strong>Sterownik ${mod.addr} nie zgłasza usterek.</div>`}</div>
        <div class="inst-sub"><span>RESET [0.9s] KASUJ 0x05</span><span>UP [0.45s] WSTECZ</span></div>`;
    }
    if (ui.diagPage === 0) {
      return `
        <div class="au-head"><span class="au-head-title">TDI PD • Blok 011 Turbo</span><span class="au-head-meta ${vehicle.klinePausedForVcds ? 'hi' : ''}">${klineMeta}</span></div>
        <div class="kv-table" style="flex:1;">
          <div class="kv-row"><span>Ciśnienie zadane</span><strong>${Math.round((vehicle.boostTargetBar + 1.0) * 1000)} mbar</strong></div>
          <div class="kv-row"><span>Ciśnienie rzeczywiste</span><strong>${Math.round((vehicle.boostBar + 1.0) * 1000)} mbar</strong></div>
          <div class="kv-row"><span>Zawór N75</span><strong>${vehicle.n75Pct} %</strong></div>
          <div class="kv-row"><span>Obroty ECU</span><strong>${vehicle.rpm} rpm</strong></div>
        </div>
        ${renderSegBar(vehicle.n75Pct / 100, 'accent')}`;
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
            return `<div class="inj-line"><span>CYL ${i + 1}</span><div class="inj-track"><div class="inj-zero"></div><div class="inj-bar" style="left:${left}%;width:${pct}%;background:${col};"></div></div><span style="text-align:right;">${val >= 0 ? '+' : ''}${val.toFixed(2)}</span><span style="text-align:right;color:var(--dim);">${vehicle.injBip[i]}</span></div>`;
          }).join('')}
        </div>
        <div class="inst-sub"><span>ATJ POMPOWTRYSKIWACZE</span><span style="color:var(--green);">W NORMIE</span></div>`;
    }
    if (ui.diagPage === 2) {
      const ok = Math.abs(vehicle.synchroDeg) <= 1.0;
      return `
        <div class="au-head"><span class="au-head-title">Blok 004 • Synchro rozrządu</span><span class="au-head-meta">${klineMeta}</span></div>
        <div class="fis-center" style="flex:1;"><div class="fis-label">Kąt synchronizacji wałka</div><div class="fis-big-val" style="font-size:56px;color:${ok ? 'var(--green)' : 'var(--amber)'}">${vehicle.synchroDeg >= 0 ? '+' : ''}${vehicle.synchroDeg.toFixed(1)}°</div><div class="fis-big-unit">KW (IDEAŁ -1.0° .. +1.0°)</div></div>`;
    }
    if (ui.diagPage === 3) {
      return `
        <div class="au-head"><span class="au-head-title">Blok 003 / 007 • MAF & Temp</span><span class="au-head-meta">${klineMeta}</span></div>
        <div class="kv-table" style="flex:1;">
          <div class="kv-row"><span>MAF zadany</span><strong>${vehicle.mafSpec} mg/skok</strong></div>
          <div class="kv-row"><span>MAF rzeczywisty</span><strong>${vehicle.mafAct} mg/skok</strong></div>
          <div class="kv-row"><span>Wysterowanie EGR</span><strong>${vehicle.egrPct} %</strong></div>
          <div class="kv-row"><span>Temp. paliwa / IAT</span><strong>${vehicle.fuelTempC}° / ${vehicle.iatTempC}°C</strong></div>
        </div>`;
    }
    const totalDtc = vehicle.dtcModules.reduce((acc, m) => acc + m.codes.length, 0);
    return `
      <div class="au-head"><span class="au-head-title">Skaner Błędów DTC</span><span class="au-head-meta">KWP1281</span></div>
      <div class="fis-center" style="flex:1;gap:10px;text-align:center;">
        ${vagIcon('diag', 44, 'var(--accent)')}
        <div style="font-size:15px;font-weight:700;">Natywny skaner VAG (0x07 / 0x05)</div>
        <div style="font-size:11.5px;color:var(--dim);">01 Silnik • 03 ABS • 08 Klima • 17 Licznik • 46 Komfort</div>
        <div style="font-family:var(--font-mono);font-size:13px;font-weight:700;color:${totalDtc ? 'var(--amber)' : 'var(--green)'};">ZAPISANE BŁĘDY: ${totalDtc}</div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--dim);margin-top:8px;">NACIŚNIJ RESET ABY OTWORZYĆ</div>
      </div>`;
  }

  function renderModernSettings() {
    if (ui.inOtaView) {
      return `
        <div class="au-head"><span class="au-head-title">Serwis Wi-Fi OTA / OSM</span><span class="au-head-meta hi">AP ON</span></div>
        <div class="fis-center" style="flex:1;gap:10px;text-align:center;">
          ${vagIcon('wifi', 44, 'var(--accent)')}
          <div style="font-family:var(--font-mono);font-size:15px;font-weight:700;">SSID: OpenMFA_B5FL</div>
          <div style="font-family:var(--font-mono);font-size:14px;color:var(--accent);">http://192.168.4.1</div>
          <div style="font-size:11.5px;color:var(--dim);line-height:1.4;">Wgraj firmware .bin lub kafelki OSM na microSD.</div>
          <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--amber);margin-top:10px;">RESET ABY ZAKOŃCZYĆ</div>
        </div>`;
    }
    const themeNames = { 'oem-plus': 'OEM+ B5 FL', 'oe-fallback': 'OE FALLBACK', 'modern-dark': 'MODERN DARK', 'sport': 'SPORT' };
    const rows = [
      ['Motyw wizualny', themeNames[ui.settings.theme]],
      ['Nadwozie (2D)', ui.settings.bodyType === 'variant' ? 'VARIANT' : 'SEDAN'],
      ['Jasność LCD', ui.settings.brightnessMode === 'AUTO' ? 'AUTO CAN' : `RĘCZNA ${ui.settings.brightnessManualPct}%`],
      ['Temp. barwowa', `<i class="color-swatch"></i>${getColorTempLabel()}`],
      ['Próg serwa', `${ui.settings.vacuumThreshold.toFixed(2)} bar`],
      ['Kalibracja pręd.', `${ui.settings.speedCalibPct >= 0 ? '+' : ''}${ui.settings.speedCalibPct}%`],
      ['K-Line (VCDS)', ui.settings.klineMode === 'AUTO' ? 'AUTO DIAG' : 'PAUZA VCDS'],
      ['Tryb Wi-Fi OTA', 'URUCHOM'],
    ];
    return `
      <div class="au-head"><span class="au-head-title">Ustawienia i Serwis</span><span class="au-head-meta ${ui.settingsEditing ? 'hi' : ''}">${ui.settingsEditing ? 'EDYCJA' : 'RESET ZMIEŃ'}</span></div>
      <div class="set-list">${rows.map((r, i) => `<div class="set-row ${i === ui.settingsCursor ? (ui.settingsEditing ? 'edit' : 'sel') : ''}"><span>${r[0]}</span><span class="set-val">${i === ui.settingsCursor && ui.settingsEditing ? '< ' : ''}${r[1]}${i === ui.settingsCursor && ui.settingsEditing ? ' >' : ''}</span></div>`).join('')}</div>`;
  }

  function renderModernShell() {
    const bodyRenderers = [renderModernFIS, renderModernGauge, renderModernAudio, renderModernPerf, renderModernDiag, renderModernSettings];
    const footBars = SCREENS.map((_, i) => `<i class="${i === ui.screenIdx ? 'on' : ''}"></i>`).join('');
    return `<div class="au-shell">${renderModernTopbar()}<div class="au-body">${bodyRenderers[ui.screenIdx]()}</div><div class="au-foot">${footBars}</div></div>`;
  }

  // ---------- 8. SPARKLINE & 2D PASSAT B5 FL OVERLAY ----------
  function drawVacuumSparkline() {
    const canvas = document.getElementById('vacSparkCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#1b202a'; ctx.lineWidth = 1;
    [0.2, 0.4, 0.6, 0.8].forEach(f => { const y = Math.round(h * f) + 0.5; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); });
    const mapY = (bar) => Math.max(6, Math.min(h - 6, ((0 - bar) / 1.0) * (h - 14) + 7));
    const threshY = mapY(ui.settings.vacuumThreshold);
    ctx.strokeStyle = '#e5202e'; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(0, threshY); ctx.lineTo(w, threshY); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = ui.settings.theme === 'sport' ? '#ff2a2a' : (ui.settings.theme === 'modern-dark' ? '#e2e8f0' : getComputedStyle(el.lcdScreen).getPropertyValue('--accent-deep').trim() || '#0a3bff');
    ctx.lineWidth = 2; ctx.beginPath();
    vehicle.vacuumHistory.forEach((v, i) => {
      const x = (i / (vehicle.vacuumHistory.length - 1)) * w;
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
        <path d="M52,24 Q90,12 128,24 L136,52 L136,192 Q134,212 118,214 L62,214 Q46,212 44,192 L44,52 Z" fill="${fillBody}" stroke="${strokeCol}" stroke-width="2.2"/>
        <path d="M55,66 Q90,58 125,66 L120,88 L60,88 Z" fill="${glassCol}" stroke="${closedCol}" stroke-width="1.3"/>
        <rect x="60" y="90" width="60" height="${rearGlassY - 90}" rx="4" fill="${fillBody}" stroke="${closedCol}" stroke-width="1"/>
        <path d="M60,${rearGlassY} L120,${rearGlassY} L124,${rearRoofY + 14} L56,${rearRoofY + 14} Z" fill="${glassCol}" stroke="${closedCol}" stroke-width="1.3"/>
        <path d="M54,26 Q90,17 126,26 L124,60 L56,60 Z" fill="${d.hood ? openCol : 'transparent'}" fill-opacity="${d.hood ? '0.65' : '0'}" stroke="${d.hood ? openCol : closedCol}" stroke-width="${d.hood ? '2.8' : '1.1'}"/>
        <path d="M54,${rearRoofY + 14} L126,${rearRoofY + 14} L124,211 L56,211 Z" fill="${d.trunk ? openCol : 'transparent'}" fill-opacity="${d.trunk ? '0.65' : '0'}" stroke="${d.trunk ? openCol : closedCol}" stroke-width="${d.trunk ? '2.8' : '1.1'}"/>
        <path d="${d.fl ? 'M44,72 L16,104 L23,128 L44,126 Z' : 'M42,72 L46,72 L46,126 L42,126 Z'}" fill="${d.fl ? openCol : closedCol}"/>
        <path d="${d.fr ? 'M136,72 L164,104 L157,128 L136,126 Z' : 'M134,72 L138,72 L138,126 L134,126 Z'}" fill="${d.fr ? openCol : closedCol}"/>
        <path d="${d.rl ? 'M44,128 L18,158 L25,180 L44,176 Z' : 'M42,128 L46,128 L46,176 L42,176 Z'}" fill="${d.rl ? openCol : closedCol}"/>
        <path d="${d.rr ? 'M136,128 L162,158 L155,180 L136,176 Z' : 'M134,128 L138,128 L138,176 L134,176 Z'}" fill="${d.rr ? openCol : closedCol}"/>
      </svg>`;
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
    let cls = '', html = '';
    if (ov.kind === 'critical') {
      cls = 'lcd-overlay type-critical';
      html = `
        <span class="ov-tag">${isOe ? 'STOP' : 'ALERT KRYTYCZNY'}</span>
        ${vagIcon(ov.data.icon, 78, '#e5202e')}
        <div>
          <div class="ov-title" style="color:${isOe ? '#ff2414' : '#ffffff'};">${isOe ? ov.data.oeTitle : ov.data.title}</div>
          <div class="ov-desc" style="color:${isOe ? '#d61c0e' : '#a6b0c2'};">${ov.data.desc}</div>
        </div>
        <div class="ov-foot">RESET (KRÓTKO) — WYCISZ NA 15 S</div>`;
    } else if (ov.kind === 'warning') {
      cls = 'lcd-overlay type-warning';
      html = `
        <span class="ov-tag">OSTRZEŻENIE</span>
        ${vagIcon(ov.data.icon, 78, '#f0a018')}
        <div>
          <div class="ov-title" style="color:${isOe ? '#ff9d00' : '#ffffff'};">${ov.data.title}</div>
          <div class="ov-desc" style="color:${isOe ? '#d98a16' : '#a6b0c2'};">${ov.data.desc}</div>
        </div>
        <div class="ov-foot">RESET — ZAMKNIJ PLANSZĘ</div>`;
    } else if (ov.kind === 'doors') {
      const openNames = [];
      if (vehicle.doors.hood) openNames.push('MASKA');
      if (vehicle.doors.fl) openNames.push('LP');
      if (vehicle.doors.fr) openNames.push('PP');
      if (vehicle.doors.rl) openNames.push('LT');
      if (vehicle.doors.rr) openNames.push('PT');
      if (vehicle.doors.trunk) openNames.push('KLAPA');
      cls = 'lcd-overlay type-doors';
      html = `
        <span class="ov-tag">OTWARTE: ${openNames.join(' / ')}</span>
        ${renderCar2DSvg(isOe)}
        <div style="font-family:var(--font-mono);font-size:11px;color:${isOe ? '#ff2414' : '#8a94a6'};">PASSAT B5 FL ${ui.settings.bodyType === 'variant' ? 'VARIANT' : 'SEDAN'}</div>
        <div class="ov-foot">RESET — UKRYJ PODGLĄD</div>`;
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
      `<span><strong>UP/DOWN</strong>: Podgląd listy (bez przerywania)</span><span><strong>RESET</strong>: Odtwórz wybrany</span><span><strong>RESET 0.9s</strong>: Wróć na grający</span><span><strong>UP/DOWN 0.45s</strong>: Wyjdź</span>`,
      `<span><strong>UP/DOWN</strong>: 0-100 / 80-120 / Hist.</span><span><strong>RESET</strong>: Uzbrój/Stop</span><span><strong>RESET 0.9s</strong>: Zeruj</span><span><strong>UP/DOWN 0.45s</strong>: Ekran</span>`,
      `<span><strong>UP/DOWN</strong>: Bloki 011/013/004/003/DTC</span><span><strong>RESET</strong>: Pauza VCDS / DTC</span><span><strong>RESET 0.9s</strong>: Kasuj DTC</span><span><strong>UP 0.45s</strong>: Wstecz</span>`,
      `<span><strong>UP/DOWN</strong>: Lista / Edycja</span><span><strong>RESET</strong>: Zmień / Zapisz</span><span><strong>RESET 0.9s</strong>: Skrót OE FALLBACK</span><span><strong>DOWN 0.45s</strong>: Powrót na FIS</span>`,
    ];
    if (cheatMap[ui.screenIdx] !== lastCheatsheet) {
      el.contextCheatsheet.innerHTML = cheatMap[ui.screenIdx];
      lastCheatsheet = cheatMap[ui.screenIdx];
    }

    el.subLcdClock.textContent = getClockHHMM();
    el.odoTotal.textContent = String(Math.floor(vehicle.odoKm));
    el.odoTrip.textContent = vehicle.mfa1.distKm.toFixed(1);

    const pwm = ui.settings.brightnessMode === 'AUTO' ? (ui.ambient === 'night' ? 35 : 95) : ui.settings.brightnessManualPct;
    const kelvin = 6500 + ui.settings.colorTempStep * 200;
    el.brightnessMeta.textContent = `KL58d: ${ui.ambient === 'night' ? 'NOC' : 'DZIEŃ'} • BL_PWM ${pwm}% • ${kelvin}K`;
    el.screenIndexMeta.textContent = `SCR ${ui.screenIdx + 1}/6 [${SCREENS[ui.screenIdx]}]`;
    const bri = (0.68 + (pwm / 100) * 0.36).toFixed(2);
    const hueShift = ui.settings.theme === 'oem-plus' ? 0 : ui.settings.colorTempStep * 2.5;
    const sepia = ui.settings.colorTempStep < 0 ? (Math.abs(ui.settings.colorTempStep) * 0.035).toFixed(3) : '0';
    el.lcdScreen.style.filter = `brightness(${bri}) sepia(${sepia}) hue-rotate(${hueShift}deg)`;

    // Kurtyna zasilania KL15 OFF / Boot Splash
    if (!vehicle.kl15) {
      el.lcdPowerCurtain.classList.remove('hidden');
      el.lcdPowerCurtain.innerHTML = '';
    } else if (ui.bootSplash) {
      el.lcdPowerCurtain.classList.remove('hidden');
      el.lcdPowerCurtain.innerHTML = `<div class="boot-brand">OPENMFA++</div><div class="boot-sub">3B0 920 • 1.9 TDI PD</div>`;
    } else {
      el.lcdPowerCurtain.classList.add('hidden');
    }

    updateClusterLamps();
  }

  function render() {
    if (vehicle.kl15 && !ui.bootSplash) {
      el.lcdRoot.innerHTML = ui.settings.theme === 'oe-fallback' ? renderOeFallback() : renderModernShell();
      if (ui.settings.theme !== 'oe-fallback' && ui.screenIdx === 1 && ui.gaugePage === 2) {
        drawVacuumSparkline();
      }
      updateMarquees(performance.now());
    }
    renderOverlay();
    renderBenchContext();
  }

  // ---------- 9. ANIMACJE 60 FPS (WSKAZÓWKI, ROZRUCH TDI, STAGING, KIERUNKI) ----------
  function fitCockpitScale() {
    if (ui.viewMode === 'zoom') return;
    const availW = el.cockpitViewport.clientWidth - 8;
    const scale = Math.min(1.0, Math.max(0.45, availW / 1080));
    el.cockpitCanvas.style.transform = `scale(${scale.toFixed(4)})`;
    el.cockpitViewport.style.height = `${Math.round(500 * scale)}px`;
  }

  function animateNeedlesLoop() {
    let targetRpm = vehicle.kl15 ? rpmToAngleDeg(vehicle.rpm) : -130;
    let targetSpd = vehicle.kl15 ? speedToAngleDeg(vehicle.speedKmh) : -130;
    let targetCool = vehicle.kl15 ? coolantToAngleDeg(vehicle.coolantC) : -58;
    let targetFuel = vehicle.kl15 ? fuelToAngleDeg(vehicle.fuelPct) : -58;

    // Delikatna wibracja biegu jałowego TDI (minimalna, realistyczna)
    if (vehicle.kl15 && vehicle.rpm > 500 && vehicle.speedKmh === 0 && ui.stagingPhase === 0) {
      targetRpm += Math.sin(performance.now() / 65) * 0.45;
    }

    // Staging / Needle Sweep
    if (ui.stagingPhase === 1) {
      targetRpm = 130; targetSpd = 130;
      if (ui.needles.rpmDeg > 125 && ui.needles.spdDeg > 125) ui.stagingPhase = 2;
    } else if (ui.stagingPhase === 2) {
      targetRpm = -130; targetSpd = -130;
      if (ui.needles.rpmDeg < -125 && ui.needles.spdDeg < -125) ui.stagingPhase = 0;
    }

    const kBig = ui.stagingPhase ? 0.12 : 0.16;
    const kSmall = 0.08;
    ui.needles.rpmDeg += (targetRpm - ui.needles.rpmDeg) * kBig;
    ui.needles.spdDeg += (targetSpd - ui.needles.spdDeg) * kBig;
    ui.needles.coolDeg += (targetCool - ui.needles.coolDeg) * kSmall;
    ui.needles.fuelDeg += (targetFuel - ui.needles.fuelDeg) * kSmall;

    el.needleRpm.querySelector('.needle-blade').style.transform = `translateX(-50%) rotate(${ui.needles.rpmDeg.toFixed(2)}deg)`;
    el.needleSpd.querySelector('.needle-blade').style.transform = `translateX(-50%) rotate(${ui.needles.spdDeg.toFixed(2)}deg)`;
    el.needleCool.querySelector('.needle-blade').style.transform = `translateX(-50%) rotate(${ui.needles.coolDeg.toFixed(2)}deg)`;
    el.needleFuel.querySelector('.needle-blade').style.transform = `translateX(-50%) rotate(${ui.needles.fuelDeg.toFixed(2)}deg)`;

    updateMarquees(performance.now());
    requestAnimationFrame(animateNeedlesLoop);
  }

  function runIgnitionSequence() {
    if (ui.ignitionBusy) return;
    ui.ignitionBusy = true;

    // 1. Wyłącz zapłon (KL15 OFF) na 0.6s
    vehicle.kl15 = false;
    vehicle.rpm = 0;
    vehicle.speedKmh = 0;
    vehicle.voltageV = 12.4;
    ui.bootSplash = false;
    showGestureToast('KL15 OFF -> ZGASZONO');
    syncSlidersFromVehicle();
    render();

    // 2. KL15 ON + Lamp Check + Świece żarowe TDI + Boot Splash
    setTimeout(() => {
      vehicle.kl15 = true;
      ui.bootSplash = true;
      ['glowPlugs', 'abs', 'esp', 'airbag', 'immo', 'checkEngine', 'battery'].forEach(k => { vehicle.lamps[k] = true; });
      syncLampCheckboxes();
      showGestureToast('KL15 ON -> TEST KONTROLEK + ŚWIECE TDI');
      render();
    }, 650);

    // 3. Świece żarowe i IMMO gasną, FIS wchodzi do ekranu głównego
    setTimeout(() => {
      ui.bootSplash = false;
      vehicle.lamps.glowPlugs = false;
      vehicle.lamps.immo = false;
      syncLampCheckboxes();
      showGestureToast('ROZRUCH 1.9 TDI (ATJ)...');
      render();
    }, 1850);

    // 4. Rozrusznik: spadek napięcia i podbicie obrotów 1180 -> 860
    setTimeout(() => {
      vehicle.voltageV = 10.8;
      vehicle.rpm = 1180;
      vehicle.vacuumBar = -0.62;
      syncSlidersFromVehicle();
      render();
    }, 2150);

    // 5. Silnik pracuje, alternator ładuje 14.2V, kontrolki gasną
    setTimeout(() => {
      vehicle.voltageV = 14.2;
      vehicle.rpm = 860;
      vehicle.vacuumBar = -0.84;
      ['abs', 'esp', 'airbag', 'checkEngine', 'battery'].forEach(k => { vehicle.lamps[k] = false; });
      syncLampCheckboxes();
      syncSlidersFromVehicle();
      showGestureToast('SILNIK URUCHOMIONY (860 RPM)');
      ui.ignitionBusy = false;
      render();
    }, 2850);
  }

  // ---------- 10. SYMULATOR I ZDARZENIA ----------
  function syncLampCheckboxes() {
    document.querySelectorAll('[data-lamp]').forEach(chk => { chk.checked = !!vehicle.lamps[chk.dataset.lamp]; });
  }

  function syncSlidersFromVehicle() {
    const map = [
      ['rngSpeed', 'valSpeed', vehicle.speedKmh, v => `${v} km/h`],
      ['rngRpm', 'valRpm', vehicle.rpm, v => `${v} rpm`],
      ['rngVac', 'valVac', vehicle.vacuumBar, v => `${Number(v).toFixed(2)} bar`],
      ['rngBoost', 'valBoost', vehicle.boostBar, v => `${Number(v).toFixed(2)} bar`],
      ['rngCoolant', 'valCoolant', vehicle.coolantC, v => `${v} °C`],
      ['rngFuel', 'valFuel', vehicle.fuelPct, v => `${v} %`],
      ['rngOil', 'valOil', vehicle.oilC, v => `${v} °C`],
      ['rngVolt', 'valVolt', vehicle.voltageV, v => `${Number(v).toFixed(1)} V`],
      ['rngExtTemp', 'valExtTemp', vehicle.extTempC, v => `${Number(v).toFixed(1)} °C`],
    ];
    map.forEach(([rId, vId, val, fmt]) => {
      document.getElementById(rId).value = val;
      document.getElementById(vId).textContent = fmt(val);
    });
    document.getElementById('valOsm').textContent = vehicle.osmLimit ? `${vehicle.osmLimit} km/h` : 'BRAK';
    document.querySelectorAll('#osmPills button').forEach(b => b.classList.toggle('active', Number(b.dataset.limit) === vehicle.osmLimit));
    document.querySelectorAll('[data-fault]').forEach(chk => { chk.checked = !!vehicle.faults[chk.dataset.fault]; });
    document.querySelectorAll('[data-door]').forEach(chk => { chk.checked = !!vehicle.doors[chk.dataset.door]; });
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
      if (ui.perfState === 'ARMED' && calSpd >= 2) { ui.perfState = 'RUNNING'; ui.perfStartMs = performance.now(); }
      else if (ui.perfState === 'RUNNING') {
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
      if (ui.perfState === 'ARMED' && calSpd >= 80) { ui.perfState = 'RUNNING'; ui.perfStartMs = performance.now(); }
      else if (ui.perfState === 'RUNNING') {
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
    vehicle.kl15 = true;
    Object.keys(vehicle.faults).forEach(k => { vehicle.faults[k] = false; });
    ui.dismissedWarnings.clear();

    if (name === 'idle') {
      vehicle.speedKmh = 0; vehicle.rpm = 860; vehicle.vacuumBar = -0.84;
      vehicle.boostBar = 0.04; vehicle.coolantC = 88; vehicle.oilC = 90; vehicle.osmLimit = 50; vehicle.fuelPct = 68;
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
      vehicle.coolantC = 64; vehicle.oilC = 58; vehicle.fuelPct = 10; vehicle.faults.fuelReserve = true;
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

    document.getElementById('btnViewMode').addEventListener('click', (e) => {
      ui.viewMode = ui.viewMode === 'cockpit' ? 'zoom' : 'cockpit';
      el.cockpitViewport.classList.toggle('mode-zoom', ui.viewMode === 'zoom');
      e.target.textContent = ui.viewMode === 'cockpit' ? 'KOKPIT 3B0' : 'ZBLIŻENIE FIS 1:1';
      e.target.classList.toggle('active', ui.viewMode === 'cockpit');
      if (ui.viewMode === 'cockpit') fitCockpitScale();
      else el.cockpitViewport.style.height = '';
    });

    document.getElementById('btnAmbient').addEventListener('click', (e) => {
      ui.ambient = ui.ambient === 'night' ? 'day' : 'night';
      document.body.className = `ambient-${ui.ambient}`;
      e.target.textContent = ui.ambient === 'night' ? 'NOC (KL58d)' : 'DZIEŃ';
      e.target.classList.toggle('active', ui.ambient === 'night');
      render();
    });

    document.getElementById('btnIgnition').addEventListener('click', runIgnitionSequence);
    document.getElementById('btnStaging').addEventListener('click', () => {
      if (vehicle.kl15) { ui.stagingPhase = 1; showGestureToast('STAGING -> NEEDLE_SWEEP'); }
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
        showGestureToast(`JUMP -> SCR_${SCREENS[ui.screenIdx]}`);
        render();
      });
    });

    const bindSlider = (id, prop, valId, fmt) => {
      document.getElementById(id).addEventListener('input', (e) => {
        vehicle[prop] = Number(e.target.value);
        document.getElementById(valId).textContent = fmt(vehicle[prop]);
        if (prop === 'vacuumBar') { vehicle.vacuumHistory.push(vehicle.vacuumBar); vehicle.vacuumHistory.shift(); }
        if (prop === 'fuelPct') {
          vehicle.fuelRangeKm = Math.round(vehicle.fuelPct * 9.5);
          if (vehicle.fuelPct <= 14) ui.dismissedWarnings.delete('fuelReserve');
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
    bindSlider('rngFuel', 'fuelPct', 'valFuel', v => `${v} %`);
    bindSlider('rngOil', 'oilC', 'valOil', v => `${v} °C`);
    bindSlider('rngVolt', 'voltageV', 'valVolt', v => `${v.toFixed(1)} V`);
    bindSlider('rngExtTemp', 'extTempC', 'valExtTemp', v => `${v.toFixed(1)} °C`);

    document.querySelectorAll('#osmPills button').forEach(b => {
      b.addEventListener('click', () => { vehicle.osmLimit = Number(b.dataset.limit); syncSlidersFromVehicle(); render(); });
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
        if (chk.checked) { ui.dismissedWarnings.delete(chk.dataset.fault); ui.criticalMutedUntil = 0; }
        render();
      });
    });

    document.querySelectorAll('[data-lamp]').forEach(chk => {
      chk.addEventListener('change', () => {
        vehicle.lamps[chk.dataset.lamp] = chk.checked;
        updateClusterLamps();
      });
    });

    document.getElementById('chkAutoDrive').addEventListener('change', (e) => { ui.autoDrive = e.target.checked; });
    document.querySelectorAll('.preset-btn').forEach(btn => btn.addEventListener('click', () => applyScenario(btn.dataset.scenario)));
    window.addEventListener('resize', fitCockpitScale);
  }

  // Przekaźnik kierunkowskazów VAG (~1.4 Hz -> zmiana co 360 ms)
  setInterval(() => {
    ui.blinkerOn = !ui.blinkerOn;
    if (vehicle.lamps.turnLeft || vehicle.lamps.turnRight || vehicle.lamps.hazards) {
      updateClusterLamps();
    }
  }, 360);

  // Pętla symulatora 200 ms
  setInterval(() => {
    if (!vehicle.kl15) return;

    const tr = vehicle.audio.tracks[vehicle.audio.trackIdx];
    vehicle.audio.elapsedSec += 0.2;
    if (vehicle.audio.elapsedSec >= tr.totalSec) {
      vehicle.audio.elapsedSec = 0;
      const wasSynced = vehicle.audio.previewIdx === vehicle.audio.trackIdx;
      vehicle.audio.trackIdx = (vehicle.audio.trackIdx + 1) % vehicle.audio.tracks.length;
      if (wasSynced) vehicle.audio.previewIdx = vehicle.audio.trackIdx;
    }

    if (vehicle.speedKmh > 0) {
      const dKm = (vehicle.speedKmh / 3600) * 0.2;
      vehicle.odoKm += dKm;
      vehicle.mfa1.distKm += dKm;
      vehicle.mfa2.distKm += dKm;
    }

    if (ui.launchSimActive) {
      if (vehicle.speedKmh < 106) {
        vehicle.speedKmh = Math.min(106, +(vehicle.speedKmh + 2.1).toFixed(1));
        vehicle.rpm = Math.min(4350, Math.round(1650 + (vehicle.speedKmh % 34) * 78));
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

  // START
  buildClusterSvg();
  applyColorCalibration();
  bindEvents();
  syncSlidersFromVehicle();
  fitCockpitScale();
  render();
  requestAnimationFrame(animateNeedlesLoop);
})();
