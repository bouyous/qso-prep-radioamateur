(function () {
  "use strict";

  window.RadioApp = window.RadioApp || {};

  // ============================================================
  // LABORATOIRES VISUELS INTERACTIFS (DOUBLE CODAGE DE PAIVIO)
  // 1. Simulateur ROS / Ondes Stationnaires
  // 2. Simulateur Ionosphère Jour / Nuit & Bandes HF/VHF
  // 3. Explorateur Visuel du Spectre ARCEP France
  // ============================================================
  const labState = {
    swrZl: 50,
    swrPower: 100,
    ionoNight: false,
    ionoSfi: 140,
    ionoBand: "20m",
    specBandIdx: 4 // 20 m par défaut
  };

  const IONO_BANDS = {
    "80m": { label: "80 m (3,5 MHz)", freq: 3.6, color: "#f59e0b" },
    "40m": { label: "40 m (7 MHz)",   freq: 7.1, color: "#10b981" },
    "20m": { label: "20 m (14 MHz)",  freq: 14.2, color: "#06b6d4" },
    "10m": { label: "10 m (28 MHz)",  freq: 28.5, color: "#8b5cf6" },
    "2m":  { label: "2 m (144 MHz)",  freq: 145.0, color: "#ef4444" }
  };

  const SPEC_BANDS = [
    { name: "160 m", fMHz: 1.85,  range: "1,810–1,850 MHz",   power: "500 W PCSE", status: "Primaire",   color: "#f59e0b", note: "Bande nocturne (couche D absorbante le jour). Dipôle très long !" },
    { name: "80 m",  fMHz: 3.65,  range: "3,500–3,800 MHz",   power: "500 W PCSE", status: "Primaire",   color: "#f97316", note: "QSO régionaux France/Europe en soirée et nuit (NVIS)." },
    { name: "60 m",  fMHz: 5.36,  range: "5,3515–5,3665 MHz", power: "15 W PIRE",  status: "Secondaire", color: "#ef4444", note: "Piège examen ! Puissance limitée à 15 W PIRE (et non PCSE)." },
    { name: "40 m",  fMHz: 7.1,   range: "7,000–7,200 MHz",   power: "500 W PCSE", status: "Primaire",   color: "#10b981", note: "Reine du trafic Europe jour/nuit, très populaire en BLU (LSB)." },
    { name: "20 m",  fMHz: 14.2,  range: "14,000–14,350 MHz", power: "500 W PCSE", status: "Primaire",   color: "#06b6d4", note: "Bande reine du DX mondial en journée (BLU USB)." },
    { name: "15 m",  fMHz: 21.2,  range: "21,000–21,450 MHz", power: "500 W PCSE", status: "Primaire",   color: "#38bdf8", note: "Excellente bande DX dès que le flux solaire monte." },
    { name: "10 m",  fMHz: 28.5,  range: "28,000–29,700 MHz", power: "250 W PCSE", status: "Primaire",   color: "#8b5cf6", note: "Attention examen : seuil 250 W PCSE (et non 500 W) !" },
    { name: "6 m",   fMHz: 50.2,  range: "50,000–52,000 MHz", power: "120 W PCSE", status: "Primaire",   color: "#a855f7", note: "« Bande magique » VHF : ouvertures E-sporadique en été." },
    { name: "2 m",   fMHz: 145.0, range: "144–146 MHz",       power: "120 W PCSE", status: "Primaire",   color: "#ec4899", note: "VHF locale, relais FM (shift −600 kHz), satellites et ISS." },
    { name: "70 cm", fMHz: 435.0, range: "430–440 MHz",       power: "120 W PCSE", status: "Secondaire", color: "#f43f5e", note: "UHF : relais FM (shift −1,6 MHz), DMR, satellites." }
  ];

  // ------------------------------------------------------------
  // 1. RENDER SIMULATEUR ROS / ONDES STATIONNAIRES
  // ------------------------------------------------------------
  function buildSwrSvg(zl, pIn) {
    const z0 = 50;
    const gamma = Math.abs((zl - z0) / (zl + z0));
    const swr = gamma >= 0.999 ? 99 : (1 + gamma) / (1 - gamma);
    const pRef = pIn * gamma * gamma;
    const pRad = pIn - pRef;
    const returnLoss = gamma < 0.001 ? "∞ dB" : (-20 * Math.log10(gamma)).toFixed(1) + " dB";

    // Générer la courbe d'enveloppe d'onde stationnaire sur le coaxial (3 demi-ondes)
    const W = 540, H = 136, midY = 72;
    let ptsTop = [];
    let ptsBot = [];
    let ptsWave = [];
    for (let x = 20; x <= 520; x += 4) {
      const t = (x - 20) / 500;
      const env = 18 + 20 * gamma * Math.abs(Math.cos(t * Math.PI * 3));
      const yWave = midY - Math.sin(t * Math.PI * 6) * env;
      ptsTop.push(`${x},${(midY - env).toFixed(1)}`);
      ptsBot.push(`${x},${(midY + env).toFixed(1)}`);
      ptsWave.push(`${x},${yWave.toFixed(1)}`);
    }

    let statusColor = "#10b981";
    let statusText = "Adaptation idéale — Toute la puissance rayonne dans l'antenne !";
    if (swr > 3.0) {
      statusColor = "#ef4444";
      statusText = "⚠️ ROS critique (> 3:1) — Risque de protection / surchauffe du PA de l'émetteur !";
    } else if (swr > 2.0) {
      statusColor = "#f59e0b";
      statusText = "ROS élevé (2 à 3) — Boîte d'accord (ATU) ou réglage d'antenne recommandé.";
    } else if (swr > 1.5) {
      statusColor = "#06b6d4";
      statusText = "ROS correct (< 2:1) — Pertes négligeables (< 11 % réfléchi).";
    }

    // Angle de l'aiguille du ROS-mètre (-65° à +65°)
    const normSwr = Math.min(1, (swr - 1) / 4);
    const angleDeg = -60 + normSwr * 120;

    return {
      swr, gamma, pRef, pRad, returnLoss, statusColor, statusText,
      svg: `
        <svg viewBox="0 0 540 165" width="100%" style="max-width:540px;display:block;margin:0 auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="16" width="500" height="98" rx="10" fill="rgba(15,23,42,0.55)" stroke="rgba(148,163,184,0.22)"/>
          <line x1="20" y1="${midY}" x2="520" y2="${midY}" stroke="rgba(148,163,184,0.25)" stroke-dasharray="4 4"/>
          <polyline points="${ptsTop.join(" ")}" stroke="${statusColor}" stroke-width="1.8" stroke-dasharray="5 3" opacity="0.8"/>
          <polyline points="${ptsBot.join(" ")}" stroke="${statusColor}" stroke-width="1.8" stroke-dasharray="5 3" opacity="0.8"/>
          <polyline points="${ptsWave.join(" ")}" stroke="#06b6d4" stroke-width="2.4" fill="none"/>
          <text x="28" y="32" fill="#94a3b8" font-size="10.5" font-weight="700">TX (${pIn} W · 50 Ω)</text>
          <text x="512" y="32" fill="${statusColor}" font-size="10.5" font-weight="700" text-anchor="end">Antenne Z = ${zl} Ω</text>
          <text x="270" y="136" fill="${statusColor}" font-size="13" font-weight="800" text-anchor="middle" font-family="monospace">
            ROS = ${swr.toFixed(2)} : 1 &nbsp;|&nbsp; |Γ| = ${gamma.toFixed(2)} &nbsp;|&nbsp; Réfléchi = ${pRef.toFixed(1)} W (${Math.round((pRef / pIn) * 100)} %)
          </text>
          <text x="270" y="155" fill="#94a3b8" font-size="10.5" text-anchor="middle">
            Puissance rayonnée : ${pRad.toFixed(1)} W &nbsp;·&nbsp; Return Loss : ${returnLoss} &nbsp;·&nbsp; Formule : ROS = max(Z/50, 50/Z)
          </text>
        </svg>
      `,
      gauge: `
        <svg viewBox="0 0 180 96" width="160" style="display:block;margin:0 auto" fill="none">
          <path d="M 20 84 A 70 70 0 0 1 160 84" stroke="rgba(148,163,184,0.25)" stroke-width="10" stroke-linecap="round"/>
          <path d="M 20 84 A 70 70 0 0 1 76 16" stroke="#10b981" stroke-width="10" stroke-linecap="round"/>
          <path d="M 76 16 A 70 70 0 0 1 118 22" stroke="#f59e0b" stroke-width="10"/>
          <path d="M 118 22 A 70 70 0 0 1 160 84" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
          <g transform="translate(90,84) rotate(${angleDeg.toFixed(1)})">
            <line x1="0" y1="0" x2="0" y2="-56" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="6" fill="${statusColor}"/>
          </g>
          <text x="22" y="95" fill="#10b981" font-size="9" font-weight="700">1:1</text>
          <text x="90" y="12" fill="#f59e0b" font-size="9" font-weight="700" text-anchor="middle">2:1</text>
          <text x="158" y="95" fill="#ef4444" font-size="9" font-weight="700" text-anchor="end">5:1+</text>
        </svg>
      `
    };
  }

  // ------------------------------------------------------------
  // 2. RENDER SIMULATEUR IONOSPHÈRE JOUR / NUIT
  // ------------------------------------------------------------
  function buildIonoSvg(night, sfi, bandKey) {
    const band = IONO_BANDS[bandKey] || IONO_BANDS["20m"];
    // Calcul simplifié réaliste de la MUF selon Jour/Nuit et SFI (70 à 240)
    const muf = night
      ? +(7 + (sfi - 70) * 0.045).toFixed(1)
      : +(14 + (sfi - 70) * 0.12).toFixed(1);

    let outcome = "dx"; // "absorbed" | "nvis" | "dx" | "escape"
    let verdict = "";
    let rayPath = "";
    let bounceLabel = "";

    if (band.freq >= 100) {
      outcome = "escape";
      verdict = `En VHF (${band.label}), la fréquence dépasse largement la MUF (${muf} MHz) : l'onde traverse l'ionosphère vers l'espace (portée quasi-optique / relais / satellites).`;
      rayPath = "M 65 162 L 265 10";
      bounceLabel = "Traverse vers l'espace (VHF/UHF)";
    } else if (!night && band.freq <= 4) {
      outcome = "absorbed";
      verdict = `En plein jour, la couche D (60–90 km) absorbe fortement les bandes basses comme le 80 m (${band.freq} MHz) : seules les liaisons locales en onde de sol passent !`;
      rayPath = "M 65 162 L 155 112";
      bounceLabel = "Absorbé par la couche D !";
    } else if (band.freq > muf) {
      outcome = "escape";
      verdict = `Fréquence (${band.freq} MHz) > MUF estimée (${muf} MHz) : l'onde n'est plus réfractée par la couche F et s'échappe dans l'espace. Bande fermée !`;
      rayPath = "M 65 162 L 290 12";
      bounceLabel = `> MUF (${muf} MHz) : Bande fermée`;
    } else if (band.freq <= 7.5) {
      outcome = "nvis";
      verdict = night
        ? `La nuit, la couche D disparaît ! Les bandes 80 m / 40 m rebondissent proprement sur la couche F (~300 km) : ouvertures Europe & DX.`
        : `Le jour, le 40 m (${band.freq} MHz) traverse partiellement la couche D et rebondit sur F1/F2 pour des liaisons France/Europe (NVIS / moyenne distance).`;
      rayPath = night
        ? "M 65 162 Q 190 48 315 162 Q 415 62 510 162"
        : "M 65 162 Q 160 72 255 162 Q 350 72 445 162";
      bounceLabel = night ? "Rebond couche F (Nuit · D absente)" : "Rebond couche F1/F2 (Europe)";
    } else {
      outcome = "dx";
      verdict = `Propagation DX ouverte ! ${band.label} est sous la MUF (${muf} MHz) et proche de la FOT (~${(muf * 0.85).toFixed(1)} MHz) : rebonds multiples sur la couche ${night ? "F" : "F2"} jusqu'à l'autre bout du monde.`;
      rayPath = "M 65 162 Q 210 30 355 162 Q 450 55 520 125";
      bounceLabel = `DX longue distance (FOT ≈ ${(muf * 0.85).toFixed(1)} MHz)`;
    }

    const skyGrad = night ? "#080f1e" : "#0e223d";
    const statusColor = outcome === "dx" || outcome === "nvis" ? "#10b981" : (outcome === "absorbed" ? "#f59e0b" : "#ef4444");

    return {
      muf, outcome, verdict, statusColor,
      svg: `
        <svg viewBox="0 0 540 195" width="100%" style="max-width:540px;display:block;margin:0 auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="540" height="195" rx="12" fill="${skyGrad}"/>
          <!-- Soleil ou Lune -->
          ${night
            ? `<circle cx="495" cy="28" r="12" fill="#e2e8f0" opacity="0.85"/><circle cx="500" cy="25" r="10" fill="${skyGrad}"/>`
            : `<circle cx="495" cy="28" r="14" fill="#f59e0b" opacity="0.9"/>`}
          <!-- Couche F / F2 / F1 -->
          ${night ? `
            <rect x="0" y="34" width="540" height="28" fill="rgba(139,92,246,0.22)"/>
            <text x="12" y="52" fill="#c4b5fd" font-size="10.5" font-weight="700">Couche F unique (~300 km · F1+F2 fusionnées)</text>
          ` : `
            <rect x="0" y="22" width="540" height="22" fill="rgba(139,92,246,0.24)"/>
            <text x="12" y="37" fill="#c4b5fd" font-size="10" font-weight="700">Couche F2 (~300–400 km · DX)</text>
            <rect x="0" y="50" width="540" height="18" fill="rgba(6,182,212,0.18)"/>
            <text x="12" y="63" fill="#67e8f9" font-size="10" font-weight="700">Couche F1 (~200 km)</text>
          `}
          <!-- Couche E -->
          <rect x="0" y="76" width="540" height="16" fill="rgba(16,185,129,0.14)"/>
          <text x="12" y="88" fill="#6ee7b7" font-size="9.5" font-weight="700">Couche E (~110 km${night ? " · faible" : ""})</text>
          <!-- Couche D (Jour uniquement) -->
          ${!night ? `
            <rect x="0" y="102" width="540" height="18" fill="rgba(245,158,11,0.22)"/>
            <text x="12" y="115" fill="#fcd34d" font-size="10" font-weight="700">Couche D (~75 km · ABSORBE les basses fréquences HF le jour !)</text>
          ` : `
            <text x="12" y="114" fill="#64748b" font-size="9.5" font-style="italic">Couche D absente la nuit (recombinaison rapide)</text>
          `}
          <!-- Terre -->
          <path d="M 0 168 Q 270 144 540 168 L 540 195 L 0 195 Z" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
          <!-- Antenne TX -->
          <line x1="65" y1="165" x2="65" y2="148" stroke="#f8fafc" stroke-width="2.2"/>
          <circle cx="65" cy="147" r="3" fill="${band.color}"/>
          <text x="65" y="182" fill="#f8fafc" font-size="10" font-weight="700" text-anchor="middle">TX France</text>
          <!-- Rayon radio -->
          <path d="${rayPath}" stroke="${band.color}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${outcome === "absorbed" ? "6 4" : "none"}"/>
          ${outcome === "absorbed" ? `<text x="162" y="115" fill="#ef4444" font-size="16" font-weight="900">✕</text>` : ""}
          <!-- Badge statut -->
          <rect x="250" y="170" width="275" height="20" rx="6" fill="rgba(15,23,42,0.85)" stroke="${statusColor}" stroke-width="1"/>
          <text x="387" y="184" fill="${statusColor}" font-size="10.5" font-weight="700" text-anchor="middle">${bounceLabel}</text>
        </svg>
      `
    };
  }

  // ------------------------------------------------------------
  // 3. RENDU GLOBAL DE L'ONGLET LABOS VISUELS
  // ------------------------------------------------------------
  function renderLabsView() {
    const swr = buildSwrSvg(labState.swrZl, labState.swrPower);
    const iono = buildIonoSvg(labState.ionoNight, labState.ionoSfi, labState.ionoBand);
    const sb = SPEC_BANDS[labState.specBandIdx] || SPEC_BANDS[4];
    const lam = 300 / sb.fMHz;
    const dip = 142.5 / sb.fMHz;

    return `
      <div class="neuro-tip-inline mb-16">
        <span>🧠 <strong>Double codage (Paivio) :</strong> Manipuler directement les ondes et l'ionosphère crée une intuition visuelle 2× plus durable qu'une formule apprise par cœur.</span>
      </div>

      <!-- LABO 1 : ROS / ONDES STATIONNAIRES -->
      <div class="card mb-16">
        <div class="flex-between mb-12">
          <div>
            <span class="badge badge-tech mb-12">Labo Interactif #1 · Lignes &amp; Antennes</span>
            <h2 style="margin:4px 0 0;font-size:1.18rem;color:var(--text-strong)">🌊 Simulateur ROS / Ondes Stationnaires (Coaxial 50 Ω)</h2>
          </div>
          <div id="lab-swr-gauge">${swr.gauge}</div>
        </div>

        <div id="lab-swr-svg">${swr.svg}</div>
        <div id="lab-swr-verdict" style="margin:10px 0 14px;padding:10px 14px;border-radius:8px;background:var(--bg-input);border-left:4px solid ${swr.statusColor};font-size:0.88rem;color:var(--text)">
          ${swr.statusText}
        </div>

        <div class="grid-2" style="gap:14px">
          <div>
            <label class="field-label" for="lab-swr-zl">Impédance antenne Z<sub>L</sub> : <strong class="mono" id="lab-swr-zl-val" style="color:var(--cyan)">${labState.swrZl} Ω</strong></label>
            <input type="range" id="lab-swr-zl" min="12" max="250" step="1" value="${labState.swrZl}" style="width:100%" />
            <div class="flex-row mt-12">
              <button class="btn btn-sm" data-swr-preset="50">50 Ω (1:1)</button>
              <button class="btn btn-sm" data-swr-preset="75">75 Ω (1,5:1)</button>
              <button class="btn btn-sm" data-swr-preset="100">100 Ω (2:1)</button>
              <button class="btn btn-sm" data-swr-preset="150">150 Ω (3:1)</button>
              <button class="btn btn-sm" data-swr-preset="25">25 Ω (2:1)</button>
            </div>
          </div>
          <div>
            <label class="field-label" for="lab-swr-p">Puissance émetteur TX : <strong class="mono" id="lab-swr-p-val" style="color:var(--amber)">${labState.swrPower} W</strong></label>
            <input type="range" id="lab-swr-p" min="5" max="500" step="5" value="${labState.swrPower}" style="width:100%" />
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:8px">
              Astuce examen ANFR : un ROS de <strong>2:1</strong> réfléchit <strong>11 %</strong> de la puissance ; un ROS de <strong>3:1</strong> en réfléchit <strong>25 %</strong> !
            </div>
          </div>
        </div>
      </div>

      <!-- LABO 2 : PROPAGATION IONOSPHÉRIQUE -->
      <div class="card mb-16">
        <div class="flex-between mb-12">
          <div>
            <span class="badge badge-violet mb-12">Labo Interactif #2 · Propagation</span>
            <h2 style="margin:4px 0 0;font-size:1.18rem;color:var(--text-strong)">🌍 Simulateur Ionosphère (Couches D, E, F1, F2 &amp; MUF)</h2>
          </div>
          <div class="flex-row">
            <button class="btn btn-sm ${!labState.ionoNight ? "btn-amber" : ""}" id="lab-iono-day">☀️ Jour</button>
            <button class="btn btn-sm ${labState.ionoNight ? "btn-primary" : ""}" id="lab-iono-night">🌙 Nuit</button>
          </div>
        </div>

        <div id="lab-iono-svg">${iono.svg}</div>
        <div id="lab-iono-verdict" style="margin:10px 0 14px;padding:10px 14px;border-radius:8px;background:var(--bg-input);border-left:4px solid ${iono.statusColor};font-size:0.88rem;color:var(--text)">
          ${iono.verdict}
        </div>

        <div class="grid-2" style="gap:14px;align-items:center">
          <div>
            <label class="field-label">Bande de fréquence testée</label>
            <div class="flex-row" style="flex-wrap:wrap">
              ${Object.entries(IONO_BANDS).map(([k, b]) => `
                <button class="btn btn-sm ${labState.ionoBand === k ? "btn-primary" : ""}" data-iono-band="${k}">${b.label}</button>
              `).join("")}
            </div>
          </div>
          <div>
            <label class="field-label" for="lab-iono-sfi">Activité solaire (Flux SFI) : <strong class="mono" id="lab-iono-sfi-val" style="color:var(--amber)">${labState.ionoSfi}</strong> · MUF ≈ <strong class="mono" id="lab-iono-muf-val" style="color:var(--cyan)">${iono.muf} MHz</strong></label>
            <input type="range" id="lab-iono-sfi" min="70" max="240" step="5" value="${labState.ionoSfi}" style="width:100%" />
          </div>
        </div>
      </div>

      <!-- LABO 3 : EXPLORATEUR VISUEL DES BANDES ARCEP FRANCE -->
      <div class="card">
        <div class="flex-between mb-12">
          <div>
            <span class="badge badge-reg mb-12">Labo Interactif #3 · Réglementation ARCEP</span>
            <h2 style="margin:4px 0 0;font-size:1.18rem;color:var(--text-strong)">📻 Explorateur Visuel des Bandes France (Puissances &amp; Antennes)</h2>
          </div>
          <span class="badge badge-green">Décision 2012-1241</span>
        </div>

        <div class="spectrum-bar" id="lab-spec-bar">
          ${SPEC_BANDS.map((b, i) => `
            <button class="spectrum-pill ${i === labState.specBandIdx ? "active" : ""}" data-spec-idx="${i}" style="--band-col:${b.color}">
              <strong>${b.name}</strong>
              <span>${b.power.split(" ")[0]}W</span>
            </button>
          `).join("")}
        </div>

        <div class="grid-3 mt-16" id="lab-spec-detail" style="gap:12px">
          <div style="padding:12px;border-radius:10px;background:var(--bg-input);border:1px solid var(--border)">
            <div style="font-size:0.78rem;color:var(--text-muted)">Bande &amp; Statut</div>
            <div style="font-size:1.25rem;font-weight:800;color:${sb.color}">${sb.name} <span class="badge ${sb.status === "Primaire" ? "badge-green" : "badge-reg"}">${sb.status}</span></div>
            <div class="mono" style="font-size:0.84rem;color:var(--text-muted);margin-top:4px">${sb.range}</div>
          </div>
          <div style="padding:12px;border-radius:10px;background:var(--bg-input);border:1px solid var(--border)">
            <div style="font-size:0.78rem;color:var(--text-muted)">Puissance maximale France</div>
            <div class="mono" style="font-size:1.25rem;font-weight:800;color:var(--amber)">${sb.power}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px">HAREC Classe Unique</div>
          </div>
          <div style="padding:12px;border-radius:10px;background:var(--bg-input);border:1px solid var(--border)">
            <div style="font-size:0.78rem;color:var(--text-muted)">Longueur d'onde &amp; Dipôle λ/2</div>
            <div class="mono" style="font-size:1.1rem;font-weight:800;color:var(--cyan)">λ ≈ ${lam >= 1 ? lam.toFixed(2) + " m" : (lam * 100).toFixed(1) + " cm"}</div>
            <div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px">Dipôle : <strong>${dip >= 1 ? dip.toFixed(2) + " m" : (dip * 100).toFixed(1) + " cm"}</strong></div>
          </div>
        </div>
        <div style="margin-top:12px;padding:10px 14px;border-radius:8px;background:var(--bg-input);font-size:0.88rem;color:var(--text)">
          💡 ${sb.note}
        </div>
      </div>
    `;
  }

  function bindLabsEvents(rerenderFn) {
    const updateSwrDom = () => {
      const res = buildSwrSvg(labState.swrZl, labState.swrPower);
      const svgEl = document.querySelector("#lab-swr-svg");
      const gaugeEl = document.querySelector("#lab-swr-gauge");
      const verdEl = document.querySelector("#lab-swr-verdict");
      const zlVal = document.querySelector("#lab-swr-zl-val");
      const pVal = document.querySelector("#lab-swr-p-val");
      if (svgEl) svgEl.innerHTML = res.svg;
      if (gaugeEl) gaugeEl.innerHTML = res.gauge;
      if (verdEl) { verdEl.textContent = res.statusText; verdEl.style.borderLeftColor = res.statusColor; }
      if (zlVal) zlVal.textContent = `${labState.swrZl} Ω`;
      if (pVal) pVal.textContent = `${labState.swrPower} W`;
    };

    const zlInput = document.querySelector("#lab-swr-zl");
    const pInput = document.querySelector("#lab-swr-p");
    zlInput?.addEventListener("input", (e) => { labState.swrZl = Number(e.target.value); updateSwrDom(); });
    pInput?.addEventListener("input", (e) => { labState.swrPower = Number(e.target.value); updateSwrDom(); });
    document.querySelectorAll("[data-swr-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.swrZl = Number(btn.dataset.swrPreset);
        if (zlInput) zlInput.value = labState.swrZl;
        updateSwrDom();
      });
    });

    const updateIonoDom = () => {
      const res = buildIonoSvg(labState.ionoNight, labState.ionoSfi, labState.ionoBand);
      const svgEl = document.querySelector("#lab-iono-svg");
      const verdEl = document.querySelector("#lab-iono-verdict");
      const sfiVal = document.querySelector("#lab-iono-sfi-val");
      const mufVal = document.querySelector("#lab-iono-muf-val");
      if (svgEl) svgEl.innerHTML = res.svg;
      if (verdEl) { verdEl.textContent = res.verdict; verdEl.style.borderLeftColor = res.statusColor; }
      if (sfiVal) sfiVal.textContent = labState.ionoSfi;
      if (mufVal) mufVal.textContent = `${res.muf} MHz`;
    };

    document.querySelector("#lab-iono-day")?.addEventListener("click", () => { labState.ionoNight = false; rerenderFn(); });
    document.querySelector("#lab-iono-night")?.addEventListener("click", () => { labState.ionoNight = true; rerenderFn(); });
    document.querySelectorAll("[data-iono-band]").forEach(btn => {
      btn.addEventListener("click", () => { labState.ionoBand = btn.dataset.ionoBand; rerenderFn(); });
    });
    document.querySelector("#lab-iono-sfi")?.addEventListener("input", (e) => {
      labState.ionoSfi = Number(e.target.value);
      updateIonoDom();
    });

    document.querySelectorAll("[data-spec-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.specBandIdx = Number(btn.dataset.specIdx);
        rerenderFn();
      });
    });
  }

  window.RadioApp.Labs = {
    renderLabsView,
    bindLabsEvents
  };
})();
