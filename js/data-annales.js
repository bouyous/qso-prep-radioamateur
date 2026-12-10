window.RadioApp = window.RadioApp || {};
window.RadioApp.QUESTIONS = window.RadioApp.QUESTIONS || [];

// =========================================================================
// ANNALES & RETOURS D'EXAMENS ANFR (2016–2026) — HAREC / F6KGL / EXAM'1
// +50 Réglementation (R41..R90) & +36 Technique (T55..T90, dont 10 schémas SVG)
// Total banque globale : 180 questions (90 Réglementation + 90 Technique)
// =========================================================================
window.RadioApp.QUESTIONS.push(
  // ===================== RÉGLEMENTATION ANNALES 2016–2026 (R41–R90) =====================
  {
    id: "R41",
    category: "reglementation",
    courseId: "reg-1",
    period: "Réforme 2019–2026",
    question: "Quel est le montant annuel de la redevance radioamateur en France depuis la loi de finances 2019 ?",
    choices: ["46 € par an", "23 € par an", "0 € (supprimée, totalement gratuit)", "15 € tous les 5 ans"],
    answer: 2,
    explanation: "La loi de finances pour 2019 a totalement supprimé la taxe annuelle radioamateur (ex-46 €). L'examen ANFR, l'attribution de l'indicatif et l'usage des bandes sont gratuits en France."
  },
  {
    id: "R42",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "Quelle est la durée de validité du certificat d'opérateur radioamateur (HAREC) une fois obtenu à l'ANFR ?",
    choices: ["5 ans renouvelables", "10 ans", "À vie (sans limite de durée)", "1 an"],
    answer: 2,
    explanation: "Le certificat d'opérateur radioamateur (HAREC) est délivré à vie ; il ne nécessite aucun examen de renouvellement."
  },
  {
    id: "R43",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "Quel délai minimal doit respecter un candidat ayant échoué à une épreuve de l'examen ANFR avant de pouvoir la repasser ?",
    choices: ["15 jours", "1 mois", "2 mois", "6 mois"],
    answer: 2,
    explanation: "Un délai de carence de 2 mois s'applique après un échec avant de pouvoir se réinscrire à l'épreuve échouée."
  },
  {
    id: "R44",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "Dans quelle région de l'UIT se situent la Nouvelle-Calédonie (FK) et la Polynésie française (FO) ?",
    choices: ["Région 1", "Région 2", "Région 3", "Zone internationale hors UIT"],
    answer: 2,
    explanation: "L'Asie et l'Océanie / Pacifique (dont FK Nouvelle-Calédonie, FO Polynésie française et FW Wallis-et-Futuna) appartiennent à la Région 3 de l'UIT."
  },
  {
    id: "R45",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "Dans quelle région de l'UIT se situent La Réunion (FR) et Mayotte (FH) ?",
    choices: ["Région 1", "Région 2", "Région 3", "Région 1 le jour et 3 la nuit"],
    answer: 0,
    explanation: "L'Afrique et l'ouest de l'océan Indien (La Réunion FR, Mayotte FH) sont situés en Région 1 de l'UIT, comme la France métropolitaine."
  },
  {
    id: "R46",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "Quelle est la durée maximale d'un séjour temporaire à l'étranger couvert par la recommandation CEPT T/R 61-01 sans démarche locale ?",
    choices: ["1 mois", "3 mois", "6 mois", "1 an"],
    answer: 1,
    explanation: "La recommandation CEPT T/R 61-01 autorise les séjours temporaires de 3 mois maximum dans les pays signataires sans demander de licence nationale locale."
  },
  {
    id: "R47",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "À quoi correspond la classe d'émission A3E ?",
    choices: [
      "Téléphonie en modulation d'amplitude double bande latérale (AM)",
      "Téléphonie en BLU porteuse supprimée",
      "Télégraphie Morse auditive (CW)",
      "Téléphonie en modulation de fréquence (FM)"
    ],
    answer: 0,
    explanation: "A = modulation d'amplitude double bande latérale avec porteuse complète, 3 = voie analogique unique, E = téléphonie (AM phonie)."
  },
  {
    id: "R48",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "À quoi correspond la classe d'émission G3E ?",
    choices: [
      "Téléphonie en modulation de phase (PM)",
      "Télévision amateur analogique",
      "Téléphonie BLU à porteuse réduite",
      "Transmission numérique FT8"
    ],
    answer: 0,
    explanation: "G = modulation de phase (PM), 3 = voie analogique unique, E = téléphonie. (F3E est la modulation de fréquence)."
  },
  {
    id: "R49",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "Quelle classe d'émission correspond à une transmission numérique via une sous-porteuse audio injectée dans un émetteur BLU (ex. PSK31, FT8, AFSK) ?",
    choices: ["A1A", "J2B", "F3E", "C3F"],
    answer: 1,
    explanation: "J = BLU à porteuse supprimée, 2 = voie numérique avec sous-porteuse modulante (audio BF), B = télégraphie pour réception automatique."
  },
  {
    id: "R50",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "Quelle classe d'émission désigne la télévision amateur analogique à bande latérale résiduelle (ATV) ?",
    choices: ["C3F", "F1B", "A1A", "J3E"],
    answer: 0,
    explanation: "C = bande latérale résiduelle (vestigiale), 3 = signal analogique, F = télévision (vidéo)."
  },
  {
    id: "R51",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "Dans une classe d'émission UIT (ex. R3E), que signifie la première lettre « R » ?",
    choices: [
      "Modulation de fréquence à bande étroite",
      "Bande latérale unique à porteuse réduite",
      "Impulsions modulées en durée",
      "Double bande latérale à porteuse complète"
    ],
    answer: 1,
    explanation: "En BLU (SSB) : H = porteuse complète, R = porteuse réduite, J = porteuse supprimée."
  },
  {
    id: "R52",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "Quel texte français de référence (ARCEP) fixe les conditions techniques d'utilisation des fréquences par les stations radioamateurs ?",
    choices: [
      "Décision ARCEP n° 2012-1241 (et ses modifications)",
      "Recommandation CEPT T/R 61-01",
      "Code de la route article R412",
      "Norme NF C 15-100 uniquement"
    ],
    answer: 0,
    explanation: "La décision ARCEP n° 2012-1241 (homologuée en 2013 et complétée par 2013-1515 et 2019-1412) régit les bandes, puissances et conditions d'exploitation en France."
  },
  {
    id: "R53",
    category: "reglementation",
    courseId: "reg-1",
    period: "Annales ANFR",
    question: "Quel organisme international fédère les associations nationales de radioamateurs (comme le REF en France) et publie les plans de bandes recommandés ?",
    choices: ["L'IARU", "L'ARCEP", "L'ANFR", "L'OACI"],
    answer: 0,
    explanation: "L'IARU (International Amateur Radio Union) regroupe les sociétés nationales (REF en France) et coordonne les plans de bandes par Région (IARU Région 1 pour l'Europe)."
  },
  {
    id: "R54",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "Quel est le préfixe radioamateur de la Guyane française ?",
    choices: ["FG", "FM", "FY", "FR"],
    answer: 2,
    explanation: "FY = Guyane française · FG = Guadeloupe · FM = Martinique · FR = La Réunion."
  },
  {
    id: "R55",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "À quel territoire français correspond le préfixe « FP » ?",
    choices: ["Polynésie française", "Saint-Pierre-et-Miquelon", "Mayotte", "Wallis-et-Futuna"],
    answer: 1,
    explanation: "FP = Saint-Pierre-et-Miquelon (Région 2). FO = Polynésie, FH = Mayotte, FW = Wallis-et-Futuna."
  },
  {
    id: "R56",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "À quels pays européens correspondent respectivement les préfixes « ON » et « HB9 » ?",
    choices: [
      "Pays-Bas et Autriche",
      "Belgique et Suisse",
      "Norvège et Hongrie",
      "Espagne et Allemagne"
    ],
    answer: 1,
    explanation: "ON = Belgique, HB9 = Suisse (PA = Pays-Bas, OE = Autriche, DL = Allemagne, EA = Espagne, I = Italie, G = Angleterre)."
  },
  {
    id: "R57",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "En France, quelle particularité permet de reconnaître l'indicatif d'un radio-club (ex. F6KGL, F5KFF, F4Kxx) ?",
    choices: [
      "Il commence par le préfixe TM",
      "La première lettre du suffixe (après le chiffre) est la lettre « K »",
      "Il ne comporte que 2 lettres au total",
      "Il se termine toujours par /C"
    ],
    answer: 1,
    explanation: "En France, les indicatifs de radio-clubs comportent un « K » immédiatement après le chiffre (ex. F4Kxx, F5Kxx, F6Kxx, F8Kxx)."
  },
  {
    id: "R58",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "À quoi sont réservés les indicatifs commençant par le préfixe « TM » en France ?",
    choices: [
      "Aux stations mobiles maritimes",
      "Aux indicatifs spéciaux temporaires lors d'événements ou manifestations",
      "Aux débutants n'ayant pas encore l'examen",
      "Aux relais VHF uniquement"
    ],
    answer: 1,
    explanation: "TM (Télégraphie / Manifestation) est délivré temporairement par l'ANFR pour des événements spéciaux (commémorations, salons, concours spéciaux)."
  },
  {
    id: "R59",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "Avant d'opérer en mobile maritime (/MM) ou mobile aéronautique (/AM), quelle autorisation préalable est indispensable ?",
    choices: [
      "Aucune autorisation particulière",
      "L'accord explicite du commandant de bord (navire ou aéronef)",
      "L'accord du maire du port de départ",
      "Une autorisation de la police maritime"
    ],
    answer: 1,
    explanation: "Toute émission à bord d'un navire (/MM) ou d'un avion (/AM) est soumise à l'autorisation préalable du commandant de bord (sécurité des équipements de bord)."
  },
  {
    id: "R60",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "Que signifie le code Q « QSY » ?",
    choices: [
      "La force de vos signaux varie",
      "Passez sur une autre fréquence / Dois-je changer de fréquence ?",
      "Je vous entends entre mes signaux",
      "Quelle est votre position géographique ?"
    ],
    answer: 1,
    explanation: "QSY = changer de fréquence (ex. « QSY 14 250 kHz »)."
  },
  {
    id: "R61",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "Que signifie le code Q « QSP » ?",
    choices: [
      "Diminuez votre puissance",
      "Voulez-vous retransmettre (relayer) un message à... ?",
      "J'accuse réception",
      "Je n'ai rien pour vous"
    ],
    answer: 1,
    explanation: "QSP = relayer / retransmettre un message à une autre station. (QRP = diminuer la puissance, QSL = accuser réception, QRU = rien pour vous)."
  },
  {
    id: "R62",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "Que signifie le code Q « QSK » en télégraphie (CW) ?",
    choices: [
      "Transmettez plus lentement",
      "Pouvez-vous m'entendre entre vos signaux (trafic en break-in) ?",
      "Votre fréquence varie",
      "Veuillez patienter"
    ],
    answer: 1,
    explanation: "QSK désigne le mode « full break-in » permettant d'écouter la fréquence entre chaque point ou trait manipulé."
  },
  {
    id: "R63",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "Que signifie le code Q « QRH » ?",
    choices: [
      "Votre fréquence varie (dérive / instabilité)",
      "Votre tonalité est mauvaise",
      "Quelle est l'heure UTC ?",
      "Quelle est votre fréquence exacte ?"
    ],
    answer: 0,
    explanation: "QRH signale une variation / dérive de fréquence. (QRG = fréquence exacte, QRI = tonalité, QTR = heure UTC)."
  },
  {
    id: "R64",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "Que signifie le code Q « QRZ? » ?",
    choices: [
      "Qui m'appelle ? / Par qui suis-je appelé ?",
      "Dois-je cesser d'émettre ?",
      "Êtes-vous prêt ?",
      "Quelle est votre localisation ?"
    ],
    answer: 0,
    explanation: "QRZ? signifie « Qui m'appelle ? » (très utilisé en concours ou pile-up pour reprendre le prochain correspondant)."
  },
  {
    id: "R65",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "En télégraphie (CW), que signifie le signal de procédure « KN » envoyé à la fin d'une transmission ?",
    choices: [
      "Appel général à toutes les stations",
      "Invitation à transmettre uniquement à la station appelée (à vous seul)",
      "Fin définitive de la liaison",
      "Répétez s'il vous plaît"
    ],
    answer: 1,
    explanation: "K = « à vous » (toute station peut répondre), KN = « à vous seul » (uniquement la station désignée), SK = fin définitive du contact."
  },
  {
    id: "R66",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "En radiotélégraphie (CW), quels sont les 3 signaux correspondant respectivement à la détresse, l'urgence et la sécurité ?",
    choices: [
      "SOS · XXX · TTT",
      "CQ · QRT · QSL",
      "MAYDAY · SOS · PAN",
      "RRR · KKK · SSS"
    ],
    answer: 0,
    explanation: "En CW : SOS = détresse (MAYDAY en phonie), XXX = urgence (PAN PAN), TTT = sécurité (SÉCURITÉ)."
  },
  {
    id: "R67",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "Comment épelle-t-on « W X Y Z » en alphabet phonétique international (OTAN / UIT) ?",
    choices: [
      "Washington X-ray Yankee Zéro",
      "Whiskey X-ray Yankee Zulu",
      "William Xénon Yoyo Zèbre",
      "Whiskey X-ray Yellow Zulu"
    ],
    answer: 1,
    explanation: "W = Whiskey, X = X-ray, Y = Yankee, Z = Zulu."
  },
  {
    id: "R68",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "Quel est l'objet du code « QTH Locator » (ex. JN18eu) utilisé par les radioamateurs ?",
    choices: [
      "Indiquer la puissance de l'émetteur",
      "Localiser précisément la position géographique d'une station sur le globe (système Maidenhead)",
      "Identifier la classe d'émission",
      "Indiquer le numéro de département postal uniquement"
    ],
    answer: 1,
    explanation: "Le QTH Locator (système Maidenhead, 6 caractères comme JN18eu pour Paris) code la latitude et la longitude afin de calculer rapidement distance et azimut."
  },
  {
    id: "R69",
    category: "reglementation",
    courseId: "reg-2",
    period: "Annales ANFR",
    question: "Un radioamateur peut-il transmettre un message au nom d'un tiers (trafic de tiers) à caractère commercial ou professionnel ?",
    choices: [
      "Oui, gratuitement",
      "Non, les communications pour le compte de tiers ou à but lucratif/commercial sont interdites (hors cas de détresse/sécurité civile)",
      "Oui, uniquement sur la bande des 2 mètres",
      "Oui, en mode numérique"
    ],
    answer: 1,
    explanation: "Le service d'amateur est strictement non pécuniaire et réservé aux communications entre radioamateurs (hors réquisition/détresse/sécurité civile type ADRASEC)."
  },
  {
    id: "R70",
    category: "reglementation",
    courseId: "reg-3",
    period: "Réforme 2013–2026",
    question: "Quelle est la puissance maximale autorisée en France sur les bandes 2200 m (135,7–137,8 kHz) et 630 m (472–479 kHz) ?",
    choices: ["1 W PIRE", "15 W PIRE", "120 W PCSE", "500 W PCSE"],
    answer: 0,
    explanation: "Les deux bandes très basses fréquences (2200 m et 630 m) ont un statut secondaire et sont strictement limitées à 1 W PIRE (EIRP)."
  },
  {
    id: "R71",
    category: "reglementation",
    courseId: "reg-3",
    period: "Annales ANFR",
    question: "Quelles sont les limites exactes de la bande des 160 mètres autorisée en France métropolitaine ?",
    choices: ["1,800 à 2,000 MHz", "1,810 à 1,850 MHz", "1,850 à 1,950 MHz", "1,750 à 1,850 MHz"],
    answer: 1,
    explanation: "En France métropolitaine (décision ARCEP 2012-1241), la bande des 160 m s'étend de 1,810 à 1,850 MHz (1 810 à 1 850 kHz), statut primaire exclusif, 500 W max."
  },
  {
    id: "R72",
    category: "reglementation",
    courseId: "reg-3",
    period: "Annales ANFR",
    question: "Quelles sont les limites de la bande des 80 mètres en Région 1 (France) ?",
    choices: ["3,500 à 3,800 MHz", "3,500 à 4,000 MHz", "3,600 à 3,900 MHz", "3,000 à 3,500 MHz"],
    answer: 0,
    explanation: "En Région 1, la bande des 80 m va de 3,500 à 3,800 MHz (3,5–4,0 MHz est la limite de la Région 2 / Amériques)."
  },
  {
    id: "R73",
    category: "reglementation",
    courseId: "reg-3",
    period: "Annales ANFR",
    question: "Quelles sont les limites de la bande des 15 mètres ?",
    choices: ["21,000 à 21,200 MHz", "21,000 à 21,450 MHz", "21,100 à 21,500 MHz", "20,000 à 21,000 MHz"],
    answer: 1,
    explanation: "La bande des 15 m s'étend de 21,000 à 21,450 MHz dans les trois régions UIT (statut primaire exclusif, 500 W max en France)."
  },
  {
    id: "R74",
    category: "reglementation",
    courseId: "reg-3",
    period: "Annales ANFR",
    question: "Quelles sont les limites de la bande des 6 mètres autorisée en France métropolitaine et son statut ?",
    choices: [
      "50,000 à 54,000 MHz — Primaire",
      "50,000 à 52,000 MHz — Secondaire (120 W max)",
      "50,000 à 51,000 MHz — Primaire (500 W max)",
      "51,000 à 53,000 MHz — Secondaire (15 W max)"
    ],
    answer: 1,
    explanation: "En France métropolitaine, la bande des 6 m s'étend de 50 à 52 MHz, en statut secondaire partagé, avec une puissance maximale de 120 W sortie émetteur."
  },
  {
    id: "R75",
    category: "reglementation",
    courseId: "reg-3",
    period: "Annales ANFR",
    question: "Quelles sont les limites de la bande des 70 centimètres (UHF) en France ?",
    choices: ["430,000 à 440,000 MHz", "420,000 à 450,000 MHz", "433,000 à 434,000 MHz", "440,000 à 446,000 MHz"],
    answer: 0,
    explanation: "En Région 1 (France), la bande des 70 cm s'étend de 430 à 440 MHz (120 W max)."
  },
  {
    id: "R76",
    category: "reglementation",
    courseId: "reg-3",
    period: "Annales ANFR",
    question: "Sur la bande des 30 mètres (10,100 – 10,150 MHz), quels modes d'émission sont prévus par le plan de bande IARU ?",
    choices: [
      "Uniquement la FM et les relais",
      "Télégraphie (CW) et modes numériques étroits uniquement (pas de phonie)",
      "Phonie AM et BLU uniquement",
      "Télévision amateur (ATV)"
    ],
    answer: 1,
    explanation: "La bande WARC des 30 m (50 kHz de large, statut secondaire) est réservée à la CW et aux modes numériques étroits ; la phonie et les concours n'y sont pas pratiqués."
  },
  {
    id: "R77",
    category: "reglementation",
    courseId: "reg-3",
    period: "Annales ANFR",
    question: "Un opérateur émet en LSB (largeur de bande 2,7 kHz) près du bas de la bande des 40 m (limite basse : 7,000 MHz). Quelle fréquence affichée minimale ne doit-il théoriquement jamais franchir vers le bas ?",
    choices: ["6,9973 MHz", "7,0000 MHz", "7,0027 MHz", "7,0100 MHz"],
    answer: 2,
    explanation: "En LSB, la bande latérale s'étale EN DESSOUS de la fréquence affichée. Pour ne pas déborder sous 7,000 MHz, la porteuse supprimée doit rester ≥ 7,000 + 0,0027 = 7,0027 MHz (et en pratique au-dessus du segment CW selon le plan IARU)."
  },
  {
    id: "R78",
    category: "reglementation",
    courseId: "reg-3",
    period: "Annales ANFR",
    question: "Sur la bande des 2 mètres (144–146 MHz), quel est le décalage (shift) standard des relais FM en Région 1 ?",
    choices: ["−600 kHz", "−1,6 MHz", "+5 MHz", "−100 kHz"],
    answer: 0,
    explanation: "En VHF 2 m, le décalage standard entre sortie et entrée de relais FM est de −600 kHz (ex. sortie 145,700 MHz / entrée 145,100 MHz). La fréquence d'appel FM simplex est 145,500 MHz."
  },
  {
    id: "R79",
    category: "reglementation",
    courseId: "reg-3",
    period: "Annales ANFR",
    question: "Quelle est la largeur de bande typique occupée respectivement par une émission CW (A1A), BLU (J3E) et NBFM (F3E) ?",
    choices: [
      "CW ≈ 500 Hz · BLU ≈ 2,7 kHz · NBFM ≈ 12 kHz",
      "CW ≈ 6 kHz · BLU ≈ 12 kHz · NBFM ≈ 500 Hz",
      "CW ≈ 2,7 kHz · BLU ≈ 500 Hz · NBFM ≈ 100 kHz",
      "Toutes occupent exactement 3 kHz"
    ],
    answer: 0,
    explanation: "Du plus étroit au plus large : CW ≈ 500 Hz (ou moins), BLU (SSB) ≈ 2,7 kHz, AM ≈ 6 kHz, NBFM amateur ≈ 12 à 16 kHz."
  },
  {
    id: "R80",
    category: "reglementation",
    courseId: "reg-3",
    period: "Annales ANFR",
    question: "Quelle bande latérale utilise-t-on par convention sur la bande des 60 mètres (5 351,5 – 5 366,5 kHz) malgré sa fréquence inférieure à 10 MHz ?",
    choices: ["LSB", "USB (seule exception sous 10 MHz)", "DSB", "FM large bande"],
    answer: 1,
    explanation: "Contrairement au 160 m, 80 m et 40 m (en LSB), la bande des 60 m utilise la bande latérale supérieure (USB) par convention internationale."
  },
  {
    id: "R81",
    category: "reglementation",
    courseId: "reg-4",
    period: "Annales ANFR",
    question: "Combien de temps le journal de trafic (logbook) obligatoire doit-il être conservé selon l'article 6 de la décision ARCEP n° 2012-1241 ?",
    choices: ["3 mois", "6 mois", "Au moins 1 an à compter de la dernière inscription", "10 ans"],
    answer: 2,
    explanation: "L'article 6 de la décision ARCEP n° 2012-1241 impose de conserver le journal de trafic pendant au moins 1 an à compter de la dernière inscription et de le présenter aux agents de l'ANFR en cas de contrôle."
  },
  {
    id: "R82",
    category: "reglementation",
    courseId: "reg-4",
    period: "Annales ANFR",
    question: "Dans quel délai devez-vous déclarer à l'ANFR une station fixe dépassant 5 W PAR (ou signaler un changement d'adresse) ?",
    choices: ["Sous 48 heures", "Dans les 2 mois", "Sous 1 an", "Uniquement sur demande du maire"],
    answer: 1,
    explanation: "La déclaration d'une station fixe > 5 W PAR (ou toute modification d'adresse/implantation) doit être effectuée dans les 2 mois via le téléservice de l'ANFR."
  },
  {
    id: "R83",
    category: "reglementation",
    courseId: "reg-4",
    period: "Annales ANFR",
    question: "Dans une installation électrique domestique 230 V normalisée, quelle est la couleur réglementaire du conducteur de protection (Terre) et du Neutre ?",
    choices: [
      "Terre : Bleu · Neutre : Vert/Jaune",
      "Terre : Vert/Jaune · Neutre : Bleu",
      "Terre : Rouge · Neutre : Noir",
      "Terre : Marron · Neutre : Gris"
    ],
    answer: 1,
    explanation: "Norme NF C 15-100 : Vert/Jaune est exclusivement réservé à la Terre ; Bleu est réservé au Neutre ; les autres couleurs (rouge, marron, noir…) servent à la Phase."
  },
  {
    id: "R84",
    category: "reglementation",
    courseId: "reg-4",
    period: "Annales ANFR",
    question: "À partir de quelle intensité de courant alternatif (50 Hz) traversant la cage thoracique existe-t-il un risque mortel par fibrillation cardiaque ?",
    choices: ["1 mA", "5 mA", "Environ 30 à 50 mA", "10 A uniquement"],
    answer: 2,
    explanation: "Dès 30 à 50 mA en 50 Hz, le courant peut provoquer une tétanisation respiratoire et une fibrillation cardiaque mortelle — d'où le seuil de déclenchement à 30 mA des disjoncteurs différentiels domestiques."
  },
  {
    id: "R85",
    category: "reglementation",
    courseId: "reg-4",
    period: "Annales ANFR",
    question: "Un voisin constate que sa télévision est brouillée lors de vos émissions sur 14 MHz alors que votre émetteur est propre (aucune harmonique). Quel filtre placé à l'entrée du téléviseur victime peut résoudre le problème ?",
    choices: [
      "Un filtre passe-bas coupant à 30 MHz",
      "Un filtre passe-haut coupant vers 40–50 MHz (bloque la HF radioamateur et laisse passer la TV)",
      "Un amplificateur large bande supplémentaire",
      "Un condensateur de 1000 µF"
    ],
    answer: 1,
    explanation: "Un filtre passe-haut à l'entrée du téléviseur bloque la fréquence fondamentale HF (14 MHz) qui sature le préampli TV, tout en laissant passer les fréquences TNT (UHF > 470 MHz)."
  },
  {
    id: "R86",
    category: "reglementation",
    courseId: "reg-4",
    period: "Annales ANFR",
    question: "À l'approche d'un orage, quelle est la mesure la plus sûre pour protéger sa station radioamateur contre la foudre ?",
    choices: [
      "Mettre simplement l'émetteur sur OFF",
      "Débrancher physiquement les câbles coaxiaux des antennes et l'alimentation secteur (et relier les antennes à la terre extérieure)",
      "Augmenter la valeur du fusible secteur",
      "Baisser la puissance de l'émetteur à 5 W"
    ],
    answer: 1,
    explanation: "Un interrupteur interne n'arrête jamais la haute tension d'un coup de foudre : il faut déconnecter physiquement les câbles d'antenne et le secteur."
  },
  {
    id: "R87",
    category: "reglementation",
    courseId: "reg-4",
    period: "Annales ANFR",
    question: "Pourquoi doit-on éviter de toucher l'extrémité rayonnante d'une antenne dipôle ou fouet pendant une émission HF ?",
    choices: [
      "Cela peut provoquer une brûlure HF profonde en raison de la très haute tension présente aux extrémités",
      "Cela fait baisser la fréquence de 50 Hz",
      "Cela démagnétise le câble coaxial",
      "Il n'y a aucun danger en dessous de 1 000 W"
    ],
    answer: 0,
    explanation: "Aux extrémités d'un dipôle se trouve un ventre de tension (plusieurs centaines à milliers de volts HF), pouvant causer de graves brûlures par effet thermique."
  },
  {
    id: "R88",
    category: "reglementation",
    courseId: "reg-4",
    period: "Annales ANFR",
    question: "Que signifient les recommandations ICNIRP (reprises en France par le décret 2002-775) pour une station radioamateur ?",
    choices: [
      "Les limites d'exposition du public aux champs électromagnétiques à respecter autour des antennes",
      "La liste des indicatifs disponibles",
      "Le tarif des équipements radio",
      "Les règles des concours internationaux"
    ],
    answer: 0,
    explanation: "Les valeurs limites ICNIRP (décret 2002-775) fixent les niveaux maximaux de champ électrique/magnétique auxquels le public peut être exposé — particulièrement important avec des antennes directives à fort gain en VHF/UHF."
  },
  {
    id: "R89",
    category: "reglementation",
    courseId: "reg-4",
    period: "Annales ANFR",
    question: "Quelle est la fréquence de la 3e harmonique d'une émission fondamentale sur 14,200 MHz ?",
    choices: ["28,400 MHz", "42,600 MHz", "56,800 MHz", "17,200 MHz"],
    answer: 1,
    explanation: "La n-ième harmonique d'une fréquence f vaut n × f. Ici la 3e harmonique vaut 3 × 14,200 = 42,600 MHz (2e harmonique = 28,400 MHz)."
  },
  {
    id: "R90",
    category: "reglementation",
    courseId: "reg-4",
    period: "Annales ANFR",
    question: "Quel élément peut provoquer des brouillages radioélectriques (TVI/RFI) dans la maison même lorsque l'émetteur n'émet aucune harmonique ?",
    choices: [
      "Des courants HF circulant sur l'extérieur de la tresse du câble coaxial (courants de gaine) et un manque d'immunité CEM des appareils domestiques",
      "L'utilisation d'une charge fictive 50 Ω",
      "Un ROS de 1 : 1",
      "La tenue d'un journal de trafic en heure UTC"
    ],
    answer: 0,
    explanation: "Les courants de gaine (supprimés par un balun de courant / ferrites) font rayonner le coaxial dans l'habitation, ce qui peut être détecté directement par les câbles audio/TV mal blindés."
  },

  // ===================== TECHNIQUE ANNALES 2016–2026 (T55–T90) =====================
  // --- 10 QUESTIONS SCHÉMAS SVG OFFICIELS ANFR (T55–T64) ---
  {
    id: "T55",
    category: "technique",
    courseId: "tech-3",
    period: "Schéma ANFR",
    schematic: "sym_zener",
    question: "Quel composant électronique est représenté par ce symbole normalisé ?",
    choices: ["Une diode Zener", "Une diode Varicap", "Une diode électroluminescente (LED)", "Un thyristor"],
    answer: 0,
    explanation: "La barre de cathode en forme de « Z » stylisé caractérise une diode Zener, utilisée en polarisation inverse pour stabiliser une tension continue."
  },
  {
    id: "T56",
    category: "technique",
    courseId: "tech-3",
    period: "Schéma ANFR",
    schematic: "sym_varicap",
    question: "Quel composant est représenté par ce symbole, très utilisé dans les VCO et synthétiseurs PLL ?",
    choices: ["Une diode Zener", "Une diode à capacité variable (Varicap / Varactor)", "Une photodiode", "Un condensateur électrolytique"],
    answer: 1,
    explanation: "L'association du symbole de diode et des deux traits parallèles d'un condensateur représente une diode Varicap (sa capacité varie selon la tension continue inverse appliquée)."
  },
  {
    id: "T57",
    category: "technique",
    courseId: "tech-3",
    period: "Schéma ANFR",
    schematic: "sym_led",
    question: "Quel composant électronique correspond à ce symbole ?",
    choices: ["Une photodiode réceptrice", "Une diode électroluminescente (LED)", "Une diode tunnel", "Une diode Schottky"],
    answer: 1,
    explanation: "Les deux flèches sortantes indiquent l'émission de lumière : il s'agit d'une LED (si les flèches pointaient vers la diode, ce serait une photodiode)."
  },
  {
    id: "T58",
    category: "technique",
    courseId: "tech-3",
    period: "Schéma ANFR",
    schematic: "sym_npn",
    question: "Quel type de transistor est représenté par ce symbole (flèche sur l'émetteur pointant vers l'extérieur) ?",
    choices: ["Transistor bipolaire NPN", "Transistor bipolaire PNP", "Transistor JFET canal N", "Transistor MOSFET"],
    answer: 0,
    explanation: "Sur un transistor bipolaire NPN, la flèche de l'émetteur pointe vers l'EXTÉRIEUR (mnémotechnique : « Ne Pointe pas Dedans » / flèche sortante = NPN)."
  },
  {
    id: "T59",
    category: "technique",
    courseId: "tech-3",
    period: "Schéma ANFR",
    schematic: "sym_pnp",
    question: "Quel type de transistor est représenté par ce symbole (flèche sur l'émetteur pointant vers la base) ?",
    choices: ["Transistor bipolaire NPN", "Transistor bipolaire PNP", "Transistor MOSFET canal P", "Amplificateur opérationnel"],
    answer: 1,
    explanation: "La flèche de l'émetteur pointe vers l'INTÉRIEUR (vers la base) : c'est un transistor bipolaire PNP (« Pointe vers l'iNtérieur »)."
  },
  {
    id: "T60",
    category: "technique",
    courseId: "tech-3",
    period: "Schéma ANFR",
    schematic: "sym_mosfet",
    question: "Quel composant à grille isolée (commandé en tension avec très haute impédance d'entrée) est représenté ci-dessus ?",
    choices: ["Un transistor bipolaire NPN", "Un transistor MOSFET (à enrichissement)", "Un pont redresseur", "Un transformateur RF"],
    answer: 1,
    explanation: "La barre verticale isolée (grille G séparée du canal en 3 segments) est la signature caractéristique d'un transistor MOSFET."
  },
  {
    id: "T61",
    category: "technique",
    courseId: "tech-3",
    period: "Schéma ANFR",
    schematic: "sym_aop",
    question: "Quel composant actif intégré est représenté par ce symbole triangle avec entrées « − » et « + » ?",
    choices: ["Une porte logique ET", "Un amplificateur opérationnel (AOP)", "Un mélangeur équilibré", "Une diode de détection"],
    answer: 1,
    explanation: "Le triangle muni d'une entrée inverseuse (−) et d'une entrée non-inverseuse (+) est le symbole d'un amplificateur opérationnel (AOP)."
  },
  {
    id: "T62",
    category: "technique",
    courseId: "tech-3",
    period: "Schéma ANFR",
    schematic: "sym_quartz",
    question: "Quel composant piézoélectrique de très haute stabilité en fréquence (facteur Q très élevé) est représenté ici ?",
    choices: ["Un condensateur variable", "Un résonateur à quartz", "Une bobine à noyau ferrite", "Un fusible thermique"],
    answer: 1,
    explanation: "Le rectangle entre deux électrodes parallèles représente un cristal de quartz, utilisé dans les oscillateurs de référence et les filtres FI très sélectifs."
  },
  {
    id: "T63",
    category: "technique",
    courseId: "tech-3",
    period: "Schéma ANFR",
    schematic: "ckt_lowpass",
    question: "Quelle est la fonction de ce filtre LC en Pi (bobine en série et deux condensateurs reliés à la masse) ?",
    choices: ["Filtre passe-bas", "Filtre passe-haut", "Filtre coupe-bande", "Pont de Graetz"],
    answer: 0,
    explanation: "La bobine en série bloque les hautes fréquences tandis que les condensateurs évacuent les hautes fréquences vers la masse : c'est un filtre passe-bas (typique en sortie d'émetteur HF)."
  },
  {
    id: "T64",
    category: "technique",
    courseId: "tech-3",
    period: "Schéma ANFR",
    schematic: "ckt_highpass",
    question: "Quelle est la fonction de ce filtre LC en T (condensateurs en série et bobine reliée à la masse) ?",
    choices: ["Filtre passe-bas", "Filtre passe-haut", "Circuit bouchon parallèle", "Atténuateur résistif"],
    answer: 1,
    explanation: "Les condensateurs en série bloquent le continu et les basses fréquences, tandis que la bobine en dérivation court-circuite les basses fréquences à la masse : c'est un filtre passe-haut."
  },

  // --- NOUVEAUX THÈMES ANNALES 2020–2026 : DSP / SDR / AOP / OSCILLATEURS / CALCULS (T65–T90) ---
  {
    id: "T65",
    category: "technique",
    courseId: "tech-4",
    period: "Nouveau 2021–2026 (DSP/SDR)",
    question: "Selon le théorème d'échantillonnage de Nyquist-Shannon, quelle fréquence minimale d'échantillonnage (féch) doit avoir un convertisseur CAN pour numériser sans repliement un signal contenant des fréquences jusqu'à 10 kHz ?",
    choices: ["Au moins 5 kHz", "Au moins 10 kHz", "Strictement supérieure à 20 kHz (> 2 × Fmax)", "Au moins 100 kHz"],
    answer: 2,
    explanation: "Le théorème de Nyquist-Shannon impose féch > 2 × Fmax. Pour numériser jusqu'à 10 kHz sans repliement de spectre (aliasing), il faut échantillonner à plus de 20 kHz."
  },
  {
    id: "T66",
    category: "technique",
    courseId: "tech-4",
    period: "Nouveau 2021–2026 (DSP/SDR)",
    question: "Dans un récepteur SDR (Software Defined Radio), quel est le rôle du filtre passe-bas placé juste AVANT le convertisseur analogique-numérique (CAN / ADC) ?",
    choices: [
      "Amplifier la puissance vers l'antenne",
      "Éviter le repliement de spectre (filtre anti-repliement / anti-aliasing)",
      "Convertir le signal numérique en audio",
      "Alimenter le processeur en 12 V"
    ],
    answer: 1,
    explanation: "Un filtre passe-bas anti-repliement (anti-aliasing) coupe toutes les fréquences supérieures à féch / 2 avant le CAN afin qu'elles ne se replient pas sous forme de signaux fantômes dans la bande utile."
  },
  {
    id: "T67",
    category: "technique",
    courseId: "tech-4",
    period: "Nouveau 2021–2026 (DSP/SDR)",
    question: "Que signifient les composantes « I » et « Q » traitées par un récepteur SDR ou un DSP ?",
    choices: [
      "Intensité et Qualité",
      "Deux signaux en phase (In-phase) et en quadrature de phase (déphasés de 90°)",
      "Impédance et Quartz",
      "Information et Quantité"
    ],
    answer: 1,
    explanation: "I (In-phase) et Q (Quadrature, déphasé de 90°) permettent de connaître à la fois l'amplitude et la phase instantanée du signal, donc de distinguer les fréquences au-dessus et en dessous de l'oscillateur local (USB/LSB) et de démoduler tous les modes par logiciel."
  },
  {
    id: "T68",
    category: "technique",
    courseId: "tech-4",
    period: "Nouveau 2021–2026 (DSP/SDR)",
    question: "Dans un émetteur/récepteur à traitement numérique (DSP), que fait respectivement un CAN (ADC) et un CNA (DAC) ?",
    choices: [
      "Le CAN convertit un signal analogique en numérique ; le CNA convertit un signal numérique en analogique",
      "Le CAN convertit un signal numérique en analogique ; le CNA fait l'inverse",
      "Les deux servent uniquement à mesurer le ROS",
      "Les deux remplacent l'antenne"
    ],
    answer: 0,
    explanation: "CAN = Convertisseur Analogique → Numérique (ADC en anglais) ; CNA = Convertisseur Numérique → Analogique (DAC)."
  },
  {
    id: "T69",
    category: "technique",
    courseId: "tech-3",
    period: "Annales ANFR",
    question: "Un amplificateur opérationnel (AOP) idéal monté en amplificateur inverseur possède une résistance d'entrée R1 = 10 kΩ et une résistance de contre-réaction R2 = 100 kΩ. Quel est son gain en tension ?",
    choices: ["−10", "+10", "−0,1", "−110"],
    answer: 0,
    explanation: "En montage AOP inverseur, le gain en tension vaut G = −R2 / R1 = −100 kΩ / 10 kΩ = −10 (le signe moins indique une inversion de phase de 180°)."
  },
  {
    id: "T70",
    category: "technique",
    courseId: "tech-3",
    period: "Annales ANFR",
    question: "Quel est le rôle d'un AOP monté en « suiveur de tension » (sortie reliée directement à l'entrée inverseuse « − ») ?",
    choices: [
      "Multiplier la tension par 100",
      "Adapter les impédances (très haute impédance d'entrée, très basse impédance de sortie, gain unitaire = +1)",
      "Redresser une tension alternative",
      "Inverser la polarité de la tension"
    ],
    answer: 1,
    explanation: "Le montage suiveur a un gain en tension de +1 (Us = Ue), une impédance d'entrée quasi infinie et une impédance de sortie quasi nulle : parfait comme étage tampon (buffer)."
  },
  {
    id: "T71",
    category: "technique",
    courseId: "tech-4",
    period: "Annales ANFR",
    question: "Dans un synthétiseur de fréquence à boucle à verrouillage de phase (PLL), quel bloc compare la phase de l'oscillateur divisé avec celle d'un quartz de référence ?",
    choices: ["Le comparateur de phase", "Le filtre passe-bas d'antenne", "Le modulateur équilibré", "Le détecteur d'enveloppe"],
    answer: 0,
    explanation: "Une PLL associe un VCO, un diviseur programmable (/N), un oscillateur de référence à quartz et un comparateur de phase qui génère la tension de commande du VCO (via un filtre de boucle)."
  },
  {
    id: "T72",
    category: "technique",
    courseId: "tech-4",
    period: "Annales ANFR",
    question: "Quelle différence matérielle distingue immédiatement un oscillateur Colpitts d'un oscillateur Hartley ?",
    choices: [
      "Le Colpitts utilise un pont diviseur capacitif (2 condensateurs + 1 bobine) ; le Hartley utilise une bobine à prise intermédiaire (2 inductances + 1 condensateur)",
      "Le Colpitts ne fonctionne qu'en continu",
      "Le Hartley ne contient aucune bobine",
      "Le Colpitts fonctionne uniquement en UHF"
    ],
    answer: 0,
    explanation: "Mnémotechnique classique ANFR : Colpitts commence par C → 2 Condensateurs ; Hartley (bobine) → bobine à prise (L1/L2)."
  },
  {
    id: "T73",
    category: "technique",
    courseId: "tech-4",
    period: "Annales ANFR",
    question: "Un signal FM d'excursion Δf = 1 kHz traverse un tripleur de fréquence (×3). Quelle est l'excursion de fréquence en sortie ?",
    choices: ["1 kHz (inchangée)", "3 kHz (multipliée par 3)", "333 Hz (divisée par 3)", "9 kHz"],
    answer: 1,
    explanation: "Un multiplicateur de fréquence (×N) multiplie à la fois la fréquence porteuse ET l'excursion de fréquence Δf par N : ici 1 kHz × 3 = 3 kHz."
  },
  {
    id: "T74",
    category: "technique",
    courseId: "tech-4",
    period: "Annales ANFR",
    question: "Que produit un taux de modulation supérieur à 100 % (surmodulation) sur un émetteur en modulation d'amplitude (AM) ?",
    choices: [
      "Une amélioration de la portée sans inconvénient",
      "Une distorsion audio sévère et un élargissement excessif du spectre (éclaboussures / splatters sur les fréquences voisines)",
      "Une réduction de moitié de la largeur de bande",
      "Un passage automatique en FM"
    ],
    answer: 1,
    explanation: "Au-delà de 100 % de modulation AM, la porteuse s'annule sur les creux, créant un écrêtage brutal qui génère de fortes distorsions et des rayonnements hors bande (splatters)."
  },
  {
    id: "T75",
    category: "technique",
    courseId: "tech-1",
    period: "Annales ANFR",
    question: "Trois résistances identiques de 150 Ω sont branchées en PARALLÈLE. Quelle est la résistance équivalente ?",
    choices: ["450 Ω", "150 Ω", "50 Ω", "30 Ω"],
    answer: 2,
    explanation: "Pour N résistances identiques en parallèle : Req = R / N = 150 / 3 = 50 Ω (très pratique pour fabriquer une charge fictive 50 Ω !)."
  },
  {
    id: "T76",
    category: "technique",
    courseId: "tech-1",
    period: "Annales ANFR",
    question: "Une résistance porte les anneaux : Marron – Noir – Orange – Or. Quelle est sa valeur ?",
    choices: ["100 Ω ±5 %", "1 kΩ ±5 %", "10 kΩ ±5 %", "100 kΩ ±5 %"],
    answer: 2,
    explanation: "Marron = 1, Noir = 0, Orange = ×1 000 (10³), Or = ±5 % → 10 × 1 000 = 10 000 Ω = 10 kΩ ±5 %."
  },
  {
    id: "T77",
    category: "technique",
    courseId: "tech-1",
    period: "Annales ANFR",
    question: "Un transceiver alimenté sous 13,8 V consomme 20 A en émission pour une puissance HF de sortie de 100 W. Quelle puissance approximative est dissipée en chaleur dans le poste ?",
    choices: ["100 W", "176 W", "276 W", "376 W"],
    answer: 1,
    explanation: "Puissance consommée Pabs = U × I = 13,8 × 20 = 276 W. Comme 100 W partent en HF, la différence (276 − 100 = 176 W) est dissipée en chaleur !"
  },
  {
    id: "T78",
    category: "technique",
    courseId: "tech-2",
    period: "Annales ANFR",
    question: "Trois condensateurs de 100 pF, 220 pF et 180 pF sont branchés en PARALLÈLE. Quelle est la capacité totale ?",
    choices: ["50 pF", "166 pF", "500 pF", "300 pF"],
    answer: 2,
    explanation: "En parallèle, les capacités des condensateurs s'ADDITIONNENT directement : Ceq = 100 + 220 + 180 = 500 pF."
  },
  {
    id: "T79",
    category: "technique",
    courseId: "tech-2",
    period: "Annales ANFR",
    question: "Un signal sinusoïdal observé à l'oscilloscope a une amplitude crête-à-crête (Ucc) de 20 V. Quelle est sa tension efficace (Ueff) ?",
    choices: ["20 V", "14,14 V", "7,07 V", "10 V"],
    answer: 2,
    explanation: "Umax = Ucc / 2 = 20 / 2 = 10 V. Ensuite Ueff = Umax / √2 = 10 × 0,707 = 7,07 V."
  },
  {
    id: "T80",
    category: "technique",
    courseId: "tech-2",
    period: "Annales ANFR",
    question: "Un signal passe d'une puissance de 100 W à 25 W après traversée d'un câble coaxial. Quelle est l'atténuation de ce câble en décibels ?",
    choices: ["−3 dB", "−4 dB", "−6 dB", "−10 dB"],
    answer: 2,
    explanation: "100 W → 25 W correspond à une division par 4 en puissance : 10 × log10(25/100) = 10 × log10(1/4) ≈ −6 dB (−3 dB = ÷2, −6 dB = ÷4)."
  },
  {
    id: "T81",
    category: "technique",
    courseId: "tech-2",
    period: "Annales ANFR",
    question: "Quelle puissance en watts correspond à un niveau de +47 dBm ?",
    choices: ["5 W", "20 W", "50 W", "500 W"],
    answer: 2,
    explanation: "+50 dBm = 100 W. Comme +47 dBm = +50 dBm − 3 dB, on divise 100 W par 2 → 50 W."
  },
  {
    id: "T82",
    category: "technique",
    courseId: "tech-2",
    period: "Annales ANFR",
    question: "Un circuit RLC série comprend R = 40 Ω, XL = 80 Ω et XC = 50 Ω. Quelle est son impédance totale Z ?",
    choices: ["170 Ω", "90 Ω", "50 Ω", "10 Ω"],
    answer: 2,
    explanation: "Réactance résultante : X = XL − XC = 80 − 50 = 30 Ω. Puis Z = √(R² + X²) = √(40² + 30²) = √(1600 + 900) = √2500 = 50 Ω."
  },
  {
    id: "T83",
    category: "technique",
    courseId: "tech-3",
    period: "Annales ANFR",
    question: "Quelle est la fréquence de résonance approximative d'un circuit oscillant composé de L = 1 µH et C = 100 pF ?",
    choices: ["≈ 1,59 MHz", "≈ 15,9 MHz", "≈ 159 MHz", "≈ 50 MHz"],
    answer: 1,
    explanation: "Formule de Thomson pratique : f0(MHz) ≈ 159,15 / √(L(µH) × C(pF)) = 159,15 / √(1 × 100) = 159,15 / 10 ≈ 15,9 MHz."
  },
  {
    id: "T84",
    category: "technique",
    courseId: "tech-3",
    period: "Annales ANFR",
    question: "Dans un circuit LC parallèle (circuit bouchon) idéal, comment se comporte l'impédance à la fréquence de résonance f0 ?",
    choices: [
      "Elle est nulle (court-circuit)",
      "Elle est maximale (très élevée) et purement résistive",
      "Elle vaut exactement 50 Ω",
      "Elle est négative"
    ],
    answer: 1,
    explanation: "Contrairement au circuit série (impédance minimale à f0), un circuit LC parallèle présente une impédance maximale à sa fréquence de résonance f0."
  },
  {
    id: "T85",
    category: "technique",
    courseId: "tech-5",
    period: "Annales ANFR",
    question: "Un émetteur délivre 50 W dans un câble présentant 3 dB de pertes, raccordé à une antenne Yagi de gain 9 dBd. Quelle est la PAR (Puissance Apparente Rayonnée) ?",
    choices: ["50 W", "100 W", "200 W", "400 W"],
    answer: 2,
    explanation: "Bilan en dB : −3 dB (câble) + 9 dBd (antenne) = +6 dB global, soit ×4 en puissance. PAR = 50 W × 4 = 200 W !"
  },
  {
    id: "T86",
    category: "technique",
    courseId: "tech-5",
    period: "Annales ANFR",
    question: "Quel est l'effet principal de l'insertion d'une bobine (self d'allongement) sur un brin d'antenne mobile pour la raccourcir physiquement ?",
    choices: [
      "Elle élargit la bande passante et augmente le gain",
      "Elle permet d'atteindre la résonance avec un brin plus court, mais réduit la bande passante et légèrement le rendement",
      "Elle transforme la polarisation verticale en circulaire",
      "Elle supprime le besoin de plan de sol"
    ],
    answer: 1,
    explanation: "Une antenne raccourcie par self résonne bien à la fréquence voulue, mais son facteur Q augmente (bande passante plus étroite) et les pertes ohmiques dans la bobine diminuent légèrement le rendement."
  },
  {
    id: "T87",
    category: "technique",
    courseId: "tech-7",
    period: "Annales ANFR",
    question: "Un câble coaxial présente un affaiblissement de 6 dB/100 m à 145 MHz. Quelle perte subit un signal sur une longueur de 50 m de ce câble à 145 MHz ?",
    choices: ["1,5 dB", "3 dB (moitié de la puissance perdue)", "6 dB", "12 dB"],
    answer: 1,
    explanation: "L'affaiblissement en dB est proportionnel à la longueur : pour 50 m (la moitié de 100 m), la perte vaut 6 / 2 = 3 dB, soit 50 % de puissance dissipée en chaleur."
  },
  {
    id: "T88",
    category: "technique",
    courseId: "tech-8",
    period: "Annales ANFR",
    question: "Comment évolue l'ouverture des bandes décamétriques hautes (15 m, 12 m, 10 m) lorsque le nombre de taches solaires (cycle de 11 ans) est au maximum ?",
    choices: [
      "Elles deviennent complètement inutilisables",
      "L'ionisation de la couche F2 augmente fortement, ce qui élève la MUF et ouvre ces bandes au DX mondial",
      "Seule la bande des 160 m reste ouverte",
      "Le Soleil n'a aucune influence sur la propagation HF"
    ],
    answer: 1,
    explanation: "Un fort rayonnement UV solaire (maximum du cycle de 11 ans) accroît la densité électronique de la couche F2, faisant monter la MUF au-delà de 28–30 MHz."
  },
  {
    id: "T89",
    category: "technique",
    courseId: "tech-8",
    period: "Annales ANFR",
    question: "Quelle est la cause principale du fading (QSB) observé sur les liaisons HF ionosphériques ?",
    choices: [
      "La variation de tension du secteur 230 V",
      "L'arrivée au récepteur de plusieurs ondes ayant suivi des trajets ionosphériques différents qui interfèrent en phase et en opposition de phase",
      "Un défaut du microphone",
      "La polarisation horizontale du câble coaxial"
    ],
    answer: 1,
    explanation: "Les trajets multiples (ex. 1 bond et 2 bonds, ou fluctuations de densité des couches) font varier continuellement la phase relative des ondes arrivant sur l'antenne, créant des renforcements et des creux (QSB)."
  },
  {
    id: "T90",
    category: "technique",
    courseId: "tech-6",
    period: "Annales ANFR",
    question: "Pour observer correctement un signal HF à l'oscilloscope sans désaccorder le circuit oscillant mesuré, quel accessoire utilise-t-on ?",
    choices: [
      "Un simple fil électrique non blindé",
      "Une sonde atténuatrice haute impédance (10:1) à très faible capacité d'entrée",
      "Un ampèremètre en série",
      "Un pont de diodes"
    ],
    answer: 1,
    explanation: "Une sonde 10:1 présente une très haute résistance (typ. 10 MΩ) et une très faible capacité (~10–15 pF), évitant de charger ou de décaler la fréquence de résonance d'un circuit HF."
  }
);
