window.RadioApp = window.RadioApp || {};

// ============================================================
// 1. SCHÉMAS SVG PÉDAGOGIQUES POUR LES COURS
// ============================================================
window.RadioApp.DIAGRAMS = {
  regExam: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 660 205" width="100%" style="max-width:660px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Ligne 1 : Qui fait quoi ? -->
        <text x="330" y="18" fill="#f59e0b" font-size="13" font-weight="800" text-anchor="middle">QUI FAIT QUOI ? (Du niveau mondial à la France)</text>

        <rect x="16" y="30" width="142" height="58" rx="8" stroke="#8b5cf6" stroke-width="1.8" fill="rgba(139,92,246,0.1)"/>
        <text x="87" y="51" fill="#c4b5fd" font-size="13" font-weight="800" text-anchor="middle">UIT (Mondial)</text>
        <text x="87" y="68" fill="#cbd5e1" font-size="10" text-anchor="middle">3 Régions · RR · Classes</text>
        <text x="87" y="81" fill="#94a3b8" font-size="9.5" text-anchor="middle">France métro = Région 1</text>

        <path d="M158 59 L178 59" stroke="#94a3b8" stroke-width="2"/>
        <polygon points="178,55 186,59 178,63" fill="#94a3b8"/>

        <rect x="186" y="30" width="142" height="58" rx="8" stroke="#06b6d4" stroke-width="1.8" fill="rgba(6,182,212,0.1)"/>
        <text x="257" y="51" fill="#67e8f9" font-size="13" font-weight="800" text-anchor="middle">CEPT (Europe)</text>
        <text x="257" y="68" fill="#cbd5e1" font-size="10" text-anchor="middle">T/R 61-02 : HAREC</text>
        <text x="257" y="81" fill="#94a3b8" font-size="9.5" text-anchor="middle">T/R 61-01 : Voyage ≤ 3 mois</text>

        <path d="M328 59 L348 59" stroke="#94a3b8" stroke-width="2"/>
        <polygon points="348,55 356,59 348,63" fill="#94a3b8"/>

        <rect x="356" y="30" width="136" height="58" rx="8" stroke="#f59e0b" stroke-width="1.8" fill="rgba(245,158,11,0.1)"/>
        <text x="424" y="51" fill="#fcd34d" font-size="13" font-weight="800" text-anchor="middle">ARCEP (Règles)</text>
        <text x="424" y="68" fill="#cbd5e1" font-size="10" text-anchor="middle">Décision 2012-1241</text>
        <text x="424" y="81" fill="#94a3b8" font-size="9.5" text-anchor="middle">Bandes, puissances, log</text>

        <path d="M492 59 L510 59" stroke="#94a3b8" stroke-width="2"/>
        <polygon points="510,55 518,59 510,63" fill="#94a3b8"/>

        <rect x="518" y="30" width="126" height="58" rx="8" stroke="#10b981" stroke-width="1.8" fill="rgba(16,185,129,0.1)"/>
        <text x="581" y="51" fill="#6ee7b7" font-size="13" font-weight="800" text-anchor="middle">ANFR (Terrain)</text>
        <text x="581" y="68" fill="#cbd5e1" font-size="10" text-anchor="middle">Examen &amp; Indicatifs</text>
        <text x="581" y="81" fill="#94a3b8" font-size="9.5" text-anchor="middle">Contrôle &amp; TNRBF</text>

        <!-- Ligne 2 : Décodeur Classe d'émission -->
        <text x="330" y="116" fill="#06b6d4" font-size="12.5" font-weight="800" text-anchor="middle">DÉCODER UNE CLASSE D'ÉMISSION UIT (Ex : J 3 E = BLU Phonie)</text>

        <rect x="40" y="128" width="180" height="64" rx="8" stroke="#f59e0b" stroke-width="1.8" fill="rgba(245,158,11,0.08)"/>
        <text x="130" y="148" fill="#f59e0b" font-size="15" font-weight="800" text-anchor="middle" font-family="monospace">1er : J (Modulation)</text>
        <text x="130" y="165" fill="#e2e8f0" font-size="10" text-anchor="middle">A=AM · J=BLU · F=FM · G=PM</text>
        <text x="130" y="180" fill="#94a3b8" font-size="9.5" text-anchor="middle">C=TV résiduelle · R=BLU réd.</text>

        <rect x="240" y="128" width="180" height="64" rx="8" stroke="#06b6d4" stroke-width="1.8" fill="rgba(6,182,212,0.08)"/>
        <text x="330" y="148" fill="#06b6d4" font-size="15" font-weight="800" text-anchor="middle" font-family="monospace">2e : 3 (Signal)</text>
        <text x="330" y="165" fill="#e2e8f0" font-size="10" text-anchor="middle">1 = Num. sans sous-porteuse</text>
        <text x="330" y="180" fill="#94a3b8" font-size="9.5" text-anchor="middle">2 = Num. + SP · 3 = Analogique</text>

        <rect x="440" y="128" width="180" height="64" rx="8" stroke="#10b981" stroke-width="1.8" fill="rgba(16,185,129,0.08)"/>
        <text x="530" y="148" fill="#10b981" font-size="15" font-weight="800" text-anchor="middle" font-family="monospace">3e : E (Information)</text>
        <text x="530" y="165" fill="#e2e8f0" font-size="10" text-anchor="middle">A=CW oreille · B=Auto (RTTY)</text>
        <text x="530" y="180" fill="#94a3b8" font-size="9.5" text-anchor="middle">E = Voix (Écoute) · F = TV</text>
      </svg>
      <div class="diagram-caption">Architecture réglementaire (UIT → CEPT → ARCEP / ANFR) et lecture en 3 blocs des classes d'émission</div>
    </div>`,

  regCallsign: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 650 185" width="100%" style="max-width:650px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="325" y="20" fill="#f59e0b" font-size="13" font-weight="800" text-anchor="middle">ANATOMIE D'UN INDICATIF EN VOYAGE CEPT (Exemple en Allemagne portable)</text>

        <!-- DL / -->
        <rect x="45" y="38" width="110" height="46" rx="8" stroke="#8b5cf6" stroke-width="2" fill="rgba(139,92,246,0.14)"/>
        <text x="100" y="68" fill="#c4b5fd" font-size="22" font-weight="800" text-anchor="middle" font-family="monospace">DL /</text>
        <text x="100" y="102" fill="#c4b5fd" font-size="10.5" font-weight="700" text-anchor="middle">Pays visité DEVANT</text>
        <text x="100" y="116" fill="#94a3b8" font-size="9.5" text-anchor="middle">(CEPT T/R 61-01)</text>

        <!-- F -->
        <rect x="172" y="38" width="76" height="46" rx="8" stroke="#06b6d4" stroke-width="2" fill="rgba(6,182,212,0.14)"/>
        <text x="210" y="68" fill="#67e8f9" font-size="22" font-weight="800" text-anchor="middle" font-family="monospace">F</text>
        <text x="210" y="102" fill="#67e8f9" font-size="10.5" font-weight="700" text-anchor="middle">Préfixe pays</text>
        <text x="210" y="116" fill="#94a3b8" font-size="9.5" text-anchor="middle">F, TK, FG, FM…</text>

        <!-- 4 -->
        <rect x="262" y="38" width="76" height="46" rx="8" stroke="#f59e0b" stroke-width="2" fill="rgba(245,158,11,0.14)"/>
        <text x="300" y="68" fill="#fcd34d" font-size="22" font-weight="800" text-anchor="middle" font-family="monospace">4</text>
        <text x="300" y="102" fill="#fcd34d" font-size="10.5" font-weight="700" text-anchor="middle">Chiffre série</text>
        <text x="300" y="116" fill="#94a3b8" font-size="9.5" text-anchor="middle">F4 = HAREC</text>

        <!-- XYZ -->
        <rect x="352" y="38" width="124" height="46" rx="8" stroke="#10b981" stroke-width="2" fill="rgba(16,185,129,0.14)"/>
        <text x="414" y="68" fill="#6ee7b7" font-size="22" font-weight="800" text-anchor="middle" font-family="monospace">XYZ</text>
        <text x="414" y="102" fill="#6ee7b7" font-size="10.5" font-weight="700" text-anchor="middle">Suffixe perso</text>
        <text x="414" y="116" fill="#94a3b8" font-size="9.5" text-anchor="middle">2 ou 3 lettres (K = club)</text>

        <!-- / P -->
        <rect x="492" y="38" width="112" height="46" rx="8" stroke="#ef4444" stroke-width="2" fill="rgba(239,68,68,0.12)"/>
        <text x="548" y="68" fill="#fca5a5" font-size="22" font-weight="800" text-anchor="middle" font-family="monospace">/ P</text>
        <text x="548" y="102" fill="#fca5a5" font-size="10.5" font-weight="700" text-anchor="middle">Statut exploitation</text>
        <text x="548" y="116" fill="#94a3b8" font-size="9.5" text-anchor="middle">/P · /M · /MM · /AM</text>

        <!-- Bandeau piège QRM/QRN/QSB -->
        <rect x="28" y="136" width="190" height="36" rx="7" fill="rgba(239,68,68,0.1)" stroke="rgba(239,68,68,0.4)"/>
        <text x="123" y="159" fill="#fca5a5" font-size="11.5" font-weight="700" text-anchor="middle" font-family="monospace">QRM = Man-made (Brouillage)</text>

        <rect x="230" y="136" width="190" height="36" rx="7" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.4)"/>
        <text x="325" y="159" fill="#fcd34d" font-size="11.5" font-weight="700" text-anchor="middle" font-family="monospace">QRN = Nature (Parasites)</text>

        <rect x="432" y="136" width="190" height="36" rx="7" fill="rgba(6,182,212,0.1)" stroke="rgba(6,182,212,0.4)"/>
        <text x="527" y="159" fill="#67e8f9" font-size="11.5" font-weight="700" text-anchor="middle" font-family="monospace">QSB = Signal Bouge (Fading)</text>
      </svg>
      <div class="diagram-caption">Structure complète d'un indicatif et trio QRM / QRN / QSB à ne jamais confondre</div>
    </div>`,

  regPower: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 660 200" width="100%" style="max-width:660px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="330" y="18" fill="#f59e0b" font-size="13" font-weight="800" text-anchor="middle">L'ESCALIER DES PUISSANCES MAX EN FRANCE (HAREC · Sortie émetteur)</text>

        <!-- Marche 1 : 500 W -->
        <rect x="24" y="34" width="235" height="92" rx="10" stroke="#10b981" stroke-width="2" fill="rgba(16,185,129,0.13)"/>
        <text x="141" y="64" fill="#6ee7b7" font-size="26" font-weight="800" text-anchor="middle" font-family="monospace">500 W</text>
        <text x="141" y="85" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">HF : 1,8 MHz → 24,99 MHz</text>
        <text x="141" y="102" fill="#cbd5e1" font-size="10" text-anchor="middle">160m · 80m · 40m · 30m · 20m · 17m · 15m · 12m</text>
        <text x="141" y="117" fill="#fcd34d" font-size="9.5" text-anchor="middle">⚠ Sauf 60 m : 15 W PIRE (et 2200/630 m : 1 W)</text>

        <!-- Marche 2 : 250 W -->
        <rect x="275" y="56" width="160" height="70" rx="10" stroke="#f59e0b" stroke-width="2" fill="rgba(245,158,11,0.14)"/>
        <text x="355" y="84" fill="#fcd34d" font-size="24" font-weight="800" text-anchor="middle" font-family="monospace">250 W</text>
        <text x="355" y="103" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Bande 10 m uniquement</text>
        <text x="355" y="117" fill="#cbd5e1" font-size="10" text-anchor="middle">28,000 – 29,700 MHz</text>

        <!-- Marche 3 : 120 W -->
        <rect x="451" y="74" width="185" height="52" rx="10" stroke="#06b6d4" stroke-width="2" fill="rgba(6,182,212,0.14)"/>
        <text x="543" y="99" fill="#67e8f9" font-size="22" font-weight="800" text-anchor="middle" font-family="monospace">120 W</text>
        <text x="543" y="117" fill="#cbd5e1" font-size="10" text-anchor="middle">≥ 50 MHz (6m, 2m, 70cm, 23cm…)</text>

        <!-- Barre LSB / USB -->
        <rect x="24" y="144" width="240" height="38" rx="8" stroke="#8b5cf6" stroke-width="1.8" fill="rgba(139,92,246,0.12)"/>
        <text x="144" y="162" fill="#c4b5fd" font-size="12" font-weight="800" text-anchor="middle">LSB (&lt; 10 MHz)</text>
        <text x="144" y="176" fill="#cbd5e1" font-size="9.5" text-anchor="middle">160 m · 80 m · 40 m (sauf 60 m en USB)</text>

        <line x1="274" y1="142" x2="274" y2="184" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="274" y="196" fill="#f59e0b" font-size="10" font-weight="800" text-anchor="middle" font-family="monospace">10 MHz</text>

        <rect x="284" y="144" width="352" height="38" rx="8" stroke="#06b6d4" stroke-width="1.8" fill="rgba(6,182,212,0.12)"/>
        <text x="460" y="162" fill="#67e8f9" font-size="12" font-weight="800" text-anchor="middle">USB (≥ 10 MHz — et 60 m)</text>
        <text x="460" y="176" fill="#cbd5e1" font-size="9.5" text-anchor="middle">20 m · 17 m · 15 m · 12 m · 10 m · 6 m · 2 m · 70 cm</text>
      </svg>
      <div class="diagram-caption">Escalier des puissances ARCEP (500 → 250 → 120 W) et frontière LSB / USB à 10 MHz</div>
    </div>`,

  regCem: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 650 185" width="100%" style="max-width:650px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="325" y="18" fill="#10b981" font-size="13" font-weight="800" text-anchor="middle">CHAÎNE CEM, PROTECTION ÉLECTRIQUE &amp; OBLIGATIONS STATION</text>

        <!-- Secteur 30 mA -->
        <rect x="18" y="34" width="128" height="58" rx="8" stroke="#ef4444" stroke-width="1.8" fill="rgba(239,68,68,0.1)"/>
        <text x="82" y="55" fill="#fca5a5" font-size="11.5" font-weight="800" text-anchor="middle">Secteur 230 V</text>
        <text x="82" y="71" fill="#e2e8f0" font-size="10" text-anchor="middle">Différentiel 30 mA</text>
        <text x="82" y="84" fill="#94a3b8" font-size="9" text-anchor="middle">Terre vert/jaune</text>

        <line x1="146" y1="63" x2="174" y2="63" stroke="#94a3b8" stroke-width="2"/>

        <!-- TX -->
        <rect x="174" y="34" width="112" height="58" rx="8" stroke="#06b6d4" stroke-width="1.8" fill="rgba(6,182,212,0.1)"/>
        <text x="230" y="57" fill="#67e8f9" font-size="12" font-weight="800" text-anchor="middle">Émetteur TX</text>
        <text x="230" y="74" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Test brouillage :</text>
        <text x="230" y="86" fill="#fcd34d" font-size="9.5" text-anchor="middle">Charge fictive 50 Ω</text>

        <line x1="286" y1="63" x2="314" y2="63" stroke="#94a3b8" stroke-width="2"/>

        <!-- Filtre Passe-Bas -->
        <rect x="314" y="34" width="150" height="58" rx="8" stroke="#f59e0b" stroke-width="2" fill="rgba(245,158,11,0.12)"/>
        <text x="389" y="54" fill="#fcd34d" font-size="12" font-weight="800" text-anchor="middle">Filtre PASSE-BAS</text>
        <text x="389" y="70" fill="#e2e8f0" font-size="9.5" text-anchor="middle">Bloque les harmoniques</text>
        <text x="389" y="83" fill="#94a3b8" font-size="9" text-anchor="middle">(2f, 3f… vers la TV)</text>

        <line x1="464" y1="63" x2="492" y2="63" stroke="#94a3b8" stroke-width="2"/>

        <!-- Antenne + Parafoudre -->
        <rect x="492" y="34" width="140" height="58" rx="8" stroke="#10b981" stroke-width="1.8" fill="rgba(16,185,129,0.1)"/>
        <text x="562" y="54" fill="#6ee7b7" font-size="12" font-weight="800" text-anchor="middle">Parafoudre + Ant.</text>
        <text x="562" y="70" fill="#e2e8f0" font-size="9.5" text-anchor="middle">Débrancher si orage</text>
        <text x="562" y="83" fill="#fcd34d" font-size="9.5" text-anchor="middle">&gt; 5 W PAR → ANFR</text>

        <!-- Bas : 3 rappels clés -->
        <rect x="18" y="114" width="196" height="56" rx="8" fill="rgba(6,182,212,0.08)" stroke="rgba(6,182,212,0.35)"/>
        <text x="116" y="135" fill="#67e8f9" font-size="11" font-weight="800" text-anchor="middle">📺 Côté TV victime</text>
        <text x="116" y="151" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Filtre PASSE-HAUT en entrée TV</text>
        <text x="116" y="163" fill="#94a3b8" font-size="9" text-anchor="middle">+ ferrites sur câbles BF / secteur</text>

        <rect x="228" y="114" width="196" height="56" rx="8" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.35)"/>
        <text x="326" y="135" fill="#fcd34d" font-size="11" font-weight="800" text-anchor="middle">📒 Journal de trafic</text>
        <text x="326" y="151" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Obligatoire (Art. 6 ARCEP)</text>
        <text x="326" y="163" fill="#94a3b8" font-size="9" text-anchor="middle">Conservé 1 an · Heure UTC</text>

        <rect x="438" y="114" width="194" height="56" rx="8" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.35)"/>
        <text x="535" y="135" fill="#fca5a5" font-size="11" font-weight="800" text-anchor="middle">⚡ Haute tension (Ampli)</text>
        <text x="535" y="151" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Toujours décharger les</text>
        <text x="535" y="163" fill="#94a3b8" font-size="9" text-anchor="middle">condensateurs HT avant d'ouvrir</text>
      </svg>
      <div class="diagram-caption">Protection CEM (Passe-Bas TX / Passe-Haut TV), sécurité électrique et obligations station</div>
    </div>`,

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

  antennas: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 680 225" width="100%" style="max-width:680px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- 1. Dipôle demi-onde : courant & tension -->
        <text x="115" y="18" fill="#06b6d4" font-size="12" font-weight="800" text-anchor="middle">1. DIPÔLE λ/2 (73 Ω)</text>
        <line x1="25" y1="84" x2="106" y2="84" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="124" y1="84" x2="205" y2="84" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="115" cy="84" r="5" stroke="#f59e0b" stroke-width="2" fill="rgba(245,158,11,0.2)"/>
        <line x1="115" y1="89" x2="115" y2="128" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
        <!-- Courbe Courant I (max au centre) -->
        <path d="M25 84 Q115 24 205 84" stroke="#10b981" stroke-width="2.2" fill="rgba(16,185,129,0.08)"/>
        <text x="115" y="42" fill="#10b981" font-size="10.5" font-weight="700" text-anchor="middle">I max (centre)</text>
        <!-- Courbe Tension U (max aux pointes) -->
        <path d="M25 36 Q115 84 205 132" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="48" y="34" fill="#fca5a5" font-size="10" font-weight="700" text-anchor="middle">U max</text>
        <text x="184" y="138" fill="#fca5a5" font-size="10" font-weight="700" text-anchor="middle">U max</text>
        <!-- Lobe en 8 -->
        <ellipse cx="115" cy="176" rx="18" ry="26" stroke="#06b6d4" stroke-width="1.6" fill="rgba(6,182,212,0.1)"/>
        <line x1="76" y1="176" x2="154" y2="176" stroke="#e2e8f0" stroke-width="2"/>
        <text x="115" y="216" fill="#94a3b8" font-size="10" text-anchor="middle">Rayonne à 90° du fil (lobe en 8)</text>

        <!-- Séparateur -->
        <line x1="226" y1="16" x2="226" y2="215" stroke="rgba(148,163,184,0.2)" stroke-width="1"/>

        <!-- 2. Ground Plane λ/4 -->
        <text x="336" y="18" fill="#f59e0b" font-size="12" font-weight="800" text-anchor="middle">2. GROUND PLANE λ/4</text>
        <line x1="336" y1="36" x2="336" y2="112" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="336" cy="116" r="5" fill="#06b6d4"/>
        <!-- Radiants inclinés 45° -->
        <line x1="336" y1="116" x2="276" y2="162" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="336" y1="116" x2="396" y2="162" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="336" y1="116" x2="336" y2="172" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2"/>
        <text x="366" y="76" fill="#fcd34d" font-size="10.5" font-weight="700">Brin λ/4</text>
        <text x="336" y="186" fill="#cbd5e1" font-size="10" text-anchor="middle">Radiants 45° → Z ≈ 50 Ω</text>
        <text x="336" y="201" fill="#94a3b8" font-size="9.5" text-anchor="middle">(36,5 Ω si horizontaux)</text>
        <text x="336" y="216" fill="#10b981" font-size="10" font-weight="700" text-anchor="middle">Omnidirectionnelle · Verticale</text>

        <!-- Séparateur -->
        <line x1="444" y1="16" x2="444" y2="215" stroke="rgba(148,163,184,0.2)" stroke-width="1"/>

        <!-- 3. Yagi-Uda 3 éléments -->
        <text x="562" y="18" fill="#10b981" font-size="12" font-weight="800" text-anchor="middle">3. YAGI-UDA (Directive)</text>
        <!-- Boom -->
        <line x1="478" y1="108" x2="640" y2="108" stroke="#64748b" stroke-width="3.2"/>
        <!-- Réflecteur (+5%) -->
        <line x1="490" y1="42" x2="490" y2="174" stroke="#8b5cf6" stroke-width="3" stroke-linecap="round"/>
        <text x="490" y="190" fill="#c4b5fd" font-size="9.5" font-weight="700" text-anchor="middle">Réfl. +5%</text>
        <!-- Radiateur (alimenté) -->
        <line x1="548" y1="48" x2="548" y2="168" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="548" cy="108" r="4.5" fill="#f59e0b"/>
        <text x="548" y="190" fill="#fcd34d" font-size="9.5" font-weight="700" text-anchor="middle">Radiateur</text>
        <!-- Directeur (-5%) -->
        <line x1="606" y1="56" x2="606" y2="160" stroke="#06b6d4" stroke-width="3" stroke-linecap="round"/>
        <text x="606" y="190" fill="#67e8f9" font-size="9.5" font-weight="700" text-anchor="middle">Dir. −5%</text>
        <!-- Flèche direction + lobe -->
        <path d="M622 108 L658 108" stroke="#10b981" stroke-width="2.5"/>
        <polygon points="656,102 668,108 656,114" fill="#10b981"/>
        <text x="562" y="216" fill="#10b981" font-size="10" font-weight="700" text-anchor="middle">Gain élevé vers les directeurs →</text>
      </svg>
      <div class="diagram-caption">Les 3 antennes fondamentales HAREC : Dipôle λ/2 (courant/tension), Ground Plane λ/4 et Yagi-Uda</div>
    </div>`,

  transline: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 670 215" width="100%" style="max-width:670px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- 1. Coupe câble coaxial -->
        <text x="155" y="18" fill="#06b6d4" font-size="12" font-weight="800" text-anchor="middle">ANATOMIE D'UN CÂBLE COAXIAL (Asymétrique)</text>
        <rect x="26" y="38" width="210" height="72" rx="10" fill="rgba(148,163,184,0.12)" stroke="#64748b" stroke-width="2"/>
        <rect x="52" y="48" width="184" height="52" rx="6" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4 2"/>
        <rect x="78" y="57" width="158" height="34" rx="4" fill="rgba(6,182,212,0.12)" stroke="#06b6d4" stroke-width="1.4"/>
        <rect x="104" y="69" width="156" height="10" rx="5" fill="#f59e0b"/>
        <!-- Légendes coupe -->
        <text x="38" y="128" fill="#94a3b8" font-size="9.5" font-weight="700">Gaine PVC</text>
        <text x="102" y="128" fill="#fcd34d" font-size="9.5" font-weight="700">Tresse (masse)</text>
        <text x="182" y="128" fill="#67e8f9" font-size="9.5" font-weight="700">Diélectrique (Vf)</text>
        <text x="270" y="78" fill="#f59e0b" font-size="10.5" font-weight="800">Âme</text>

        <!-- Modèle L/C -->
        <rect x="26" y="142" width="268" height="56" rx="8" fill="rgba(6,182,212,0.08)" stroke="rgba(6,182,212,0.35)"/>
        <text x="160" y="162" fill="#67e8f9" font-size="11.5" font-weight="800" text-anchor="middle" font-family="monospace">Z0 = √(L / C)  (indépendant de la longueur !)</text>
        <text x="160" y="179" fill="#cbd5e1" font-size="10" text-anchor="middle">Dépend du rapport diamètres D/d et du diélectrique</text>
        <text x="160" y="192" fill="#94a3b8" font-size="9.5" text-anchor="middle">λ câble = λ air × Vf  (Vf ≈ 0,66 plein · 0,82 mousse)</text>

        <!-- 2. Rôle du Balun & ROS -->
        <text x="495" y="18" fill="#f59e0b" font-size="12" font-weight="800" text-anchor="middle">ADAPTATION, BALUN &amp; ROS</text>
        <rect x="336" y="42" width="76" height="44" rx="7" stroke="#06b6d4" stroke-width="1.8" fill="rgba(6,182,212,0.1)"/>
        <text x="374" y="61" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">TX 50 Ω</text>
        <text x="374" y="76" fill="#67e8f9" font-size="9.5" text-anchor="middle">Asymétrique</text>

        <line x1="412" y1="64" x2="462" y2="64" stroke="#06b6d4" stroke-width="2.4"/>
        <text x="437" y="56" fill="#10b981" font-size="9.5" font-weight="700" text-anchor="middle">Pi →</text>
        <text x="437" y="80" fill="#fca5a5" font-size="9.5" font-weight="700" text-anchor="middle">← Pr</text>

        <rect x="462" y="40" width="84" height="48" rx="7" stroke="#f59e0b" stroke-width="2" fill="rgba(245,158,11,0.12)"/>
        <text x="504" y="60" fill="#fcd34d" font-size="11" font-weight="800" text-anchor="middle">BALUN</text>
        <text x="504" y="76" fill="#cbd5e1" font-size="9" text-anchor="middle">Stop courant gaine</text>

        <line x1="546" y1="54" x2="584" y2="54" stroke="#10b981" stroke-width="2"/>
        <line x1="546" y1="74" x2="584" y2="74" stroke="#10b981" stroke-width="2"/>

        <rect x="584" y="42" width="70" height="44" rx="7" stroke="#10b981" stroke-width="1.8" fill="rgba(16,185,129,0.1)"/>
        <text x="619" y="61" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">Dipôle</text>
        <text x="619" y="76" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Symétrique</text>

        <!-- Tableau express ROS -->
        <rect x="336" y="106" width="318" height="92" rx="8" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.35)"/>
        <text x="495" y="124" fill="#fcd34d" font-size="11" font-weight="800" text-anchor="middle">REPÈRES ROS = Zmax / Zmin (sur câble 50 Ω)</text>
        <text x="352" y="144" fill="#6ee7b7" font-size="10.5" font-family="monospace">ROS 1,0 : 1  →   0 % réfléchi  (Z = 50 Ω · Parfait)</text>
        <text x="352" y="160" fill="#67e8f9" font-size="10.5" font-family="monospace">ROS 1,5 : 1  →   4 % réfléchi  (Z = 75 Ω · Très bon)</text>
        <text x="352" y="176" fill="#fcd34d" font-size="10.5" font-family="monospace">ROS 2,0 : 1  →  11 % réfléchi  (Z = 100/25 Ω · Limite)</text>
        <text x="352" y="192" fill="#fca5a5" font-size="10.5" font-family="monospace">ROS 3,0 : 1  →  25 % réfléchi  (Z = 150 Ω · Danger !)</text>
      </svg>
      <div class="diagram-caption">Structure d'un coaxial, impédance Z0 = √(L/C), rôle du Balun et table de correspondance ROS / puissance réfléchie</div>
    </div>`,

  propagation: () => `
    <div class="diagram-box">
      <svg viewBox="0 0 670 245" width="100%" style="max-width:670px" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Séparation JOUR (gauche) / NUIT (droite) -->
        <text x="208" y="18" fill="#fcd34d" font-size="11.5" font-weight="800" text-anchor="middle">☀️ JOUR (Soleil ionise D, E, F1, F2)</text>
        <text x="532" y="18" fill="#a78bfa" font-size="11.5" font-weight="800" text-anchor="middle">🌙 NUIT (D disparaît · F1+F2 = F)</text>
        <line x1="406" y1="8" x2="406" y2="152" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4 4" stroke-width="1.5"/>

        <!-- Couches ionosphériques (fond) -->
        <rect x="18" y="30" width="382" height="28" rx="6" fill="rgba(6,182,212,0.16)" stroke="rgba(6,182,212,0.45)"/>
        <rect x="414" y="30" width="238" height="44" rx="6" fill="rgba(139,92,246,0.18)" stroke="rgba(139,92,246,0.5)"/>
        <rect x="18" y="62" width="382" height="22" rx="5" fill="rgba(6,182,212,0.1)" stroke="rgba(6,182,212,0.3)"/>
        <rect x="18" y="88" width="382" height="22" rx="5" fill="rgba(139,92,246,0.13)" stroke="rgba(139,92,246,0.35)"/>
        <rect x="18" y="114" width="382" height="24" rx="5" fill="rgba(239,68,68,0.13)" stroke="rgba(239,68,68,0.45)"/>

        <!-- Trajectoires (dessinées SOUS les textes) -->
        <path d="M80 206 L34 26" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.85"/>
        <path d="M80 206 L250 48 L368 196 L496 58 L612 206" stroke="#06b6d4" stroke-width="2.4" opacity="0.82"/>
        <path d="M84 209 Q136 198 182 200" stroke="#f59e0b" stroke-width="2.5"/>

        <!-- Textes des couches (au premier plan, bien lisibles) -->
        <text x="54" y="48" fill="#67e8f9" font-size="10.5" font-weight="700">F2 (220–400 km) : DX 20 m / 15 m / 10 m</text>
        <text x="424" y="49" fill="#c4b5fd" font-size="10.5" font-weight="700">Couche F unique (~300 km)</text>
        <text x="424" y="65" fill="#cbd5e1" font-size="9.5">Ouvre le 80 m / 40 m au DX !</text>
        <text x="54" y="77" fill="#cbd5e1" font-size="10">F1 (150–220 km, jour)</text>
        <text x="54" y="103" fill="#c4b5fd" font-size="10" font-weight="700">E (90–130 km) : rebonds moyens &amp; E-sporadique (été)</text>
        <text x="54" y="130" fill="#fca5a5" font-size="10" font-weight="700">D (50–90 km) : ABSORBE 160 m / 80 m le jour !</text>
        <text x="532" y="124" fill="#6ee7b7" font-size="10" font-weight="700" text-anchor="middle">Pas de couche D → plus d'absorption !</text>

        <!-- Étiquette f > MUF placée bien à l'écart sous la couche D -->
        <rect x="20" y="148" width="112" height="18" rx="4" fill="rgba(15,23,42,0.85)" stroke="rgba(239,68,68,0.5)"/>
        <text x="76" y="160" fill="#fca5a5" font-size="9.5" font-weight="700" text-anchor="middle">f &gt; MUF → espace</text>

        <!-- Terre courbe -->
        <path d="M18 220 Q335 178 652 220" stroke="#10b981" stroke-width="3" fill="rgba(16,185,129,0.08)"/>
        <circle cx="80" cy="210" r="5.5" fill="#f59e0b"/>
        <text x="80" y="234" fill="#f59e0b" font-size="11" font-weight="800" text-anchor="middle">TX</text>

        <circle cx="368" cy="199" r="5" fill="#10b981"/>
        <text x="368" y="232" fill="#10b981" font-size="10.5" font-weight="700" text-anchor="middle">RX (1er bond)</text>

        <circle cx="612" cy="210" r="5" fill="#06b6d4"/>
        <text x="612" y="234" fill="#06b6d4" font-size="10.5" font-weight="700" text-anchor="middle">RX (DX 2e bond)</text>

        <text x="136" y="191" fill="#fcd34d" font-size="9.5" font-weight="700" text-anchor="middle">Onde de sol</text>

        <!-- Zone de silence -->
        <line x1="190" y1="202" x2="356" y2="199" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 3"/>
        <text x="273" y="218" fill="#fca5a5" font-size="10" font-weight="800" text-anchor="middle">Zone de silence (Skip)</text>
      </svg>
      <div class="diagram-caption">Propagation ionosphérique Jour vs Nuit, dépassement de la MUF, multi-bonds et zone de silence</div>
    </div>`
};

