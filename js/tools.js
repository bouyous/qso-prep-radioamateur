window.RadioApp = window.RadioApp || {};

// ============================================================
// 1. SCHÉMAS SVG PÉDAGOGIQUES POUR LES COURS
// ============================================================
window.RadioApp.DIAGRAMS = {
  ohm: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 560 170" width="100%" style="max-width:560px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Triangle Loi d'Ohm -->
        <polygon points="105,20 180,145 30,145" stroke="#06b6d4" stroke-width="2.5" fill="rgba(6,182,212,0.08)"/>
        <line x1="65" y1="88" x2="145" y2="88" stroke="#06b6d4" stroke-width="2"/>
        <line x1="105" y1="88" x2="105" y2="145" stroke="#06b6d4" stroke-width="2"/>
        <text x="105" y="70" fill="#f8fafc" font-size="22" font-weight="800" text-anchor="middle" font-family="monospace">U</text>
        <text x="72" y="128" fill="#06b6d4" font-size="20" font-weight="800" text-anchor="middle" font-family="monospace">R</text>
        <text x="138" y="128" fill="#06b6d4" font-size="20" font-weight="800" text-anchor="middle" font-family="monospace">I</text>
        <text x="105" y="164" fill="#94a3b8" font-size="12" text-anchor="middle">U = R × I</text>

        <!-- Triangle Puissance -->
        <polygon points="295,20 370,145 220,145" stroke="#f59e0b" stroke-width="2.5" fill="rgba(245,158,11,0.08)"/>
        <line x1="255" y1="88" x2="335" y2="88" stroke="#f59e0b" stroke-width="2"/>
        <line x1="295" y1="88" x2="295" y2="145" stroke="#f59e0b" stroke-width="2"/>
        <text x="295" y="70" fill="#f8fafc" font-size="22" font-weight="800" text-anchor="middle" font-family="monospace">P</text>
        <text x="262" y="128" fill="#f59e0b" font-size="20" font-weight="800" text-anchor="middle" font-family="monospace">U</text>
        <text x="328" y="128" fill="#f59e0b" font-size="20" font-weight="800" text-anchor="middle" font-family="monospace">I</text>
        <text x="295" y="164" fill="#94a3b8" font-size="12" text-anchor="middle">P = U × I</text>

        <!-- Pont diviseur -->
        <line x1="440" y1="24" x2="440" y2="44" stroke="#94a3b8" stroke-width="2"/>
        <rect x="427" y="44" width="26" height="34" rx="4" stroke="#06b6d4" stroke-width="2" fill="rgba(6,182,212,0.1)"/>
        <text x="415" y="65" fill="#e2e8f0" font-size="12" text-anchor="end" font-family="monospace">R1</text>
        <line x1="440" y1="78" x2="440" y2="96" stroke="#94a3b8" stroke-width="2"/>
        <line x1="440" y1="87" x2="505" y2="87" stroke="#f59e0b" stroke-width="2"/>
        <circle cx="508" cy="87" r="4" fill="#f59e0b"/>
        <text x="518" y="91" fill="#f59e0b" font-size="12" font-family="monospace">Us</text>
        <rect x="427" y="96" width="26" height="34" rx="4" stroke="#06b6d4" stroke-width="2" fill="rgba(6,182,212,0.1)"/>
        <text x="415" y="117" fill="#e2e8f0" font-size="12" text-anchor="end" font-family="monospace">R2</text>
        <line x1="440" y1="130" x2="440" y2="146" stroke="#94a3b8" stroke-width="2"/>
        <line x1="428" y1="146" x2="452" y2="146" stroke="#94a3b8" stroke-width="2.2"/>
        <text x="440" y="18" fill="#e2e8f0" font-size="12" text-anchor="middle" font-family="monospace">+Ue</text>
        <text x="468" y="164" fill="#94a3b8" font-size="11" text-anchor="middle">Us = Ue·R2/(R1+R2)</text>
      </svg>
      <div class="diagram-caption">Triangles mémo Ohm / Puissance et pont diviseur de tension</div>
    </div>`,

  rlc: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 600 180" width="100%" style="max-width:600px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Circuit RLC série -->
        <text x="150" y="22" fill="#06b6d4" font-size="13" font-weight="700" text-anchor="middle">Circuit RLC Série (Z min à f0)</text>
        <line x1="25" y1="70" x2="60" y2="70" stroke="#94a3b8" stroke-width="2"/>
        <rect x="60" y="58" width="44" height="24" rx="4" stroke="#e2e8f0" stroke-width="2" fill="rgba(255,255,255,0.05)"/>
        <text x="82" y="74" fill="#e2e8f0" font-size="12" text-anchor="middle" font-family="monospace">R</text>
        <line x1="104" y1="70" x2="128" y2="70" stroke="#94a3b8" stroke-width="2"/>
        <path d="M128 70 Q135 50 142 70 Q149 50 156 70 Q163 50 170 70 Q177 50 184 70" stroke="#f59e0b" stroke-width="2.2" fill="none"/>
        <text x="156" y="48" fill="#f59e0b" font-size="12" text-anchor="middle" font-family="monospace">L</text>
        <line x1="184" y1="70" x2="215" y2="70" stroke="#94a3b8" stroke-width="2"/>
        <line x1="215" y1="54" x2="215" y2="86" stroke="#06b6d4" stroke-width="2.6"/>
        <line x1="227" y1="54" x2="227" y2="86" stroke="#06b6d4" stroke-width="2.6"/>
        <text x="221" y="48" fill="#06b6d4" font-size="12" text-anchor="middle" font-family="monospace">C</text>
        <line x1="227" y1="70" x2="265" y2="70" stroke="#94a3b8" stroke-width="2"/>
        <text x="145" y="114" fill="#94a3b8" font-size="12" text-anchor="middle" font-family="monospace">f0 = 1 / (2π√LC)</text>
        <text x="145" y="134" fill="#10b981" font-size="11.5" text-anchor="middle">À f0 : XL = XC → Z = R</text>

        <!-- Courbe de résonance -->
        <text x="450" y="22" fill="#f59e0b" font-size="13" font-weight="700" text-anchor="middle">Courbe de sélectivité (Q = f0 / BP)</text>
        <line x1="330" y1="145" x2="570" y2="145" stroke="#64748b" stroke-width="1.5"/>
        <line x1="330" y1="145" x2="330" y2="40" stroke="#64748b" stroke-width="1.5"/>
        <path d="M340 142 C395 140, 415 50, 450 48 C485 50, 505 140, 560 142" stroke="#06b6d4" stroke-width="2.6" fill="rgba(6,182,212,0.1)"/>
        <line x1="450" y1="48" x2="450" y2="145" stroke="#f59e0b" stroke-dasharray="4 3" stroke-width="1.5"/>
        <line x1="418" y1="78" x2="482" y2="78" stroke="#10b981" stroke-width="2"/>
        <text x="450" y="72" fill="#10b981" font-size="11" text-anchor="middle" font-family="monospace">BP (−3 dB)</text>
        <text x="450" y="162" fill="#f59e0b" font-size="12" text-anchor="middle" font-family="monospace">f0</text>
        <text x="562" y="162" fill="#94a3b8" font-size="11" text-anchor="end">Fréquence</text>
      </svg>
      <div class="diagram-caption">Résonance série et bande passante à −3 dB</div>
    </div>`,

  superhet: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 680 185" width="100%" style="max-width:680px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Antenne -->
        <path d="M26 24 L26 68 M14 24 L26 42 L38 24" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="26" y1="68" x2="54" y2="68" stroke="#94a3b8" stroke-width="2"/>

        <!-- Blocs -->
        <rect x="54" y="46" width="98" height="44" rx="7" stroke="#06b6d4" stroke-width="2" fill="rgba(6,182,212,0.1)"/>
        <text x="103" y="65" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Filtre RF</text>
        <text x="103" y="80" fill="#94a3b8" font-size="10" text-anchor="middle">+ Ampli RF</text>

        <line x1="152" y1="68" x2="180" y2="68" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="198" cy="68" r="18" stroke="#f59e0b" stroke-width="2.2" fill="rgba(245,158,11,0.12)"/>
        <text x="198" y="74" fill="#f59e0b" font-size="18" font-weight="800" text-anchor="middle">×</text>
        <text x="198" y="42" fill="#94a3b8" font-size="10" text-anchor="middle">Mélangeur</text>

        <!-- Oscillateur Local -->
        <rect x="152" y="122" width="92" height="38" rx="7" stroke="#f59e0b" stroke-width="1.8" fill="rgba(245,158,11,0.08)"/>
        <text x="198" y="145" fill="#f59e0b" font-size="11" font-weight="700" text-anchor="middle">OL / VFO</text>
        <line x1="198" y1="122" x2="198" y2="86" stroke="#f59e0b" stroke-width="2"/>

        <!-- Filtre FI + Ampli FI -->
        <line x1="216" y1="68" x2="250" y2="68" stroke="#94a3b8" stroke-width="2"/>
        <rect x="250" y="46" width="112" height="44" rx="7" stroke="#06b6d4" stroke-width="2" fill="rgba(6,182,212,0.1)"/>
        <text x="306" y="65" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Filtre FI + Ampli</text>
        <text x="306" y="80" fill="#94a3b8" font-size="10" text-anchor="middle">(Sélectivité)</text>

        <!-- Démodulateur -->
        <line x1="362" y1="68" x2="394" y2="68" stroke="#94a3b8" stroke-width="2"/>
        <rect x="394" y="46" width="106" height="44" rx="7" stroke="#10b981" stroke-width="2" fill="rgba(16,185,129,0.1)"/>
        <text x="447" y="65" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Démodulateur</text>
        <text x="447" y="80" fill="#94a3b8" font-size="10" text-anchor="middle">(AM/BLU/FM)</text>

        <!-- BFO -->
        <rect x="405" y="122" width="84" height="36" rx="7" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3" fill="rgba(16,185,129,0.06)"/>
        <text x="447" y="144" fill="#10b981" font-size="10.5" font-weight="700" text-anchor="middle">BFO (BLU/CW)</text>
        <line x1="447" y1="122" x2="447" y2="90" stroke="#10b981" stroke-dasharray="4 3" stroke-width="1.6"/>

        <!-- Ampli BF + HP -->
        <line x1="500" y1="68" x2="528" y2="68" stroke="#94a3b8" stroke-width="2"/>
        <rect x="528" y="46" width="84" height="44" rx="7" stroke="#8b5cf6" stroke-width="2" fill="rgba(139,92,246,0.1)"/>
        <text x="570" y="72" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Ampli BF</text>
        <line x1="612" y1="68" x2="634" y2="68" stroke="#94a3b8" stroke-width="2"/>
        <path d="M634 58 L644 58 L658 46 L658 90 L644 78 L634 78 Z" stroke="#e2e8f0" stroke-width="2" fill="rgba(255,255,255,0.08)"/>

        <!-- Boucle CAG -->
        <path d="M447 46 L447 16 L306 16 L306 46" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="376" y="12" fill="#8b5cf6" font-size="10.5" font-weight="700" text-anchor="middle">Boucle CAG (AGC)</text>
      </svg>
      <div class="diagram-caption">Synoptique d'un récepteur superhétérodyne — Le filtre RF rejette Fimage = Fsignal ± 2·FI</div>
    </div>`,

  propagation: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 640 190" width="100%" style="max-width:640px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Couches ionosphériques -->
        <rect x="20" y="18" width="600" height="32" rx="6" fill="rgba(6,182,212,0.16)" stroke="rgba(6,182,212,0.4)"/>
        <text x="34" y="39" fill="#06b6d4" font-size="11.5" font-weight="700">Couche F (F1/F2 · 200–400 km) — Réflexion DX longue distance</text>

        <rect x="20" y="58" width="600" height="24" rx="6" fill="rgba(139,92,246,0.13)" stroke="rgba(139,92,246,0.35)"/>
        <text x="34" y="74" fill="#a78bfa" font-size="11" font-weight="700">Couche E (~100 km) — Réflexion diurne &amp; E-sporadique (6 m / 2 m)</text>

        <rect x="20" y="88" width="600" height="22" rx="6" fill="rgba(245,158,11,0.12)" stroke="rgba(245,158,11,0.35)"/>
        <text x="34" y="103" fill="#f59e0b" font-size="10.5" font-weight="700">Couche D (60–90 km, jour uniquement) — Absorbe 160 m / 80 m</text>

        <!-- Terre courbe -->
        <path d="M20 172 Q320 138 620 172" stroke="#10b981" stroke-width="3" fill="rgba(16,185,129,0.08)"/>
        <circle cx="88" cy="162" r="5" fill="#f59e0b"/>
        <text x="88" y="182" fill="#f59e0b" font-size="11" font-weight="700" text-anchor="middle">TX</text>

        <circle cx="530" cy="160" r="5" fill="#10b981"/>
        <text x="530" y="182" fill="#10b981" font-size="11" font-weight="700" text-anchor="middle">RX (DX)</text>

        <!-- Trajet onde de ciel -->
        <path d="M88 158 L310 34 L530 156" stroke="#06b6d4" stroke-width="2.4" stroke-dasharray="6 4"/>
        <!-- Onde de sol -->
        <path d="M92 162 Q145 152 195 155" stroke="#f59e0b" stroke-width="2.4"/>
        <text x="148" y="148" fill="#f59e0b" font-size="10" text-anchor="middle">Onde de sol</text>
        <!-- Zone de silence -->
        <line x1="205" y1="158" x2="515" y2="158" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="360" y="173" fill="#ef4444" font-size="10.5" font-weight="700" text-anchor="middle">Zone de silence (Skip zone)</text>
      </svg>
      <div class="diagram-caption">Propagation ionosphérique HF, couche D absorbante et zone de silence</div>
    </div>`
};

