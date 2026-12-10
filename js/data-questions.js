window.RadioApp = window.RadioApp || {};

window.RadioApp.QUESTIONS = [
  // ===================== RÉGLEMENTATION (40 questions) =====================
  {
    id: "R01",
    category: "reglementation",
    courseId: "reg-1",
    question: "Dans quelle région de l'UIT se situe la France métropolitaine ?",
    choices: ["Région 1", "Région 2", "Région 3", "Région 4"],
    answer: 0,
    explanation: "L'UIT découpe le monde en 3 régions. La Région 1 couvre l'Europe, l'Afrique, le Moyen-Orient et l'ex-URSS (donc la France métropolitaine, la Corse, La Réunion et Mayotte)."
  },
  {
    id: "R02",
    category: "reglementation",
    courseId: "reg-1",
    question: "Quel organisme français organise l'examen radioamateur et délivre les indicatifs d'appel ?",
    choices: ["L'ARCEP", "L'ANFR", "Le CSA / ARCOM", "L'IARU"],
    answer: 1,
    explanation: "L'ANFR (Agence Nationale des Fréquences) organise les examens, délivre les certificats d'opérateur et attribue les indicatifs. L'ARCEP fixe les conditions techniques d'utilisation des fréquences."
  },
  {
    id: "R03",
    category: "reglementation",
    courseId: "reg-1",
    question: "Quelle est la durée et le nombre de questions de l'épreuve de Réglementation à l'examen ANFR ?",
    choices: ["20 questions en 15 minutes", "20 questions en 30 minutes", "30 questions en 20 minutes", "40 questions en 30 minutes"],
    answer: 0,
    explanation: "L'épreuve de Réglementation comporte 20 questions à traiter en 15 minutes. L'épreuve de Technique comporte 20 questions en 30 minutes."
  },
  {
    id: "R04",
    category: "reglementation",
    courseId: "reg-1",
    question: "Quel est le barème actuel de notation de l'examen radioamateur ANFR ?",
    choices: ["+3 points bonne réponse, −1 mauvaise réponse, 0 sans réponse", "+1 point bonne réponse, 0 mauvaise réponse ou sans réponse", "+2 points bonne réponse, −1 mauvaise réponse", "+1 point bonne réponse, −0,5 mauvaise réponse"],
    answer: 1,
    explanation: "Depuis juin 2021, les points négatifs ont été supprimés : +1 point par bonne réponse et 0 point pour une mauvaise réponse ou une absence de réponse. Il faut au moins 10/20 à chaque épreuve."
  },
  {
    id: "R05",
    category: "reglementation",
    courseId: "reg-1",
    question: "Si vous réussissez l'épreuve de Réglementation mais échouez à la Technique, combien de temps conservez-vous le bénéfice de l'épreuve réussie ?",
    choices: ["6 mois", "1 an", "2 ans", "À vie"],
    answer: 1,
    explanation: "Le bénéfice de l'épreuve réussie est conservé pendant 1 an. Un délai minimal de 2 mois est imposé avant de pouvoir repasser l'épreuve échouée."
  },
  {
    id: "R06",
    category: "reglementation",
    courseId: "reg-1",
    question: "Que signifie un statut « Secondaire » attribué au service d'amateur sur une bande de fréquences ?",
    choices: [
      "Les radioamateurs ont priorité la nuit uniquement",
      "Les radioamateurs ne doivent pas brouiller les services primaires et ne peuvent pas réclamer de protection contre eux",
      "L'utilisation est limitée aux radio-clubs",
      "Seule la télégraphie CW est autorisée"
    ],
    answer: 1,
    explanation: "Un service secondaire ne doit jamais causer de brouillage préjudiciable aux services primaires et ne peut prétendre à aucune protection contre les brouillages provenant des services primaires."
  },
  {
    id: "R07",
    category: "reglementation",
    courseId: "reg-1",
    question: "À quel mode correspond la classe d'émission J3E ?",
    choices: [
      "Télégraphie Morse (CW)",
      "Modulation d'amplitude double bande latérale (AM)",
      "Téléphonie en bande latérale unique à porteuse supprimée (BLU/SSB)",
      "Téléphonie en modulation de fréquence (FM)"
    ],
    answer: 2,
    explanation: "J = BLU à porteuse supprimée, 3 = voie analogique unique, E = téléphonie. C'est la classe d'émission de la BLU (SSB)."
  },
  {
    id: "R08",
    category: "reglementation",
    courseId: "reg-1",
    question: "Quelle est la classe d'émission de la télégraphie Morse manipulée par tout ou rien (CW) ?",
    choices: ["A1A", "F3E", "J3E", "A3E"],
    answer: 0,
    explanation: "A1A : A (modulation d'amplitude / porteuse tout ou rien), 1 (voie numérique sans sous-porteuse modulante), A (télégraphie pour réception auditive)."
  },
  {
    id: "R09",
    category: "reglementation",
    courseId: "reg-1",
    question: "Que désigne la classe d'émission F3E ?",
    choices: ["Télévision amateur", "Téléphonie en modulation de fréquence (FM)", "RTTY en FSK", "Téléphonie en modulation de phase (PM)"],
    answer: 1,
    explanation: "F = modulation de fréquence, 3 = voie analogique unique, E = téléphonie. (G3E correspond à la modulation de phase)."
  },
  {
    id: "R10",
    category: "reglementation",
    courseId: "reg-1",
    question: "Dans la classe d'émission F1B, que signifie le 3e caractère « B » ?",
    choices: ["Téléphonie", "Télégraphie pour réception automatique (ex. RTTY)", "Télévision", "Transmission de données sans information"],
    answer: 1,
    explanation: "Dans la nomenclature UIT, A = télégraphie auditive, B = télégraphie automatique (téléimprimeur/RTTY), E = téléphonie, F = télévision."
  },
  {
    id: "R11",
    category: "reglementation",
    courseId: "reg-1",
    question: "Quelle recommandation CEPT permet à un radioamateur français HAREC de trafiquer temporairement (jusqu'à 3 mois) dans un autre pays CEPT participant ?",
    choices: ["Recommandation T/R 61-01", "Recommandation T/R 61-02", "Décision 2012-1241", "Directive RED 2014"],
    answer: 0,
    explanation: "La recommandation CEPT T/R 61-01 régit la licence radioamateur CEPT pour les séjours temporaires à l'étranger. T/R 61-02 concerne le certificat d'examen HAREC."
  },
  {
    id: "R12",
    category: "reglementation",
    courseId: "reg-1",
    question: "Dans quelle région UIT se situent la Guadeloupe (FG) et la Martinique (FM) ?",
    choices: ["Région 1", "Région 2", "Région 3", "Région 1 et 2"],
    answer: 1,
    explanation: "La Guadeloupe, la Martinique, la Guyane (FY) et Saint-Pierre-et-Miquelon (FP) sont situés dans la zone Amériques, donc en Région 2 UIT."
  },
  {
    id: "R13",
    category: "reglementation",
    courseId: "reg-2",
    question: "À quel territoire français correspond le préfixe « TK » ?",
    choices: ["La Réunion", "La Corse", "La Guyane", "La Nouvelle-Calédonie"],
    answer: 1,
    explanation: "TK est le préfixe attribué aux stations radioamateurs situées en Corse."
  },
  {
    id: "R14",
    category: "reglementation",
    courseId: "reg-2",
    question: "Comment un radioamateur français F4XYZ doit-il s'identifier lorsqu'il opère en portable depuis l'Allemagne (préfixe DL) sous régime CEPT ?",
    choices: ["F4XYZ/DL/P", "DL/F4XYZ/P", "DL4XYZ/P", "F4XYZ/P"],
    answer: 1,
    explanation: "Sous licence CEPT (T/R 61-01), le préfixe du pays visité se place DEVANT l'indicatif national, suivi éventuellement du suffixe /P ou /M : DL/F4XYZ/P."
  },
  {
    id: "R15",
    category: "reglementation",
    courseId: "reg-2",
    question: "À quelle fréquence minimale un opérateur radioamateur doit-il transmettre son indicatif d'appel au cours d'un QSO ?",
    choices: ["Toutes les 5 minutes", "Toutes les 15 minutes (ainsi qu'au début et à la fin)", "Toutes les 30 minutes", "Uniquement à la fin du contact"],
    answer: 1,
    explanation: "L'indicatif doit être transmis au début et à la fin de chaque communication et au moins toutes les 15 minutes pendant une transmission prolongée."
  },
  {
    id: "R16",
    category: "reglementation",
    courseId: "reg-2",
    question: "Que signifie le code Q « QRM » ?",
    choices: [
      "Parasites atmosphériques ou statiques",
      "Brouillage causé par d'autres émissions ou sources artificielles",
      "Évanouissement (variation de la force du signal)",
      "Changement de fréquence"
    ],
    answer: 1,
    explanation: "QRM = brouillage humain/artificiel (Man-made). À ne pas confondre avec QRN = parasites naturels/atmosphériques (Nature) et QSB = fading."
  },
  {
    id: "R17",
    category: "reglementation",
    courseId: "reg-2",
    question: "Que signifie la question « QRL? » en début d'émission sur une fréquence ?",
    choices: [
      "Quelle est votre localisation ?",
      "La fréquence est-elle occupée / Êtes-vous occupé ?",
      "Pouvez-vous diminuer votre puissance ?",
      "Quelle est l'heure UTC ?"
    ],
    answer: 1,
    explanation: "Avant d'appeler CQ sur une fréquence, on demande « QRL? » (en CW) ou « La fréquence est-elle libre ? » pour s'assurer qu'aucun QSO n'est en cours."
  },
  {
    id: "R18",
    category: "reglementation",
    courseId: "reg-2",
    question: "Que signifie le code « QSB » ?",
    choices: [
      "Je cesse la transmission",
      "La force de vos signaux varie (fading)",
      "Veuillez passer sur une autre fréquence",
      "Je suis prêt à recevoir"
    ],
    answer: 1,
    explanation: "QSB indique des variations d'amplitude du signal reçu (fading), généralement dues aux fluctuations de la propagation ionosphérique."
  },
  {
    id: "R19",
    category: "reglementation",
    courseId: "reg-2",
    question: "Que signifie « QRT » ?",
    choices: ["Augmentez la puissance", "Je suis prêt", "Je cesse la transmission / Cessez d'émettre", "Veuillez patienter"],
    answer: 2,
    explanation: "QRT signifie cesser la transmission (ou fermer la station). QRV = prêt, QRO = augmenter la puissance, QRX = patienter."
  },
  {
    id: "R20",
    category: "reglementation",
    courseId: "reg-2",
    question: "Comment épelle-t-on l'indicatif « F4QSO » en alphabet phonétique international (OTAN) ?",
    choices: [
      "France Quatre Québec Sierra Oscar",
      "Foxtrot Quatre Québec Sierra Oscar",
      "Foxtrot Quatre Queen Sugar Oscar",
      "Florida Quatre Québec Santiago Océan"
    ],
    answer: 1,
    explanation: "En alphabet phonétique international (UIT/OTAN) : F = Foxtrot, Q = Quebec, S = Sierra, O = Oscar."
  },
  {
    id: "R21",
    category: "reglementation",
    courseId: "reg-2",
    question: "Dans un rapport RST de « 579 » donné en CW, que représente le chiffre « 7 » ?",
    choices: ["L'intelligibilité (Readability)", "La force du signal (Strength)", "La qualité de la tonalité (Tone)", "La puissance en watts"],
    answer: 1,
    explanation: "R (1–5) = Readability (lisibilité), S (1–9) = Strength (force du signal), T (1–9) = Tone (qualité de la note en CW)."
  },
  {
    id: "R22",
    category: "reglementation",
    courseId: "reg-2",
    question: "Quel signal d'urgence (sans danger grave et imminent de mort, mais situation urgente concernant un mobile ou une personne) utilise-t-on en radiotéléphonie ?",
    choices: ["MAYDAY", "PAN PAN", "SÉCURITÉ", "CQ DX"],
    answer: 1,
    explanation: "MAYDAY = détresse (danger grave et imminent). PAN PAN = urgence. SÉCURITÉ = avis de sécurité (météo, navigation)."
  },
  {
    id: "R23",
    category: "reglementation",
    courseId: "reg-2",
    question: "Que signifie le suffixe « /MM » après un indicatif radioamateur ?",
    choices: ["Mobile militaire", "Mobile maritime (navire en mer)", "Station en montagne", "Multi-opérateurs"],
    answer: 1,
    explanation: "/MM signifie Mobile Maritime (à bord d'un navire en mer, avec l'accord du commandant de bord). /M = mobile terrestre, /AM = mobile aéronautique, /P = portable."
  },
  {
    id: "R24",
    category: "reglementation",
    courseId: "reg-2",
    question: "Un radioamateur peut-il chiffrer ses messages pour en cacher le contenu à d'autres auditeurs ?",
    choices: [
      "Oui, uniquement sur les bandes UHF",
      "Oui, si la clé est partagée avec son correspondant",
      "Non, les communications doivent être en langage clair (sauf télécommandes de satellites amateurs)",
      "Oui, uniquement en modes numériques"
    ],
    answer: 2,
    explanation: "Le Règlement des Radiocommunications interdit le chiffrement destiné à dissimuler le sens des messages amateurs (seule exception : les signaux de télécommande entre station terrienne et satellite amateur)."
  },
  {
    id: "R25",
    category: "reglementation",
    courseId: "reg-2",
    question: "Quelle est la conduite réglementaire si vous captez accidentellement une communication des services de secours ou de police ?",
    choices: [
      "En informer le radio-club local",
      "Ne pas la divulguer, ne pas l'utiliser et ne pas même en révéler l'existence",
      "La retransmettre sur une fréquence amateur pour avertir les collègues",
      "L'enregistrer dans le journal de trafic"
    ],
    answer: 1,
    explanation: "Le secret des correspondances impose de ne jamais divulguer le contenu ni même l'existence d'une communication n'étant pas destinée au public ou aux radioamateurs."
  },
  {
    id: "R26",
    category: "reglementation",
    courseId: "reg-3",
    question: "Quelle est la puissance crête maximale autorisée à la sortie de l'émetteur en France (HAREC) sur la bande des 20 mètres (14 MHz) ?",
    choices: ["100 W", "120 W", "250 W", "500 W"],
    answer: 3,
    explanation: "En France (HAREC), la puissance maximale sortie émetteur est de 500 W sur les bandes HF de 1,8 MHz à 24,99 MHz (à l'exception du 60 m limité à 15 W PIRE)."
  },
  {
    id: "R27",
    category: "reglementation",
    courseId: "reg-3",
    question: "Quelle est la puissance crête maximale autorisée en France (HAREC) sur la bande des 10 mètres (28 – 29,7 MHz) ?",
    choices: ["120 W", "250 W", "500 W", "1000 W"],
    answer: 1,
    explanation: "La bande des 10 m (28–29,7 MHz) dispose d'un plafond spécifique de 250 W en crête à la sortie de l'émetteur."
  },
  {
    id: "R28",
    category: "reglementation",
    courseId: "reg-3",
    question: "Quelle est la puissance crête maximale autorisée en France (HAREC) sur les bandes VHF et UHF (50 MHz, 144 MHz, 430 MHz) ?",
    choices: ["50 W", "100 W", "120 W", "250 W"],
    answer: 2,
    explanation: "À partir de 50 MHz et au-delà (VHF, UHF, SHF), la puissance maximale à la sortie de l'émetteur est plafonnée à 120 W."
  },
  {
    id: "R29",
    category: "reglementation",
    courseId: "reg-3",
    question: "Quelle particularité réglementaire s'applique à la bande des 60 mètres (5 351,5 – 5 366,5 kHz) en France ?",
    choices: [
      "Puissance maximale de 500 W et statut primaire",
      "Puissance maximale de 15 W PIRE et statut secondaire",
      "Réservée exclusivement à la FM",
      "Interdite en France métropolitaine"
    ],
    answer: 1,
    explanation: "Suite à la CMR-15, la bande des 60 m (15 kHz de large) est allouée à titre secondaire avec une limite stricte de 15 W PIRE (EIRP)."
  },
  {
    id: "R30",
    category: "reglementation",
    courseId: "reg-3",
    question: "Quelles sont les limites de la bande amateur des 2 mètres en Région 1 ?",
    choices: ["144,000 à 148,000 MHz", "144,000 à 146,000 MHz", "145,000 à 146,000 MHz", "142,000 à 146,000 MHz"],
    answer: 1,
    explanation: "En Région 1 (Europe/France), la bande des 2 m s'étend de 144 à 146 MHz (144–148 MHz correspond à la Région 2 / Amérique du Nord)."
  },
  {
    id: "R31",
    category: "reglementation",
    courseId: "reg-3",
    question: "Quelles sont les limites de la bande amateur des 40 mètres en Région 1 ?",
    choices: ["7,000 à 7,100 MHz", "7,000 à 7,200 MHz", "7,000 à 7,300 MHz", "7,100 à 7,300 MHz"],
    answer: 1,
    explanation: "En Région 1, la bande des 40 m s'étend de 7,000 à 7,200 MHz (statut primaire exclusif). 7,000 à 7,300 MHz est la limite en Région 2."
  },
  {
    id: "R32",
    category: "reglementation",
    courseId: "reg-3",
    question: "Quelle bande latérale utilise-t-on par convention en BLU sur la bande des 80 mètres (3,5 MHz) ?",
    choices: ["USB (bande latérale supérieure)", "LSB (bande latérale inférieure)", "DSB (double bande latérale)", "Indifféremment USB ou LSB"],
    answer: 1,
    explanation: "Par convention internationale radioamateur, on utilise la LSB en dessous de 10 MHz (160m, 80m, 40m) et l'USB au-dessus de 10 MHz (sauf 60 m qui est en USB)."
  },
  {
    id: "R33",
    category: "reglementation",
    courseId: "reg-3",
    question: "Un opérateur émet en USB avec une largeur de bande de 2,7 kHz sur la bande des 20 m (14,000 – 14,350 MHz). Quelle est la fréquence maximale affichée (porteuse supprimée) à ne pas dépasser ?",
    choices: ["14,350 MHz", "14,3473 MHz (environ 14,347 MHz)", "14,3527 MHz", "14,340 MHz"],
    answer: 1,
    explanation: "En USB, la bande latérale s'étend AU-DESSUS de la fréquence affichée. Pour ne pas dépasser 14,350 MHz avec 2,7 kHz de largeur, la porteuse doit rester ≤ 14,350 − 0,0027 = 14,3473 MHz."
  },
  {
    id: "R34",
    category: "reglementation",
    courseId: "reg-3",
    question: "Parmi ces bandes, lesquelles sont dites « bandes WARC » (exemptes de concours selon l'IARU) ?",
    choices: ["80 m, 40 m, 20 m", "30 m, 17 m, 12 m", "160 m, 60 m, 6 m", "15 m, 10 m, 2 m"],
    answer: 1,
    explanation: "Les 3 bandes allouées lors de la conférence WARC-79 sont le 30 m (10 MHz), le 17 m (18 MHz) et le 12 m (24 MHz). Par recommandation IARU, aucun concours n'y est organisé."
  },
  {
    id: "R35",
    category: "reglementation",
    courseId: "reg-4",
    question: "À partir de quelle Puissance Apparente Rayonnée (PAR) une station radioamateur fixe doit-elle être déclarée à l'ANFR en France ?",
    choices: ["1 W PAR", "5 W PAR", "25 W PAR", "100 W PAR"],
    answer: 1,
    explanation: "En France, toute installation radioélectrique dont la PAR dépasse 5 watts doit faire l'objet d'une déclaration préalable auprès de l'ANFR."
  },
  {
    id: "R36",
    category: "reglementation",
    courseId: "reg-4",
    question: "Quel dispositif placé immédiatement à la sortie de l'émetteur permet d'atténuer efficacement les fréquences harmoniques susceptibles de brouiller la télévision ?",
    choices: ["Un filtre passe-haut", "Un filtre passe-bas", "Un amplificateur linéaire", "Un préamplificateur RF"],
    answer: 1,
    explanation: "Un filtre passe-bas laisse passer la fréquence fondamentale d'émission (ex. HF ≤ 30 MHz) et coupe toutes les harmoniques de fréquences plus élevées."
  },
  {
    id: "R37",
    category: "reglementation",
    courseId: "reg-4",
    question: "Quel dispositif protège efficacement les personnes contre les risques d'électrocution par contact indirect dans une installation domestique 230 V ?",
    choices: ["Un fusible rapide 16 A", "Un disjoncteur différentiel haute sensibilité 30 mA", "Un parafoudre coaxial", "Un transformateur abaisseur"],
    answer: 1,
    explanation: "Le disjoncteur (ou interrupteur) différentiel 30 mA détecte toute fuite de courant vers la terre et coupe immédiatement l'alimentation avant qu'un courant mortel ne traverse la personne."
  },
  {
    id: "R38",
    category: "reglementation",
    courseId: "reg-4",
    question: "Avant d'intervenir à l'intérieur d'un amplificateur haute tension hors secteur, quelle précaution vitale faut-il prendre ?",
    choices: [
      "Débrancher l'antenne uniquement",
      "Vérifier et décharger les condensateurs de filtrage haute tension (avec une résistance adaptée)",
      "Augmenter la valeur du fusible",
      "Mettre le transceiver en mode réception"
    ],
    answer: 1,
    explanation: "Les condensateurs d'une alimentation HT peuvent conserver une charge mortelle (plusieurs kilovolts) longtemps après avoir débranché la prise secteur."
  },
  {
    id: "R39",
    category: "reglementation",
    courseId: "reg-4",
    question: "En cas de suspicion de brouillage causé à un voisin lors de vos émissions, quelle est la première vérification technique à effectuer chez vous ?",
    choices: [
      "Émettre sur une charge fictive blindée de 50 Ω pour déterminer si le brouillage passe par le rayonnement d'antenne ou par le secteur",
      "Augmenter la puissance pour couvrir le bruit",
      "Changer d'indicatif",
      "Retirer la mise à la terre du secteur"
    ],
    answer: 0,
    explanation: "Le test sur charge fictive permet de savoir immédiatement si la perturbation provient du rayonnement de l'antenne ou d'un rayonnement direct du boîtier / remontée par le câble secteur."
  },
  {
    id: "R40",
    category: "reglementation",
    courseId: "reg-4",
    question: "À quelle heure de référence consigne-t-on traditionnellement les contacts dans un journal de trafic radioamateur (logbook) ?",
    choices: ["L'heure locale de Paris", "L'heure UTC (Temps Universel Coordonné)", "L'heure du correspondant", "L'heure solaire"],
    answer: 1,
    explanation: "Les radioamateurs utilisent universellement l'heure UTC (anciennement GMT) pour éviter toute ambiguïté liée aux fuseaux horaires et au changement d'heure été/hiver."
  },

  // ===================== TECHNIQUE (42 questions) =====================
  {
    id: "T01",
    category: "technique",
    courseId: "tech-1",
    question: "Une résistance de 50 Ω est parcourue par un courant continu de 2 A. Quelle est la tension à ses bornes et la puissance dissipée ?",
    choices: ["U = 25 V et P = 50 W", "U = 100 V et P = 200 W", "U = 100 V et P = 50 W", "U = 50 V et P = 100 W"],
    answer: 1,
    explanation: "Par la loi d'Ohm : U = R × I = 50 × 2 = 100 V. Puissance : P = U × I = 100 × 2 = 200 W (ou P = R × I² = 50 × 4 = 200 W)."
  },
  {
    id: "T02",
    category: "technique",
    courseId: "tech-1",
    question: "Quelle est la résistance équivalente de deux résistances de 100 Ω branchées en parallèle ?",
    choices: ["200 Ω", "100 Ω", "50 Ω", "25 Ω"],
    answer: 2,
    explanation: "Deux résistances identiques en parallèle donnent Req = R / 2 = 100 / 2 = 50 Ω."
  },
  {
    id: "T03",
    category: "technique",
    courseId: "tech-1",
    question: "Quelle est la résistance équivalente d'une résistance de 60 Ω en parallèle avec une résistance de 30 Ω ?",
    choices: ["90 Ω", "45 Ω", "20 Ω", "15 Ω"],
    answer: 2,
    explanation: "Req = (R1 × R2) / (R1 + R2) = (60 × 30) / (60 + 30) = 1800 / 90 = 20 Ω."
  },
  {
    id: "T04",
    category: "technique",
    courseId: "tech-1",
    question: "Une résistance porte les anneaux de couleur : Jaune – Violet – Rouge – Or. Quelle est sa valeur ?",
    choices: ["470 Ω ±5 %", "4,7 kΩ ±5 %", "47 kΩ ±5 %", "4,7 kΩ ±10 %"],
    answer: 1,
    explanation: "Jaune = 4, Violet = 7, Rouge = ×100 (×10²), Or = ±5 %. Donc 47 × 100 = 4700 Ω = 4,7 kΩ ±5 %."
  },
  {
    id: "T05",
    category: "technique",
    courseId: "tech-1",
    question: "Un pont diviseur alimenté en 12 V est composé de R1 = 3 kΩ (en haut) et R2 = 1 kΩ (à la masse). Quelle est la tension aux bornes de R2 ?",
    choices: ["9 V", "6 V", "4 V", "3 V"],
    answer: 3,
    explanation: "Us = Ue × R2 / (R1 + R2) = 12 × 1 / (3 + 1) = 12 / 4 = 3 V."
  },
  {
    id: "T06",
    category: "technique",
    courseId: "tech-1",
    question: "Un émetteur délivre 100 W dans une charge résistive pure de 50 Ω. Quelle est la tension efficace HF aux bornes de la charge ?",
    choices: ["50 V", "70,7 V", "100 V", "141,4 V"],
    answer: 1,
    explanation: "P = U² / R donc U = √(P × R) = √(100 × 50) = √5000 ≈ 70,7 V efficaces."
  },
  {
    id: "T07",
    category: "technique",
    courseId: "tech-1",
    question: "À quelle condition obtient-on le transfert maximal de puissance d'un générateur (résistance interne Rg) vers une charge RL ?",
    choices: ["RL très grande devant Rg", "RL = 0 Ω", "RL = Rg", "RL = 2 × Rg"],
    answer: 2,
    explanation: "Le théorème du transfert maximal de puissance établit que la puissance transférée à la charge est maximale lorsque RL = Rg (adaptation d'impédance, rendement 50 %)."
  },
  {
    id: "T08",
    category: "technique",
    courseId: "tech-2",
    question: "Une tension sinusoïdale a une valeur crête (Umax) de 100 V. Quelle est sa valeur efficace (Ueff) ?",
    choices: ["50 V", "70,7 V", "141,4 V", "200 V"],
    answer: 1,
    explanation: "Pour une sinusoïde pure, Ueff = Umax / √2 ≈ 0,707 × 100 = 70,7 V."
  },
  {
    id: "T09",
    category: "technique",
    courseId: "tech-2",
    question: "Quelle est la fréquence d'un signal périodique dont la période T vaut 0,1 µs ?",
    choices: ["1 MHz", "10 MHz", "100 kHz", "100 MHz"],
    answer: 1,
    explanation: "f = 1 / T = 1 / (0,1 × 10⁻⁶ s) = 1 / 10⁻⁷ = 10⁷ Hz = 10 MHz."
  },
  {
    id: "T10",
    category: "technique",
    courseId: "tech-2",
    question: "Deux condensateurs de 100 pF sont branchés en SÉRIE. Quelle est la capacité équivalente ?",
    choices: ["200 pF", "100 pF", "50 pF", "25 pF"],
    answer: 2,
    explanation: "Les condensateurs en série se combinent comme des résistances en parallèle : 1/Ceq = 1/C1 + 1/C2 → 100 / 2 = 50 pF. (En parallèle, ils s'additionnent : 200 pF)."
  },
  {
    id: "T11",
    category: "technique",
    courseId: "tech-2",
    question: "Comment évolue la réactance capacitive XC d'un condensateur lorsque la fréquence double ?",
    choices: ["Elle double", "Elle est divisée par 2", "Elle est divisée par 4", "Elle reste constante"],
    answer: 1,
    explanation: "XC = 1 / (2πfC). XC est inversement proportionnelle à la fréquence : si f double, XC est divisée par 2."
  },
  {
    id: "T12",
    category: "technique",
    courseId: "tech-2",
    question: "Quelle est la réactance inductive XL d'une bobine de 10 µH à une fréquence de 10 MHz ?",
    choices: ["≈ 62,8 Ω", "≈ 628 Ω", "≈ 159 Ω", "≈ 6,28 kΩ"],
    answer: 1,
    explanation: "XL = 2πfL = 2 × 3,14 × (10 × 10⁶) × (10 × 10⁻⁶) = 6,28 × 100 = 628 Ω."
  },
  {
    id: "T13",
    category: "technique",
    courseId: "tech-2",
    question: "Un circuit comprend une résistance R = 30 Ω en série avec une bobine de réactance XL = 40 Ω. Quelle est l'impédance totale Z ?",
    choices: ["70 Ω", "50 Ω", "35 Ω", "10 Ω"],
    answer: 1,
    explanation: "Z = √(R² + XL²) = √(30² + 40²) = √(900 + 1600) = √2500 = 50 Ω (triangle 3-4-5 classique à l'examen !)."
  },
  {
    id: "T14",
    category: "technique",
    courseId: "tech-2",
    question: "Dans un condensateur pur soumis à une tension sinusoïdale, quel est le déphasage entre le courant et la tension ?",
    choices: [
      "Le courant et la tension sont en phase (0°)",
      "Le courant est en avance de 90° sur la tension",
      "La tension est en avance de 90° sur le courant",
      "Le déphasage est de 180°"
    ],
    answer: 1,
    explanation: "Dans un condensateur, le courant est en avance de 90° sur la tension (mnémotechnique : CIVIL → dans C, I avant V ; dans L, V avant I)."
  },
  {
    id: "T15",
    category: "technique",
    courseId: "tech-2",
    question: "Un amplificateur a un gain en puissance de +13 dB. Si on lui applique 5 W en entrée, quelle puissance obtient-on en sortie ?",
    choices: ["65 W", "100 W", "50 W", "200 W"],
    answer: 1,
    explanation: "+13 dB = +10 dB (×10) + 3 dB (×2) = facteur ×20 en puissance. 5 W × 20 = 100 W."
  },
  {
    id: "T16",
    category: "technique",
    courseId: "tech-2",
    question: "À quelle puissance en watts correspond un niveau de +30 dBm ?",
    choices: ["30 mW", "100 mW", "1 W", "10 W"],
    answer: 2,
    explanation: "0 dBm = 1 mW. +30 dB correspond à ×1000 en puissance. 1 mW × 1000 = 1 W."
  },
  {
    id: "T17",
    category: "technique",
    courseId: "tech-2",
    question: "Si la tension d'un signal double à impédance constante, de combien de décibels augmente le niveau ?",
    choices: ["+2 dB", "+3 dB", "+6 dB", "+10 dB"],
    answer: 2,
    explanation: "En tension : G = 20 × log10(2) ≈ +6 dB (car si la tension double à R constante, la puissance P = U²/R est multipliée par 4, soit +6 dB)."
  },
  {
    id: "T18",
    category: "technique",
    courseId: "tech-2",
    question: "Un transformateur RF idéal possède 20 spires au primaire et 10 spires au secondaire. Si l'on connecte une charge de 50 Ω au secondaire, quelle impédance voit-on au primaire ?",
    choices: ["25 Ω", "100 Ω", "200 Ω", "12,5 Ω"],
    answer: 2,
    explanation: "Le rapport d'impédance varie comme le CARRÉ du rapport de spires : Z1 / Z2 = (N1 / N2)² = (20/10)² = 4. Donc Z1 = 4 × 50 = 200 Ω."
  },
  {
    id: "T19",
    category: "technique",
    courseId: "tech-3",
    question: "Dans un circuit oscillant LC, que devient la fréquence de résonance f0 si l'on multiplie la capacité C par 4 ?",
    choices: ["Elle est multipliée par 2", "Elle est divisée par 2", "Elle est divisée par 4", "Elle est divisée par 16"],
    answer: 1,
    explanation: "f0 = 1 / (2π√(LC)). Si C est multiplié par 4, √(4) = 2 au dénominateur, donc f0 est divisée par 2."
  },
  {
    id: "T20",
    category: "technique",
    courseId: "tech-3",
    question: "Que vaut l'impédance d'un circuit RLC SÉRIE à sa fréquence de résonance ?",
    choices: ["Elle est maximale (infinie)", "Elle est minimale et égale à R", "Elle vaut XL + XC", "Elle est purement capacitive"],
    answer: 1,
    explanation: "À la résonance, XL = XC, leurs effets s'annulent dans Z = √(R² + (XL − XC)²) donc Z = R (minimum d'impédance en série ; à l'inverse, un circuit parallèle présente une impédance maximale)."
  },
  {
    id: "T21",
    category: "technique",
    courseId: "tech-3",
    question: "Un filtre passe-bande centré sur 14 MHz possède un facteur de qualité Q = 70. Quelle est sa bande passante à −3 dB ?",
    choices: ["200 kHz", "20 kHz", "500 kHz", "2 MHz"],
    answer: 0,
    explanation: "BP = f0 / Q = 14 000 kHz / 70 = 200 kHz."
  },
  {
    id: "T22",
    category: "technique",
    courseId: "tech-3",
    question: "Quelle est la fonction principale d'une diode Varicap (ou Varactor) dans un oscillateur VFO ou une PLL ?",
    choices: [
      "Redresser la haute tension",
      "Faire varier une capacité en fonction d'une tension inverse continue",
      "Stabiliser une tension d'alimentation",
      "Protéger contre la foudre"
    ],
    answer: 1,
    explanation: "Une diode Varicap polarisée en inverse se comporte comme un condensateur dont la capacité diminue lorsque la tension inverse augmente : idéal pour accorder électroniquement un VCO/VFO."
  },
  {
    id: "T23",
    category: "technique",
    courseId: "tech-3",
    question: "Quelle est la tension de seuil typique d'une diode de jonction au silicium en conduction directe ?",
    choices: ["≈ 0,2 V", "≈ 0,6 à 0,7 V", "≈ 1,8 V", "≈ 5 V"],
    answer: 1,
    explanation: "Une diode silicium standard a une chute de tension directe d'environ 0,6 à 0,7 V (≈ 0,2–0,3 V pour le germanium ou une diode Schottky)."
  },
  {
    id: "T24",
    category: "technique",
    courseId: "tech-3",
    question: "Un transistor bipolaire NPN a un gain en courant β (hFE) de 100. Si son courant de base Ib vaut 0,5 mA, quel est son courant de collecteur Ic en régime linéaire ?",
    choices: ["5 mA", "50 mA", "200 mA", "0,5 A"],
    answer: 1,
    explanation: "En régime linéaire, Ic = β × Ib = 100 × 0,5 mA = 50 mA."
  },
  {
    id: "T25",
    category: "technique",
    courseId: "tech-3",
    question: "Quelle classe d'amplificateur RF est INCOMPATIBLE avec l'amplification d'un signal BLU (J3E) en raison de sa non-linéarité ?",
    choices: ["Classe A", "Classe AB", "Classe B push-pull", "Classe C"],
    answer: 3,
    explanation: "Un amplificateur en classe C ne conduit que sur une fraction (< 180°) du cycle : il déforme fortement l'enveloppe d'amplitude. Il convient à la FM et la CW, jamais à la BLU ou l'AM."
  },
  {
    id: "T26",
    category: "technique",
    courseId: "tech-3",
    question: "Quelle est la fréquence d'ondulation en sortie d'un redresseur en pont de Graetz (double alternance) alimenté par le secteur 50 Hz ?",
    choices: ["25 Hz", "50 Hz", "100 Hz", "200 Hz"],
    answer: 2,
    explanation: "Un redresseur double alternance redresse les deux demi-périodes du 50 Hz : on obtient donc 100 arches par seconde (100 Hz)."
  },
  {
    id: "T27",
    category: "technique",
    courseId: "tech-4",
    question: "Un récepteur superhétérodyne reçoit un signal sur 14,200 MHz. Sa fréquence intermédiaire (FI) est de 455 kHz et son oscillateur local (FOL) est au-dessus du signal (supradyne). Quelle est la fréquence image ?",
    choices: ["14,655 MHz", "15,110 MHz", "13,290 MHz", "13,745 MHz"],
    answer: 1,
    explanation: "FOL = 14,200 + 0,455 = 14,655 MHz. La fréquence image vaut Fsignal + 2 × FI = 14,200 + 2 × 0,455 = 15,110 MHz (car 15,110 − 14,655 = 0,455 MHz = FI)."
  },
  {
    id: "T28",
    category: "technique",
    courseId: "tech-4",
    question: "Dans un récepteur superhétérodyne, quel étage a pour rôle principal de rejeter la fréquence image ?",
    choices: [
      "Le filtre FI (à quartz)",
      "Le filtre RF d'entrée (présélecteur) placé avant le mélangeur",
      "Le démodulateur audio",
      "La commande automatique de gain (CAG)"
    ],
    answer: 1,
    explanation: "Une fois passée dans le mélangeur, la fréquence image tombe exactement sur la FI et ne peut plus être séparée du signal utile ! Seul le filtre RF avant le mélangeur peut la rejeter."
  },
  {
    id: "T29",
    category: "technique",
    courseId: "tech-4",
    question: "Quel type de démodulateur utilise-t-on pour recevoir correctement la BLU (SSB) et la CW ?",
    choices: [
      "Un détecteur à diode simple (enveloppe)",
      "Un discriminateur de phase",
      "Un détecteur de produit associé à un oscillateur local (BFO)",
      "Un limiteur d'amplitude"
    ],
    answer: 2,
    explanation: "En BLU et CW, la porteuse est supprimée (ou purement non modulée en CW) : il faut la réinjecter localement via un BFO dans un détecteur de produit (mélangeur) pour restituer la BF."
  },
  {
    id: "T30",
    category: "technique",
    courseId: "tech-4",
    question: "Selon la règle de Carson, quelle est la largeur de bande approximative d'un signal FM ayant une excursion Δf = 3 kHz et une fréquence audio maximale Fmax = 3 kHz ?",
    choices: ["3 kHz", "6 kHz", "12 kHz", "24 kHz"],
    answer: 2,
    explanation: "Règle de Carson : BW ≈ 2 × (Δf + Fmax) = 2 × (3 + 3) = 12 kHz (largeur typique d'un canal NBFM radioamateur)."
  },
  {
    id: "T31",
    category: "technique",
    courseId: "tech-4",
    question: "Dans un émetteur BLU, quel étage supprime la porteuse avant le filtrage de la bande latérale non désirée ?",
    choices: ["Le modulateur équilibré", "Le discriminateur", "Le multiplicateur de fréquence", "La boîte d'accord"],
    answer: 0,
    explanation: "Le modulateur équilibré produit les deux bandes latérales (DSB) tout en supprimant la porteuse ; le filtre passe-bande à quartz qui suit ne conserve qu'une seule bande latérale (USB ou LSB)."
  },
  {
    id: "T32",
    category: "technique",
    courseId: "tech-4",
    question: "Quelle est la fonction de la CAG (ou AGC — Commande Automatique de Gain) dans un récepteur ?",
    choices: [
      "Maintenir un niveau audio relativement constant malgré les variations du signal reçu (QSB)",
      "Corriger la dérive en fréquence du VFO",
      "Réduire le ROS de l'antenne",
      "Supprimer la fréquence image"
    ],
    answer: 0,
    explanation: "La CAG ajuste automatiquement le gain des étages RF/FI selon la force du signal reçu afin d'éviter la saturation sur les signaux forts et de compenser le fading (QSB)."
  },
  {
    id: "T33",
    category: "technique",
    courseId: "tech-5",
    question: "Quelle est la longueur d'onde λ dans le vide d'une émission sur 145 MHz (bande des 2 m) ?",
    choices: ["≈ 1,03 m", "≈ 2,07 m", "≈ 4,14 m", "≈ 0,48 m"],
    answer: 1,
    explanation: "λ = 300 / f(MHz) = 300 / 145 ≈ 2,07 mètres."
  },
  {
    id: "T34",
    category: "technique",
    courseId: "tech-5",
    question: "Quelle est la longueur physique approximative d'un dipôle demi-onde accordé sur 7,1 MHz (en prenant un facteur de raccourcissement de 0,95) ?",
    choices: ["≈ 42,2 m", "≈ 20,1 m", "≈ 10,0 m", "≈ 14,2 m"],
    answer: 1,
    explanation: "L ≈ 142,5 / f(MHz) = 142,5 / 7,1 ≈ 20,07 m (soit deux brins d'environ 10 m chacun)."
  },
  {
    id: "T35",
    category: "technique",
    courseId: "tech-7",
    question: "Une antenne présente une impédance purement résistive de 150 Ω au bout d'un câble coaxial de 50 Ω. Quel est le ROS (SWR) ?",
    choices: ["1,5 : 1", "2 : 1", "3 : 1", "4 : 1"],
    answer: 2,
    explanation: "Pour une charge purement résistive, ROS = Zmax / Zmin = 150 / 50 = 3 (soit un ROS de 3:1)."
  },
  {
    id: "T36",
    category: "technique",
    courseId: "tech-5",
    question: "Quel est le gain en dBi d'une antenne directive dont le gain spécifié est de 10 dBd ?",
    choices: ["7,85 dBi", "10 dBi", "12,15 dBi", "13 dBi"],
    answer: 2,
    explanation: "Un dipôle demi-onde (0 dBd) possède un gain de 2,15 dBi par rapport à l'antenne isotrope. Donc G(dBi) = G(dBd) + 2,15 = 12,15 dBi."
  },
  {
    id: "T37",
    category: "technique",
    courseId: "tech-5",
    question: "Sur une antenne Yagi-Uda à 3 éléments, comment se comparent les longueurs du réflecteur et du directeur par rapport au radiateur (élément alimenté) ?",
    choices: [
      "Le réflecteur est plus court et le directeur est plus long",
      "Le réflecteur est plus long (~+5 %) et le directeur est plus court (~−5 %)",
      "Les trois éléments ont exactement la même longueur",
      "Le directeur est placé derrière le réflecteur"
    ],
    answer: 1,
    explanation: "Dans une Yagi, le réflecteur (placé à l'arrière) est plus long que le radiateur, tandis que les directeurs (placés dans la direction du rayonnement) sont plus courts."
  },
  {
    id: "T38",
    category: "technique",
    courseId: "tech-8",
    question: "Quelle couche ionosphérique est principalement responsable de l'absorption des ondes décamétriques basses (160 m, 80 m) pendant la journée ?",
    choices: ["La couche D", "La couche E", "La couche F2", "La troposphère"],
    answer: 0,
    explanation: "La couche D (50–90 km) n'existe que le jour sous l'effet du rayonnement solaire et absorbe fortement les basses fréquences HF. Elle disparaît la nuit, ouvrant le 80 m et le 160 m au DX."
  },
  {
    id: "T39",
    category: "technique",
    courseId: "tech-8",
    question: "Que désigne la « MUF » (Maximum Usable Frequency) en propagation ionosphérique ?",
    choices: [
      "La fréquence maximale autorisée par l'ARCEP",
      "La fréquence la plus élevée permettant une liaison par réflexion ionosphérique entre deux points donnés",
      "La fréquence minimale non absorbée par la couche D",
      "La fréquence de résonance d'un dipôle"
    ],
    answer: 1,
    explanation: "Au-delà de la MUF, les ondes radio ne sont plus suffisamment réfractées par l'ionosphère et traversent vers l'espace."
  },
  {
    id: "T40",
    category: "technique",
    courseId: "tech-6",
    question: "Comment doit-on brancher un ampèremètre et un voltmètre pour mesurer respectivement le courant et la tension d'une charge ?",
    choices: [
      "Ampèremètre en parallèle, voltmètre en série",
      "Ampèremètre en série, voltmètre en parallèle",
      "Les deux en parallèle",
      "Les deux en série"
    ],
    answer: 1,
    explanation: "L'ampèremètre (résistance interne très faible) se branche en SÉRIE pour mesurer le courant traversant le circuit. Le voltmètre (résistance interne très élevée) se branche en PARALLÈLE."
  },
  {
    id: "T41",
    category: "technique",
    courseId: "tech-6",
    question: "Quel appareil permet d'observer directement la présence et le niveau des harmoniques d'un émetteur (amplitude en fonction de la fréquence) ?",
    choices: ["Un multimètre numérique", "Un ROS-mètre", "Un analyseur de spectre", "Un fréquencemètre"],
    answer: 2,
    explanation: "L'analyseur de spectre affiche l'amplitude des signaux dans le domaine fréquentiel, ce qui permet de mesurer directement la fondamentale, les harmoniques et les produits d'intermodulation."
  },
  {
    id: "T42",
    category: "technique",
    courseId: "tech-6",
    question: "Quelle caractéristique essentielle doit posséder une charge fictive utilisée pour régler un émetteur HF ?",
    choices: [
      "Être fortement inductive",
      "Être purement résistive (50 Ω), non inductive et capable de dissiper la puissance de l'émetteur",
      "Avoir un gain de 3 dBi",
      "Avoir une impédance infinie"
    ],
    answer: 1,
    explanation: "Une charge fictive doit présenter une impédance purement résistive de 50 Ω sur toute la bande de fréquences visée (résistance non inductive) sans rayonner."
  },
  {
    id: "T43",
    category: "technique",
    courseId: "tech-5",
    question: "En VHF/UHF en vue directe, quelle est la conséquence si la station d'émission utilise une polarisation verticale et la station de réception une polarisation horizontale ?",
    choices: [
      "Le signal est doublé (+3 dB)",
      "Aucune différence notable",
      "Une forte atténuation du signal (pouvant atteindre 20 dB)",
      "Une augmentation du ROS à l'émission"
    ],
    answer: 2,
    explanation: "En propagation directe VHF/UHF, la polarisation est conservée : des antennes en polarisations croisées (verticale vs horizontale) subissent une atténuation sévère allant jusqu'à 20 dB."
  },
  {
    id: "T44",
    category: "technique",
    courseId: "tech-5",
    question: "Sur une antenne verticale quart d'onde (Ground Plane), pourquoi incline-t-on généralement les radiants vers le bas d'environ 45° ?",
    choices: [
      "Pour passer l'impédance d'environ 36,5 Ω à environ 50 Ω",
      "Pour passer en polarisation horizontale",
      "Pour doubler la longueur d'onde",
      "Pour supprimer le besoin de câble coaxial"
    ],
    answer: 0,
    explanation: "Avec des radiants horizontaux, une antenne quart d'onde présente une impédance d'environ 36,5 Ω. En inclinant les radiants vers le bas à ~45°, son impédance remonte naturellement vers 50 Ω."
  },
  {
    id: "T45",
    category: "technique",
    courseId: "tech-5",
    question: "Sur un dipôle demi-onde résonant alimenté au centre, où se situent respectivement le courant maximal et la tension maximale ?",
    choices: [
      "Courant maximal aux extrémités, tension maximale au centre",
      "Courant maximal au centre, tension maximale aux deux extrémités",
      "Courant et tension sont maximaux au centre",
      "Courant et tension sont constants tout le long du fil"
    ],
    answer: 1,
    explanation: "Aux extrémités ouvertes du fil, le courant ne peut plus circuler (I = 0) tandis que la tension est maximale (U max). Au centre d'alimentation, le courant est maximal et la tension minimale (basse impédance ≈ 73 Ω)."
  },
  {
    id: "T46",
    category: "technique",
    courseId: "tech-5",
    question: "Une station rayonne une PAR (Puissance Apparente Rayonnée, réf. dipôle) de 100 W. Quelle est sa PIRE (réf. isotrope) correspondante ?",
    choices: ["≈ 61 W", "100 W", "≈ 164 W", "≈ 215 W"],
    answer: 2,
    explanation: "La différence entre dBi et dBd est de +2,15 dB, ce qui correspond à un facteur de 1,64 en puissance : PIRE = PAR × 1,64 ≈ 100 × 1,64 = 164 W."
  },
  {
    id: "T47",
    category: "technique",
    courseId: "tech-7",
    question: "De quoi dépend l'impédance caractéristique Z0 = √(L / C) d'un câble coaxial ?",
    choices: [
      "De la longueur totale du câble",
      "Uniquement de sa géométrie (diamètres âme/tresse) et de la nature de son diélectrique",
      "De la puissance de l'émetteur",
      "De l'impédance de l'antenne connectée au bout"
    ],
    answer: 1,
    explanation: "L'impédance caractéristique Z0 = √(L/C) ne dépend jamais de la longueur du câble (ni de l'antenne), mais uniquement du rapport de diamètres entre âme et tresse et de la constante diélectrique de l'isolant."
  },
  {
    id: "T48",
    category: "technique",
    courseId: "tech-7",
    question: "On souhaite tailler un tronçon adaptateur quart d'onde sur 150 MHz dans un câble coaxial de facteur de vélocité Vf = 0,66. Quelle doit être sa longueur physique ?",
    choices: ["50 cm", "33 cm", "66 cm", "1,32 m"],
    answer: 1,
    explanation: "Dans l'air, λ = 300 / 150 = 2 m, donc λ/4 = 0,50 m (50 cm). Dans le câble, on multiplie par Vf : L = 50 cm × 0,66 = 33 cm."
  },
  {
    id: "T49",
    category: "technique",
    courseId: "tech-7",
    question: "Pour un ROS (SWR) de 3 : 1, quel pourcentage de la puissance incidente est réfléchi vers l'émetteur ?",
    choices: ["4 %", "11 %", "25 %", "50 %"],
    answer: 2,
    explanation: "Pour ROS = 3, le coefficient de réflexion vaut |ρ| = (3 − 1) / (3 + 1) = 2 / 4 = 0,5. La fraction de puissance réfléchie vaut ρ² = 0,5² = 0,25, soit 25 %."
  },
  {
    id: "T50",
    category: "technique",
    courseId: "tech-7",
    question: "Quel est le rôle principal d'un balun 1:1 placé au point d'alimentation entre un câble coaxial et un dipôle demi-onde ?",
    choices: [
      "Doubler le gain de l'antenne",
      "Assurer la transition asymétrique/symétrique et bloquer les courants de gaine sur la tresse du coaxial",
      "Remplacer le filtre passe-bas d'harmoniques",
      "Augmenter le facteur de vélocité du câble"
    ],
    answer: 1,
    explanation: "Le balun (Balanced-Unbalanced) relie correctement une ligne asymétrique (coaxial) à une antenne symétrique (dipôle) en supprimant les courants de mode commun (courants de gaine) responsables de brouillages TVI/RFI."
  },
  {
    id: "T51",
    category: "technique",
    courseId: "tech-7",
    question: "Quelle doit être l'impédance caractéristique Zq d'une ligne adaptatrice quart d'onde reliant un câble de 50 Ω à une antenne de 200 Ω ?",
    choices: ["75 Ω", "100 Ω", "125 Ω", "150 Ω"],
    answer: 1,
    explanation: "L'impédance d'un transformateur quart d'onde est la moyenne géométrique : Zq = √(Z1 × Z2) = √(50 × 200) = √10000 = 100 Ω."
  },
  {
    id: "T52",
    category: "technique",
    courseId: "tech-8",
    question: "En propagation HF, que désigne la « zone de silence » (ou skip zone) ?",
    choices: [
      "La zone où le trafic radioamateur est interdit par la loi",
      "La zone comprise entre la limite de portée de l'onde de sol et le point d'arrivée du premier bond ionosphérique",
      "La période nocturne pendant laquelle la couche D disparaît",
      "L'espace situé derrière le réflecteur d'une antenne Yagi"
    ],
    answer: 1,
    explanation: "Dans la zone de silence, l'onde de sol est déjà trop atténuée pour être reçue, tandis que l'onde réfléchie par l'ionosphère passe au-dessus et retombe plus loin."
  },
  {
    id: "T53",
    category: "technique",
    courseId: "tech-8",
    question: "Quel phénomène saisonnier, surtout fréquent entre mai et août, permet soudainement des liaisons de 1 000 à 2 000 km sur les bandes 10 m, 6 m (50 MHz) et parfois 2 m (144 MHz) ?",
    choices: [
      "L'absorption par la couche D",
      "La propagation par couche E-sporadique (Es)",
      "L'onde de sol pure",
      "La diminution des taches solaires"
    ],
    answer: 1,
    explanation: "L'E-sporadique (Es) est la formation temporaire de nuages très fortement ionisés au niveau de la couche E (~100–120 km), capables de réfléchir des fréquences VHF jusqu'à 144 MHz."
  },
  {
    id: "T54",
    category: "technique",
    courseId: "tech-8",
    question: "En propagation ionosphérique HF, comment se définit la FOT (Fréquence Optimum de Travail) par rapport à la MUF ?",
    choices: [
      "Environ 85 % de la MUF, offrant la meilleure fiabilité de liaison",
      "Le double de la MUF",
      "Exactement égale à la LUF",
      "Toujours fixée à 14 MHz"
    ],
    answer: 0,
    explanation: "La FOT (Fréquence Optimum de Travail) se situe à environ 85 % de la MUF : assez proche de la MUF pour minimiser l'absorption, mais avec une marge de sécurité pour rester sous la MUF malgré les fluctuations ionosphériques."
  }
];