// ============================================================
// 1b. SCHÉMAS SVG POUR QUESTIONS D'EXAMEN ANFR (SYMBOLES & CIRCUITS)
// ============================================================
window.RadioApp.Q_SCHEMATICS = {
  sym_zener: () => `<svg viewBox="0 0 220 90" width="220" height="90" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="45" x2="86" y2="45" stroke="#94a3b8" stroke-width="2.6"/>
    <polygon points="86,25 86,65 128,45" stroke="#06b6d4" stroke-width="2.6" fill="rgba(6,182,212,0.18)"/>
    <path d="M120,23 L130,27 L130,63 L140,67" stroke="#f59e0b" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="130" y1="45" x2="200" y2="45" stroke="#94a3b8" stroke-width="2.6"/>
  </svg>`,

  sym_varicap: () => `<svg viewBox="0 0 220 90" width="220" height="90" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="45" x2="82" y2="45" stroke="#94a3b8" stroke-width="2.6"/>
    <polygon points="82,25 82,65 120,45" stroke="#06b6d4" stroke-width="2.6" fill="rgba(6,182,212,0.18)"/>
    <line x1="122" y1="22" x2="122" y2="68" stroke="#f59e0b" stroke-width="3"/>
    <line x1="134" y1="22" x2="134" y2="68" stroke="#f59e0b" stroke-width="3"/>
    <line x1="134" y1="45" x2="200" y2="45" stroke="#94a3b8" stroke-width="2.6"/>
  </svg>`,

  sym_led: () => `<svg viewBox="0 0 220 95" width="220" height="95" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="54" x2="84" y2="54" stroke="#94a3b8" stroke-width="2.6"/>
    <polygon points="84,34 84,74 126,54" stroke="#10b981" stroke-width="2.6" fill="rgba(16,185,129,0.2)"/>
    <line x1="126" y1="34" x2="126" y2="74" stroke="#10b981" stroke-width="2.8"/>
    <line x1="126" y1="54" x2="200" y2="54" stroke="#94a3b8" stroke-width="2.6"/>
    <path d="M110,28 L128,12 M122,12 L128,12 L128,18" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M126,32 L144,16 M138,16 L144,16 L144,22" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,

  sym_npn: () => `<svg viewBox="0 0 220 110" width="220" height="110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="112" cy="55" r="36" stroke="rgba(148,163,184,0.35)" stroke-width="1.6"/>
    <line x1="40" y1="55" x2="96" y2="55" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="96" y1="32" x2="96" y2="78" stroke="#06b6d4" stroke-width="3.6"/>
    <line x1="96" y1="43" x2="132" y2="20" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="132" y1="20" x2="132" y2="8" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="96" y1="67" x2="132" y2="90" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="132" y1="90" x2="132" y2="102" stroke="#94a3b8" stroke-width="2.6"/>
    <polygon points="126,86 116,85 121,76" fill="#f59e0b"/>
  </svg>`,

  sym_pnp: () => `<svg viewBox="0 0 220 110" width="220" height="110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="112" cy="55" r="36" stroke="rgba(148,163,184,0.35)" stroke-width="1.6"/>
    <line x1="40" y1="55" x2="96" y2="55" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="96" y1="32" x2="96" y2="78" stroke="#06b6d4" stroke-width="3.6"/>
    <line x1="96" y1="43" x2="132" y2="20" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="132" y1="20" x2="132" y2="8" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="96" y1="67" x2="132" y2="90" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="132" y1="90" x2="132" y2="102" stroke="#94a3b8" stroke-width="2.6"/>
    <polygon points="103,71 113,72 108,81" fill="#f59e0b"/>
  </svg>`,

  sym_mosfet: () => `<svg viewBox="0 0 220 110" width="220" height="110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="114" cy="55" r="36" stroke="rgba(148,163,184,0.35)" stroke-width="1.6"/>
    <line x1="40" y1="74" x2="90" y2="74" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="90" y1="34" x2="90" y2="76" stroke="#f59e0b" stroke-width="2.8"/>
    <line x1="100" y1="32" x2="100" y2="44" stroke="#06b6d4" stroke-width="3"/>
    <line x1="100" y1="49" x2="100" y2="61" stroke="#06b6d4" stroke-width="3"/>
    <line x1="100" y1="66" x2="100" y2="78" stroke="#06b6d4" stroke-width="3"/>
    <line x1="100" y1="38" x2="132" y2="38" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="132" y1="38" x2="132" y2="10" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="100" y1="72" x2="132" y2="72" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="132" y1="55" x2="132" y2="100" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="100" y1="55" x2="132" y2="55" stroke="#94a3b8" stroke-width="2.4"/>
    <polygon points="103,55 112,50 112,60" fill="#10b981"/>
  </svg>`,

  sym_aop: () => `<svg viewBox="0 0 240 100" width="240" height="100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="24" y1="34" x2="74" y2="34" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="24" y1="66" x2="74" y2="66" stroke="#94a3b8" stroke-width="2.4"/>
    <polygon points="74,16 74,84 166,50" stroke="#06b6d4" stroke-width="2.6" fill="rgba(6,182,212,0.12)"/>
    <text x="86" y="40" fill="#f59e0b" font-size="16" font-weight="800" font-family="monospace">−</text>
    <text x="86" y="72" fill="#10b981" font-size="16" font-weight="800" font-family="monospace">+</text>
    <line x1="166" y1="50" x2="216" y2="50" stroke="#94a3b8" stroke-width="2.4"/>
  </svg>`,

  sym_quartz: () => `<svg viewBox="0 0 220 90" width="220" height="90" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="24" y1="45" x2="84" y2="45" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="84" y1="24" x2="84" y2="66" stroke="#06b6d4" stroke-width="3"/>
    <rect x="96" y="20" width="28" height="50" rx="2" stroke="#f59e0b" stroke-width="2.6" fill="rgba(245,158,11,0.14)"/>
    <line x1="136" y1="24" x2="136" y2="66" stroke="#06b6d4" stroke-width="3"/>
    <line x1="136" y1="45" x2="196" y2="45" stroke="#94a3b8" stroke-width="2.6"/>
  </svg>`,

  ckt_lowpass: () => `<svg viewBox="0 0 290 110" width="290" height="110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="18" y="34" fill="#94a3b8" font-size="11" font-family="monospace">IN</text>
    <text x="262" y="34" fill="#94a3b8" font-size="11" font-family="monospace">OUT</text>
    <line x1="36" y1="30" x2="96" y2="30" stroke="#94a3b8" stroke-width="2.2"/>
    <path d="M96 30 Q106 10 116 30 Q126 10 136 30 Q146 10 156 30 Q166 10 176 30" stroke="#f59e0b" stroke-width="2.6" fill="none"/>
    <line x1="176" y1="30" x2="254" y2="30" stroke="#94a3b8" stroke-width="2.2"/>
    <!-- C1 à la masse -->
    <line x1="72" y1="30" x2="72" y2="54" stroke="#94a3b8" stroke-width="2"/>
    <line x1="58" y1="54" x2="86" y2="54" stroke="#06b6d4" stroke-width="2.8"/>
    <line x1="58" y1="64" x2="86" y2="64" stroke="#06b6d4" stroke-width="2.8"/>
    <line x1="72" y1="64" x2="72" y2="88" stroke="#94a3b8" stroke-width="2"/>
    <!-- C2 à la masse -->
    <line x1="208" y1="30" x2="208" y2="54" stroke="#94a3b8" stroke-width="2"/>
    <line x1="194" y1="54" x2="222" y2="54" stroke="#06b6d4" stroke-width="2.8"/>
    <line x1="194" y1="64" x2="222" y2="64" stroke="#06b6d4" stroke-width="2.8"/>
    <line x1="208" y1="64" x2="208" y2="88" stroke="#94a3b8" stroke-width="2"/>
    <!-- Ligne de masse -->
    <line x1="36" y1="88" x2="254" y2="88" stroke="#64748b" stroke-width="2.4"/>
  </svg>`,

  ckt_highpass: () => `<svg viewBox="0 0 290 110" width="290" height="110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="18" y="34" fill="#94a3b8" font-size="11" font-family="monospace">IN</text>
    <text x="262" y="34" fill="#94a3b8" font-size="11" font-family="monospace">OUT</text>
    <line x1="36" y1="30" x2="88" y2="30" stroke="#94a3b8" stroke-width="2.2"/>
    <line x1="88" y1="16" x2="88" y2="44" stroke="#06b6d4" stroke-width="2.8"/>
    <line x1="98" y1="16" x2="98" y2="44" stroke="#06b6d4" stroke-width="2.8"/>
    <line x1="98" y1="30" x2="188" y2="30" stroke="#94a3b8" stroke-width="2.2"/>
    <line x1="188" y1="16" x2="188" y2="44" stroke="#06b6d4" stroke-width="2.8"/>
    <line x1="198" y1="16" x2="198" y2="44" stroke="#06b6d4" stroke-width="2.8"/>
    <line x1="198" y1="30" x2="254" y2="30" stroke="#94a3b8" stroke-width="2.2"/>
    <!-- Bobine L centrale vers la masse -->
    <line x1="143" y1="30" x2="143" y2="42" stroke="#94a3b8" stroke-width="2"/>
    <path d="M143 42 Q158 47 143 52 Q158 57 143 62 Q158 67 143 72 Q158 77 143 82" stroke="#f59e0b" stroke-width="2.6" fill="none"/>
    <line x1="143" y1="82" x2="143" y2="90" stroke="#94a3b8" stroke-width="2"/>
    <line x1="36" y1="90" x2="254" y2="90" stroke="#64748b" stroke-width="2.4"/>
  </svg>`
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
