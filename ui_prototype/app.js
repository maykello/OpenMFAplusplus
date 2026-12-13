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
      case 'folder':
        return `<path d="M3 6.5h6l2 2h10v10.5H3z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="miter"/>`;
      case 'wifi':
        return `<path d="M3 9a13 13 0 0 1 18 0M6.5 13a8 8 0 0 1 11 0M10 17a3 3 0 0 1 4 0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="20" r="1.2" fill="currentColor"/>`;
      case 'diag':
        return `<rect x="3" y="6" width="18" height="12" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="7" y1="10" x2="7" y2="14" stroke="currentColor" stroke-width="2"/><line x1="11" y1="10" x2="11" y2="14" stroke="currentColor" stroke-width="2"/><line x1="15" y1="10" x2="18" y2="10" stroke="currentColor" stroke-width="2"/><line x1="15" y1="14" x2="18" y2="14" stroke="currentColor" stroke-width="2"/>`;
      case 'camera': // Fotoradar stacjonarny (skrzynka na słupku + obiektyw)
        return `
          <rect x="6" y="3.5" width="12" height="12.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.9"/>
          <circle cx="12" cy="8.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <circle cx="12" cy="13.2" r="1" fill="currentColor"/>
          <line x1="12" y1="16" x2="12" y2="21.5" stroke="currentColor" stroke-width="2.2"/>
          <line x1="8.5" y1="21.5" x2="15.5" y2="21.5" stroke="currentColor" stroke-width="1.8"/>
        `;
      case 'redlight': // Kamera RedLight (sygnalizator z zapalonym górnym czerwonym światłem)
        return `
          <rect x="7.5" y="2.5" width="9" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/>
          <circle cx="12" cy="6.8" r="2.2" fill="#ff1a24"/>
          <circle cx="12" cy="12" r="1.6" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.55"/>
          <circle cx="12" cy="17.2" r="1.6" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.55"/>
        `;
      case 'opp': // Odcinkowy Pomiar Prędkości (bramka A -> B)
        return `
          <line x1="3.5" y1="5" x2="3.5" y2="19" stroke="currentColor" stroke-width="2"/>
          <line x1="20.5" y1="5" x2="20.5" y2="19" stroke="currentColor" stroke-width="2"/>
          <line x1="6.5" y1="12" x2="17.5" y2="12" stroke="currentColor" stroke-width="2"/>
          <polyline points="14,8.5 17.5,12 14,15.5" fill="none" stroke="currentColor" stroke-width="2"/>
          <rect x="2" y="4" width="3" height="3" fill="currentColor"/>
          <rect x="19" y="4" width="3" height="3" fill="currentColor"/>
        `;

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

  // ---------- 0B. SŁOWNIK WIELOJĘZYCZNY (I18N: PL / EN) ----------
  const I18N = {
    pl: {
      // MFA
      mfa_trip: 'MFA TRIP', mfa_total: 'MFA STAŁA',
      oe_mem1: 'PAMIĘĆ 1 (TRIP)', oe_mem2: 'PAMIĘĆ 2 (STAŁA)',
      mfa_inst: 'Spalanie chwilowe', mfa_inst_oe: 'CHWILOWE',
      mfa_avg: 'Spalanie średnie', mfa_avg_oe: 'Ø SPALANIE',
      mfa_range: 'Zasięg na baku', mfa_range_oe: 'ZASIĘG',
      mfa_dist: 'Dystans trasy', mfa_dist_oe: 'DYSTANS',
      mfa_time: 'Czas jazdy', mfa_time_oe: 'CZAS JAZDY',
      mfa_avgSpd: 'Średnia prędkość', mfa_avgSpd_oe: 'Ø PRĘDKOŚĆ',
      mfa_digSpd: 'Prędkość cyfrowa', mfa_digSpd_oe: 'PRĘDKOŚĆ',
      mfa_oil: 'Temperatura oleju', mfa_oil_oe: 'TEMP. OLEJU',
      // FIS bottom 4
      lbl_oil: 'Olej', lbl_coolant: 'Temp. płynu', lbl_range: 'Zasięg', lbl_speed: 'Prędkość',
      // Multi-Gauge
      hd_gauges: 'Parametry', live: 'NA ŻYWO', peak_hold: 'PEAK HOLD', pause_vcds: 'PAUZA VCDS',
      tab_engine: 'SILNIK', tab_turbo: 'TURBO', tab_servo: 'SERWO',
      coolant_full: 'Płyn chłodzący', norm_coolant: 'NORMA 85–95°C',
      lvl_ok: 'POZIOM OK', lvl_low: 'POZIOM NISKI',
      servo_full: 'Podciśnienie serwa', thresh: 'PRÓG',
      battery: 'Akumulator', charging: 'ŁADOWANIE',
      turbo_boost: 'DOŁADOWANIE TURBO', target: 'ZADANE',
      rpm: 'Obroty', cool_oil: 'Płyn / Olej', servo_short: 'Serwo ham.',
      alarm: 'ALARM', servo_ok: 'SERWO OK', scale_vac: 'ZAKRES -1.00 .. 0.00 BAR',
      // Audio
      hd_audio: 'Audio', hd_folders: 'Foldery', reset_play: 'RESET — ODTWÓRZ', reset_open: 'RESET — OTWÓRZ',
      oe_preview_play: 'PODGLĄD [RESET=GRAJ]', oe_playlist: 'LISTA UTWORÓW', oe_folders: 'FOLDERY [RESET=OTWÓRZ]',
      // MFA++RACE
      tab_history: 'HISTORIA', saved_runs: 'ZAPISANE PRZEJAZDY', reset_clear: 'RESET — ZERUJ',
      race_arm: 'RESET ABY UZBROIĆ', race_stop0: 'ZATRZYMAJ AUTO (0 KM/H)',
      race_ready_go: 'GOTOWY — RUSZ GAZEM', race_slow78: 'ZWOLNIJ PONIŻEJ 78 KM/H',
      race_ready_80: 'GOTOWY — PRZYSPIESZ DO 80', race_running: 'POMIAR W TOKU',
      race_done: 'POMIAR ZAKOŃCZONY', best_time: 'Najlepszy czas', rpm_boost: 'Obroty / Doładowanie',
      oe_timer: 'STOPER', oe_status: 'STATUS',
      // Diagnostics
      hd_diag: 'Diagnostyka', active: 'AKTYWNA',
      tab_inj: 'WTRYSK', tab_timing: 'ROZRZ.', tab_intake: 'DOLOT', tab_faults: 'BŁĘDY',
      boost_req: 'Doładowanie zadane', boost_act: 'Doładowanie rzeczywiste',
      n75_valve: 'Zawór N75', eng_rpm: 'Obroty silnika',
      inj_corr: 'KOREKCJE [mg/skok] (±2.8)', injectors: 'POMPOWTRYSKIWACZE', in_norm: 'W NORMIE',
      timing_lbl: 'Kąt synchronizacji rozrządu', timing_norm: 'NORMA -1.0° .. +1.0°',
      maf_req: 'Przepływ zadany', maf_act: 'Przepływ rzeczywisty', egr_valve: 'Zawór EGR',
      fuel_iat: 'Temp. paliwa / dolotu',
      faults_hd: 'Błędy', faults_short: 'BŁ.', no_faults: 'BRAK BŁĘDÓW',
      no_faults_desc: 'Sterownik {m} nie zgłasza usterek.',
      hold_clear: 'PRZYTRZYMAJ RESET — KASUJ', up_back: 'UP — WSTECZ',
      dtc_title: 'Odczyt i kasowanie błędów', dtc_mods_line: 'Silnik • ABS • Klima • Licznik • Komfort',
      dtc_stored: 'ZAPISANE BŁĘDY', press_reset_open: 'NACIŚNIJ RESET ABY OTWORZYĆ',
      mod_01: 'SILNIK', mod_01_s: 'SILN', mod_03: 'ABS / ESP', mod_03_s: 'ABS',
      mod_08: 'CLIMATRONIC', mod_08_s: 'KLIMA', mod_17: 'LICZNIK', mod_17_s: 'LICZN',
      mod_46: 'KOMFORT', mod_46_s: 'KOMF',
      dtc_17965: 'Regulacja ciśnienia doładowania: przekroczona górna granica (sporadyczny)',
      dtc_01274: 'Silnik klapy spiętrzającej V71 — zablokowany lub brak napięcia',
      dtc_00928: 'Siłownik zamka centralnego LP (F220) — niezrozumiały sygnał',
      // Settings
      hd_settings: 'Ustawienia', editing: 'EDYCJA', reset_change: 'RESET ZMIEŃ',
      set_theme: 'Motyw wizualny', set_lang: 'Język', set_body: 'Nadwozie (2D)',
      set_bright: 'Jasność ekranu', set_colortemp: 'Temp. barwowa',
      set_servo: 'Próg serwa', set_calib: 'Kalibracja pręd.', set_diag: 'Diagnostyka',
      set_wifi: 'Aktualizacja Wi-Fi',
      val_auto: 'AUTO', val_manual: 'RĘCZNA', val_run: 'URUCHOM', val_lang: 'POLSKI',
      oe_set: 'USTAWIENIA', oe_theme: 'MOTYW', oe_lang: 'JĘZYK', oe_body: 'NADWOZIE',
      oe_bright: 'JASNOŚĆ', oe_color: 'BARWA LCD', oe_servo: 'SERWO', oe_calib: 'KALIBR.',
      oe_diag: 'DIAGNOST.', oe_wifi: 'WI-FI', oe_back: 'POWRÓT',
      wifi_title: 'Aktualizacja Wi-Fi', wifi_net: 'Sieć', wifi_desc: 'Wgraj aktualizację systemu lub mapy ograniczeń prędkości.',
      wifi_exit: 'RESET ABY ZAKOŃCZYĆ',
      // Road alerts
      cam_title: 'FOTORADAR', slow_down: 'ZWOLNIJ!', in_limit: 'W LIMICIE',
      redlight_title: 'RED LIGHT', redlight_sub: 'SKRZYŻOWANIE', next_prefix: 'DALEJ',
      opp_short: 'OPP', opp_to_end: 'DO KOŃCA', avg_prefix: 'ŚR.',
      oe_ctrl_ahead: 'KONTROLA PRZED TOBĄ', oe_avg_full: 'ŚREDNIA',
      // Overlays
      ov_crit: 'ALERT KRYTYCZNY', ov_warn: 'OSTRZEŻENIE', ov_open: 'OTWARTE',
      ov_mute15: 'RESET (KRÓTKO) — WYCISZ NA 15 S', ov_close: 'RESET — ZAMKNIJ PLANSZĘ', ov_hide: 'RESET — UKRYJ PODGLĄD',
      crit_vac_t: 'UWAGA: PODCIŚNIENIE', crit_vac_oe: 'STOP! PODCIŚNIENIE',
      crit_vac_d: 'TWARDY HAMULEC. Serwo: {v} bar (próg {th} bar). Sprawdź pompę tandemową.',
      crit_oil_t: 'CIŚNIENIE OLEJU — STOP', crit_oil_oe: 'STOP! CIŚNIENIE OLEJU',
      crit_oil_d: 'Krytycznie niskie ciśnienie oleju. Natychmiast zatrzymaj pojazd i wyłącz silnik.',
      crit_cool_t: 'PRZEGRZANIE PŁYNU', crit_cool_oe: 'STOP! PŁYN CHŁODZĄCY',
      crit_cool_d: 'Temperatura płynu chłodzącego: {v} °C. Zatrzymaj pojazd i sprawdź poziom płynu.',
      crit_brk_t: 'USTERKA HAMULCÓW', crit_brk_oe: 'STOP! USTERKA HAMULCÓW',
      crit_brk_d: 'Niski poziom płynu hamulcowego lub usterka układu ABS/hamulców.',
      warn_oil_t: 'SPRAWDŹ POZIOM OLEJU', warn_oil_d: 'Wykryto niski poziom oleju silnikowego. Sprawdź stan na bagnecie.',
      warn_pads_t: 'SPRAWDŹ KLOCKI HAMULCOWE', warn_pads_d: 'Zużyte okładziny klocków hamulcowych przedniej osi.',
      warn_wash_t: 'UZUPEŁNIJ PŁYN SPRYSKIWACZY', warn_wash_d: 'Niski poziom płynu w zbiorniku spryskiwaczy.',
      warn_fuel_t: 'ZATANKUJ PALIWO', warn_fuel_d: 'Rezerwa paliwa. Szacowany zasięg: ~{v} km.',
      door_hood: 'MASKA', door_fl: 'LP', door_fr: 'PP', door_rl: 'LT', door_rr: 'PT', door_trunk: 'KLAPA',
      oe_doors: 'DRZWI', oe_coolant: 'PŁYN CHŁ.', oe_oil: 'OLEJ', oe_servo_l: 'SERWO HAM.', oe_bat: 'AKUMULATOR',
      oe_boost: 'DOŁADOWANIE', oe_timing: 'ROZRZĄD', oe_inj: 'WTRYSKI 1/2', oe_faults: 'BŁĘDY',
    },
    en: {
      // MFA
      mfa_trip: 'MFA TRIP', mfa_total: 'MFA TOTAL',
      oe_mem1: 'MEMORY 1 (TRIP)', oe_mem2: 'MEMORY 2 (TOTAL)',
      mfa_inst: 'Inst. consumption', mfa_inst_oe: 'INST. CONS.',
      mfa_avg: 'Avg. consumption', mfa_avg_oe: 'Ø CONSUMP.',
      mfa_range: 'Range', mfa_range_oe: 'RANGE',
      mfa_dist: 'Distance', mfa_dist_oe: 'DISTANCE',
      mfa_time: 'Driving time', mfa_time_oe: 'DRIVE TIME',
      mfa_avgSpd: 'Average speed', mfa_avgSpd_oe: 'Ø SPEED',
      mfa_digSpd: 'Digital speed', mfa_digSpd_oe: 'SPEED',
      mfa_oil: 'Oil temperature', mfa_oil_oe: 'OIL TEMP.',
      // FIS bottom 4
      lbl_oil: 'Oil', lbl_coolant: 'Coolant', lbl_range: 'Range', lbl_speed: 'Speed',
      // Multi-Gauge
      hd_gauges: 'Gauges', live: 'LIVE', peak_hold: 'PEAK HOLD', pause_vcds: 'VCDS PAUSE',
      tab_engine: 'ENGINE', tab_turbo: 'BOOST', tab_servo: 'SERVO',
      coolant_full: 'Coolant temp.', norm_coolant: 'NORM 85–95°C',
      lvl_ok: 'LEVEL OK', lvl_low: 'LEVEL LOW',
      servo_full: 'Brake servo vac.', thresh: 'LIMIT',
      battery: 'Battery', charging: 'CHARGING',
      turbo_boost: 'TURBO BOOST', target: 'TARGET',
      rpm: 'Engine RPM', cool_oil: 'Coolant / Oil', servo_short: 'Brake servo',
      alarm: 'ALARM', servo_ok: 'SERVO OK', scale_vac: 'RANGE -1.00 .. 0.00 BAR',
      // Audio
      hd_audio: 'Audio', hd_folders: 'Folders', reset_play: 'RESET — PLAY', reset_open: 'RESET — OPEN',
      oe_preview_play: 'BROWSE [RESET=PLAY]', oe_playlist: 'TRACK LIST', oe_folders: 'FOLDERS [RESET=OPEN]',
      // MFA++RACE
      tab_history: 'HISTORY', saved_runs: 'SAVED RUNS', reset_clear: 'RESET — CLEAR',
      race_arm: 'PRESS RESET TO ARM', race_stop0: 'STOP VEHICLE (0 KM/H)',
      race_ready_go: 'READY — LAUNCH NOW', race_slow78: 'SLOW DOWN BELOW 78 KM/H',
      race_ready_80: 'READY — ACCELERATE TO 80', race_running: 'TIMING IN PROGRESS',
      race_done: 'RUN COMPLETE', best_time: 'Best time', rpm_boost: 'RPM / Boost',
      oe_timer: 'TIMER', oe_status: 'STATUS',
      // Diagnostics
      hd_diag: 'Diagnostics', active: 'ACTIVE',
      tab_inj: 'INJECT', tab_timing: 'TIMING', tab_intake: 'INTAKE', tab_faults: 'FAULTS',
      boost_req: 'Specified boost', boost_act: 'Actual boost',
      n75_valve: 'N75 duty cycle', eng_rpm: 'Engine speed',
      inj_corr: 'DEVIATION [mg/str] (±2.8)', injectors: 'UNIT INJECTORS', in_norm: 'OK',
      timing_lbl: 'Torsion / sync angle', timing_norm: 'SPEC -1.0° .. +1.0°',
      maf_req: 'MAF specified', maf_act: 'MAF actual', egr_valve: 'EGR duty cycle',
      fuel_iat: 'Fuel / Intake temp.',
      faults_hd: 'Faults', faults_short: 'DTC', no_faults: 'NO FAULT CODES',
      no_faults_desc: 'Module {m} reports no stored faults.',
      hold_clear: 'HOLD RESET — CLEAR', up_back: 'UP — BACK',
      dtc_title: 'Read & clear fault codes', dtc_mods_line: 'Engine • ABS • HVAC • Cluster • Comfort',
      dtc_stored: 'STORED FAULTS', press_reset_open: 'PRESS RESET TO OPEN',
      mod_01: 'ENGINE', mod_01_s: 'ENG', mod_03: 'ABS / ESP', mod_03_s: 'ABS',
      mod_08: 'CLIMATRONIC', mod_08_s: 'HVAC', mod_17: 'CLUSTER', mod_17_s: 'CLUST',
      mod_46: 'COMFORT', mod_46_s: 'COMF',
      dtc_17965: 'Charge pressure control: positive deviation (intermittent)',
      dtc_01274: 'Air flow flap positioning motor V71 — blocked or no voltage',
      dtc_00928: 'Locking module for central locking FL (F220) — implausible signal',
      // Settings
      hd_settings: 'Settings', editing: 'EDITING', reset_change: 'RESET CHANGE',
      set_theme: 'Visual theme', set_lang: 'Language', set_body: 'Body style (2D)',
      set_bright: 'Display bright.', set_colortemp: 'Color temp.',
      set_servo: 'Servo alarm', set_calib: 'Speed calib.', set_diag: 'Diagnostics',
      set_wifi: 'Wi-Fi Update',
      val_auto: 'AUTO', val_manual: 'MANUAL', val_run: 'START', val_lang: 'ENGLISH',
      oe_set: 'SETTINGS', oe_theme: 'THEME', oe_lang: 'LANGUAGE', oe_body: 'BODY',
      oe_bright: 'BRIGHT.', oe_color: 'COLOR', oe_servo: 'SERVO', oe_calib: 'CALIB.',
      oe_diag: 'DIAG.', oe_wifi: 'WI-FI', oe_back: 'BACK',
      wifi_title: 'Wi-Fi Update', wifi_net: 'SSID', wifi_desc: 'Upload firmware update or offline speed limit maps.',
      wifi_exit: 'PRESS RESET TO EXIT',
      // Road alerts
      cam_title: 'SPEED CAM', slow_down: 'SLOW DOWN!', in_limit: 'WITHIN LIMIT',
      redlight_title: 'RED LIGHT', redlight_sub: 'INTERSECTION CAM', next_prefix: 'NEXT',
      opp_short: 'AVG ZONE', opp_to_end: 'REMAINING', avg_prefix: 'AVG',
      oe_ctrl_ahead: 'CAMERA AHEAD', oe_avg_full: 'AVERAGE',
      // Overlays
      ov_crit: 'CRITICAL ALERT', ov_warn: 'WARNING', ov_open: 'OPEN',
      ov_mute15: 'RESET (SHORT) — MUTE FOR 15 S', ov_close: 'RESET — DISMISS', ov_hide: 'RESET — HIDE VIEW',
      crit_vac_t: 'LOW BRAKE VACUUM', crit_vac_oe: 'STOP! BRAKE VACUUM',
      crit_vac_d: 'HARD BRAKE PEDAL. Servo: {v} bar (limit {th} bar). Check tandem pump / hoses.',
      crit_oil_t: 'OIL PRESSURE — STOP', crit_oil_oe: 'STOP! OIL PRESSURE',
      crit_oil_d: 'Critically low oil pressure. Stop immediately and switch off engine.',
      crit_cool_t: 'COOLANT OVERHEAT', crit_cool_oe: 'STOP! COOLANT TEMP',
      crit_cool_d: 'Coolant temperature: {v} °C. Stop vehicle and check coolant level.',
      crit_brk_t: 'BRAKE FAULT', crit_brk_oe: 'STOP! BRAKE FAULT',
      crit_brk_d: 'Low brake fluid level or brake / ABS system fault.',
      warn_oil_t: 'CHECK OIL LEVEL', warn_oil_d: 'Low engine oil level detected. Check oil dipstick at next stop.',
      warn_pads_t: 'CHECK BRAKE PADS', warn_pads_d: 'Front brake pad linings worn.',
      warn_wash_t: 'TOP UP WASHER FLUID', warn_wash_d: 'Windshield washer fluid level low.',
      warn_fuel_t: 'PLEASE REFUEL', warn_fuel_d: 'Fuel reserve active. Estimated range: ~{v} km.',
      door_hood: 'HOOD', door_fl: 'FL', door_fr: 'FR', door_rl: 'RL', door_rr: 'RR', door_trunk: 'TRUNK',
      oe_doors: 'DOORS', oe_coolant: 'COOLANT', oe_oil: 'OIL', oe_servo_l: 'BRAKE SERVO', oe_bat: 'BATTERY',
      oe_boost: 'BOOST', oe_timing: 'TIMING', oe_inj: 'INJ. C1/C2', oe_faults: 'FAULTS',
    },
  };

  function tr(key, vars = null) {
    const dict = I18N[ui.settings.lang] || I18N.pl;
    let str = dict[key] ?? I18N.pl[key] ?? key;
    if (vars) {
      Object.keys(vars).forEach(k => { str = str.replace(`{${k}}`, vars[k]); });
    }
    return str;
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
      view: 'tracks',       // 'tracks' | 'folders'
      playingFolderIdx: 0,
      playingTrackIdx: 0,
      browsedFolderIdx: 0,
      previewTrackIdx: 0,
      previewFolderIdx: 0,
      elapsedSec: 94,
      folders: [
        {
          name: '01_Night_Drive_Synthwave_Mix',
          tracks: [
            { title: '01_Kavinsky_-_Nightcall_(Original_Drive_Mix).mp3', totalSec: 258 },
            { title: '02_The_Midnight_-_Sunset_Extended.mp3', totalSec: 277 },
            { title: '03_Daft_Punk_-_Instant_Crush.mp3', totalSec: 337 },
            { title: '04_Timecop1983_-_On_The_Run.mp3', totalSec: 244 },
            { title: '05_FM-84_-_Running_In_The_Night.mp3', totalSec: 271 },
            { title: '06_Perturbator_-_Future_Club.mp3', totalSec: 290 },
            { title: '07_Carpenter_Brut_-_Turbo_Killer.mp3', totalSec: 208 },
          ],
        },
        {
          name: '02_Rock_Classics_90s_2000s',
          tracks: [
            { title: '01_Linkin_Park_-_Numb_Remastered_20th_Anniversary.mp3', totalSec: 187 },
            { title: '02_Rammstein_-_Sonne.mp3', totalSec: 272 },
            { title: '03_System_Of_A_Down_-_Toxicity.mp3', totalSec: 219 },
            { title: '04_Audioslave_-_Show_Me_How_To_Live.mp3', totalSec: 278 },
            { title: '05_Nirvana_-_Smells_Like_Teen_Spirit.mp3', totalSec: 301 },
            { title: '06_Red_Hot_Chili_Peppers_-_Californication.mp3', totalSec: 329 },
          ],
        },
        {
          name: '03_Trance_Club_Anthems_Extended',
          tracks: [
            { title: '01_ATB_-_9PM_Till_I_Come_(Sequential_One_Club_Mix).mp3', totalSec: 314 },
            { title: '02_Robert_Miles_-_Children_(Dream_Version_Extended).mp3', totalSec: 425 },
            { title: '03_Tiesto_-_Adagio_For_Strings_(Original_LP_Version).mp3', totalSec: 467 },
            { title: '04_Paul_van_Dyk_-_For_An_Angel_(PvD_E-Werk_Club_Mix).mp3', totalSec: 464 },
            { title: '05_Darude_-_Sandstorm_Original_Mix.mp3', totalSec: 225 },
            { title: '06_Gigi_DAgostino_-_L_Amour_Toujours.mp3', totalSec: 398 },
          ],
        },
        {
          name: '04_Polski_Rock_Na_Trase',
          tracks: [
            { title: '01_Kult_-_Arahja.mp3', totalSec: 276 },
            { title: '02_Myslovitz_-_Dlugosc_Dzwieku_Samotnosci.mp3', totalSec: 251 },
            { title: '03_T_Love_-_Warszawa.mp3', totalSec: 245 },
            { title: '04_Lady_Pank_-_Zawsze_Tam_Gdzie_Ty.mp3', totalSec: 262 },
            { title: '05_Perfekt_-_Autobiografia.mp3', totalSec: 280 },
          ],
        },
        {
          name: '05_Hip_Hop_Oldschool_90s',
          tracks: [
            { title: '01_Dr_Dre_-_Still_DRE_feat_Snoop_Dogg.mp3', totalSec: 270 },
            { title: '02_2Pac_-_California_Love_(Original_Version).mp3', totalSec: 285 },
            { title: '03_Eminem_-_Lose_Yourself_Soundtrack_Version.mp3', totalSec: 326 },
            { title: '04_Notorious_BIG_-_Hypnotize.mp3', totalSec: 230 },
            { title: '05_Ice_Cube_-_It_Was_A_Good_Day.mp3', totalSec: 260 },
          ],
        },
        {
          name: '06_Deep_House_Autobahn_Sessions',
          tracks: [
            { title: '01_Zhu_-_Faded_(Original_Club_Mix).mp3', totalSec: 223 },
            { title: '02_Duke_Dumont_-_Ocean_Drive.mp3', totalSec: 206 },
            { title: '03_Disclosure_-_Latch_feat_Sam_Smith.mp3', totalSec: 256 },
            { title: '04_Robin_Schulz_-_Waves_Remix.mp3', totalSec: 208 },
            { title: '05_Lane_8_-_Road_feat_Arctic_Lake.mp3', totalSec: 262 },
          ],
        },
        {
          name: '07_Prodigy_&_Big_Beat_90s',
          tracks: [
            { title: '01_Prodigy_-_Breathe_Live_Brixton_1997.mp3', totalSec: 335 },
            { title: '02_Prodigy_-_Voodoo_People_(Pendulum_Remix).mp3', totalSec: 305 },
            { title: '03_Chemical_Brothers_-_Galvanize.mp3', totalSec: 393 },
            { title: '04_Fatboy_Slim_-_Right_Here_Right_Now.mp3', totalSec: 387 },
            { title: '05_Pendulum_-_Propane_Nightmares.mp3', totalSec: 313 },
          ],
        },
        {
          name: '08_Eurodance_Passat_B5_Edition',
          tracks: [
            { title: '01_Haddaway_-_What_Is_Love_12inch_Mix.mp3', totalSec: 270 },
            { title: '02_Snap_-_Rhythm_Is_A_Dancer.mp3', totalSec: 222 },
            { title: '03_La_Bouche_-_Be_My_Lover.mp3', totalSec: 240 },
            { title: '04_Culture_Beat_-_Mr_Vain.mp3', totalSec: 257 },
            { title: '05_Eiffel_65_-_Blue_(Da_Ba_Dee).mp3', totalSec: 283 },
          ],
        },
        {
          name: '09_Drum_And_Bass_Liquid',
          tracks: [
            { title: '01_Sub_Focus_-_Tidal_Wave.mp3', totalSec: 227 },
            { title: '02_Netsky_-_Memory_Lane.mp3', totalSec: 311 },
            { title: '03_Chase_And_Status_-_Blind_Faith.mp3', totalSec: 233 },
            { title: '04_Hybrid_Minds_-_Touch.mp3', totalSec: 264 },
            { title: '05_Dimension_-_Desire.mp3', totalSec: 215 },
          ],
        },
        {
          name: '10_Chillout_Nocna_Jazda',
          tracks: [
            { title: '01_Massive_Attack_-_Teardrop.mp3', totalSec: 330 },
            { title: '02_Moby_-_Porcelain.mp3', totalSec: 241 },
            { title: '03_Air_-_La_Femme_DArgent.mp3', totalSec: 430 },
            { title: '04_Zero_7_-_In_The_Waiting_Line.mp3', totalSec: 275 },
            { title: '05_Bonobo_-_Kiara.mp3', totalSec: 230 },
          ],
        },
        {
          name: '11_Techno_Berlin_Underground',
          tracks: [
            { title: '01_Paul_Kalkbrenner_-_Sky_And_Sand.mp3', totalSec: 230 },
            { title: '02_Boris_Brejcha_-_Gravity.mp3', totalSec: 530 },
            { title: '03_Charlotte_de_Witte_-_Doppler.mp3', totalSec: 382 },
            { title: '04_Amelie_Lens_-_Follow.mp3', totalSec: 390 },
            { title: '05_Ben_Bohmer_-_Breathing.mp3', totalSec: 240 },
          ],
        },
        {
          name: '12_80s_Retro_Hits',
          tracks: [
            { title: '01_Depeche_Mode_-_Enjoy_The_Silence.mp3', totalSec: 256 },
            { title: '02_a-ha_-_Take_On_Me.mp3', totalSec: 225 },
            { title: '03_Tears_For_Fears_-_Everybody_Wants_To_Rule.mp3', totalSec: 251 },
            { title: '04_New_Order_-_Blue_Monday_1988.mp3', totalSec: 449 },
            { title: '05_Queen_-_Another_One_Bites_The_Dust.mp3', totalSec: 215 },
          ],
        },
        {
          name: '13_Soundtracks_Filmowe',
          tracks: [
            { title: '01_Hans_Zimmer_-_Time_(Inception_OST).mp3', totalSec: 275 },
            { title: '02_Hans_Zimmer_-_Cornfield_Chase.mp3', totalSec: 126 },
            { title: '03_Vangelis_-_Blade_Runner_Blues.mp3', totalSec: 533 },
            { title: '04_Daft_Punk_-_Derezzed_(Tron_Legacy).mp3', totalSec: 104 },
            { title: '05_Ludovico_Einaudi_-_Experience.mp3', totalSec: 315 },
          ],
        },
        {
          name: '14_Mix_Rozne_Ulubione',
          tracks: [
            { title: '01_Gorillaz_-_Feel_Good_Inc.mp3', totalSec: 222 },
            { title: '02_Arctic_Monkeys_-_Do_I_Wanna_Know.mp3', totalSec: 272 },
            { title: '03_Muse_-_Supermassive_Black_Hole.mp3', totalSec: 209 },
            { title: '04_M83_-_Midnight_City.mp3', totalSec: 243 },
            { title: '05_Justice_-_Genesis.mp3', totalSec: 234 },
          ],
        },
      ],
    },

    dtcModules: [
      { addr: '01', nameKey: 'mod_01', shortKey: 'mod_01_s', codes: [{ code: '17965', descKey: 'dtc_17965' }] },
      { addr: '03', nameKey: 'mod_03', shortKey: 'mod_03_s', codes: [] },
      { addr: '08', nameKey: 'mod_08', shortKey: 'mod_08_s', codes: [{ code: '01274', descKey: 'dtc_01274' }] },
      { addr: '17', nameKey: 'mod_17', shortKey: 'mod_17_s', codes: [] },
      { addr: '46', nameKey: 'mod_46', shortKey: 'mod_46_s', codes: [{ code: '00928', descKey: 'dtc_00928' }] },
    ],

    vacuumHistory: Array.from({ length: 64 }, () => -0.84),

    // Offline OSM Kontrola drogowa — 2 niezależne kanały:
    // 1) Strefa ciągła OPP (działa w tle i liczy średnią nawet gdy wyskoczy RedLight/Fotoradar)
    activeOpp: {
      active: false,
      limitKmh: 120,
      totalDistM: 4000,
      remDistM: 4000,
      traveledM: 0,
      elapsedSec: 0,
    },
    // 2) Kolejka zbliżających się kamer punktowych (Fotoradar / RedLight), sortowana wg remDistM
    pointAlerts: [],
  };

  // ---------- 2. STAN UI / ANIMACJI ----------
  const SCREENS = ['FIS', 'GAUGE', 'AUDIO', 'RACE', 'DIAG', 'UST'];
  const MFA_ITEMS = [
    { id: 'inst', labelKey: 'mfa_inst', oeKey: 'mfa_inst_oe' },
    { id: 'avg', labelKey: 'mfa_avg', oeKey: 'mfa_avg_oe' },
    { id: 'range', labelKey: 'mfa_range', oeKey: 'mfa_range_oe' },
    { id: 'dist', labelKey: 'mfa_dist', oeKey: 'mfa_dist_oe' },
    { id: 'time', labelKey: 'mfa_time', oeKey: 'mfa_time_oe' },
    { id: 'avgSpd', labelKey: 'mfa_avgSpd', oeKey: 'mfa_avgSpd_oe' },
    { id: 'digSpd', labelKey: 'mfa_digSpd', oeKey: 'mfa_digSpd_oe' },
    { id: 'oil', labelKey: 'mfa_oil', oeKey: 'mfa_oil_oe' },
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
      lang: 'pl',          // 'pl' | 'en'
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

  function getPlayingTrack() {
    const a = vehicle.audio;
    return a.folders[a.playingFolderIdx].tracks[a.playingTrackIdx];
  }

  function getBrowsedFolder() {
    return vehicle.audio.folders[vehicle.audio.browsedFolderIdx];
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
        title: tr('crit_vac_t'), oeTitle: tr('crit_vac_oe'),
        desc: tr('crit_vac_d', { v: vehicle.vacuumBar.toFixed(2), th: ui.settings.vacuumThreshold.toFixed(2) }),
      };
    }
    if (vehicle.faults.oilPressure) {
      return {
        id: 'oilPressure', icon: 'oil',
        title: tr('crit_oil_t'), oeTitle: tr('crit_oil_oe'),
        desc: tr('crit_oil_d'),
      };
    }
    if (vehicle.faults.coolantCrit || vehicle.coolantC >= 115) {
      return {
        id: 'coolantCrit', icon: 'coolant',
        title: tr('crit_cool_t'), oeTitle: tr('crit_cool_oe'),
        desc: tr('crit_cool_d', { v: vehicle.coolantC }),
      };
    }
    if (vehicle.faults.brakeFluid) {
      return {
        id: 'brakeFluid', icon: 'brakeSys',
        title: tr('crit_brk_t'), oeTitle: tr('crit_brk_oe'),
        desc: tr('crit_brk_d'),
      };
    }
    return null;
  }

  function getActiveWarnings() {
    if (!vehicle.kl15) return [];
    const list = [];
    if (vehicle.faults.oilLevel) {
      list.push({ id: 'oilLevel', badge: 'OIL', icon: 'oil', title: tr('warn_oil_t'), desc: tr('warn_oil_d') });
    }
    if (vehicle.faults.brakePads) {
      list.push({ id: 'brakePads', badge: 'PADS', icon: 'pads', title: tr('warn_pads_t'), desc: tr('warn_pads_d') });
    }
    if (vehicle.faults.washer) {
      list.push({ id: 'washer', badge: 'WASH', icon: 'washer', title: tr('warn_wash_t'), desc: tr('warn_wash_d') });
    }
    if (vehicle.faults.fuelReserve || vehicle.fuelPct <= 14) {
      list.push({ id: 'fuelReserve', badge: 'FUEL', icon: 'fuel', title: tr('warn_fuel_t'), desc: tr('warn_fuel_d', { v: Math.min(vehicle.fuelRangeKm, 75) }) });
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

  function renderSubTabs(labels, activeIdx, dots = null) {
    return `<div class="subtabs">${labels.map((lbl, i) => {
      const dot = dots && dots[i] ? '<i class="subtab-dot"></i>' : '';
      return `<div class="subtab ${i === activeIdx ? 'on' : ''}">${lbl}${dot}</div>`;
    }).join('')}</div>`;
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
        const a = vehicle.audio;
        if (a.view === 'folders') {
          const fLen = a.folders.length;
          if (gesture === 'UP_SHORT') {
            a.previewFolderIdx = (a.previewFolderIdx + fLen - 1) % fLen;
            showGestureToast('UP_SHORT -> FOLDER_PREV');
          } else if (gesture === 'DOWN_SHORT') {
            a.previewFolderIdx = (a.previewFolderIdx + 1) % fLen;
            showGestureToast('DOWN_SHORT -> FOLDER_NEXT');
          } else if (gesture === 'RESET_SHORT') {
            a.browsedFolderIdx = a.previewFolderIdx;
            a.previewTrackIdx = (a.browsedFolderIdx === a.playingFolderIdx) ? a.playingTrackIdx : 0;
            a.view = 'tracks';
            showGestureToast(`RESET_SHORT -> OPEN_FOLDER_${a.browsedFolderIdx + 1}`);
          } else if (gesture === 'RESET_LONG') {
            a.previewFolderIdx = a.playingFolderIdx;
            showGestureToast('RESET_LONG -> JUMP_PLAYING_FOLDER');
          }
        } else {
          const tracks = getBrowsedFolder().tracks;
          const tLen = tracks.length;
          if (gesture === 'UP_SHORT') {
            a.previewTrackIdx = (a.previewTrackIdx + tLen - 1) % tLen;
            showGestureToast('UP_SHORT -> TRACK_PREVIEW_PREV');
          } else if (gesture === 'DOWN_SHORT') {
            a.previewTrackIdx = (a.previewTrackIdx + 1) % tLen;
            showGestureToast('DOWN_SHORT -> TRACK_PREVIEW_NEXT');
          } else if (gesture === 'RESET_SHORT') {
            a.playingFolderIdx = a.browsedFolderIdx;
            a.playingTrackIdx = a.previewTrackIdx;
            a.elapsedSec = 0;
            showGestureToast('RESET_SHORT -> PLAY_SELECTED_TRACK');
          } else if (gesture === 'RESET_LONG') {
            a.previewFolderIdx = a.browsedFolderIdx;
            a.view = 'folders';
            showGestureToast('RESET_LONG -> FOLDER_UP');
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
        const numSettings = 9;
        if (gesture === 'UP_SHORT') { ui.settingsCursor = (ui.settingsCursor + numSettings - 1) % numSettings; showGestureToast('UP_SHORT -> SET_UP'); }
        else if (gesture === 'DOWN_SHORT') { ui.settingsCursor = (ui.settingsCursor + 1) % numSettings; showGestureToast('DOWN_SHORT -> SET_DOWN'); }
        else if (gesture === 'RESET_SHORT') {
          if (ui.settingsCursor === 8) { ui.inOtaView = true; showGestureToast('RESET_SHORT -> START_OTA'); }
          else if ([0, 1, 2, 3, 7].includes(ui.settingsCursor)) { adjustSetting(ui.settingsCursor, +1); showGestureToast('RESET_SHORT -> SET_TOGGLE'); }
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
      case 1:
        ui.settings.lang = ui.settings.lang === 'pl' ? 'en' : 'pl';
        showGestureToast(`LANG -> ${ui.settings.lang.toUpperCase()}`);
        break;
      case 2: setBodyType(ui.settings.bodyType === 'variant' ? 'sedan' : 'variant'); break;
      case 3: ui.settings.brightnessMode = ui.settings.brightnessMode === 'AUTO' ? 'MANUAL' : 'AUTO'; break;
      case 4:
        ui.settings.colorTempStep = Math.max(-5, Math.min(5, ui.settings.colorTempStep + dir));
        applyColorCalibration();
        break;
      case 5: ui.settings.vacuumThreshold = Math.max(-0.70, Math.min(-0.20, +(ui.settings.vacuumThreshold + dir * 0.05).toFixed(2))); break;
      case 6: ui.settings.speedCalibPct = Math.max(-10, Math.min(10, ui.settings.speedCalibPct + dir)); break;
      case 7:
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
    const trk = getPlayingTrack();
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

    const opp = vehicle.activeOpp;
    const nextCam = vehicle.pointAlerts.length ? vehicle.pointAlerts[0] : null;
    if (activeTopIcons.length > 0) {
      topHtml = `<div style="display:flex;align-items:center;justify-content:center;gap:18px;">${activeTopIcons.join('')}</div>`;
    } else if (nextCam && opp.active) {
      const avg = opp.elapsedSec > 0.4 ? Math.round((opp.traveledM / opp.elapsedSec) * 3.6) : getCalibratedSpeed();
      const over = avg > opp.limitKmh;
      const distOpp = opp.remDistM >= 1000 ? `${(opp.remDistM / 1000).toFixed(1)}KM` : `${Math.round(opp.remDistM)}M`;
      const camLbl = nextCam.type === 'REDLIGHT' ? tr('redlight_title') : `${tr('cam_title')} ${nextCam.limitKmh}`;
      topHtml = `
        <div class="oe-rds-line1" style="color:#ff2414;"><span>${camLbl}</span><span>${Math.round(nextCam.remDistM)} M</span></div>
        <div class="oe-rds-line2" style="color:${over ? '#ff2414' : '#ff9d00'};font-weight:700;">${tr('opp_short')} ${tr('avg_prefix')}${avg}/${opp.limitKmh} • ${distOpp}</div>`;
    } else if (nextCam) {
      const lbl = nextCam.type === 'REDLIGHT' ? tr('redlight_title') : `${tr('cam_title')} ${nextCam.limitKmh}`;
      const more = vehicle.pointAlerts.length > 1 ? ` (+${vehicle.pointAlerts.length - 1})` : '';
      topHtml = `
        <div class="oe-rds-line1" style="color:#ff9d00;"><span>${lbl}${more}</span><span>${Math.round(nextCam.remDistM)} M</span></div>
        <div class="oe-rds-line2">${tr('oe_ctrl_ahead')}</div>`;
    } else if (opp.active) {
      const avg = opp.elapsedSec > 0.4 ? Math.round((opp.traveledM / opp.elapsedSec) * 3.6) : getCalibratedSpeed();
      const over = avg > opp.limitKmh;
      const distTxt = opp.remDistM >= 1000 ? `${(opp.remDistM / 1000).toFixed(1)} KM` : `${Math.round(opp.remDistM)} M`;
      topHtml = `
        <div class="oe-rds-line1" style="color:${over ? '#ff2414' : '#ff9d00'};"><span>${tr('opp_short')} MAX ${opp.limitKmh}</span><span>${distTxt}</span></div>
        <div class="oe-rds-line2" style="color:${over ? '#ff2414' : '#ff9d00'};font-weight:700;">${tr('oe_avg_full')}: ${avg} KM/H</div>`;
    } else {
      topHtml = `
        <div class="oe-rds-line1"><span>AUDIO</span><span>${formatMMSS(vehicle.audio.elapsedSec)}</span></div>
        <div class="oe-rds-line2">${renderMarquee(trk.title.toUpperCase())}</div>`;
    }

    let midHtml = '';
    if (ui.screenIdx === 0) {
      const item = MFA_ITEMS[ui.mfaItemIdx];
      const rd = getMfaReadout(item.id);
      midHtml = `
        <div class="oe-mfa-icon">${tr(item.oeKey)}</div>
        <div class="oe-mfa-mem">${ui.mfaMemory}</div>
        <div class="oe-mfa-row">
          <span class="oe-mfa-val">${rd.val}</span>
          <span class="oe-mfa-unit">${rd.unit}</span>
        </div>
        <div class="oe-mfa-sub">${ui.mfaMemory === 1 ? tr('oe_mem1') : tr('oe_mem2')}</div>
      `;
    } else if (ui.screenIdx === 5) {
      if (ui.inOtaView) {
        midHtml = `<div class="oe-list"><div class="oe-list-title">${tr('wifi_title').toUpperCase()}</div><div class="oe-list-row"><span>${tr('wifi_net').toUpperCase()}</span><span>OpenMFA_B5FL</span></div><div class="oe-list-row"><span>IP</span><span>192.168.4.1</span></div><div class="oe-list-row sel"><span>${tr('oe_back')}</span><span>[RESET]</span></div></div>`;
      } else {
        const themeNames = { 'oem-plus': 'OEM+ B5', 'oe-fallback': 'OE FIS', 'modern-dark': 'MODERN', 'sport': 'SPORT' };
        const rows = [
          [tr('oe_theme'), themeNames[ui.settings.theme]],
          [tr('oe_lang'), tr('val_lang')],
          [tr('oe_body'), ui.settings.bodyType === 'variant' ? 'VARIANT' : 'SEDAN'],
          [tr('oe_bright'), ui.settings.brightnessMode === 'AUTO' ? tr('val_auto') : `${ui.settings.brightnessManualPct}%`],
          [tr('oe_color'), `${6500 + ui.settings.colorTempStep * 200}K`],
          [tr('oe_servo'), `${ui.settings.vacuumThreshold.toFixed(2)}`],
          [tr('oe_calib'), `${ui.settings.speedCalibPct}%`],
          [tr('oe_diag'), ui.settings.klineMode === 'AUTO' ? tr('val_auto') : 'VCDS'],
          [tr('oe_wifi'), '>'],
        ];
        midHtml = `<div class="oe-list"><div class="oe-list-title">${tr('oe_set')}</div>` +
          rows.map((r, i) => `<div class="oe-list-row ${i === ui.settingsCursor ? 'sel' : ''}"><span>${r[0]}</span><span>${r[1]}</span></div>`).join('') +
          `</div>`;
      }
    } else if (ui.screenIdx === 2) {
      const a = vehicle.audio;
      if (a.view === 'folders') {
        const fLen = a.folders.length;
        const rows = [];
        for (let off = -2; off <= 2; off++) {
          const idx = (a.previewFolderIdx + off + fLen) % fLen;
          const isCur = idx === a.previewFolderIdx;
          const isPlayF = idx === a.playingFolderIdx;
          const fName = a.folders[idx].name.toUpperCase();
          rows.push(`<div class="oe-list-row ${isCur ? 'sel' : ''}"><span style="width:14px;flex-shrink:0;">${isPlayF ? '>' : ' '}</span>${isCur ? renderMarquee(fName) : `<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${fName}</span>`}</div>`);
          if (isPlayF) {
            rows.push(`<div style="font-size:10.5px;padding:0 7px 3px 21px;color:#d61c0e;">${renderMarquee(trk.title.toUpperCase())}</div>`);
          }
        }
        midHtml = `<div class="oe-list"><div class="oe-list-title">${tr('oe_folders')}</div>${rows.join('')}</div>`;
      } else {
        const folder = getBrowsedFolder();
        const tLen = folder.tracks.length;
        const rows = [];
        for (let off = -2; off <= 2; off++) {
          const idx = (a.previewTrackIdx + off + tLen) % tLen;
          const isCur = idx === a.previewTrackIdx;
          const isPlay = (a.browsedFolderIdx === a.playingFolderIdx && idx === a.playingTrackIdx);
          const name = folder.tracks[idx].title.toUpperCase();
          rows.push(`<div class="oe-list-row ${isCur ? 'sel' : ''}"><span style="width:14px;flex-shrink:0;">${isPlay ? '>' : ' '}</span>${isCur ? renderMarquee(name) : `<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${name}</span>`}</div>`);
        }
        const browsing = !(a.browsedFolderIdx === a.playingFolderIdx && a.previewTrackIdx === a.playingTrackIdx);
        midHtml = `<div class="oe-list"><div class="oe-list-title">${browsing ? tr('oe_preview_play') : folder.name.slice(0, 18).toUpperCase()}</div>${rows.join('')}</div>`;
      }
    } else if (ui.screenIdx === 1) {
      midHtml = `<div class="oe-list"><div class="oe-list-title">${tr('hd_gauges').toUpperCase()} (${ui.gaugePage + 1}/3)</div><div class="oe-list-row"><span>${tr('oe_coolant')}</span><span>${vehicle.coolantC} °C</span></div><div class="oe-list-row"><span>${tr('oe_oil')}</span><span>${vehicle.oilC} °C</span></div><div class="oe-list-row"><span>${tr('oe_servo_l')}</span><span>${vehicle.vacuumBar.toFixed(2)} bar</span></div><div class="oe-list-row"><span>${tr('oe_bat')}</span><span>${vehicle.voltageV.toFixed(1)} V</span></div></div>`;
    } else if (ui.screenIdx === 3) {
      midHtml = `<div class="oe-list"><div class="oe-list-title">${tr('oe_timer')} ${ui.perfMode === 0 ? '0-100' : ui.perfMode === 1 ? '80-120' : tr('tab_history')} (${ui.perfMode + 1}/3)</div><div class="oe-mfa-row" style="justify-content:center;margin:16px 0;"><span class="oe-mfa-val" style="font-size:52px;">${(ui.perfElapsedMs / 1000).toFixed(2)}</span><span class="oe-mfa-unit">s</span></div><div class="oe-list-row"><span>${tr('oe_status')}</span><span>${ui.perfState}</span></div></div>`;
    } else {
      const mod = vehicle.dtcModules[ui.dtcModuleIdx];
      midHtml = ui.inDtcSubmenu
        ? `<div class="oe-list"><div class="oe-list-title">${tr('oe_faults')}: ${tr(mod.nameKey)} (${ui.dtcModuleIdx + 1}/5)</div>${mod.codes.length ? mod.codes.map(c => `<div class="oe-list-row sel"><span>${c.code}</span></div><div style="font-size:11px;padding:4px 0;">${tr(c.descKey).toUpperCase()}</div>`).join('') : `<div class="oe-list-row"><span>${tr('no_faults')}</span><span>OK</span></div>`}</div>`
        : `<div class="oe-list"><div class="oe-list-title">${tr('hd_diag').toUpperCase()} (${ui.diagPage + 1}/5)</div><div class="oe-list-row"><span>${tr('oe_boost')}</span><span>${vehicle.boostBar.toFixed(2)} bar</span></div><div class="oe-list-row"><span>${tr('oe_timing')}</span><span>${vehicle.synchroDeg.toFixed(1)}°</span></div><div class="oe-list-row"><span>${tr('oe_inj')}</span><span>${vehicle.injCorr[0].toFixed(2)}/${vehicle.injCorr[1].toFixed(2)}</span></div><div class="oe-list-row ${ui.diagPage === 4 ? 'sel' : ''}"><span>${tr('oe_faults')}</span><span>[RESET]</span></div></div>`;
    }

    const botHtml = `
      <div class="oe-temp-row">
        <div class="oe-temp-val">${isIce ? vagIcon('snow', 28, '#ff2414') : ''}<span>${tempSign}${vehicle.extTempC.toFixed(1)}°C</span></div>
      </div>
      <div class="oe-bot-status">
        <span>MFA ${ui.mfaMemory}</span>
        <span>${vehicle.doors.trunk ? vagIcon('trunk', 16, '#ff2414') : ''}${anyDoorOpen() ? ' ' + tr('oe_doors') : 'OK'}</span>
      </div>`;

    return `<div class="oe-shell"><div class="oe-zone-top">${topHtml}</div><div class="oe-zone-mid">${midHtml}</div><div class="oe-zone-bot">${botHtml}</div></div>`;
  }

  // ---------- 7B. RENDERER: OEM+ B5 FL / MODERN DARK / SPORT ----------
  function renderModernTopbar() {
    const isIce = vehicle.extTempC <= 4.0;
    const calSpd = getCalibratedSpeed();
    const overspeed = vehicle.osmLimit > 0 && calSpd > vehicle.osmLimit + 5;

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
        icons.push(`<span class="au-warn-ico" title="${tr('oe_doors')}">${vagIcon('door', 20, 'currentColor')}</span>`);
      }
      if (vehicle.doors.trunk) {
        icons.push(`<span class="au-warn-ico" title="${tr('door_trunk')}">${vagIcon('trunk', 20, 'currentColor')}</span>`);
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

    const opp = vehicle.activeOpp;
    const nextCam = vehicle.pointAlerts.length ? vehicle.pointAlerts[0] : null;
    const secondCam = vehicle.pointAlerts.length > 1 ? vehicle.pointAlerts[1] : null;

    if (nextCam) {
      const progPct = Math.max(0, Math.min(100, ((nextCam.totalDistM - nextCam.remDistM) / Math.max(1, nextCam.totalDistM)) * 100));
      const nextHint = secondCam
        ? ` • ${tr('next_prefix')}: ${secondCam.type === 'REDLIGHT' ? 'RED' : 'CAM'} ${Math.round(secondCam.remDistM)}m`
        : '';

      if (nextCam.type === 'SPEEDCAM') {
        const over = calSpd > nextCam.limitKmh;
        html += `
          <div class="au-road-strip ${over ? 'state-crit' : 'state-warn'}">
            <div class="road-row">
              <div class="road-left">
                ${vagIcon('camera', 22, over ? 'var(--red)' : 'var(--amber)')}
                <div class="road-title-wrap">
                  <span class="road-title">${tr('cam_title')} • ${nextCam.limitKmh}</span>
                  <span class="road-sub">${over ? tr('slow_down') : tr('in_limit')}${nextHint}</span>
                </div>
              </div>
              <div class="road-right"><span class="road-val">${Math.round(nextCam.remDistM)}</span><span class="road-unit">m</span></div>
            </div>
            <div class="road-prog-track"><div class="road-prog-fill" style="width:${progPct.toFixed(1)}%"></div></div>
          </div>`;
      } else {
        html += `
          <div class="au-road-strip state-crit">
            <div class="road-row">
              <div class="road-left">
                ${vagIcon('redlight', 22, '#ffffff')}
                <div class="road-title-wrap">
                  <span class="road-title">${tr('redlight_title')}</span>
                  <span class="road-sub">${tr('redlight_sub')}${nextHint}</span>
                </div>
              </div>
              <div class="road-right"><span class="road-val">${Math.round(nextCam.remDistM)}</span><span class="road-unit">m</span></div>
            </div>
            <div class="road-prog-track"><div class="road-prog-fill" style="width:${progPct.toFixed(1)}%"></div></div>
          </div>`;
      }

      if (opp.active) {
        const avg = opp.elapsedSec > 0.4 ? (opp.traveledM / opp.elapsedSec) * 3.6 : calSpd;
        const overOpp = avg > opp.limitKmh;
        const distOpp = opp.remDistM >= 1000 ? `${(opp.remDistM / 1000).toFixed(1)} km` : `${Math.round(opp.remDistM)} m`;
        html += `
          <div class="au-road-subbar ${overOpp ? 'state-crit' : ''}">
            <span>${tr('opp_short')} ${tr('avg_prefix')} ${Math.round(avg)} / ${opp.limitKmh} km/h</span>
            <span class="sub-meta">${distOpp}</span>
          </div>`;
      }
    } else if (opp.active) {
      const avg = opp.elapsedSec > 0.4 ? (opp.traveledM / opp.elapsedSec) * 3.6 : calSpd;
      const avgRound = Math.round(avg);
      const over = avg > opp.limitKmh;
      const progPct = Math.max(0, Math.min(100, ((opp.totalDistM - opp.remDistM) / Math.max(1, opp.totalDistM)) * 100));
      const distTxt = opp.remDistM >= 1000 ? `${(opp.remDistM / 1000).toFixed(1)} km` : `${Math.round(opp.remDistM)} m`;
      html += `
        <div class="au-road-strip ${over ? 'state-crit' : 'state-ok'}">
          <div class="road-row">
            <div class="road-left">
              ${vagIcon('opp', 22, over ? 'var(--red)' : 'var(--green)')}
              <div class="road-title-wrap">
                <span class="road-title">${tr('opp_short')} • MAX ${opp.limitKmh}</span>
                <span class="road-sub">${tr('opp_to_end')}: ${distTxt}</span>
              </div>
            </div>
            <div class="road-right">
              <span class="road-unit" style="margin-right:3px;">${tr('avg_prefix')}</span><span class="road-val">${avgRound}</span><span class="road-unit">km/h</span>
            </div>
          </div>
          <div class="road-prog-track"><div class="road-prog-fill" style="width:${progPct.toFixed(1)}%"></div></div>
        </div>`;
    } else if (ui.screenIdx === 0) {
      const trk = getPlayingTrack();
      html += `<div class="au-audio-line">${vagIcon('music', 13, 'var(--accent)')}${renderMarquee(trk.title)}</div>`;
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
          <span class="fis-mem-tag"><span class="fis-mem-num ${ui.mfaMemory === 2 ? 'm2' : ''}">${ui.mfaMemory}</span><span>${ui.mfaMemory === 1 ? tr('mfa_trip') : tr('mfa_total')}</span></span>
          <span style="color:var(--dim);">${ui.mfaItemIdx + 1} / ${MFA_ITEMS.length}</span>
        </div>
        <div class="fis-center">
          <div class="fis-label">${tr(item.labelKey)}</div>
          <div class="fis-big-val">${rd.val}</div>
          <div class="fis-big-unit">${rd.unit}</div>
          <div class="fis-ticks">${ticks}</div>
        </div>
        <div class="fis-data-grid">
          <div class="fis-datum ${oilCrit ? 'crit' : oilWarn ? 'warn' : ''}"><span>${tr('lbl_oil')}</span><strong>${vehicle.oilC}<small> °C</small></strong></div>
          <div class="fis-datum ${coolCrit ? 'crit' : coolWarn ? 'warn' : ''}"><span>${tr('lbl_coolant')}</span><strong>${vehicle.coolantC}<small> °C</small></strong></div>
          <div class="fis-datum"><span>${tr('lbl_range')}</span><strong>${vehicle.fuelRangeKm}<small> km</small></strong></div>
          <div class="fis-datum"><span>${tr('lbl_speed')}</span><strong>${calSpd}<small> km/h</small></strong></div>
        </div>
      </div>`;
  }

  function renderModernGauge() {
    const isSport = ui.settings.theme === 'sport';
    const subTabs = renderSubTabs([tr('tab_engine'), tr('tab_turbo'), tr('tab_servo')], ui.gaugePage);

    if (ui.gaugePage === 0) {
      const coolSt = vehicle.coolantC > 108 ? 'crit' : vehicle.coolantC > 96 ? 'warn' : (isSport ? 'sport-ramp' : 'accent');
      const oilSt = vehicle.oilC > 125 ? 'crit' : vehicle.oilC > 112 ? 'warn' : (isSport ? 'sport-ramp' : 'accent');
      const vacSt = isVacuumCritical() ? 'crit' : vehicle.vacuumBar > -0.58 ? 'warn' : 'ok';
      const voltSt = vehicle.voltageV < 12.2 || vehicle.voltageV > 14.9 ? 'warn' : 'accent';

      return `
        <div class="au-head"><span class="au-head-title">${tr('hd_gauges')}</span><span class="au-head-meta ${ui.peakHold ? 'hi' : ''}">${ui.peakHold ? tr('peak_hold') : tr('live')}</span></div>
        ${subTabs}
        <div class="inst-stack">
          <div class="inst-row">
            <div class="inst-row-top"><span class="inst-name">${vagIcon('coolant', 14)} ${tr('coolant_full')}</span><span class="inst-readout ${coolSt === 'crit' ? 'crit' : coolSt === 'warn' ? 'warn' : ''}">${vehicle.coolantC}<small>°C</small></span></div>
            ${renderSegBar((vehicle.coolantC - 45) / 85, coolSt)}
            <div class="inst-sub"><span>45°</span><span>${ui.peakHold ? 'MAX ' + ui.peaks.coolant + '°C' : tr('norm_coolant')}</span><span>130°</span></div>
          </div>
          <div class="inst-row">
            <div class="inst-row-top"><span class="inst-name">${vagIcon('oil', 14)} ${tr('lbl_oil')}</span><span class="inst-readout ${oilSt === 'crit' ? 'crit' : oilSt === 'warn' ? 'warn' : ''}">${vehicle.oilC}<small>°C</small></span></div>
            ${renderSegBar((vehicle.oilC - 40) / 100, oilSt)}
            <div class="inst-sub"><span>40°</span><span>${ui.peakHold ? 'MAX ' + ui.peaks.oil + '°C' : (vehicle.faults.oilLevel ? tr('lvl_low') : tr('lvl_ok'))}</span><span>140°</span></div>
          </div>
          <div class="inst-row">
            <div class="inst-row-top"><span class="inst-name">${vagIcon('brakeSys', 14)} ${tr('servo_full')}</span><span class="inst-readout ${vacSt === 'crit' ? 'crit' : vacSt === 'warn' ? 'warn' : ''}">${vehicle.vacuumBar.toFixed(2)}<small>bar</small></span></div>
            ${renderSegBar(Math.abs(vehicle.vacuumBar), vacSt)}
            <div class="inst-sub"><span>0.0</span><span>${ui.peakHold ? 'MIN ' + ui.peaks.minVac.toFixed(2) : tr('thresh') + ' ' + ui.settings.vacuumThreshold.toFixed(2)}</span><span>-1.0</span></div>
          </div>
          <div class="inst-row">
            <div class="inst-row-top"><span class="inst-name">${vagIcon('battery', 14)} ${tr('battery')}</span><span class="inst-readout ${voltSt === 'warn' ? 'warn' : ''}">${vehicle.voltageV.toFixed(1)}<small>V</small></span></div>
            ${renderSegBar((vehicle.voltageV - 11.0) / 4.2, voltSt)}
            <div class="inst-sub"><span>11.0V</span><span>${ui.peakHold ? 'MIN ' + ui.peaks.minVolt.toFixed(1) + 'V' : tr('charging')}</span><span>15.2V</span></div>
          </div>
        </div>`;
    }

    if (ui.gaugePage === 1) {
      return `
        <div class="au-head"><span class="au-head-title">${tr('hd_gauges')}</span><span class="au-head-meta ${vehicle.klinePausedForVcds || ui.peakHold ? 'hi' : ''}">${vehicle.klinePausedForVcds ? tr('pause_vcds') : (ui.peakHold ? tr('peak_hold') : tr('live'))}</span></div>
        ${subTabs}
        <div class="boost-main">
          <div class="inst-sub"><span>${tr('turbo_boost')}</span><span>N75: ${vehicle.n75Pct}%</span></div>
          <div class="boost-big"><span class="num">${vehicle.klinePausedForVcds ? '---' : vehicle.boostBar.toFixed(2)}</span><span class="unit">BAR</span></div>
          ${renderSegBar(vehicle.klinePausedForVcds ? 0 : (vehicle.boostBar + 0.1) / 1.9, isSport ? 'sport-ramp' : (vehicle.boostBar > 1.45 ? 'warn' : 'accent'))}
          <div class="inst-sub" style="margin-top:5px;"><span>0.0</span><span>${ui.peakHold ? 'PEAK ' + ui.peaks.boost.toFixed(2) + ' BAR' : tr('target') + ' ' + vehicle.boostTargetBar.toFixed(2) + ' BAR'}</span><span>1.8</span></div>
        </div>
        <div class="fis-data-grid" style="border-top:none;padding-top:4px;">
          <div class="fis-datum"><span>${tr('rpm')}</span><strong>${vehicle.rpm}<small> rpm</small></strong></div>
          <div class="fis-datum"><span>${tr('cool_oil')}</span><strong>${vehicle.coolantC}° / ${vehicle.oilC}°</strong></div>
          <div class="fis-datum"><span>${tr('servo_short')}</span><strong>${vehicle.vacuumBar.toFixed(2)}<small> bar</small></strong></div>
          <div class="fis-datum"><span>${tr('battery')}</span><strong>${vehicle.voltageV.toFixed(1)}<small> V</small></strong></div>
        </div>`;
    }

    return `
      <div class="au-head"><span class="au-head-title">${tr('hd_gauges')}</span><span class="au-head-meta ${isVacuumCritical() ? 'hi' : ''}">${isVacuumCritical() ? tr('alarm') : tr('servo_ok')}</span></div>
      ${subTabs}
      <div class="scope-wrap">
        <div class="boost-big" style="margin:0;"><span class="num" style="font-size:40px;color:${isVacuumCritical() ? 'var(--red)' : 'var(--fg)'}">${vehicle.vacuumBar.toFixed(2)}</span><span class="unit">BAR</span></div>
        <canvas class="scope-canvas" id="vacSparkCanvas" width="288" height="150"></canvas>
        <div class="inst-sub"><span>${tr('scale_vac')}</span><span style="color:var(--red);">${tr('thresh')} ${ui.settings.vacuumThreshold.toFixed(2)} BAR</span></div>
      </div>`;
  }

  function renderModernAudio() {
    const a = vehicle.audio;
    const playingTrk = getPlayingTrack();
    const pct = Math.min(100, (a.elapsedSec / playingTrk.totalSec) * 100);
    const t = performance.now() / 180;
    const eqH = [0, 1, 2, 3, 4, 5, 6].map(i => Math.round(4 + (Math.sin(t * (1.1 + i * 0.27) + i * 1.1) * 0.5 + 0.5) * 12));
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

    if (a.view === 'folders') {
      const fLen = a.folders.length;
      const listRows = [];
      for (let off = -2; off <= 2; off++) {
        const idx = (a.previewFolderIdx + off + fLen) % fLen;
        const isCursor = idx === a.previewFolderIdx;
        const isPlayingFolder = idx === a.playingFolderIdx;
        const fName = a.folders[idx].name;
        const cls = `audio-row${isPlayingFolder ? ' playing' : ''}${isCursor ? ' cursor' : ''}${isCursor && !isPlayingFolder ? ' pending' : ''}`;
        const marker = isPlayingFolder ? vagIcon('music', 13, 'var(--accent)') : vagIcon('folder', 13, isCursor ? '#ffffff' : 'var(--dim)');
        const titleHtml = isCursor
          ? renderMarquee(fName)
          : `<div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(fName)}</div>`;
        const subHtml = isPlayingFolder
          ? `<div class="audio-row-sub">${renderMarquee(playingTrk.title)}</div>`
          : '';
        listRows.push(`<div class="${cls}"><span class="audio-row-marker">${marker}</span><div class="audio-row-body">${titleHtml}${subHtml}</div></div>`);
      }

      return `
        <div class="audio-view">
          <div class="au-head" style="margin-bottom:8px;">
            <span class="au-head-title audio-head-folder">${vagIcon('folder', 13, 'var(--accent)')}<span>${tr('hd_folders')}</span></span>
            <div class="audio-eq">${eqH.map(h => `<span style="height:${h}px"></span>`).join('')}</div>
          </div>

          <div class="audio-top-prog">
            <div class="audio-prog-track"><div class="audio-prog-fill" style="width:${pct}%"></div></div>
            <div class="audio-time-row">
              <span>${formatMMSS(a.elapsedSec)}</span>
              <span class="audio-browse-hint">${tr('reset_open')}</span>
            </div>
          </div>

          <div class="audio-playlist">${listRows.join('')}</div>
        </div>`;
    }

    // Widok utworów wewnątrz otwartego folderu
    const folder = getBrowsedFolder();
    const tLen = folder.tracks.length;
    const browsing = !(a.browsedFolderIdx === a.playingFolderIdx && a.previewTrackIdx === a.playingTrackIdx);
    const listRows = [];
    for (let off = -3; off <= 3; off++) {
      const idx = (a.previewTrackIdx + off + tLen) % tLen;
      const isCursor = idx === a.previewTrackIdx;
      const isPlaying = (a.browsedFolderIdx === a.playingFolderIdx && idx === a.playingTrackIdx);
      const itemTitle = folder.tracks[idx].title;
      const cls = `audio-row${isPlaying ? ' playing' : ''}${isCursor ? ' cursor' : ''}${isCursor && !isPlaying ? ' pending' : ''}`;
      const marker = isPlaying ? vagIcon('music', 12, 'var(--accent)') : (isCursor ? '>' : '');
      const titleHtml = isCursor
        ? renderMarquee(itemTitle)
        : `<div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${esc(itemTitle)}</div>`;
      listRows.push(`<div class="${cls}"><span class="audio-row-marker">${marker}</span>${titleHtml}</div>`);
    }

    return `
      <div class="audio-view">
        <div class="au-head" style="margin-bottom:8px;">
          <div class="au-head-title audio-head-folder">${vagIcon('folder', 13, 'var(--accent)')}${renderMarquee(folder.name)}</div>
          <div class="audio-eq">${eqH.map(h => `<span style="height:${h}px"></span>`).join('')}</div>
        </div>

        <div class="audio-top-prog">
          <div class="audio-prog-track"><div class="audio-prog-fill" style="width:${pct}%"></div></div>
          <div class="audio-time-row">
            <span>${formatMMSS(a.elapsedSec)}</span>
            <span class="${browsing ? 'audio-browse-hint' : ''}">${browsing ? tr('reset_play') : formatMMSS(playingTrk.totalSec)}</span>
          </div>
        </div>

        <div class="audio-playlist">${listRows.join('')}</div>
      </div>`;
  }

  function renderModernPerf() {
    const calSpd = getCalibratedSpeed();
    const titles = ['0–100 km/h', '80–120 km/h', tr('tab_history')];
    const subTabs = renderSubTabs(['0–100', '80–120', tr('tab_history')], ui.perfMode);

    if (ui.perfMode === 2) {
      return `
        <div class="perf-view">
          <div class="au-head"><span class="au-head-title">MFA++RACE</span><span class="au-head-meta"></span></div>
          ${subTabs}
          <div class="kv-table" style="flex:1;">${ui.perfHistory.map((r, i) => `<div class="kv-row"><span>#${i + 1} • ${r.mode} km/h (${r.date})</span><strong>${r.time.toFixed(2)} s</strong></div>`).join('')}</div>
          <div class="inst-sub"><span>${tr('saved_runs')}</span><span>${tr('reset_clear')}</span></div>
        </div>`;
    }
    const best = ui.perfMode === 0 ? ui.perfBest0100 : ui.perfBest80120;
    let stText = tr('race_arm');
    if (ui.perfState === 'ARMED') stText = ui.perfMode === 0 ? (calSpd > 2 ? tr('race_stop0') : tr('race_ready_go')) : (calSpd > 78 ? tr('race_slow78') : tr('race_ready_80'));
    else if (ui.perfState === 'RUNNING') stText = tr('race_running');
    else if (ui.perfState === 'DONE') stText = tr('race_done');
    return `
      <div class="perf-view">
        <div class="au-head"><span class="au-head-title">MFA++RACE</span><span class="au-head-meta"></span></div>
        ${subTabs}
        <div class="perf-hero"><div class="perf-status ${ui.perfState.toLowerCase()}">${stText}</div><div class="perf-digits">${(ui.perfElapsedMs / 1000).toFixed(2)}<small> s</small></div></div>
        <div class="kv-table">
          <div class="kv-row"><span>${tr('lbl_speed')}</span><strong>${calSpd} km/h</strong></div>
          <div class="kv-row"><span>${tr('best_time')} (${titles[ui.perfMode]})</span><strong>${best.toFixed(2)} s</strong></div>
          <div class="kv-row"><span>${tr('rpm_boost')}</span><strong>${vehicle.rpm} / ${vehicle.boostBar.toFixed(2)} bar</strong></div>
        </div>
      </div>`;
  }

  function renderModernDiag() {
    const diagMeta = vehicle.klinePausedForVcds ? tr('pause_vcds') : tr('active');

    if (ui.inDtcSubmenu) {
      const mod = vehicle.dtcModules[ui.dtcModuleIdx];
      const modTabs = renderSubTabs(
        vehicle.dtcModules.map(m => tr(m.shortKey)),
        ui.dtcModuleIdx,
        vehicle.dtcModules.map(m => m.codes.length > 0)
      );
      return `
        <div class="au-head"><span class="au-head-title">${tr('faults_hd')} • ${tr(mod.nameKey)}</span><span class="au-head-meta">${mod.codes.length ? mod.codes.length + ' ' + tr('faults_short') : 'OK'}</span></div>
        ${modTabs}
        <div class="dtc-list">${mod.codes.length ? mod.codes.map(c => `<div class="dtc-entry"><strong>${c.code}</strong>${tr(c.descKey)}</div>`).join('') : `<div class="dtc-entry ok"><strong>${tr('no_faults')}</strong>${tr('no_faults_desc', { m: tr(mod.nameKey) })}</div>`}</div>
        <div class="inst-sub"><span>${tr('hold_clear')}</span><span>${tr('up_back')}</span></div>`;
    }

    const totalDtc = vehicle.dtcModules.reduce((acc, m) => acc + m.codes.length, 0);
    const subTabs = renderSubTabs([tr('tab_turbo'), tr('tab_inj'), tr('tab_timing'), tr('tab_intake'), tr('tab_faults')], ui.diagPage, [false, false, false, false, totalDtc > 0]);

    if (ui.diagPage === 0) {
      return `
        <div class="au-head"><span class="au-head-title">${tr('hd_diag')}</span><span class="au-head-meta ${vehicle.klinePausedForVcds ? 'hi' : ''}">${diagMeta}</span></div>
        ${subTabs}
        <div class="kv-table" style="flex:1;">
          <div class="kv-row"><span>${tr('boost_req')}</span><strong>${Math.round((vehicle.boostTargetBar + 1.0) * 1000)} mbar</strong></div>
          <div class="kv-row"><span>${tr('boost_act')}</span><strong>${Math.round((vehicle.boostBar + 1.0) * 1000)} mbar</strong></div>
          <div class="kv-row"><span>${tr('n75_valve')}</span><strong>${vehicle.n75Pct} %</strong></div>
          <div class="kv-row"><span>${tr('eng_rpm')}</span><strong>${vehicle.rpm} rpm</strong></div>
        </div>
        ${renderSegBar(vehicle.n75Pct / 100, 'accent')}`;
    }
    if (ui.diagPage === 1) {
      return `
        <div class="au-head"><span class="au-head-title">${tr('hd_diag')}</span><span class="au-head-meta ${vehicle.klinePausedForVcds ? 'hi' : ''}">${diagMeta}</span></div>
        ${subTabs}
        <div class="inst-sub" style="margin-bottom:8px;"><span>${tr('inj_corr')}</span><span>BIP</span></div>
        <div class="inj-grid" style="flex:1;">
          ${vehicle.injCorr.map((val, i) => {
            const pct = Math.min(48, (Math.abs(val) / 2.8) * 50);
            const left = val >= 0 ? 50 : 50 - pct;
            const col = Math.abs(val) > 1.5 ? 'var(--red)' : Math.abs(val) > 0.8 ? 'var(--amber)' : 'var(--green)';
            return `<div class="inj-line"><span>CYL ${i + 1}</span><div class="inj-track"><div class="inj-zero"></div><div class="inj-bar" style="left:${left}%;width:${pct}%;background:${col};"></div></div><span style="text-align:right;">${val >= 0 ? '+' : ''}${val.toFixed(2)}</span><span style="text-align:right;color:var(--dim);">${vehicle.injBip[i]}</span></div>`;
          }).join('')}
        </div>
        <div class="inst-sub"><span>${tr('injectors')}</span><span style="color:var(--green);">${tr('in_norm')}</span></div>`;
    }
    if (ui.diagPage === 2) {
      const ok = Math.abs(vehicle.synchroDeg) <= 1.0;
      return `
        <div class="au-head"><span class="au-head-title">${tr('hd_diag')}</span><span class="au-head-meta ${vehicle.klinePausedForVcds ? 'hi' : ''}">${diagMeta}</span></div>
        ${subTabs}
        <div class="fis-center" style="flex:1;"><div class="fis-label">${tr('timing_lbl')}</div><div class="fis-big-val" style="font-size:56px;color:${ok ? 'var(--green)' : 'var(--amber)'}">${vehicle.synchroDeg >= 0 ? '+' : ''}${vehicle.synchroDeg.toFixed(1)}°</div><div class="fis-big-unit">${tr('timing_norm')}</div></div>`;
    }
    if (ui.diagPage === 3) {
      return `
        <div class="au-head"><span class="au-head-title">${tr('hd_diag')}</span><span class="au-head-meta ${vehicle.klinePausedForVcds ? 'hi' : ''}">${diagMeta}</span></div>
        ${subTabs}
        <div class="kv-table" style="flex:1;">
          <div class="kv-row"><span>${tr('maf_req')}</span><strong>${vehicle.mafSpec} mg/str</strong></div>
          <div class="kv-row"><span>${tr('maf_act')}</span><strong>${vehicle.mafAct} mg/str</strong></div>
          <div class="kv-row"><span>${tr('egr_valve')}</span><strong>${vehicle.egrPct} %</strong></div>
          <div class="kv-row"><span>${tr('fuel_iat')}</span><strong>${vehicle.fuelTempC}° / ${vehicle.iatTempC}°C</strong></div>
        </div>`;
    }
    return `
      <div class="au-head"><span class="au-head-title">${tr('hd_diag')}</span><span class="au-head-meta ${totalDtc ? 'hi' : ''}">${totalDtc ? totalDtc + ' ' + tr('faults_short') : 'OK'}</span></div>
      ${subTabs}
      <div class="fis-center" style="flex:1;gap:10px;text-align:center;">
        ${vagIcon('diag', 42, 'var(--accent)')}
        <div style="font-size:15px;font-weight:700;">${tr('dtc_title')}</div>
        <div style="font-size:11.5px;color:var(--dim);">${tr('dtc_mods_line')}</div>
        <div style="font-family:var(--font-mono);font-size:13px;font-weight:700;color:${totalDtc ? 'var(--amber)' : 'var(--green)'};">${tr('dtc_stored')}: ${totalDtc}</div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--dim);margin-top:6px;">${tr('press_reset_open')}</div>
      </div>`;
  }

  function renderModernSettings() {
    if (ui.inOtaView) {
      return `
        <div class="au-head"><span class="au-head-title">${tr('wifi_title')}</span><span class="au-head-meta hi">${tr('active')}</span></div>
        <div class="fis-center" style="flex:1;gap:10px;text-align:center;">
          ${vagIcon('wifi', 44, 'var(--accent)')}
          <div style="font-family:var(--font-mono);font-size:15px;font-weight:700;">${tr('wifi_net')}: OpenMFA_B5FL</div>
          <div style="font-family:var(--font-mono);font-size:14px;color:var(--accent);">http://192.168.4.1</div>
          <div style="font-size:11.5px;color:var(--dim);line-height:1.4;">${tr('wifi_desc')}</div>
          <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--amber);margin-top:10px;">${tr('wifi_exit')}</div>
        </div>`;
    }
    const themeNames = { 'oem-plus': 'OEM+ B5 FL', 'oe-fallback': 'OE FALLBACK', 'modern-dark': 'MODERN DARK', 'sport': 'SPORT' };
    const rows = [
      [tr('set_theme'), themeNames[ui.settings.theme]],
      [tr('set_lang'), tr('val_lang')],
      [tr('set_body'), ui.settings.bodyType === 'variant' ? 'VARIANT' : 'SEDAN'],
      [tr('set_bright'), ui.settings.brightnessMode === 'AUTO' ? tr('val_auto') : `${tr('val_manual')} ${ui.settings.brightnessManualPct}%`],
      [tr('set_colortemp'), `<i class="color-swatch"></i>${getColorTempLabel()}`],
      [tr('set_servo'), `${ui.settings.vacuumThreshold.toFixed(2)} bar`],
      [tr('set_calib'), `${ui.settings.speedCalibPct >= 0 ? '+' : ''}${ui.settings.speedCalibPct}%`],
      [tr('set_diag'), ui.settings.klineMode === 'AUTO' ? tr('val_auto') : tr('pause_vcds')],
      [tr('set_wifi'), tr('val_run')],
    ];
    return `
      <div class="au-head"><span class="au-head-title">${tr('hd_settings')}</span><span class="au-head-meta ${ui.settingsEditing ? 'hi' : ''}">${ui.settingsEditing ? tr('editing') : tr('reset_change')}</span></div>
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
        <span class="ov-tag">${isOe ? 'STOP' : tr('ov_crit')}</span>
        ${vagIcon(ov.data.icon, 78, '#e5202e')}
        <div>
          <div class="ov-title" style="color:${isOe ? '#ff2414' : '#ffffff'};">${isOe ? ov.data.oeTitle : ov.data.title}</div>
          <div class="ov-desc" style="color:${isOe ? '#d61c0e' : '#a6b0c2'};">${ov.data.desc}</div>
        </div>
        <div class="ov-foot">${tr('ov_mute15')}</div>`;
    } else if (ov.kind === 'warning') {
      cls = 'lcd-overlay type-warning';
      html = `
        <span class="ov-tag">${tr('ov_warn')}</span>
        ${vagIcon(ov.data.icon, 78, '#f0a018')}
        <div>
          <div class="ov-title" style="color:${isOe ? '#ff9d00' : '#ffffff'};">${ov.data.title}</div>
          <div class="ov-desc" style="color:${isOe ? '#d98a16' : '#a6b0c2'};">${ov.data.desc}</div>
        </div>
        <div class="ov-foot">${tr('ov_close')}</div>`;
    } else if (ov.kind === 'doors') {
      const openNames = [];
      if (vehicle.doors.hood) openNames.push(tr('door_hood'));
      if (vehicle.doors.fl) openNames.push(tr('door_fl'));
      if (vehicle.doors.fr) openNames.push(tr('door_fr'));
      if (vehicle.doors.rl) openNames.push(tr('door_rl'));
      if (vehicle.doors.rr) openNames.push(tr('door_rr'));
      if (vehicle.doors.trunk) openNames.push(tr('door_trunk'));
      cls = 'lcd-overlay type-doors';
      html = `
        <span class="ov-tag">${tr('ov_open')}: ${openNames.join(' / ')}</span>
        ${renderCar2DSvg(isOe)}
        <div style="font-family:var(--font-mono);font-size:11px;color:${isOe ? '#ff2414' : '#8a94a6'};">PASSAT B5 FL ${ui.settings.bodyType === 'variant' ? 'VARIANT' : 'SEDAN'}</div>
        <div class="ov-foot">${tr('ov_hide')}</div>`;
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
      vehicle.audio.view === 'folders'
        ? `<span><strong>UP/DOWN</strong>: Podgląd 14 folderów</span><span><strong>RESET</strong>: Otwórz folder</span><span><strong>RESET 0.9s</strong>: Skocz na grający</span><span><strong>UP/DOWN 0.45s</strong>: Wyjdź</span>`
        : `<span><strong>UP/DOWN</strong>: Podgląd utworów (bez przerywania)</span><span><strong>RESET</strong>: Odtwórz wybrany</span><span><strong>RESET 0.9s</strong>: Folder w górę (lista folderów)</span><span><strong>UP/DOWN 0.45s</strong>: Wyjdź</span>`,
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
      el.lcdPowerCurtain.innerHTML = `<div class="boot-brand">OPENMFA++</div><div class="boot-sub">PASSAT B5 FL</div>`;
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
    document.querySelectorAll('.preset-btn[data-scenario]').forEach(btn => btn.addEventListener('click', () => applyScenario(btn.dataset.scenario)));
    document.querySelectorAll('.preset-btn[data-road]').forEach(btn => btn.addEventListener('click', () => triggerRoadAlert(btn.dataset.road)));
    window.addEventListener('resize', fitCockpitScale);
  }

  function triggerRoadAlert(kind) {
    const opp = vehicle.activeOpp;
    if (kind === 'clear') {
      opp.active = false;
      vehicle.pointAlerts = [];
      showGestureToast('OSM_ALERT -> CLEAR_ALL');
    } else if (kind === 'speedcam') {
      vehicle.pointAlerts = vehicle.pointAlerts.filter(a => a.type !== 'SPEEDCAM');
      vehicle.pointAlerts.push({ type: 'SPEEDCAM', limitKmh: 50, totalDistM: 500, remDistM: 500 });
      vehicle.pointAlerts.sort((a, b) => a.remDistM - b.remDistM);
      if (!opp.active) vehicle.osmLimit = 50;
      if (vehicle.speedKmh < 20) { vehicle.speedKmh = 62; vehicle.rpm = 1950; }
      showGestureToast('OSM -> +FOTORADAR 50 (500m)');
    } else if (kind === 'redlight') {
      vehicle.pointAlerts = vehicle.pointAlerts.filter(a => a.type !== 'REDLIGHT');
      vehicle.pointAlerts.push({ type: 'REDLIGHT', limitKmh: 50, totalDistM: 280, remDistM: 280 });
      vehicle.pointAlerts.sort((a, b) => a.remDistM - b.remDistM);
      if (vehicle.speedKmh < 15) { vehicle.speedKmh = 54; vehicle.rpm = 1800; }
      showGestureToast('OSM -> +RED LIGHT (280m)');
    } else if (kind === 'opp') {
      opp.active = true; opp.limitKmh = 120; opp.totalDistM = 4000; opp.remDistM = 4000;
      opp.traveledM = 0; opp.elapsedSec = 0;
      vehicle.osmLimit = 120;
      if (vehicle.speedKmh < 60) { vehicle.speedKmh = 118; vehicle.rpm = 2350; }
      showGestureToast('OSM -> +OPP 120 KM/H (4.0 km)');
    } else if (kind === 'combo') {
      opp.active = true; opp.limitKmh = 90; opp.totalDistM = 3500; opp.remDistM = 3500;
      opp.traveledM = 0; opp.elapsedSec = 0;
      vehicle.pointAlerts = [
        { type: 'REDLIGHT', limitKmh: 70, totalDistM: 240, remDistM: 240 },
        { type: 'SPEEDCAM', limitKmh: 70, totalDistM: 520, remDistM: 520 },
      ];
      vehicle.osmLimit = 70;
      vehicle.speedKmh = 84; vehicle.rpm = 2050;
      showGestureToast('OSM -> COMBO: OPP + RED LIGHT + FOTORADAR');
    }
    syncSlidersFromVehicle();
    render();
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

    const a = vehicle.audio;
    const playingTrk = getPlayingTrack();
    a.elapsedSec += 0.2;
    if (a.elapsedSec >= playingTrk.totalSec) {
      a.elapsedSec = 0;
      const playFolder = a.folders[a.playingFolderIdx];
      const wasSynced = (a.browsedFolderIdx === a.playingFolderIdx && a.previewTrackIdx === a.playingTrackIdx);
      a.playingTrackIdx = (a.playingTrackIdx + 1) % playFolder.tracks.length;
      if (wasSynced) a.previewTrackIdx = a.playingTrackIdx;
    }

    if (vehicle.speedKmh > 0) {
      const dKm = (vehicle.speedKmh / 3600) * 0.2;
      vehicle.odoKm += dKm;
      vehicle.mfa1.distKm += dKm;
      vehicle.mfa2.distKm += dKm;
    }

    // Aktualizacja dystansu i średniej prędkości na obu niezależnych kanałach (ActiveOPP + pointAlerts[])
    const calSpd = getCalibratedSpeed();
    const stepM = (calSpd / 3.6) * 0.2;

    if (vehicle.activeOpp.active) {
      vehicle.activeOpp.traveledM += stepM;
      vehicle.activeOpp.elapsedSec += 0.2;
      vehicle.activeOpp.remDistM = Math.max(0, vehicle.activeOpp.remDistM - stepM);
      if (vehicle.activeOpp.remDistM <= 0) {
        vehicle.activeOpp.active = false;
        showGestureToast('OSM -> KONIEC ODCINKA OPP');
      }
    }

    if (vehicle.pointAlerts.length > 0) {
      vehicle.pointAlerts.forEach(a => { a.remDistM = Math.max(0, a.remDistM - stepM); });
      vehicle.pointAlerts = vehicle.pointAlerts.filter(a => a.remDistM > 0);
      vehicle.pointAlerts.sort((a, b) => a.remDistM - b.remDistM);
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
