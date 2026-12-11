window.RadioApp = window.RadioApp || {};

window.RadioApp.REFERENCE = {
  bands: [
    { band: "160 m", range: "1,810 – 1,850 MHz", regionStatus: "Primaire (Exclusif)", power: "500 W", segment: "HF (MF)", notes: "Propagation nocturne, onde de sol le jour. Attention au bruit atmosphérique." },
    { band: "80 m", range: "3,500 – 3,800 MHz", regionStatus: "Primaire (Partagé)", power: "500 W", segment: "HF", notes: "Liaisons nationales/européennes (NVIS), LSB par convention (< 10 MHz)." },
    { band: "60 m", range: "5 351,5 – 5 366,5 kHz", regionStatus: "Secondaire (Partagé)", power: "15 W PIRE", segment: "HF", notes: "Décision ARCEP 2019-1412 : puissance strictement limitée à 15 W PIRE (EIRP). Bande étroite (15 kHz), USB par convention." },
    { band: "40 m", range: "7,000 – 7,200 MHz", regionStatus: "Primaire (Exclusif)", power: "500 W", segment: "HF", notes: "Très populaire jour et nuit (Europe / DX). LSB par convention." },
    { band: "30 m", range: "10,100 – 10,150 MHz", regionStatus: "Secondaire (Partagé)", power: "500 W", segment: "HF (WARC)", notes: "Bande WARC : CW et modes numériques uniquement, pas de phonie ni concours." },
    { band: "20 m", range: "14,000 – 14,350 MHz", regionStatus: "Primaire (Exclusif)", power: "500 W", segment: "HF", notes: "Reine du DX mondial de jour. USB par convention (≥ 10 MHz). Balises 14,100 MHz." },
    { band: "17 m", range: "18,068 – 18,168 MHz", regionStatus: "Primaire (Exclusif)", power: "500 W", segment: "HF (WARC)", notes: "Bande WARC, pas de concours. Bonne propagation diurne." },
    { band: "15 m", range: "21,000 – 21,450 MHz", regionStatus: "Primaire (Exclusif)", power: "500 W", segment: "HF", notes: "Excellente en période d'activité solaire moyenne à forte. USB." },
    { band: "12 m", range: "24,890 – 24,990 MHz", regionStatus: "Primaire (Exclusif)", power: "500 W", segment: "HF (WARC)", notes: "Bande WARC, pas de concours. Comportement proche du 10 m." },
    { band: "10 m", range: "28,000 – 29,700 MHz", regionStatus: "Primaire (Exclusif)", power: "250 W", segment: "HF", notes: "Plafond spécifique 250 W. FM et relais possibles en haut de bande (> 29,5 MHz)." },
    { band: "6 m", range: "50,000 – 52,000 MHz", regionStatus: "Secondaire (Partagé)", power: "120 W", segment: "VHF", notes: "« Bande magique » : ouvertures E-sporadique en été, propagation troposphérique." },
    { band: "2 m", range: "144,000 – 146,000 MHz", regionStatus: "Primaire (Exclusif)", power: "120 W", segment: "VHF", notes: "Trafic local FM (145,500 appel), relais (-600 kHz), CW/BLU DX (144,0–144,4), satellites." },
    { band: "70 cm", range: "430,000 – 440,000 MHz", regionStatus: "Primaire (430–434) / Secondaire (434–440)", power: "120 W", segment: "UHF", notes: "Relais France : shift +1,6 MHz (analogique) ou −9,4 MHz (numérique/MMDVM) ; −7,6 MHz standard IARU. Satellites, ATV, DMR/D-STAR." },
    { band: "23 cm", range: "1240 – 1300 MHz", regionStatus: "Secondaire (Partagé)", power: "120 W", segment: "UHF / SHF", notes: "Partagé avec la radionavigation (Galileo) et radars. EME, ATV, liaisons hyper." }
  ],

  qCodes: [
    { code: "QRA", question: "Quel est le nom de votre station ?", answer: "Le nom de ma station est..." },
    { code: "QRG", question: "Quelle est ma fréquence exacte ?", answer: "Votre fréquence exacte est... kHz/MHz." },
    { code: "QRH", question: "Ma fréquence varie-t-elle ?", answer: "Votre fréquence varie." },
    { code: "QRI", question: "Quelle est la tonalité de mon émission ?", answer: "La tonalité est 1 (bonne), 2 (variable), 3 (mauvaise)." },
    { code: "QRK", question: "Quelle est l'intelligibilité de mes signaux ?", answer: "L'intelligibilité est de 1 (mauvaise) à 5 (excellente)." },
    { code: "QRL", question: "Êtes-vous occupé ? (La fréquence est-elle occupée ?)", answer: "Je suis occupé / Cette fréquence est occupée." },
    { code: "QRM", question: "Êtes-vous brouillé (interférence humaine/artificielle) ?", answer: "Je suis brouillé (1 = nul à 5 = très fort)." },
    { code: "QRN", question: "Êtes-vous troublé par des parasites atmosphériques ?", answer: "Je suis troublé par des parasites naturels/statiques (1 = nul à 5 = très fort)." },
    { code: "QRO", question: "Dois-je augmenter la puissance d'émission ?", answer: "Augmentez la puissance (forte puissance)." },
    { code: "QRP", question: "Dois-je diminuer la puissance d'émission ?", answer: "Diminuez la puissance (faible puissance, typ. ≤ 5 W CW / 10 W BLU)." },
    { code: "QRQ", question: "Dois-je transmettre plus vite ?", answer: "Transmettez plus vite (en CW)." },
    { code: "QRS", question: "Dois-je transmettre plus lentement ?", answer: "Transmettez plus lentement." },
    { code: "QRT", question: "Dois-je cesser la transmission ?", answer: "Cessez la transmission / Je cesse d'émettre." },
    { code: "QRU", question: "Avez-vous quelque chose pour moi ?", answer: "Je n'ai rien pour vous." },
    { code: "QRV", question: "Êtes-vous prêt ?", answer: "Je suis prêt (à trafiquer / à recevoir)." },
    { code: "QRX", question: "Quand me rappellerez-vous ?", answer: "Veuillez patienter, je vous rappellerai à..." },
    { code: "QRZ", question: "Par qui suis-je appelé ?", answer: "Vous êtes appelé par..." },
    { code: "QSB", question: "La force de mes signaux varie-t-elle (fading) ?", answer: "La force de vos signaux varie (évanouissement/fading)." },
    { code: "QSK", question: "Pouvez-vous m'entendre entre vos signaux ?", answer: "Je peux vous entendre entre mes signaux (break-in intégral)." },
    { code: "QSL", question: "Pouvez-vous accuser réception ?", answer: "J'accuse réception (et carte de confirmation de QSO)." },
    { code: "QSO", question: "Pouvez-vous communiquer avec... ?", answer: "Je peux communiquer avec... (désigne un contact radio)." },
    { code: "QSP", question: "Voulez-vous retransmettre (relayer) à... ?", answer: "Je vais retransmettre à..." },
    { code: "QSY", question: "Dois-je changer de fréquence ?", answer: "Passez sur une autre fréquence (... kHz)." },
    { code: "QTH", question: "Quelle est votre position (lieu géographique) ?", answer: "Ma position est... (QTH Locator ex. JN18eu)." },
    { code: "QTR", question: "Quelle est l'heure exacte (UTC) ?", answer: "L'heure exacte est... UTC." }
  ],

  phonetic: [
    { letter: "A", word: "Alfa (Alpha)", morse: ".-" },
    { letter: "B", word: "Bravo", morse: "-..." },
    { letter: "C", word: "Charlie", morse: "-.-." },
    { letter: "D", word: "Delta", morse: "-.." },
    { letter: "E", word: "Echo", morse: "." },
    { letter: "F", word: "Foxtrot", morse: "..-." },
    { letter: "G", word: "Golf", morse: "--." },
    { letter: "H", word: "Hotel", morse: "...." },
    { letter: "I", word: "India", morse: ".." },
    { letter: "J", word: "Juliett", morse: ".---" },
    { letter: "K", word: "Kilo", morse: "-.-" },
    { letter: "L", word: "Lima", morse: ".-.." },
    { letter: "M", word: "Mike", morse: "--" },
    { letter: "N", word: "November", morse: "-." },
    { letter: "O", word: "Oscar", morse: "---" },
    { letter: "P", word: "Papa", morse: ".--." },
    { letter: "Q", word: "Quebec", morse: "--.-" },
    { letter: "R", word: "Romeo", morse: ".-." },
    { letter: "S", word: "Sierra", morse: "..." },
    { letter: "T", word: "Tango", morse: "-" },
    { letter: "U", word: "Uniform", morse: "..-" },
    { letter: "V", word: "Victor", morse: "...-" },
    { letter: "W", word: "Whiskey", morse: ".--" },
    { letter: "X", word: "X-ray", morse: "-..-" },
    { letter: "Y", word: "Yankee", morse: "-.--" },
    { letter: "Z", word: "Zulu", morse: "--.." },
    { letter: "0", word: "Zéro", morse: "-----" },
    { letter: "1", word: "Un", morse: ".----" },
    { letter: "2", word: "Deux", morse: "..---" },
    { letter: "3", word: "Trois", morse: "...--" },
    { letter: "4", word: "Quatre", morse: "....-" },
    { letter: "5", word: "Cinq", morse: "....." },
    { letter: "6", word: "Six", morse: "-...." },
    { letter: "7", word: "Sept", morse: "--..." },
    { letter: "8", word: "Huit", morse: "---.." },
    { letter: "9", word: "Neuf", morse: "----." }
  ],

  emissionClasses: [
    { code: "A1A", mode: "CW (Télégraphie Morse)", detail: "A = Double bande latérale (amplitude) · 1 = Voie numérique sans sous-porteuse · A = Télégraphie réception auditive" },
    { code: "A3E", mode: "AM (Modulation d'amplitude)", detail: "A = Double bande latérale avec porteuse · 3 = Voie analogique unique · E = Téléphonie (voix)" },
    { code: "J3E", mode: "BLU / SSB (Bande Latérale Unique)", detail: "J = Bande latérale unique à porteuse supprimée · 3 = Analogique · E = Téléphonie (USB/LSB)" },
    { code: "R3E", mode: "BLU à porteuse réduite", detail: "R = Bande latérale unique à porteuse réduite · 3 = Analogique · E = Téléphonie" },
    { code: "F3E", mode: "FM (Modulation de fréquence)", detail: "F = Modulation de fréquence · 3 = Voie analogique unique · E = Téléphonie" },
    { code: "G3E", mode: "PM (Modulation de phase)", detail: "G = Modulation de phase · 3 = Voie analogique unique · E = Téléphonie" },
    { code: "F1B", mode: "RTTY (FSK)", detail: "F = Modulation de fréquence · 1 = Numérique sans sous-porteuse · B = Télégraphie réception automatique" },
    { code: "J2B", mode: "PSK31 / FT8 / AFSK via BLU", detail: "J = BLU porteuse supprimée · 2 = Numérique avec sous-porteuse modulante · B = Télégraphie automatique" },
    { code: "C3F", mode: "ATV (Télévision amateur)", detail: "C = Bande latérale résiduelle · 3 = Analogique · F = Télévision (vidéo)" },
    { code: "F7W", mode: "D-STAR / C4FM (Voix + Data numériques)", detail: "F = Fréquence · 7 = Plusieurs voies numériques · W = Combinaison de téléphonie et données (DMR en TDMA : FXE / FXD)" }
  ],

  prefixes: [
    { prefix: "F (F0, F1, F4, F5, F6, F8)", zone: "France métropolitaine", note: "F4/F5/F6/F8 (et F1 depuis 2012) = classe unique HAREC · F0 = ex-novice (144–146 MHz, 10 W)" },
    { prefix: "TK", zone: "Corse", note: "Départements 2A et 2B" },
    { prefix: "FG", zone: "Guadeloupe", note: "Région 2 UIT (Antilles)" },
    { prefix: "FM", zone: "Martinique", note: "Région 2 UIT (Antilles)" },
    { prefix: "FY", zone: "Guyane française", note: "Région 2 UIT (Amérique du Sud)" },
    { prefix: "FR", zone: "La Réunion", note: "Région 1 UIT (Océan Indien)" },
    { prefix: "FH", zone: "Mayotte", note: "Région 1 UIT (Océan Indien)" },
    { prefix: "FK", zone: "Nouvelle-Calédonie", note: "Région 3 UIT (Pacifique)" },
    { prefix: "FO", zone: "Polynésie française", note: "Région 3 UIT (Pacifique)" },
    { prefix: "FP", zone: "Saint-Pierre-et-Miquelon", note: "Région 2 UIT (Amérique du Nord)" },
    { prefix: "FS / FJ", zone: "Saint-Martin / Saint-Barthélemy", note: "Région 2 UIT" },
    { prefix: "FT", zone: "TAAF (Kerguelen, Crozet, Amsterdam, Terre Adélie)", note: "Expéditions rares" },
    { prefix: "FW", zone: "Wallis-et-Futuna", note: "Région 3 UIT" },
    { prefix: "TM", zone: "Indicatifs spéciaux France", note: "Événements temporaires autorisés par l'ANFR" },
    { prefix: "DL / G / EA / I / ON / HB9", zone: "Allemagne / Angleterre / Espagne / Italie / Belgique / Suisse", note: "Principaux voisins européens (CEPT)" }
  ],

  formulas: [
    { name: "Loi d'Ohm", formula: "U = R × I", units: "U (V), R (Ω), I (A)", tip: "I = U / R et R = U / I" },
    { name: "Puissance électrique", formula: "P = U × I = R × I² = U² / R", units: "P (W)", tip: "En alternatif sinusoïdal avec déphasage φ : P = Ueff × Ieff × cos(φ)" },
    { name: "Résistances en série", formula: "Req = R1 + R2 + ...", units: "Ω", tip: "Identique pour les bobines sans couplage (Leq = L1 + L2)" },
    { name: "Résistances en parallèle", formula: "1/Req = 1/R1 + 1/R2  (pour 2 : (R1×R2)/(R1+R2))", units: "Ω", tip: "Identique pour les condensateurs en série ! En parallèle, Ceq = C1 + C2" },
    { name: "Tension efficace (sinusoïde)", formula: "Ueff = Umax / √2 ≈ 0,707 × Umax", units: "V", tip: "Ucrête-à-crête = 2 × Umax = 2√2 × Ueff" },
    { name: "Fréquence & Période", formula: "f = 1 / T", units: "f (Hz), T (s)", tip: "Pulsation ω = 2πf (rad/s)" },
    { name: "Longueur d'onde", formula: "λ (m) = 300 / f (MHz)", units: "c ≈ 3 × 10⁸ m/s", tip: "Dipôle demi-onde physique : L ≈ 142,5 / f(MHz) (facteur ~0,95)" },
    { name: "Réactance inductive", formula: "XL = 2 × π × f × L", units: "XL (Ω), f (Hz), L (H)", tip: "Augmente avec la fréquence : une bobine bloque la HF et laisse passer le continu" },
    { name: "Réactance capacitive", formula: "XC = 1 / (2 × π × f × C)", units: "XC (Ω), f (Hz), C (F)", tip: "Diminue avec la fréquence : un condensateur bloque le continu et laisse passer la HF" },
    { name: "Impédance RLC série", formula: "Z = √(R² + (XL − XC)²)", units: "Z (Ω)", tip: "À la résonance, XL = XC donc Z = R (minimum en série)" },
    { name: "Fréquence de résonance (Thomson)", formula: "f0 = 1 / (2 × π × √(L × C))", units: "f0 (Hz), L (H), C (F)", tip: "Formule pratique : f0(MHz) ≈ 159,15 / √(L(µH) × C(pF))" },
    { name: "Facteur de qualité & Bande passante", formula: "Q = f0 / BP", units: "Q sans unité", tip: "En série : Q = XL/R. Plus Q est grand, plus le filtre est sélectif." },
    { name: "Décibels en puissance", formula: "G(dB) = 10 × log10(P2 / P1)", units: "dB", tip: "+3 dB = ×2 | +6 dB = ×4 | +10 dB = ×10 | +20 dB = ×100" },
    { name: "Décibels en tension / courant", formula: "G(dB) = 20 × log10(U2 / U1)", units: "dB", tip: "+6 dB = ×2 en tension | +20 dB = ×10 en tension" },
    { name: "Gain dBi vs dBd", formula: "G(dBi) = G(dBd) + 2,15 dB", units: "dB", tip: "Un dipôle demi-onde a un gain de 0 dBd = 2,15 dBi" },
    { name: "ROS / TOS (SWR)", formula: "ROS = (1 + |ρ|) / (1 − |ρ|) = Zmax / Zmin", units: "≥ 1", tip: "ρ = (ZL − Z0) / (ZL + Z0). En fonction des puissances : ROS = (1 + √(Pr/Pi)) / (1 − √(Pr/Pi))" },
    { name: "Règle de Carson (FM)", formula: "BW ≈ 2 × (Δf + Fmax)", units: "Hz", tip: "Δf = excursion de fréquence, Fmax = fréquence audio max (ex. 3 kHz)" },
    { name: "Fréquence image (superhétérodyne)", formula: "Fimage = Fsignal ± 2 × FI", units: "Hz", tip: "+2×FI si FOL > Fsignal (supradyne), −2×FI si FOL < Fsignal (infradyne)" }
  ],

  resistorColors: [
    { name: "Noir", digit: 0, mult: 1, tol: null, hex: "#1e1e24", text: "#ffffff" },
    { name: "Marron", digit: 1, mult: 10, tol: "±1 %", hex: "#7c4724", text: "#ffffff" },
    { name: "Rouge", digit: 2, mult: 100, tol: "±2 %", hex: "#dc2626", text: "#ffffff" },
    { name: "Orange", digit: 3, mult: 1000, tol: null, hex: "#f97316", text: "#111827" },
    { name: "Jaune", digit: 4, mult: 10000, tol: null, hex: "#facc15", text: "#111827" },
    { name: "Vert", digit: 5, mult: 100000, tol: "±0,5 %", hex: "#16a34a", text: "#ffffff" },
    { name: "Bleu", digit: 6, mult: 1000000, tol: "±0,25 %", hex: "#2563eb", text: "#ffffff" },
    { name: "Violet", digit: 7, mult: 10000000, tol: "±0,1 %", hex: "#9333ea", text: "#ffffff" },
    { name: "Gris", digit: 8, mult: null, tol: "±0,05 %", hex: "#6b7280", text: "#ffffff" },
    { name: "Blanc", digit: 9, mult: null, tol: null, hex: "#f8fafc", text: "#111827" },
    { name: "Or", digit: null, mult: 0.1, tol: "±5 %", hex: "#d4af37", text: "#111827" },
    { name: "Argent", digit: null, mult: 0.01, tol: "±10 %", hex: "#cbd5e1", text: "#111827" }
  ]
};