// ============================================================
// 2. GÉNÉRATEUR INFINI D'EXERCICES DE CALCUL TECHNIQUE ANFR
// ============================================================
window.RadioApp.generateCalcQuestion = function () {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => arr.map(v => ({ v, r: Math.random() })).sort((a, b) => a.r - b.r).map(x => x.v);
  const type = pick(["ohm", "power", "lambda", "dipole", "parallelR", "dbPower", "swr", "fimage", "carson"]);

  let q, correctStr, wrongs, explanation;

  if (type === "ohm") {
    const r = pick([10, 25, 50, 100, 200, 470]);
    const i = pick([0.2, 0.5, 1, 2, 3, 4]);
    const u = +(r * i).toFixed(1);
    q = `Une résistance de ${r} Ω est traversée par un courant de ${i} A. Quelle est la tension U à ses bornes ?`;
    correctStr = `${u} V`;
    const alt = i === 1 ? +(r * 3).toFixed(1) : +(r / i).toFixed(1);
    wrongs = [`${alt} V`, `${+(u * 2).toFixed(1)} V`, `${+(u / 2).toFixed(1)} V`];
    explanation = `Loi d'Ohm : U = R × I = ${r} × ${i} = ${u} V.`;
  } else if (type === "power") {
    const r = pick([50, 75, 100]);
    const i = pick([1, 2, 3, 4]);
    const p = r * i * i;
    q = `Un courant efficace de ${i} A circule dans une charge résistive pure de ${r} Ω. Quelle est la puissance dissipée ?`;
    correctStr = `${p} W`;
    const alt = i === 1 ? r * 4 : r * i;
    wrongs = [`${alt} W`, `${Math.round(p / 2)} W`, `${p * 2} W`];
    explanation = `P = R × I² = ${r} × ${i}² = ${r} × ${i * i} = ${p} W.`;
  } else if (type === "lambda") {
    const f = pick([3.75, 7.5, 15, 30, 50, 150, 600]);
    const lam = +(300 / f).toFixed(2);
    q = `Quelle est la longueur d'onde λ dans le vide d'un signal émis sur ${f} MHz ?`;
    correctStr = `${lam} m`;
    wrongs = [`${+(lam * 2).toFixed(2)} m`, `${+(lam / 2).toFixed(2)} m`, `${+(lam * 4).toFixed(2)} m`];
    explanation = `λ = c / f = 300 / ${f} = ${lam} m.`;
  } else if (type === "dipole") {
    const f = pick([3.5, 7.1, 14.2, 21.2, 28.5, 50.1, 145]);
    const len = +(142.5 / f).toFixed(2);
    q = `Quelle est la longueur physique approximative d'un dipôle demi-onde sur ${f} MHz (coefficient 0,95, soit 142,5 / f) ?`;
    correctStr = `${len} m`;
    wrongs = [`${+(len * 2).toFixed(2)} m`, `${+(len / 2).toFixed(2)} m`, `${+(len * 1.35).toFixed(2)} m`];
    explanation = `L ≈ 142,5 / f(MHz) = 142,5 / ${f} ≈ ${len} m.`;
  } else if (type === "parallelR") {
    const pairs = [[60, 30, 20], [100, 100, 50], [120, 40, 30], [150, 75, 50], [200, 50, 40], [300, 150, 100]];
    const [r1, r2, req] = pick(pairs);
    q = `Deux résistances de ${r1} Ω et ${r2} Ω sont montées en PARALLÈLE. Quelle est la résistance équivalente ?`;
    correctStr = `${req} Ω`;
    wrongs = [`${r1 + r2} Ω`, `${Math.round((r1 + r2) / 2)} Ω`, `${req * 2} Ω`];
    explanation = `Req = (R1 × R2) / (R1 + R2) = (${r1} × ${r2}) / (${r1} + ${r2}) = ${req} Ω.`;
  } else if (type === "dbPower") {
    const cases = [
      { p1: 5, db: 3, p2: 10 },
      { p1: 10, db: 6, p2: 40 },
      { p1: 5, db: 10, p2: 50 },
      { p1: 2, db: 13, p2: 40 },
      { p1: 10, db: 10, p2: 100 },
      { p1: 100, db: -3, p2: 50 },
      { p1: 100, db: -6, p2: 25 }
    ];
    const c = pick(cases);
    const sign = c.db > 0 ? `+${c.db}` : `${c.db}`;
    q = `Un signal de ${c.p1} W traverse un système présentant un gain (ou perte) de ${sign} dB. Quelle est la puissance en sortie ?`;
    correctStr = `${c.p2} W`;
    wrongs = [`${c.p1 + Math.abs(c.db)} W`, `${c.p2 * 2} W`, `${+(c.p2 / 2).toFixed(1)} W`];
    explanation = `En puissance : +3 dB = ×2, +6 dB = ×4, +10 dB = ×10, −3 dB = ÷2, −6 dB = ÷4. Ici ${c.p1} W avec ${sign} dB donne ${c.p2} W.`;
  } else if (type === "swr") {
    const cases = [[50, 100, "2 : 1"], [50, 150, "3 : 1"], [50, 200, "4 : 1"], [50, 25, "2 : 1"], [50, 75, "1,5 : 1"]];
    const [z0, zl, swr] = pick(cases);
    q = `Une ligne coaxiale de ${z0} Ω alimente une charge résistive pure de ${zl} Ω. Quel est le ROS (SWR) ?`;
    correctStr = swr;
    const allSwr = ["1 : 1", "1,5 : 1", "2 : 1", "2,5 : 1", "3 : 1", "4 : 1"].filter(x => x !== swr);
    wrongs = shuffle(allSwr).slice(0, 3);
    explanation = `Pour une charge purement résistive, ROS = Zmax / Zmin = ${Math.max(z0, zl)} / ${Math.min(z0, zl)} = ${swr}.`;
  } else if (type === "fimage") {
    const fsig = pick([7.1, 14.2, 21.2, 28.5]);
    const fi = pick([0.455, 1.0, 9.0, 10.7]);
    const fimg = +(fsig + 2 * fi).toFixed(3);
    q = `Un récepteur supradyne (FOL > Fsignal) reçoit ${fsig} MHz avec une FI de ${fi} MHz. Quelle est la fréquence image ?`;
    correctStr = `${fimg} MHz`;
    wrongs = [
      `${+(fsig + fi).toFixed(3)} MHz`,
      `${+(Math.abs(fsig - fi)).toFixed(3)} MHz`,
      `${+(fsig + 3 * fi).toFixed(3)} MHz`
    ];
    explanation = `En supradyne, Fimage = Fsignal + 2 × FI = ${fsig} + 2 × ${fi} = ${fimg} MHz.`;
  } else {
    const df = pick([2.5, 3, 5, 75]);
    const fmax = df === 75 ? 15 : 3;
    const bw = 2 * (df + fmax);
    q = `Selon la règle de Carson, quelle est la largeur de bande d'un signal FM avec une excursion Δf = ${df} kHz et Fmax = ${fmax} kHz ?`;
    correctStr = `${bw} kHz`;
    wrongs = [`${df + fmax} kHz`, `${bw * 2} kHz`, `${2 * df + fmax} kHz`];
    explanation = `Règle de Carson : BW = 2 × (Δf + Fmax) = 2 × (${df} + ${fmax}) = ${bw} kHz.`;
  }

  // Deduplicate choices cleanly
  const uniqueWrongs = [...new Set(wrongs.filter(w => w !== correctStr))];
  while (uniqueWrongs.length < 3) uniqueWrongs.push("Aucune de ces valeurs");
  const allChoices = shuffle([correctStr, ...uniqueWrongs.slice(0, 3)]);
  return {
    id: "CALC-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
    category: "technique",
    courseId: "calc",
    question: q,
    choices: allChoices,
    answer: allChoices.indexOf(correctStr),
    explanation
  };
};