window.RadioApp.FLASHCARDS = [
  { id: "FC01", category: "reglementation", front: "Durée et seuil de réussite de l'examen ANFR HAREC", back: "Réglementation : 20 questions / 15 min\nTechnique : 20 questions / 30 min\nSeuil : 10/20 à chaque épreuve (+1 pt bonne réponse, 0 pt négatif)." },
  { id: "FC02", category: "reglementation", front: "Conservation d'une épreuve réussie & délai de carence", back: "Bénéfice conservé 1 an.\nDélai minimal de 2 mois avant de repasser l'épreuve échouée." },
  { id: "FC03", category: "reglementation", front: "Plafonds de puissance HAREC en France", back: "1,8 à 24,99 MHz : 500 W (sauf 60 m : 15 W PIRE)\n28 à 29,7 MHz (10 m) : 250 W\n≥ 50 MHz (VHF/UHF/SHF) : 120 W" },
  { id: "FC04", category: "reglementation", front: "Seuil de déclaration d'une station fixe à l'ANFR", back: "Toute station dont la Puissance Apparente Rayonnée (PAR) dépasse 5 W doit être déclarée à l'ANFR." },
  { id: "FC05", category: "reglementation", front: "Classes d'émission : A1A, A3E, J3E, F3E, F1B", back: "A1A = CW (Morse)\nA3E = AM phonie\nJ3E = BLU / SSB phonie\nF3E = FM phonie\nF1B = RTTY (FSK)" },
  { id: "FC06", category: "reglementation", front: "Préfixes France outre-mer principaux", back: "TK = Corse · FG = Guadeloupe · FM = Martinique · FY = Guyane · FR = Réunion · FH = Mayotte · FK = Nlle-Calédonie · FO = Polynésie" },
  { id: "FC07", category: "reglementation", front: "Différence entre QRM, QRN et QSB", back: "QRM = Brouillage artificiel/humain\nQRN = Parasites atmosphériques/naturels\nQSB = Fading (variation de force du signal)" },
  { id: "FC08", category: "reglementation", front: "Bandes WARC", back: "30 m (10,1–10,15 MHz)\n17 m (18,068–18,168 MHz)\n12 m (24,89–24,99 MHz)\nPas de concours. 30 m = CW & numérique uniquement." },
  { id: "FC09", category: "reglementation", front: "Convention LSB vs USB", back: "LSB en dessous de 10 MHz (160 m, 80 m, 40 m)\nUSB au-dessus de 10 MHz (20 m, 17 m, 15 m, 12 m, 10 m, VHF/UHF)\nException : 60 m en USB." },
  { id: "FC10", category: "reglementation", front: "Signaux de détresse, urgence et sécurité (phonie / CW)", back: "Détresse : MAYDAY / SOS\nUrgence : PAN PAN / XXX\nSécurité : SÉCURITÉ / TTT" },
  { id: "FC11", category: "reglementation", front: "Statut Primaire vs Secondaire", back: "Secondaire : ne doit pas brouiller un service primaire et ne peut pas réclamer de protection contre un service primaire." },
  { id: "FC12", category: "reglementation", front: "Règles d'identification CEPT à l'étranger (T/R 61-01)", back: "Préfixe du pays visité DEVANT l'indicatif national.\nExemple en Espagne portable : EA/F4XYZ/P (séjour ≤ 3 mois)." },
  { id: "FC13", category: "technique", front: "Formules de la loi d'Ohm et de la puissance", back: "U = R × I\nP = U × I = R × I² = U² / R\nTransfert maximal de puissance quand RL = Rg." },
  { id: "FC14", category: "technique", front: "Tension efficace vs crête (sinusoïde)", back: "Ueff = Umax / √2 ≈ 0,707 × Umax\nUmax = √2 × Ueff ≈ 1,414 × Ueff\nUcc = 2 × Umax" },
  { id: "FC15", category: "technique", front: "Réactances XL et XC", back: "Bobine : XL = 2πfL (monte avec f)\nCondensateur : XC = 1 / (2πfC) (baisse avec f)" },
  { id: "FC16", category: "technique", front: "Formule de Thomson (fréquence de résonance LC)", back: "f0 = 1 / (2π√(LC))\nPratique : f0(MHz) ≈ 159,15 / √(L(µH) × C(pF))\nÀ la résonance : XL = XC." },
  { id: "FC17", category: "technique", front: "Repères de décibels en puissance", back: "+3 dB = ×2 · +6 dB = ×4 · +10 dB = ×10 · +20 dB = ×100\n0 dBm = 1 mW · +30 dBm = 1 W · +50 dBm = 100 W" },
  { id: "FC18", category: "technique", front: "Impédance d'un transformateur idéal", back: "Z1 / Z2 = (N1 / N2)²\nRapport de tension = N1 / N2 ; rapport d'impédance = carré du rapport de spires." },
  { id: "FC19", category: "technique", front: "Fréquence image d'un récepteur superhétérodyne", back: "Fimage = Fsignal ± 2 × FI\nRejetée uniquement par le filtre RF (présélecteur) placé AVANT le mélangeur." },
  { id: "FC20", category: "technique", front: "Règle de Carson (largeur de bande FM)", back: "BW ≈ 2 × (Δf + Fmax)\nExemple NBFM : Δf = 3 kHz, Fmax = 3 kHz → BW ≈ 12 kHz." },
  { id: "FC21", category: "technique", front: "Longueur d'onde et dipôle demi-onde", back: "λ (m) = 300 / f (MHz)\nDipôle physique λ/2 : L ≈ 142,5 / f (MHz)\nImpédance en espace libre ≈ 73 Ω, gain = 0 dBd = 2,15 dBi." },
  { id: "FC22", category: "technique", front: "Classes d'amplificateurs (A, AB, C)", back: "A : linéaire, faible rendement (~30–50 %)\nAB : linéaire, standard en BLU/SSB\nC : non linéaire, fort rendement (~75 %), CW et FM uniquement." },
  { id: "FC23", category: "technique", front: "Couches ionosphériques D, E, F", back: "D : jour uniquement, absorbe les basses HF (160/80 m)\nE : ~100 km, E-sporadique en été (10 m / 6 m / 2 m)\nF1/F2 (F la nuit) : 200–400 km, rebonds DX mondiaux." },
  { id: "FC24", category: "technique", front: "Code couleurs des résistances (0 à 9)", back: "0 Noir · 1 Marron · 2 Rouge · 3 Orange · 4 Jaune\n5 Vert · 6 Bleu · 7 Violet · 8 Gris · 9 Blanc\nTolérances : Or ±5 %, Argent ±10 %, Marron ±1 %" }
];