window.RadioApp.USEFUL_LINKS = [
  // Chaînes & Cours Vidéo YouTube
  {
    category: "youtube",
    badge: "▶️ YouTube · Référence",
    title: "Radio-Club F6KGL / F5KFF — Formation complète HAREC",
    url: "https://www.youtube.com/@F6KGL-F5KFF",
    desc: "La chaîne francophone de référence (animée notamment par F6GPX) : saisons complètes « Deviens Radioamateur », cours Réglementation & Technique, exercices corrigés et séances de bachotage ANFR.",
    tags: ["Cours complet", "Coaching", "F6KGL", "F6GPX"]
  },
  {
    category: "youtube",
    badge: "▶️ YouTube · Lives Exam'1",
    title: "F5PBG — Préparation Examen ANFR & Technique Radio",
    url: "https://www.youtube.com/@F5PBG",
    desc: "Lives et replays de préparation au certificat HAREC basés sur Exam'1, explications des pièges d'examen, antennes, SDR et modes numériques (FT8).",
    tags: ["Lives QCM", "Exam'1", "Antennes", "FT8"]
  },
  {
    category: "youtube",
    badge: "▶️ YouTube · Cours structurés",
    title: "F4HTZ — Cours Technique & Réglementation HAREC",
    url: "https://www.youtube.com/@radio.f4htz",
    desc: "Séries de cours vidéo structurés en parallèle du Petit Radioscope Illustré pour croiser explications visuelles et révisions écrites.",
    tags: ["Réglementation", "Technique", "Débutant"]
  },
  {
    category: "youtube",
    badge: "▶️ YouTube · Radio-Club",
    title: "Radio-Club F6KRK (Saint-Quentin-en-Yvelines)",
    url: "https://www.youtube.com/@F6KRK",
    desc: "Conférences techniques, construction d'antennes, mesures RF, expéditions DX et retours d'expérience en radio-club.",
    tags: ["Conférences", "DX", "Mesures RF"]
  },
  {
    category: "youtube",
    badge: "▶️ YouTube · Électronique & RF",
    title: "Électro-Bidouilleur (VE2PID) — Électronique & Mesures",
    url: "https://www.youtube.com/c/bidouilleur",
    desc: "Tutoriels très pédagogiques en français sur l'électronique appliquée, oscilloscopes, analyseurs de spectre, filtres et principes RF.",
    tags: ["Électronique", "Oscilloscope", "Filtres"]
  },
  {
    category: "youtube",
    badge: "▶️ YouTube · Recherche directe",
    title: "Explorer toutes les playlists « Cours Radioamateur ANFR »",
    url: "https://www.youtube.com/results?search_query=cours+licence+radioamateur+ANFR+HAREC",
    desc: "Accès direct aux dernières vidéos, lives et playlists francophones publiées pour préparer l'examen HAREC.",
    tags: ["Playlists", "Nouveautés"]
  },

  // Sites de formation & QCM gratuits
  {
    category: "formation",
    badge: "📚 Formation · PDF",
    title: "Portail F6KGL / F5KFF — Supports de cours officieux",
    url: "https://f6kgl-f5kff.fr",
    desc: "Téléchargement gratuit des cours PDF complets, fiches de synthèse et ressources historiques de préparation à l'examen français.",
    tags: ["PDF", "Fiches", "Gratuit"]
  },
  {
    category: "formation",
    badge: "🎯 Entraînement QCM",
    title: "Exam'1 Web (hébergé par le REF)",
    url: "https://exam1.r-e-f.org/accueil",
    desc: "L'application web historique d'entraînement aux QCM ANFR utilisée par des milliers de candidats radioamateurs en France.",
    tags: ["QCM", "Simulateur", "REF"]
  },
  {
    category: "formation",
    badge: "📖 Cours illustrés",
    title: "Le Petit Radioscope Illustré (F6FET)",
    url: "https://www.leradioscope.fr",
    desc: "Site pédagogique clair et illustré couvrant la réglementation, la technique radio et les premiers pas sur l'air.",
    tags: ["Illustré", "Pédagogie"]
  },

  // Organismes officiels & démarches
  {
    category: "officiel",
    badge: "🏛️ Officiel · Examen",
    title: "ANFR — Espace Radioamateurs & Inscription Examen",
    url: "https://www.anfr.fr/radioamateurs",
    desc: "Portail officiel de l'Agence Nationale des Fréquences : inscription gratuite à l'examen HAREC, centres régionaux, délivrance d'indicatif et déclaration > 5 W PAR.",
    tags: ["Inscription", "Indicatif", "Gratuit"]
  },
  {
    category: "officiel",
    badge: "🇫🇷 Association nationale",
    title: "REF — Réseau des Émetteurs Français",
    url: "https://www.r-e-f.org",
    desc: "Association nationale des radioamateurs français : annuaire des radio-clubs près de chez vous, bureau QSL et veille réglementaire.",
    tags: ["Radio-clubs", "QSL", "Communauté"]
  },
  {
    category: "officiel",
    badge: "⚖️ Réglementation",
    title: "ARCEP — Décision n° 2012-1241 (Bandes & Puissances)",
    url: "https://www.arcep.fr",
    desc: "Autorité de régulation fixant les fréquences, statuts primaire/secondaire et puissances maximales autorisées en France.",
    tags: ["ARCEP", "Bandes", "Législation"]
  },

  // Écoute en direct (sans matériel)
  {
    category: "ecoute",
    badge: "📡 Écoute HF en direct",
    title: "WebSDR.org — Écouter les bandes radioamateurs en ligne",
    url: "http://websdr.org",
    desc: "Écoutez gratuitement les vrais QSO en BLU, CW et modes numériques sur 80 m, 40 m et 20 m depuis votre navigateur sans aucun matériel !",
    tags: ["SDR", "QSO réels", "Gratuit"]
  },
  {
    category: "ecoute",
    badge: "🌍 Carte mondiale SDR",
    title: "KiwiSDR Network — Récepteurs HF dans le monde entier",
    url: "http://rx.linkfanel.net",
    desc: "Carte interactive de centaines de récepteurs HF en direct pour observer la propagation ionosphérique jour/nuit sur tous les continents.",
    tags: ["Propagation", "DX", "Ionosphère"]
  }
];