// ============================================================
// 3. SYNTHÉTISEUR CODE MORSE (CW) AVEC WEB AUDIO API
// ============================================================
window.RadioApp.MorseEngine = (function () {
  let audioCtx = null;
  let stopFlag = false;

  const MAP = {};
  (window.RadioApp.REFERENCE ? window.RadioApp.REFERENCE.phonetic : []).forEach(p => {
    MAP[p.letter] = p.morse;
  });

  function ensureMap() {
    if (Object.keys(MAP).length === 0 && window.RadioApp.REFERENCE) {
      window.RadioApp.REFERENCE.phonetic.forEach(p => { MAP[p.letter] = p.morse; });
    }
  }

  function encode(text) {
    ensureMap();
    return text.toUpperCase().split("").map(ch => {
      if (ch === " ") return "/";
      return MAP[ch] || "";
    }).filter(Boolean).join(" ");
  }

  function getCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function stop() {
    stopFlag = true;
  }

  async function play(text, wpm = 15, freq = 700, onLamp = null) {
    ensureMap();
    stopFlag = false;
    const ctx = getCtx();
    const dotMs = 1200 / Math.max(5, Math.min(40, wpm));
    const upper = text.toUpperCase();

    const sleep = (ms) => new Promise(res => setTimeout(res, ms));
    const beep = (ms) => new Promise(res => {
      if (stopFlag) return res();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.28, now + 0.006);
      gain.gain.setValueAtTime(0.28, now + Math.max(0.01, ms / 1000 - 0.008));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + ms / 1000);
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (onLamp) onLamp(true);
      osc.start(now);
      osc.stop(now + ms / 1000 + 0.01);
      setTimeout(() => {
        if (onLamp) onLamp(false);
        res();
      }, ms);
    });

    for (let i = 0; i < upper.length; i++) {
      if (stopFlag) break;
      const ch = upper[i];
      if (ch === " ") {
        await sleep(dotMs * 4);
        continue;
      }
      const code = MAP[ch];
      if (!code) continue;
      for (let j = 0; j < code.length; j++) {
        if (stopFlag) break;
        await beep(code[j] === "." ? dotMs : dotMs * 3);
        if (j < code.length - 1) await sleep(dotMs);
      }
      await sleep(dotMs * 3);
    }
    if (onLamp) onLamp(false);
  }

  return { encode, play, stop };
})();
