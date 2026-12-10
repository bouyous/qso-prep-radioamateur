window.RadioApp = window.RadioApp || {};

window.RadioApp.COURSES = [
  {
    id: "reg-1",
    category: "reglementation",
    order: 1,
    title: "Organisation internationale & nationale (UIT, CEPT, ANFR, ARCEP)",
    duration: "8 min",
    diagram: "regExam",
    summary: "Comprendre facilement qui décide quoi (UIT, CEPT, ARCEP, ANFR), les règles de l'examen, les statuts des bandes et les classes d'émission.",
    keyPoints: [
      "UIT (monde) → 3 régions : France métropolitaine, Corse, Réunion, Mayotte = Région 1 · Antilles & Guyane = Région 2 · Nouvelle-Calédonie & Polynésie = Région 3.",
      "ARCEP = fixe les Règles techniques (décision 2012-1241) · ANFR = gère le spectre, fait passer l'examen gratuit et délivre l'indicatif.",
      "Examen ANFR HAREC : Réglementation (20 Q / 15 min) + Technique (20 Q / 30 min) · Seuil 10/20 à chaque épreuve · +1 pt bonne réponse, 0 pt négatif.",
      "Épreuve réussie seule : conservée 1 an · Délai minimal avant de repasser l'épreuve échouée : 2 mois.",
      "Statut Secondaire : tu ne dois JAMAIS brouiller un service primaire et tu ne peux PAS réclamer de protection contre lui."
    ],
    mnemonics: [
      { label: "ARCEP vs ANFR", trick: "<strong>ARCEP</strong> commence par <strong>R</strong> comme <strong>Règles</strong> (elle écrit les règles techniques) · <strong>ANFR</strong> finit par <strong>FR</strong> comme <strong>Fréquences &amp; Réussite</strong> (elle fait passer l'examen et attribue les indicatifs)." },
      { label: "Les 3 Régions UIT", trick: "<strong>1</strong> = chez nous (Europe / Afrique) · <strong>2</strong> = les <strong>2</strong> Amériques (Nord + Sud + Antilles/Guyane) · <strong>3</strong> = les <strong>3</strong> premières lettres d'<strong>A-S-I</strong>e + Pacifique." },
      { label: "Suite magique Examen", trick: "Retiens <strong>15 · 30 · 10 · 1 · 2 · 0</strong> → <strong>15</strong> min Régl., <strong>30</strong> min Tech., <strong>10</strong>/20 mini, <strong>1</strong> an de conservation, <strong>2</strong> mois de carence, <strong>0</strong> point négatif !" },
      { label: "Classes d'émission (3 car.)", trick: "« <strong>M</strong>a <strong>S</strong>tation <strong>I</strong>nforme » : 1 = <strong>M</strong>odulation (A, J, F, G), 2 = <strong>S</strong>ignal (1=Num, 3=Analog.), 3 = <strong>I</strong>nformation (A=Auditive CW, B=Boîte auto/RTTY, E=Écoute/Voix, F=Film/TV). Ex : <strong>J3E</strong> = « <strong>J</strong>e parle (<strong>3</strong>) en <strong>É</strong>coute BLU »." },
      { label: "CEPT 61-01 vs 61-02", trick: "<strong>61-01</strong> = passeport de <strong>voyage</strong> temporaire (≤ 3 mois) · <strong>61-02</strong> = diplôme <strong>HAREC</strong> (les <strong>2</strong> épreuves de l'examen)." }
    ],
    example: {
      title: "Cas concret : décoder « F1B » et « J3E » sans apprendre par cœur",
      steps: [
        "On voit <strong>F1B</strong> → 1er car. <code>F</code> = Fréquence (FM/FSK) · 2e car. <code>1</code> = Numérique pur sans sous-porteuse · 3e car. <code>B</code> = Télégraphie automatique (machine). Conclusion : c'est du <strong>RTTY (FSK)</strong> !",
        "On voit <strong>J3E</strong> → 1er car. <code>J</code> = BLU à porteuse supprimée · 2e car. <code>3</code> = Voie analogique unique · 3e car. <code>E</code> = Téléphonie (voix). Conclusion : c'est la <strong>BLU / SSB phonie</strong> !"
      ]
    },
    traps: [
      "Confondre l'<strong>ARCEP</strong> (édicte les règles) et l'<strong>ANFR</strong> (fait passer l'examen et donne les indicatifs).",
      "Penser qu'il y a encore des points négatifs à l'examen : ils ont été <strong>supprimés en juin 2021</strong> ! Il faut toujours répondre à toutes les questions.",
      "Oublier que la Guadeloupe (FG), la Martinique (FM) et la Guyane (FY) sont en <strong>Région 2</strong> (et pas Région 1 comme la métropole)."
    ],
    sections: [
      {
        heading: "1. Pourquoi 4 sigles différents ? (Vision claire)",
        body: `Le service d'amateur est un service d'<strong>instruction individuelle</strong>, d'<strong>intercommunication</strong> et d'<strong>études techniques</strong> exercé sans intérêt pécuniaire. Il est encadré en cascade, du mondial au local :
        <ul>
          <li><strong>UIT (ITU)</strong> : niveau mondial. Établit le Règlement des Radiocommunications (RR) lors des Conférences Mondiales (CMR) et divise le globe en 3 régions.</li>
          <li><strong>CEPT</strong> : niveau européen. Permet d'éviter de repasser l'examen dans chaque pays grâce au certificat <strong>HAREC (T/R 61-02)</strong> et à la libre circulation temporaire jusqu'à 3 mois (<strong>T/R 61-01</strong>).</li>
          <li><strong>ARCEP</strong> : autorité française qui fixe les conditions techniques d'utilisation des fréquences (bandes, puissances, journal de trafic) via la <strong>décision n° 2012-1241</strong> (et ses mises à jour, dont 2019-1412 pour le 60 m).</li>
          <li><strong>ANFR</strong> : agence française opérationnelle qui gère le Tableau National (TNRBF), organise l'examen gratuit, attribue ton indicatif et contrôle le spectre.</li>
        </ul>`
      },
      {
        heading: "2. Primaire vs Secondaire & Exclusif vs Partagé",
        body: `Ne mélange jamais ces deux paires de notions très fréquentes au QCM :
        <ul>
          <li><strong>Primaire vs Secondaire (hiérarchie de priorité)</strong> : le service <strong>primaire</strong> est prioritaire. Le service <strong>secondaire</strong> (ex. bande des 60 m, 30 m, 6 m) ne doit <em>jamais</em> brouiller un primaire et doit <em>accepter</em> les brouillages venant d'un primaire sans pouvoir se plaindre.</li>
          <li><strong>Exclusif vs Partagé (nombre d'occupants)</strong> : en bande <strong>exclusive</strong> (ex. 20 m, 40 m, 2 m), seuls les radioamateurs y émettent. En bande <strong>partagée</strong> (ex. 80 m, 70 cm), d'autres services (fixes, mobiles, militaires/radars) utilisent la même bande.</li>
        </ul>`
      },
      {
        heading: "3. Les 6 classes d'émission à reconnaître du premier coup d'œil",
        body: `<ul>
          <li><strong>A1A</strong> : CW (télégraphie Morse par coupure de porteuse, réception auditive).</li>
          <li><strong>A3E</strong> : AM phonie (double bande latérale avec porteuse).</li>
          <li><strong>J3E</strong> : BLU / SSB phonie (bande latérale unique à porteuse supprimée — mode roi en HF).</li>
          <li><strong>F3E</strong> : FM phonie (mode usuel en local VHF/UHF et relais).</li>
          <li><strong>G3E</strong> : PM phonie (modulation de phase).</li>
          <li><strong>F1B</strong> : RTTY en FSK (numérique automatique par déplacement de fréquence).</li>
        </ul>`
      }
    ]
  },
  {
    id: "reg-2",
    category: "reglementation",
    order: 2,
    title: "Indicatifs, Procédures de trafic, Code Q et Alphabet OTAN",
    duration: "9 min",
    diagram: "regCallsign",
    summary: "Déchiffrer tous les indicatifs français et CEPT, maîtriser le Code Q sans confusions, le code RST et les messages d'urgence.",
    keyPoints: [
      "Indicatif métropole : préfixe F + chiffre de série (F4 attribué aux nouveaux HAREC) + suffixe de 2 ou 3 lettres (les radio-clubs ont un K en 1re lettre du suffixe, ex. F6KGL).",
      "À l'étranger sous CEPT (T/R 61-01) : le préfixe du pays visité se met TOUJOURS DEVANT (ex. DL/F4XYZ/P en Allemagne en portable).",
      "Suffixes d'exploitation : /P (portable), /M (mobile terrestre), /MM (mobile maritime, accord du commandant), /AM (mobile aéronautique).",
      "Transmission obligatoire de l'indicatif : au début, à la fin, lors de tout changement de fréquence, et au moins toutes les 15 minutes.",
      "Trafic en langage clair uniquement (chiffrement interdit sauf télécommande de satellite amateur), sans but commercial, politique ni publicitaire."
    ],
    mnemonics: [
      { label: "Préfixes Outre-mer (France)", trick: "<strong>TK</strong> = Territoire <strong>K</strong>orse · <strong>FG</strong> = <strong>G</strong>uadeloupe · <strong>FM</strong> = <strong>M</strong>artinique · <strong>FY</strong> = Gu<strong>Y</strong>ane · <strong>FR</strong> = <strong>R</strong>éunion · <strong>FH</strong> = Mayotte (Ma<strong>H</strong>orais) · <strong>FK</strong> = <strong>K</strong>anakie (Nlle-Calédonie) · <strong>FO</strong> = <strong>O</strong>céanie (Polynésie) · <strong>FP</strong> = Saint-<strong>P</strong>ierre-et-Miquelon · <strong>TM</strong> = <strong>T</strong>emporaire / <strong>M</strong>anifestation." },
      { label: "Trio QRM / QRN / QSB", trick: "<strong>QRM</strong> = <strong>M</strong>an-made (brouillage humain/station) · <strong>QRN</strong> = <strong>N</strong>ature (parasites atmosphériques/orage) · <strong>QSB</strong> = <strong>S</strong>ignal <strong>B</strong>ouge (fading)." },
      { label: "Autres Codes Q clés", trick: "<strong>QRT</strong> = <strong>T</strong>erminé (stop) · <strong>QRV</strong> = <strong>V</strong>iens, je suis prêt · <strong>QSY</strong> = <strong>S</strong>witch (changer de fréquence) · <strong>QRO</strong> = <strong>O</strong>uvert à fond (forte puissance) · <strong>QRP</strong> = <strong>P</strong>etite puissance · <strong>QRL?</strong> = <strong>L</strong>ibre ? (fréquence occupée ?)." },
      { label: "Ordre CEPT à l'étranger", trick: "« Le pays où tu <strong>P</strong>oses tes pieds vient en <strong>P</strong>remier » → <strong>EA/F4XYZ/P</strong> en Espagne portable." },
      { label: "Signaux d'urgence (3 niveaux)", trick: "1. <strong>M</strong>AYDAY / <strong>S</strong>OS = danger de <strong>M</strong>ort (détresse absolue) · 2. <strong>P</strong>AN PAN / <strong>X</strong>XX = <strong>P</strong>roblème urgent · 3. <strong>S</strong>ÉCURITÉ / <strong>T</strong>TT = avis <strong>S</strong>imple (météo/navigation)." }
    ],
    example: {
      title: "Cas concret : interpréter un report « 579 » et une identification CEPT",
      steps: [
        "En CW, ton correspondant t'envoie <code>RST 579</code> : <strong>R = 5</strong> (lisibilité parfaite sur 5), <strong>S = 7</strong> (force du signal 7 sur 9 au S-mètre), <strong>T = 9</strong> (note pure sur 9). En phonie (BLU/FM), on ne donne que 2 chiffres : <code>RS 59</code>.",
        "Tu pars 10 jours en vacances en Italie (<code>I</code>) avec ton transceiver portable : tu dois t'identifier <code>I/F4XYZ/P</code> (préfixe italien devant, <code>/P</code> derrière) et respecter la réglementation italienne."
      ]
    },
    traps: [
      "Mettre le pays visité APRÈS son indicatif (<code>F4XYZ/DL</code> est FAUX sous CEPT ; c'est <strong>DL/F4XYZ</strong>).",
      "Confondre <strong>QRM</strong> (brouillage d'une autre station/appareil) et <strong>QRN</strong> (parasites atmosphériques/orages).",
      "Croire qu'on peut relayer ou mentionner une communication de police/secours captée par hasard : le <strong>secret des correspondances</strong> interdit même d'en révéler l'existence !",
      "Épeler « France » pour F ou « Paris » pour P : seul l'alphabet OTAN/UIT (<strong>Foxtrot, Papa, Quebec, Sierra, Oscar…</strong>) fait foi à l'examen."
    ],
    sections: [
      {
        heading: "1. Comprendre les séries d'indicatifs français",
        body: `En France métropolitaine, la lettre <strong>F</strong> est suivie d'un chiffre indiquant historiquement la série d'attribution :
        <ul>
          <li><strong>F4</strong> : série actuelle délivrée aux nouveaux titulaires du certificat unique <strong>HAREC</strong> (ex. <code>F4ABC</code>).</li>
          <li><strong>F5, F6, F8</strong> (et <strong>F1</strong> depuis 2012) : opérateurs HAREC d'attributions plus anciennes, mêmes droits toutes bandes.</li>
          <li><strong>F0</strong> : anciens titulaires classe 3 (ex-novice, limités au 144–146 MHz et 10 W).</li>
          <li><strong>TM</strong> : indicatifs spéciaux temporaires (commémorations, salons, événements) autorisés pour une durée limitée par l'ANFR.</li>
        </ul>`
      },
      {
        heading: "2. Déroulement propre d'un contact (QSO) & Déontologie",
        body: `Avant d'appeler <code>CQ</code> (appel général), on écoute toujours la fréquence puis on demande <code>QRL?</code> (CW) ou « La fréquence est-elle libre ? » (phonie).
        <p><strong>Interdictions strictes</strong> : pas de musique, pas de publicité, pas de propos commerciaux ou politiques, pas de chiffrement pour cacher le sens, pas d'émission sans indicatif, et respect absolu de la priorité aux appels de détresse (<code>MAYDAY</code> / <code>SOS</code>).</p>`
      }
    ]
  },
  {
    id: "reg-3",
    category: "reglementation",
    order: 3,
    title: "Bandes de fréquences, Puissances et Plans de bandes",
    duration: "10 min",
    diagram: "regPower",
    summary: "Retenir sans effort les plafonds de puissance ARCEP, les limites des grandes bandes, la règle LSB/USB et les bandes WARC.",
    keyPoints: [
      "Escalier des puissances max (HAREC, puissance crête sortie émetteur) : 500 W (< 28 MHz) → 250 W (28–29,7 MHz / 10 m) → 120 W (≥ 50 MHz VHF/UHF/SHF).",
      "Exceptions PIRE : 60 m (5 351,5 – 5 366,5 kHz) = 15 W PIRE max · 2200 m (135,7–137,8 kHz) et 630 m (472–479 kHz) = 1 W PIRE max.",
      "Convention BLU (SSB) : LSB sous 10 MHz (160m, 80m, 40m) · USB dès 10 MHz (20m, 17m, 15m, 12m, 10m, VHF/UHF) — seule exception : 60 m en USB.",
      "Bandes WARC (sans concours) : 30 m (10,1–10,15 MHz, CW/numérique uniquement), 17 m (18,068–18,168 MHz) et 12 m (24,89–24,99 MHz).",
      "La largeur de bande occupée ne doit JAMAIS déborder hors de la bande légale (ex. marge de ~3 kHz en BLU près d'un bord de bande)."
    ],
    mnemonics: [
      { label: "L'escalier des puissances", trick: "Plus la fréquence monte, plus la puissance descend : <strong>500 W → 250 W → 120 W</strong> (paliers à <strong>28 MHz</strong> et <strong>50 MHz</strong>)." },
      { label: "LSB vs USB", trick: "<strong>L</strong>SB = <strong>L</strong>ow (fréquences basses < 10 MHz : 160, 80, 40 m) · <strong>U</strong>SB = <strong>U</strong>p (fréquences hautes ≥ 10 MHz). Seule exception : 60 m en USB." },
      { label: "Les 3 bandes WARC", trick: "<strong>30 · 17 · 12</strong> — « À <strong>30</strong> ans, on ne participe pas au concours des <strong>17</strong> et <strong>12</strong> ans ! » (et sur 30 m : zéro phonie)." },
      { label: "Limites clés Région 1", trick: "<strong>40 m</strong> : 7,0 – 7,<strong>2</strong> MHz · <strong>20 m</strong> : 14,0 – 14,<strong>35</strong> MHz · <strong>2 m</strong> : 144 – 14<strong>6</strong> MHz (en Europe/R1 c'est plus étroit qu'aux USA !)." },
      { label: "Marge de bord de bande", trick: "En <strong>U</strong>SB tu débordes vers le ha<strong>U</strong>t (+2,7 kHz) → reste 3 kHz sous la borne haute. En <strong>L</strong>SB tu débordes vers le bas (<strong>L</strong>ow −2,7 kHz) → reste 3 kHz au-dessus de la borne basse." }
    ],
    example: {
      title: "Cas concret : ne pas sortir de la bande des 20 m en USB",
      steps: [
        "La bande des 20 m s'arrête exactement à <strong>14,350 MHz</strong>. Ton émetteur BLU (J3E) occupe une largeur de <strong>2,7 kHz</strong>.",
        "Sur 20 m (≥ 10 MHz), on trafique en <strong>USB</strong> : la bande latérale s'étale donc <em>au-dessus</em> de la fréquence affichée (porteuse supprimée).",
        "Fréquence maximale affichable = <code>14,350 − 0,0027 = 14,3473 MHz</code>. Si tu affiches <code>14,349 MHz</code>, tu débordes hors bande jusqu'à <code>14,3517 MHz</code> : infraction !"
      ]
    },
    traps: [
      "Répondre <strong>144–148 MHz</strong> pour le 2 m ou <strong>7,0–7,3 MHz</strong> pour le 40 m : ce sont les limites de la <strong>Région 2 (USA)</strong> ! En France (Région 1), c'est <strong>144–146 MHz</strong> et <strong>7,0–7,2 MHz</strong>.",
      "Oublier le palier intermédiaire de <strong>250 W</strong> sur la bande des <strong>10 m (28–29,7 MHz)</strong> : ce n'est ni 500 W ni 120 W !",
      "Confondre <strong>puissance sortie émetteur (PCSE)</strong> (500/250/120 W) et <strong>PIRE</strong> (15 W sur le 60 m, qui inclut le gain d'antenne moins les pertes coax)."
    ],
    sections: [
      {
        heading: "1. Comment lire un plan de bande IARU en 10 secondes",
        body: `Toutes les bandes HF/VHF suivent la même logique, des modes les plus étroits (en bas) vers les plus larges (en haut) :
        <ol>
          <li><strong>Tout en bas : CW (Morse)</strong> (~500 Hz de large) et balises.</li>
          <li><strong>Juste au-dessus : Modes numériques étroits</strong> (RTTY, PSK31, FT8, JS8).</li>
          <li><strong>Milieu / Haut : Phonie BLU (SSB)</strong> (~2,7 kHz de large).</li>
          <li><strong>Tout en haut (10 m, 6 m, 2 m, 70 cm) : FM, Relais &amp; Satellites</strong> (~12 kHz de large).</li>
        </ol>
        <p>Retiens que les <strong>plans de bandes IARU</strong> sont des accords de bonne conduite (recommandations), tandis que les <strong>limites de bandes et puissances ARCEP</strong> ont force de loi.</p>`
      }
    ]
  },
  {
    id: "reg-4",
    category: "reglementation",
    order: 4,
    title: "Sécurité électrique, CEM, Foudre & Obligations administratives",
    duration: "8 min",
    diagram: "regCem",
    summary: "Déclaration ANFR (>5 W PAR), journal de trafic obligatoire, protection électrique 30 mA, foudre et résolution des brouillages (CEM).",
    keyPoints: [
      "Déclaration ANFR obligatoire pour toute station fixe dépassant 5 W PAR (à effectuer dans les 2 mois via teleservice-amateurs.anfr.fr).",
      "Journal de trafic (logbook) : OBLIGATOIRE (article 6 décision ARCEP 2012-1241), conservé au moins 1 an à compter de la dernière inscription, en heure UTC.",
      "Sécurité électrique : disjoncteur différentiel 30 mA (protège les personnes), terre vert/jaune, toujours décharger les condensateurs HT avant d'ouvrir un ampli.",
      "CEM : filtre PASSE-BAS en sortie d'émetteur (bloque les harmoniques) · filtre PASSE-HAUT en entrée de TV victime (bloque la HF radioamateur).",
      "Premier test en cas de brouillage chez un voisin : émettre sur une CHARGE FICTIVE blindée de 50 Ω pour isoler la cause."
    ],
    mnemonics: [
      { label: "Les 4 chiffres administratifs & sécu", trick: "<strong>5 W PAR</strong> (déclaration ANFR sous <strong>2 mois</strong>) · <strong>1 an</strong> (conservation journal de trafic) · <strong>15 min</strong> (répétition indicatif) · <strong>30 mA</strong> (différentiel vital)." },
      { label: "Passe-BAS vs Passe-HAUT (CEM)", trick: "Ton TX HF (bas) crache des harmoniques hautes → mets un filtre <strong>Passe-BAS</strong> sur ton <strong>TX</strong>. La TV (haute) reçoit ta HF basse → mets un filtre <strong>Passe-HAUT</strong> sur la <strong>TV</strong> !" },
      { label: "Couleurs des fils 230 V", trick: "<strong>Vert/Jaune</strong> = Terre (sécurité) · <strong>Bleu</strong> = Neutre (« l'eau est bleue et neutre ») · <strong>Rouge / Marron / Noir</strong> = Phase (danger !)." },
      { label: "Réflexe brouillage n°1", trick: "« Voisin qui râle → <strong>Charge fictive</strong> d'abord ! » Si le brouillage disparaît sur charge fictive, ça passe par l'antenne ; s'il persiste, ça remonte par le secteur ou le boîtier." }
    ],
    example: {
      title: "Cas concret : résoudre un brouillage TV chez le voisin",
      steps: [
        "<strong>Étape 1 (Diagnostic)</strong> : remplace ton antenne par une <strong>charge fictive 50 Ω</strong> et émets. Si le brouillage disparaît, c'est bien le champ rayonné par ton antenne (ou ses harmoniques).",
        "<strong>Étape 2 (Chez toi)</strong> : ajoute un <strong>filtre passe-bas</strong> (coupure ~30 MHz) en sortie d'émetteur HF + une self de choc / balun sur le coaxial pour supprimer les courants de gaine.",
        "<strong>Étape 3 (Chez le voisin si ta station est propre)</strong> : si ton émetteur est spectralement propre mais que le signal HF fort sature son ampli TV (manque d'immunité), un <strong>filtre passe-haut</strong> sur son entrée TV et des ferrites sur les câbles résolvent le problème."
      ]
    },
    traps: [
      "Croire qu'un <strong>fusible 16 A</strong> protège contre l'électrocution : FAUX ! Un fusible protège le matériel contre les courts-circuits/incendies ; seul le <strong>différentiel 30 mA</strong> protège les humains.",
      "Inverser les filtres : on ne met JAMAIS un filtre passe-haut sur un émetteur HF (il couperait ton propre signal !).",
      "Penser qu'un amplificateur débranché du secteur est sans danger : ses <strong>condensateurs haute tension</strong> restent chargés et peuvent tuer."
    ],
    sections: [
      {
        heading: "1. Obligations administratives à connaître par cœur",
        body: `<ul>
          <li><strong>Déclaration ANFR (&gt; 5 W PAR)</strong> : dès que ta station fixe rayonne plus de 5 W PAR dans une direction, tu dois la déclarer (dans les 2 mois) sur le portail ANFR (respect des limites d'exposition du public aux champs EM, décret 2002-775).</li>
          <li><strong>Journal de trafic (Article 6, Décision ARCEP 2012-1241)</strong> : <strong>obligatoire</strong> (papier ou logiciel), conservé <strong>au moins 1 an</strong> après la dernière ligne, tenu en heure <strong>UTC</strong> (date, heure, fréquence, classe d'émission, indicatif contacté, lieu en portable/mobile) et présentable aux agents de l'ANFR.</li>
          <li><strong>Foudre</strong> : à l'approche d'un orage, <strong>débrancher physiquement</strong> les câbles coaxiaux et le secteur (un simple interrupteur « Off » ne bloque jamais un éclair !). Installer un parafoudre coaxial relié à une terre extérieure dédiée.</li>
        </ul>`
      }
    ]
  },
  {
    id: "tech-1",
    category: "technique",
    order: 5,
    title: "Électricité de base, Loi d'Ohm, Puissance et Résistances",
    duration: "10 min",
    diagram: "ohm",
    summary: "Maîtriser les lois fondamentales en courant continu, les groupements de résistances, le pont diviseur et le code couleurs.",
    keyPoints: [
      "Loi d'Ohm : U = R × I · Puissance : P = U × I = R × I² = U² / R.",
      "Résistances en série : Req = R1 + R2 + ... (même courant I partout).",
      "Résistances en parallèle : 1/Req = 1/R1 + 1/R2 (même tension U). Pour 2 résistances égales R : Req = R / 2.",
      "Pont diviseur de tension : Us = Ue × R2 / (R1 + R2).",
      "Transfert maximal de puissance : lorsque l'impédance de charge égale celle du générateur (RL = Rg, rendement 50 %)."
    ],
    mnemonics: [
      { label: "Loi d'Ohm & Puissance", trick: "<strong>U = R × I</strong> (« <strong>U</strong>n <strong>R</strong>adioamateur <strong>I</strong>ntelligent ») et <strong>P = U × I</strong> (« <strong>P</strong>uissance = <strong>U</strong>n <strong>I</strong>nstant »)." },
      { label: "Code couleurs (0 à 9)", trick: "« <strong>N</strong>e <strong>M</strong>anger <strong>R</strong>ien <strong>O</strong>u <strong>J</strong>eûner <strong>V</strong>oilà <strong>B</strong>ien <strong>V</strong>otre <strong>G</strong>rande <strong>B</strong>êtise » → 0 Noir, 1 Marron, 2 Rouge, 3 Orange, 4 Jaune, 5 Vert, 6 Bleu, 7 Violet, 8 Gris, 9 Blanc." },
      { label: "Astuce QCM Parallèle", trick: "En parallèle, <code>Req</code> est <strong>TOUJOURS strictement inférieure à la plus petite résistance</strong> ! Ex : 60 Ω // 30 Ω doit être &lt; 30 Ω → élimine immédiatement 45 Ω et 90 Ω !" },
      { label: "Préfixes par pas de 1000", trick: "Sous-multiples : <strong>m</strong>illi (10⁻³), <strong>µ</strong>icro (10⁻⁶), <strong>n</strong>ano (10⁻⁹), <strong>p</strong>ico (10⁻¹²). Multiples : <strong>k</strong>ilo (10³), <strong>M</strong>éga (10⁶), <strong>G</strong>iga (10⁹)." }
    ],
    example: {
      title: "Cas concret : tension sur une charge fictive 50 Ω à 100 W",
      steps: [
        "On cherche <code>U</code> connaissant <code>P = 100 W</code> et <code>R = 50 Ω</code>.",
        "On utilise <code>P = U² / R</code> → donc <code>U² = P × R = 100 × 50 = 5000</code>.",
        "Résultat : <code>U = √5000 ≈ 70,7 V</code> efficaces (et courant <code>I = U / R = 70,7 / 50 ≈ 1,41 A</code>)."
      ]
    },
    traps: [
      "Oublier de convertir les mA en A ou les kΩ en Ω avant d'appliquer <code>U = R × I</code>.",
      "Additionner des résistances en parallèle au lieu de faire <code>(R1 × R2) / (R1 + R2)</code>.",
      "Confondre la tolérance <strong>Or (±5 %)</strong> et <strong>Argent (±10 %)</strong> (l'or est plus précieux donc plus précis que l'argent !)."
    ],
    sections: [
      {
        heading: "1. Tension (U), Courant (I) et Résistance (R) : l'analogie de l'eau",
        body: `<p>Pour comprendre l'électricité sans formules abstraites, imagine un <strong>circuit d'eau</strong> :</p>
        <ul>
          <li>La <strong>tension U (en Volts, V)</strong>, c'est la <em>pression</em> de l'eau qui pousse les électrons (ex. une batterie de 12 V pousse plus fort qu'une pile de 1,5 V).</li>
          <li>Le <strong>courant I (en Ampères, A)</strong>, c'est le <em>débit</em> d'eau qui circule dans le fil.</li>
          <li>La <strong>résistance R (en Ohms, Ω)</strong>, c'est un <em>rétrécissement</em> dans le tuyau : plus la résistance est grande, plus elle freine le débit pour une même pression (<code>I = U / R</code>).</li>
        </ul>`
      },
      {
        heading: "2. Associations Série vs Parallèle et Pont Diviseur",
        body: `<ul>
          <li><strong>En série (à la queue leu leu)</strong> : le courant n'a qu'un seul chemin → <strong>même courant I</strong> dans chaque résistance, les tensions s'additionnent et <code>Req = R1 + R2 + ...</code></li>
          <li><strong>En parallèle (côte à côte)</strong> : le courant a plusieurs chemins → <strong>même tension U</strong> aux bornes de chaque résistance, les courants s'additionnent et <code>1/Req = 1/R1 + 1/R2</code> (pour 2 résistances : <code>Req = (R1 × R2) / (R1 + R2)</code>).</li>
          <li><strong>Pont diviseur</strong> : deux résistances R1 (en haut) et R2 (en bas, vers la masse) en série permettent d'obtenir une fraction précise de la tension d'entrée : <code>Us = Ue × R2 / (R1 + R2)</code>.</li>
        </ul>`
      },
      {
        heading: "3. Puissance électrique et Adaptation d'impédance",
        body: `<p>La <strong>puissance P (en Watts, W)</strong> mesure l'énergie fournie ou dissipée en chaleur chaque seconde. Selon les deux grandeurs connues :</p>
        <ul>
          <li>Tu connais <strong>U et I</strong> → <code>P = U × I</code></li>
          <li>Tu connais <strong>R et I</strong> → <code>P = R × I²</code> (ex. 2 A dans 50 Ω → 50 × 4 = 200 W)</li>
          <li>Tu connais <strong>U et R</strong> → <code>P = U² / R</code> (ex. 10 V sur 50 Ω → 100 / 50 = 2 W)</li>
        </ul>
        <p><strong>Théorème du transfert maximal de puissance</strong> : un générateur de résistance interne <code>Rg</code> délivre le maximum de puissance à une charge <code>RL</code> quand <strong><code>RL = Rg</code></strong> (rendement 50 %). C'est pour cela que toute la chaîne radioamateur (émetteur, câble coaxial, antenne) est standardisée autour de <strong>50 Ω</strong>.</p>`
      }
    ]
  },
  {
    id: "tech-2",
    category: "technique",
    order: 6,
    title: "Courant alternatif, Condensateurs, Bobines et Décibels",
    duration: "12 min",
    summary: "Valeurs efficaces, réactances XL et XC, impédance complexe, transformateurs et calcul mental rapide des décibels.",
    keyPoints: [
      "Sinusoïde : Ueff = Umax / √2 ≈ 0,707 × Umax · Ucrête-à-crête = 2 × Umax · f = 1 / T.",
      "Condensateur : bloque le continu, laisse passer la HF · XC = 1 / (2πfC) · En parallèle : Ceq = C1 + C2.",
      "Bobine (inductance) : laisse passer le continu, freine la HF · XL = 2πfL · En série : Leq = L1 + L2.",
      "Impédance série RL ou RC : Z = √(R² + X²) (triangle de Pythagore, souvent 3-4-5 → 30 Ω et 40 Ω donnent 50 Ω !).",
      "Décibels : +3 dB = ×2 (P) · +6 dB = ×4 (P) ou ×2 (U) · +10 dB = ×10 (P) · 0 dBm = 1 mW, +30 dBm = 1 W."
    ],
    mnemonics: [
      { label: "Déphasage : mot magique CIVIL", trick: "Lis <strong>C-I-V-I-L</strong> en deux morceaux : <strong>C-I-V</strong> → dans <strong>C</strong> (condensateur), <strong>I</strong> est avant <strong>V</strong> (+90°) · <strong>V-I-L</strong> → dans <strong>L</strong> (bobine), <strong>V</strong> est avant <strong>I</strong> (+90°) !" },
      { label: "Groupement des Condensateurs", trick: "Les <strong>C</strong>ondensateurs font le <strong>C</strong>ontraire des résistances : en <strong>parallèle ils s'additionnent</strong> (les surfaces d'armatures s'ajoutent), en série ils diminuent." },
      { label: "Calcul mental des dB (puissance)", trick: "Additionner les dB = multiplier les facteurs ! <strong>+3 dB → ×2</strong>, <strong>+6 dB → ×4</strong>, <strong>+10 dB → ×10</strong>. Ex : <code>+13 dB = +10 + 3 → ×10 × 2 = ×20</code> ; <code>−3 dB → ÷2</code>." },
      { label: "Repères dBm instantanés", trick: "Retiens <strong>30 dBm = 1 W</strong>. Ajoute +10 dB par zéro : <strong>40 dBm = 10 W</strong>, <strong>50 dBm = 100 W</strong> (et 47 dBm = 50 W car 50 − 3)." },
      { label: "Transformateur d'impédance", trick: "Tension = rapport de spires <code>N</code> · Impédance = rapport <strong>au CARRÉ</strong> <code>N²</code> ! Un balun <strong>4:1</strong> en impédance n'a qu'un rapport <strong>2:1</strong> en spires." }
    ],
    example: {
      title: "Cas concret : calculer 5 W amplifiés de +13 dB sans calculatrice",
      steps: [
        "Décompose <code>+13 dB</code> en repères connus : <code>+13 dB = +10 dB + 3 dB</code>.",
        "<code>+10 dB</code> multiplie la puissance par <strong>10</strong> → <code>5 W × 10 = 50 W</code>.",
        "<code>+3 dB</code> multiplie encore par <strong>2</strong> → <code>50 W × 2 = 100 W</code> !"
      ]
    },
    traps: [
      "Utiliser <code>10·log</code> pour des tensions : pour U ou I, c'est <strong>20·log</strong> ! Doubler une tension fait <strong>+6 dB</strong> (pas +3 dB).",
      "Additionner directement R et XL (ex. 30 Ω + 40 Ω = 70 Ω est FAUX) : ils sont déphasés de 90°, donc Pythagore → <code>√(30² + 40²) = 50 Ω</code>.",
      "Oublier le carré dans le rapport d'impédance d'un transformateur."
    ],
    sections: [
      {
        heading: "1. Courant alternatif sinusoïdal : période, fréquence et valeur efficace",
        body: `<p>Contrairement au courant continu (pile) qui garde un sens constant, un signal radio ou le secteur 230 V est <strong>alternatif sinusoïdal</strong> : il oscille régulièrement entre un sommet positif (<code>+Umax</code>) et un sommet négatif (<code>−Umax</code>).</p>
        <ul>
          <li><strong>Période T (secondes)</strong> : durée d'un aller-retour complet. La <strong>fréquence f (Hertz)</strong> est le nombre d'allers-retours par seconde : <code>f = 1 / T</code>.</li>
          <li><strong>Valeur efficace (Ueff)</strong> : c'est la tension continue qui produirait le même dégagement de chaleur dans une résistance. Pour une sinusoïde pure : <code>Ueff = Umax / √2 ≈ 0,707 × Umax</code>. Ainsi le secteur « 230 V » monte en réalité jusqu'à <code>230 × 1,414 ≈ 325 V</code> crête !</li>
        </ul>`
      },
      {
        heading: "2. Bobines (L), Condensateurs (C) et Réactance",
        body: `<p>En alternatif, une bobine et un condensateur freinent le courant sans chauffer (ils stockent puis restituent l'énergie). Cette « résistance en alternatif » s'appelle la <strong>réactance (X, en Ω)</strong> et dépend de la fréquence :</p>
        <ul>
          <li><strong>Bobine (L, en Henries)</strong> : s'oppose aux variations rapides de courant. En continu (0 Hz) c'est un fil (<code>XL = 0</code>) ; plus la fréquence monte, plus elle bloque : <code>XL = 2πfL</code>. La tension est en <strong>avance de 90°</strong> sur le courant.</li>
          <li><strong>Condensateur (C, en Farads)</strong> : deux plaques face à face séparées par un isolant. Le continu ne passe pas (<code>XC = ∞</code>) ; plus la fréquence monte, plus il laisse passer : <code>XC = 1 / (2πfC)</code>. Le courant est en <strong>avance de 90°</strong> sur la tension.</li>
          <li><strong>Impédance Z</strong> : lorsqu'on associe une résistance R et une réactance X en série, elles sont perpendiculaires (90°), donc on applique Pythagore : <code>Z = √(R² + (XL − XC)²)</code>.</li>
        </ul>`
      },
      {
        heading: "3. Transformateurs et Décibels (dB / dBm)",
        body: `<ul>
          <li><strong>Transformateur idéal</strong> : le rapport de tension égale le rapport de spires (<code>U2/U1 = N2/N1</code>), le courant varie à l'inverse (<code>I1/I2 = N2/N1</code>), et le <strong>rapport d'impédance varie au CARRÉ</strong> : <code>Z2/Z1 = (N2/N1)²</code>.</li>
          <li><strong>Décibels</strong> : unité logarithmique qui transforme les multiplications de puissance en additions. <code>G(dB) = 10·log10(P2/P1)</code> en puissance, et <code>20·log10(U2/U1)</code> en tension. En <strong>dBm</strong>, la référence est <code>1 mW</code> (0 dBm = 1 mW, +30 dBm = 1 W).</li>
        </ul>`
      }
    ]
  },
  {
    id: "tech-3",
    category: "technique",
    order: 7,
    title: "Circuits accordés, Filtres et Semi-conducteurs",
    duration: "12 min",
    diagram: "rlc",
    summary: "Résonance LC (Thomson), sélectivité Q, filtres, diodes, transistors bipolaires/FET et classes d'amplificateurs.",
    keyPoints: [
      "Résonance (Thomson) : XL = XC et f0 = 1 / (2π√(LC)). Formule pratique : f0(MHz) ≈ 159,15 / √(L(µH) × C(pF)).",
      "RLC série à f0 : impédance MINIMALE (= R), courant maximal · RLC parallèle (bouchon) à f0 : impédance MAXIMALE, courant minimal.",
      "Bande passante à −3 dB : BP = f0 / Q. Plus Q est grand, plus le filtre est étroit et sélectif.",
      "Diodes : silicium ≈ 0,6–0,7 V (germanium/Schottky ≈ 0,2–0,3 V) · Zener (inverse = régulateur) · Varicap (inverse = capacité variable).",
      "Classes d'amplis : A (linéaire, faible rendement) · AB (linéaire, BLU/SSB) · C (non linéaire, haut rendement, CW et FM uniquement)."
    ],
    mnemonics: [
      { label: "RLC Série vs Parallèle à f0", trick: "<strong>S</strong>érie = <strong>S</strong>uper passage (Z mini = R, I max) · <strong>P</strong>arallèle (circuit bouchon) = <strong>P</strong>assage bloqué (Z max, I mini)." },
      { label: "Effet de L ou C sur f0", trick: "La racine carrée ! Si L ou C est multiplié par <strong>4</strong>, <code>f0</code> est divisée par <strong>√4 = 2</strong>. Si L ou C est divisé par 4, <code>f0</code> double." },
      { label: "Classes d'amplis A / AB / C", trick: "<strong>A</strong> = <strong>A</strong>gréable (très linéaire mais chauffe) · <strong>AB</strong> = <strong>A</strong>dapté à la <strong>B</strong>LU · <strong>C</strong> = <strong>C</strong>W &amp; FM (enveloppe constante, jamais de BLU !)." },
      { label: "Bipolaire vs FET", trick: "<strong>B</strong>ipolaire = commandé par le courant de <strong>B</strong>ase (<code>Ic = β × Ib</code>) · <strong>FET/MOSFET</strong> = commandé par la <strong>T</strong>ension de grille (impédance d'entrée énorme)." }
    ],
    example: {
      title: "Cas concret : bande passante d'un filtre à 14 MHz de Q = 70",
      steps: [
        "Formule : <code>BP = f0 / Q</code>.",
        "Convertis <code>14 MHz</code> en kHz : <code>14 000 kHz</code>.",
        "Divise par Q : <code>14 000 / 70 = 200 kHz</code> de bande passante à −3 dB."
      ]
    },
    traps: [
      "Utiliser un ampli <strong>Classe C</strong> en BLU : cela détruit l'enveloppe vocale et crée de terribles distorsions / splatters hors bande.",
      "Répondre 50 Hz pour la fréquence d'ondulation d'un pont de Graetz (4 diodes) : en double alternance, c'est <strong>100 Hz</strong> (le double du secteur 50 Hz).",
      "Inverser le sens de variation d'une diode <strong>Varicap</strong> : plus la tension inverse <em>augmente</em>, plus la zone de déplétion s'élargit, donc plus la capacité <em>diminue</em>."
    ],
    sections: [
      {
        heading: "1. Résonance LC et Sélectivité : le cœur d'un poste radio",
        body: `<p>Quand on associe une bobine L (dont <code>XL</code> monte avec la fréquence) et un condensateur C (dont <code>XC</code> baisse avec la fréquence), il existe une <strong>unique fréquence de résonance f0</strong> où <code>XL = XC</code>. Elle est donnée par la <strong>formule de Thomson</strong> : <code>f0 = 1 / (2π√(LC))</code>.</p>
        <ul>
          <li><strong>Circuit RLC série à f0</strong> : les réactances s'annulent, l'impédance tombe à son <strong>minimum (Z = R)</strong> et le courant est maximal (laisse passer la fréquence choisie).</li>
          <li><strong>Circuit LC parallèle (circuit bouchon) à f0</strong> : l'impédance atteint son <strong>maximum</strong> et le courant de ligne est minimal (bloque la fréquence ou développe une forte tension accordée).</li>
          <li><strong>Facteur de qualité Q</strong> : mesure la finesse du pic de résonance : <code>BP(−3 dB) = f0 / Q</code>. Plus Q est élevé (bobine de faible résistance, quartz), plus le récepteur sépare bien deux stations proches !</li>
        </ul>`
      },
      {
        heading: "2. Reconnaître les filtres et les composants semi-conducteurs",
        body: `<ul>
          <li><strong>Filtre Passe-Bas</strong> : bobine L en série (bloque la HF) + condensateur C à la masse (évacue la HF) → indispensable en sortie d'émetteur contre les harmoniques.</li>
          <li><strong>Filtre Passe-Haut</strong> : condensateur C en série + bobine L à la masse → bloque les basses fréquences.</li>
          <li><strong>Diodes</strong> : conduit dans un seul sens au-dessus de sa tension de seuil (~0,6–0,7 V silicium, ~0,2–0,3 V germanium/Schottky). <strong>Pont de Graetz (4 diodes)</strong> : redresse les deux alternances du 50 Hz → ondulation à <strong>100 Hz</strong>. <strong>Zener</strong> : stabilise une tension en inverse. <strong>Varicap</strong> : capacité variable commandée par une tension inverse (accord électronique VCO/PLL).</li>
          <li><strong>Transistors &amp; Classes</strong> : un <strong>bipolaire (NPN/PNP)</strong> amplifie un courant (<code>Ic = β·Ib</code>) ; un <strong>FET/MOSFET</strong> est commandé en tension (impédance d'entrée quasi infinie). En <strong>Classe A</strong> (conduction 360°), linéarité parfaite mais rendement faible (~30 %) ; en <strong>Classe AB</strong> (push-pull ~180°+), linéaire et bon rendement → standard en <strong>BLU</strong> ; en <strong>Classe C</strong> (&lt; 180°), rendement ~75 % mais non linéaire → uniquement <strong>CW et FM</strong>.</li>
        </ul>`
      }
    ]
  },
  {
    id: "tech-4",
    category: "technique",
    order: 8,
    title: "Émetteurs, Récepteurs Superhétérodynes et Modulations",
    duration: "12 min",
    diagram: "superhet",
    summary: "Chaîne complète d'un superhétérodyne, calcul de fréquence image, démodulateurs AM/BLU/FM et règle de Carson.",
    keyPoints: [
      "Mélangeur : sort FOL + Fsignal et |FOL − Fsignal| (la Fréquence Intermédiaire, FI fixe).",
      "Fréquence image : Fimage = Fsignal ± 2 × FI. Rejetée UNIQUEMENT par le filtre RF (présélecteur) placé AVANT le mélangeur.",
      "Démodulateurs : Diode (AM) · Détecteur de produit + BFO (BLU & CW) · Limiteur + Discriminateur (FM).",
      "Émetteur BLU : modulateur équilibré (supprime la porteuse) + filtre à quartz (garde 1 seule bande latérale, BP ≈ 2,7 kHz).",
      "Règle de Carson (FM) : BW ≈ 2 × (Δf + Fmax). Exemple NBFM : 2 × (3 + 3) = 12 kHz."
    ],
    mnemonics: [
      { label: "Fréquence image en 1 clin d'œil", trick: "L'oscillateur local (OL) est au milieu, le signal utile est à 1×FI d'un côté, et la fréquence image est le « miroir » à 1×FI de l'autre côté → écart total = <strong>2 × FI</strong> !" },
      { label: "Qui rejette quoi dans un RX ?", trick: "<strong>Filtre RF (avant mélangeur)</strong> = rejette la <strong>fréquence image</strong> · <strong>Filtre FI (après mélangeur)</strong> = assure la <strong>sélectivité</strong> (stations voisines)." },
      { label: "3 modes = 3 démodulateurs", trick: "<strong>AM</strong> → Diode simple · <strong>BLU/CW</strong> → Produit + <strong>BFO</strong> (car il faut recréer la porteuse manquante) · <strong>FM</strong> → Limiteur + Discriminateur." },
      { label: "Rôle de la CAG (AGC)", trick: "<strong>C</strong>omme un <strong>A</strong>mortisseur de <strong>G</strong>ain : lisse automatiquement le volume audio malgré le QSB." }
    ],
    example: {
      title: "Cas concret : trouver la fréquence image sur 14,200 MHz (FI = 455 kHz)",
      steps: [
        "En montage <strong>supradyne</strong> (OL au-dessus du signal) : <code>FOL = 14,200 + 0,455 = 14,655 MHz</code>.",
        "La fréquence image est symétrique de l'autre côté de l'OL : <code>Fimage = FOL + FI = Fsignal + 2 × FI</code>.",
        "Calcul : <code>14,200 + 2 × 0,455 = 14,200 + 0,910 = 15,110 MHz</code>. Vérification : <code>15,110 − 14,655 = 0,455 MHz = FI</code> !"
      ]
    },
    traps: [
      "Ajouter seulement <code>1 × FI</code> (ce qui donne FOL !) au lieu de <strong><code>2 × FI</code></strong> pour la fréquence image.",
      "Répondre que le filtre à quartz FI rejette la fréquence image : FAUX, une fois dans la FI il est trop tard ! Seul le <strong>filtre RF avant le mélangeur</strong> peut la bloquer.",
      "Oublier le facteur <strong>2 ×</strong> dans la règle de Carson (<code>BW = 2 × (Δf + Fmax)</code>)."
    ],
    sections: [
      {
        heading: "1. Comment fonctionne un récepteur superhétérodyne ?",
        body: `<p>Il serait très difficile de fabriquer un filtre ultra-sélectif capable de se déplacer de 1,8 à 30 MHz tout en gardant exactement la même largeur (2,7 kHz en BLU). L'idée géniale du <strong>superhétérodyne</strong> est de <strong>transposer n'importe quelle fréquence reçue vers une fréquence fixe appelée Fréquence Intermédiaire (FI)</strong> (ex. 455 kHz ou 10,7 MHz) grâce à un <strong>mélangeur</strong> et un <strong>oscillateur local (OL / VFO)</strong> :</p>
        <ol>
          <li><strong>Filtre RF (présélecteur) + Ampli RF</strong> : laisse passer la bande souhaitée et <strong>rejette la fréquence image</strong> (<code>Fimage = Fsignal ± 2·FI</code>) avant qu'elle n'atteigne le mélangeur.</li>
          <li><strong>Mélangeur + Oscillateur Local (VFO / synthétiseur PLL)</strong> : produit la somme et la différence des fréquences. On garde la différence = <strong>FI</strong>.</li>
          <li><strong>Filtre FI (quartz/céramique) + Ampli FI</strong> : fournit presque toute la <strong>sélectivité</strong> et le gain du récepteur.</li>
          <li><strong>Démodulateur + CAG (AGC)</strong> : extrait la voix ou le Morse tout en stabilisant automatiquement le niveau audio face au QSB.</li>
        </ol>`
      },
      {
        heading: "2. Comparaison claire des modulations : AM, BLU (SSB) et FM",
        body: `<ul>
          <li><strong>AM (A3E)</strong> : on fait varier l'amplitude de la porteuse au rythme de la voix. À 100 % de modulation, 2/3 de la puissance reste gaspillée dans la porteuse et la largeur de bande vaut <code>2 × Fmax ≈ 6 kHz</code>. Si le taux dépasse 100 % → <strong>surmodulation</strong> (distorsion + éclaboussures).</li>
          <li><strong>BLU / SSB (J3E)</strong> : un <strong>modulateur équilibré</strong> supprime la porteuse, puis un <strong>filtre à quartz</strong> supprime une des deux bandes latérales. Résultat : <strong>100 % de la puissance utile</strong> dans une bande deux fois plus étroite (<code>≈ 2,7 kHz</code>) → efficacité redoutable en DX ! En réception, il faut réinjecter la porteuse manquante avec un <strong>BFO</strong> dans un détecteur de produit.</li>
          <li><strong>FM (F3E)</strong> : l'amplitude reste constante, c'est la <em>fréquence instantanée</em> qui varie selon la voix (excursion <code>Δf</code>). Un <strong>limiteur</strong> en entrée coupe les parasites d'amplitude avant le discriminateur, offrant un son très propre en VHF/UHF. Largeur donnée par <strong>Carson</strong> : <code>BW ≈ 2 × (Δf + Fmax)</code>.</li>
        </ul>`
      }
    ]
  },
  {
    id: "tech-5",
    category: "technique",
    order: 9,
    title: "Les Antennes Radioamateurs (Cours complet)",
    duration: "16 min",
    diagram: "antennas",
    summary: "Comprendre de A à Z comment une antenne rayonne : polarisation, résonance, dipôle, quart d'onde, Yagi, gain dBi/dBd, PAR et PIRE.",
    keyPoints: [
      "Longueur d'onde dans le vide : λ (m) = 300 / f (MHz). Dipôle demi-onde physique (facteur 0,95) : L ≈ 142,5 / f (MHz) · Quart d'onde : L ≈ 71,25 / f (MHz).",
      "Polarisation = direction du champ électrique E (donc du fil rayonnant). En VHF/UHF, une croisée verticale/horizontale cause jusqu'à 20 dB de perte.",
      "Dipôle λ/2 en espace libre : courant MAX et tension MIN au centre → basse impédance ≈ 73 Ω ; rayonnement maximal perpendiculaire au fil (lobe en 8).",
      "Ground Plane (quart d'onde λ/4) : polarisation verticale, omnidirectionnelle, Z ≈ 36,5 Ω avec radiants horizontaux → ≈ 50 Ω si radiants inclinés à 45°.",
      "Yagi-Uda : 1 radiateur alimenté + 1 réflecteur plus long (~+5 %, à l'arrière) + 1 ou plusieurs directeurs plus courts (~−5 %, vers l'avant).",
      "Gain & Puissance rayonnée : G(dBi) = G(dBd) + 2,15 dB · PAR (réf. dipôle) vs PIRE (réf. isotrope) : PIRE = PAR × 1,64 (+2,15 dB)."
    ],
    mnemonics: [
      { label: "3 nombres d'or des longueurs", trick: "<strong>300</strong> / f = onde entière λ · <strong>142,5</strong> / f = dipôle λ/2 (avec effet de bout 0,95) · <strong>71,25</strong> / f = brin quart d'onde λ/4." },
      { label: "Antenne Yagi-Uda", trick: "<strong>R</strong>éflecteur = <strong>R</strong>allongé (à l'a<strong>R</strong>rière) · <strong>D</strong>irecteur = <strong>D</strong>iminué (<strong>D</strong>evant, pointe la <strong>D</strong>irection du signal)." },
      { label: "dBi vs dBd (et PIRE vs PAR)", trick: "Le « <strong>i</strong> » (isotrope) est toujours plus grand de <strong>+2,15 dB</strong> (×1,64 en watts) : <code>dBi = dBd + 2,15</code> et <code>PIRE = PAR × 1,64</code>." },
      { label: "Courant & Tension sur un dipôle", trick: "Au <strong>centre</strong> (alimentation) : <strong>I max</strong>, basse tension → basse impédance (~73 Ω). Aux <strong>extrémités</strong> : <strong>U max</strong> (haute tension → isolateurs solides et danger de brûlure HF !)." }
    ],
    example: {
      title: "Cas concret complet : dimensionner une antenne 20 m et calculer sa PAR / PIRE",
      steps: [
        "<strong>1. Longueur du dipôle 20 m (14,2 MHz)</strong> : <code>λ = 300 / 14,2 = 21,13 m</code>. Avec le facteur de raccourcissement de 0,95 (effet de bout), longueur physique totale = <code>142,5 / 14,2 ≈ 10,03 m</code>, soit <strong>2 brins de 5,02 m</strong>.",
        "<strong>2. Calcul de la PAR</strong> : ton émetteur délivre <strong>100 W</strong>, ton coaxial perd <strong>3 dB</strong> (÷2 → il arrive <code>50 W</code> à l'antenne) et ta Yagi a un gain de <strong>6 dBd</strong> (×4). Donc <code>PAR = 50 W × 4 = 200 W</code> !",
        "<strong>3. Passage en PIRE</strong> : <code>G(dBi) = 6 + 2,15 = 8,15 dBi</code>, donc <code>PIRE = 200 W × 1,64 ≈ 328 W</code>."
      ]
    },
    traps: [
      "Croire qu'une antenne directive « fabrique » de la puissance supplémentaire : FAUX ! Elle <strong>concentre</strong> l'énergie dans une direction (comme le réflecteur d'une lampe torche) au détriment des autres directions.",
      "Soustraire 2,15 au lieu d'additionner pour passer de dBd à dBi (<code>10 dBd = 12,15 dBi</code>, jamais 7,85 !).",
      "Oublier la <strong>polarisation</strong> en VHF/UHF : en FM locale on utilise la polarisation <strong>verticale</strong>, alors qu'en BLU/CW DX sur 144 MHz on utilise la polarisation <strong>horizontale</strong>. Si deux stations ont des polarisations croisées en vue directe, on perd jusqu'à <strong>20 dB</strong> !"
    ],
    sections: [
      {
        heading: "1. Comment une antenne transforme un courant en onde radio ?",
        body: `<p>Une antenne est un <strong>transducteur</strong> : en émission, elle convertit le courant alternatif haute fréquence venant de l'émetteur en une <strong>onde électromagnétique</strong> qui voyage dans l'espace à la vitesse de la lumière (<code>c ≈ 300 000 km/s</code>). En réception, le phénomène est strictement réversible (principe de <strong>réciprocité</strong> : une antenne a exactement le même gain et le même diagramme en émission qu'en réception).</p>
        <p>L'onde radio est constituée de deux champs perpendiculaires entre eux et perpendiculaires à la direction de propagation : le <strong>champ électrique (E)</strong> et le <strong>champ magnétique (H)</strong>.</p>
        <ul>
          <li><strong>Polarisation</strong> : par définition, c'est l'orientation du <strong>champ électrique E</strong>, qui suit tout simplement l'orientation physique du brin rayonnant ! Un fil horizontal rayonne en polarisation <strong>horizontale</strong> ; un fouet vertical rayonne en polarisation <strong>verticale</strong>.</li>
          <li><strong>Polarisation circulaire</strong> (droite ou gauche) : le champ E tourne en tire-bouchon ; très utilisée pour les <strong>satellites</strong> afin d'éviter le fading quand le satellite tourne sur lui-même.</li>
          <li><strong>En HF (propagation ionosphérique)</strong>, la réflexion sur l'ionosphère fait tourner la polarisation de façon aléatoire : la correspondance verticale/horizontale y est donc moins critique qu'en VHF/UHF directe.</li>
        </ul>`
      },
      {
        heading: "2. Résonance et anatomie du dipôle demi-onde (λ/2)",
        body: `<p>Une antenne rayonne avec un rendement optimal lorsqu'elle est <strong>à la résonance</strong>, c'est-à-dire que sa longueur correspond à un sous-multiple précis de la longueur d'onde (<code>λ = 300 / f(MHz)</code>). À la résonance, son impédance est <strong>purement résistive</strong> (la partie réactive s'annule).</p>
        <p>Le <strong>dipôle (ou doublet) demi-onde</strong> est l'antenne de référence universelle : c'est un fil coupé en son milieu, d'une longueur théorique de <code>λ/2 = 150 / f(MHz)</code>. En pratique, l'onde se propage légèrement moins vite dans le métal et subit un « effet de bout » (capacité parasite aux extrémités) : on applique un <strong>facteur de raccourcissement d'environ 0,95</strong>, d'où la formule célèbre : <code>L (m) ≈ 142,5 / f (MHz)</code>.</p>
        <ul>
          <li><strong>Répartition courant / tension</strong> : le courant <code>I</code> est nul aux pointes (circuit ouvert) et <strong>maximal au centre</strong>. Inversement, la tension <code>U</code> est minimale au centre et <strong>maximale aux deux extrémités</strong> (il faut de bons isolateurs aux pointes et ne jamais les toucher en émission !).</li>
          <li><strong>Impédance au centre</strong> : en espace libre, elle vaut environ <strong>73 Ω</strong> (en pratique, selon la hauteur au-dessus du sol, elle oscille entre 50 Ω et 75 Ω). Si on plie les deux brins vers le bas à ~120° (montage en <strong>V inversé</strong>), l'impédance descend naturellement vers <strong>50 Ω</strong> !</li>
          <li><strong>Diagramme de rayonnement</strong> : vu de dessus, un dipôle horizontal dessine un <strong>« 8 »</strong> — il rayonne au maximum <strong>perpendiculairement au fil</strong> et presque rien dans l'axe de ses pointes.</li>
        </ul>`
      },
      {
        heading: "3. Les autres grandes familles d'antennes à connaître",
        body: `<div class="table-wrap"><table>
          <thead><tr><th>Antenne</th><th>Structure &amp; Taille</th><th>Impédance</th><th>Polarisation &amp; Rayonnement</th></tr></thead>
          <tbody>
            <tr><td><strong>Dipôle λ/2</strong></td><td>2 brins de λ/4 alimentés au centre (<code>142,5/f</code>)</td><td>≈ 73 Ω (50 Ω en V inv.)</td><td>Horizontale · Bidirectionnelle (lobe en 8) · 0 dBd (2,15 dBi)</td></tr>
            <tr><td><strong>Ground Plane (λ/4)</strong></td><td>1 brin vertical <code>71,25/f</code> + plan de sol (3–4 radiants λ/4 ou carrosserie voiture)</td><td>≈ 36,5 Ω (horizontaux)<br/><strong>≈ 50 Ω si radiants inclinés à 45°</strong></td><td>Verticale · <strong>Omnidirectionnelle</strong> (360° à l'horizontale) · angle de départ bas</td></tr>
            <tr><td><strong>Yagi-Uda</strong></td><td>1 radiateur alimenté + 1 réflecteur (+5 % arrière) + 1 à N directeurs (−5 % avant)</td><td>Adaptée à 50 Ω (Gamma-match, trombone…)</td><td>Horizontale (DX) ou Verticale (relais) · <strong>Très directive</strong>, fort gain et rapport avant/arrière (F/B)</td></tr>
            <tr><td><strong>Quad (Cubical Quad)</strong></td><td>Boucle fermée de périmètre <strong>1 λ</strong> (4 côtés de λ/4), souvent 2+ éléments</td><td>≈ 100–120 Ω (adaptée par tronçon 75 Ω)</td><td>Directive · gain légèrement supérieur à une Yagi de même nombre d'éléments, moins sensible au bruit statique</td></tr>
            <tr><td><strong>Antenne raccourcie / Trappes</strong></td><td>Bobine d'allongement (self) pour réduire la taille physique, ou circuits bouchons LC (trappes) pour être multibande</td><td>50 Ω sur les fréquences d'accord</td><td>Plus compacte mais <strong>bande passante plus étroite</strong> et rendement légèrement inférieur à une antenne pleine taille</td></tr>
          </tbody>
        </table></div>`
      },
      {
        heading: "4. Gain (dBi vs dBd), Rapport Avant/Arrière, PAR et PIRE",
        body: `<p>Une antenne passive ne crée jamais d'énergie : son <strong>gain</strong> exprime de combien elle <em>concentre</em> la puissance dans sa direction principale par rapport à une antenne de référence :</p>
        <ul>
          <li><strong>Antenne isotrope (référence <code>dBi</code>)</strong> : point théorique qui rayonne uniformément dans toutes les directions comme une ampoule nue (une sphère parfaite).</li>
          <li><strong>Dipôle demi-onde (référence <code>dBd</code>)</strong> : comme le dipôle ne rayonne pas dans ses pointes, il concentre déjà un peu plus l'énergie qu'une sphère → son gain naturel est de <strong>2,15 dBi</strong> (= 0 dBd). Donc : <strong><code>G(dBi) = G(dBd) + 2,15 dB</code></strong>.</li>
          <li><strong>Rapport Avant/Arrière (F/B)</strong> : différence en dB entre le rayonnement dans le lobe principal (avant) et celui vers l'arrière — crucial sur une Yagi pour éliminer une station brouilleuse derrière soi.</li>
          <li><strong>PAR vs PIRE</strong> : la <strong>PAR</strong> (Puissance Apparente Rayonnée) est la puissance rayonnée calculée avec le gain en <strong>dBd</strong> (référence dipôle, utilisée par l'ANFR pour le seuil de déclaration de <strong>5 W PAR</strong>). La <strong>PIRE</strong> (Puissance Isotrope Rayonnée Équivalente) utilise le gain en <strong>dBi</strong> (référence isotrope, utilisée pour la limite de <strong>15 W PIRE</strong> sur 60 m). Comme +2,15 dB correspond à un facteur 1,64 : <strong><code>PIRE = 1,64 × PAR</code></strong>.</li>
        </ul>`
      }
    ]
  },
  {
    id: "tech-7",
    category: "technique",
    order: 10,
    title: "Lignes de transmission, Coaxiaux, ROS & Adaptation (Cours complet)",
    duration: "16 min",
    diagram: "transline",
    summary: "Tout comprendre sur le câble coaxial, l'impédance caractéristique Z0, le facteur de vélocité, les pertes, les ondes stationnaires (ROS/TOS) et les baluns.",
    keyPoints: [
      "Ligne asymétrique (câble coaxial : âme + diélectrique + tresse blindée) vs ligne symétrique (bifilaire / échelle à grenouilles 300–450 Ω, très faibles pertes).",
      "Impédance caractéristique : Z0 = √(L / C). Elle NE DÉPEND PAS de la longueur du câble, uniquement de sa géométrie (diamètres) et du diélectrique (50 Ω radio, 75 Ω TV).",
      "Facteur de vélocité (Vf < 1) : l'onde ralentit dans l'isolant → λcâble = λair × Vf (Vf ≈ 0,66 polyéthylène plein, ≈ 0,80–0,85 mousse).",
      "Pertes coaxiales (dB/100 m) : augmentent fortement avec la FRÉQUENCE et la longueur (−3 dB = moitié de la puissance perdue en chaleur).",
      "ROS (SWR) : charge résistive pure → ROS = Zmax / Zmin. 1:1 = 0 % réfléchi · 1,5:1 = 4 % · 2:1 = 11 % · 3:1 = 25 %.",
      "Balun (Balanced-Unbalanced) : relie un coaxial asymétrique à un dipôle symétrique et bloque les courants de gaine (source de TVI/RFI)."
    ],
    mnemonics: [
      { label: "Impédance caractéristique Z0", trick: "<code>Z0 = √(L / C)</code> — tu peux couper ton coaxial de 50 Ω en morceaux de 1 m ou 100 m, il fera <strong>TOUJOURS 50 Ω</strong> !" },
      { label: "Facteur de vélocité Vf", trick: "Dans un câble, l'onde est <strong>freinée</strong> par le plastique → une demi-onde dans un coaxial (Vf = 0,66) est <strong>plus courte d'un tiers</strong> que dans l'air !" },
      { label: "Les 4 chiffres ROS / Puissance réfléchie", trick: "<strong>1:1 → 0 %</strong> · <strong>1,5:1 → 4 %</strong> · <strong>2:1 → 11 %</strong> · <strong>3:1 → 25 %</strong> (à 3:1, un quart de ta puissance fait demi-tour !)." },
      { label: "Transformateur quart d'onde", trick: "Pour adapter deux impédances Z1 et Z2 avec un bout de câble λ/4 : <code>Zq = √(Z1 × Z2)</code> ! Ex : entre 50 Ω et 112 Ω → <code>√(50 × 112) ≈ 75 Ω</code> (du câble TV !)." },
      { label: "BAL-UN = BALanced ↔ UNbalanced", trick: "<strong>BAL</strong>anced (symétrique, ex. dipôle) ↔ <strong>UN</strong>balanced (asymétrique, ex. coaxial). Sans balun, la tresse extérieure rayonne et brouille la maison !" }
    ],
    example: {
      title: "Cas concret : tailler un tronçon quart d'onde sur 145 MHz et calculer un ROS",
      steps: [
        "<strong>1. Longueur physique d'un câble λ/4 sur 145 MHz (Vf = 0,66)</strong> : dans l'air, <code>λ = 300 / 145 = 2,069 m</code>, donc <code>λ/4 = 0,517 m</code>. Dans le câble : <code>L = 0,517 × 0,66 = 0,341 m</code> (34,1 cm) !",
        "<strong>2. Calcul de ROS et puissance réfléchie</strong> : si une antenne présente <code>150 Ω</code> au bout d'un câble <code>50 Ω</code>, alors <code>ROS = 150 / 50 = 3 : 1</code>. Le coefficient de réflexion vaut <code>ρ = (150 − 50) / (150 + 50) = 100 / 200 = 0,5</code>. Fraction de puissance réfléchie = <code>ρ² = 0,5² = 0,25 = 25 %</code> (sur 100 W envoyés, 25 W reviennent vers le TX !)."
      ]
    },
    traps: [
      "Croire qu'on peut mesurer l'impédance caractéristique <code>50 Ω</code> d'un câble coaxial avec un simple ohmmètre en courant continu : FAUX ! Un ohmmètre verra un circuit ouvert (∞ Ω) entre l'âme et la tresse.",
      "Penser qu'un câble de <strong>75 Ω</strong> a plus de pertes qu'un câble de 50 Ω : en réalité, 75 Ω est l'impédance de perte minimale, mais 50 Ω est le compromis optimal entre tenue en puissance (30 Ω) et faibles pertes (75 Ω).",
      "Confondre le rôle d'une <strong>boîte d'accord</strong> à la station (protège l'émetteur en lui montrant 50 Ω, mais laisse le ROS dans le câble) avec l'accord réel de l'antenne."
    ],
    sections: [
      {
        heading: "1. Câble coaxial (asymétrique) vs Ligne bifilaire (symétrique)",
        body: `<p>La ligne de transmission (<em>feeder</em>) a une seule mission : transporter l'énergie HF entre l'émetteur et l'antenne avec <strong>le moins de pertes possible</strong> et <strong>sans rayonner elle-même</strong>.</p>
        <ul>
          <li><strong>Câble coaxial (ligne asymétrique)</strong> : une âme centrale entourée d'un isolant (diélectrique) puis d'une tresse de blindage reliée à la masse et d'une gaine extérieure. Grâce à l'<strong>effet de peau</strong> (en HF le courant ne circule qu'en surface du conducteur), le courant utile circule à la surface de l'âme et sur la face <em>interne</em> de la tresse : tout le champ électromagnétique reste confiné à l'intérieur ! On peut donc le faire passer le long d'un mât métallique sans problème (ex. RG-58 fin pour courtes longueurs HF, RG-213 / Ultraflex / Ecoflex faible perte pour VHF/UHF).</li>
          <li><strong>Ligne bifilaire / « Échelle à grenouilles » (ligne symétrique)</strong> : deux fils parallèles maintenus écartés par de l'air ou des entretoises (impédance 300 à 600 Ω). Les courants égaux et opposés dans les deux fils annulent tout rayonnement. Avantage majeur : <strong>pertes extrêmement faibles</strong> même avec un ROS élevé ! Inconvénient : sensible aux masses métalliques proches et nécessite un balun/coupleur symétrique à l'entrée du poste.</li>
        </ul>`
      },
      {
        heading: "2. Impédance caractéristique Z0, Facteur de vélocité et Pertes",
        body: `<p>Tout câble possède sur chaque mètre une petite inductance série <code>L</code> (due au fil) et une petite capacité parallèle <code>C</code> (entre les deux conducteurs). C'est ce couple qui définit son <strong>impédance caractéristique</strong> : <code>Z0 = √(L / C)</code>.</p>
        <ul>
          <li><strong>Indépendante de la longueur</strong> : comme L et C augmentent dans la même proportion avec la longueur, le rapport <code>L/C</code> reste strictement constant ! Seuls les diamètres des conducteurs et la nature du diélectrique fixent Z0.</li>
          <li><strong>Facteur de vélocité (Vf)</strong> : dans le plastique du diélectrique, l'onde électrique avance moins vite que dans le vide (<code>V = c × Vf</code>). Conséquence : une longueur d'onde dans le câble est raccourcie : <strong><code>λcâble = λair × Vf</code></strong> (ex. <code>Vf = 0,66</code> pour du polyéthylène plein RG-58/RG-213, <code>0,80–0,85</code> pour du diélectrique mousse).</li>
          <li><strong>Affaiblissement (pertes en dB/100 m)</strong> : plus la fréquence est haute, plus l'effet de peau concentre le courant sur une pellicule mince et plus le diélectrique chauffe. Un RG-58 perd ~4 dB/100 m à 14 MHz mais près de <strong>30 dB/100 m à 435 MHz</strong> !</li>
        </ul>`
      },
      {
        heading: "3. Ondes stationnaires, Coefficient de réflexion ρ et ROS / TOS",
        body: `<p>Quand une onde incidente <code>Pi</code> arrive au bout d'une ligne <code>Z0 = 50 Ω</code> et rencontre une antenne de <strong>50 Ω exactement</strong>, toute l'énergie est absorbée et rayonnée dans l'espace. Mais si <code>Zantenne ≠ Z0</code>, une partie de l'énergie <strong>rebondit vers l'émetteur</strong> (puissance réfléchie <code>Pr</code>).</p>
        <p>L'onde qui part et l'onde qui revient interfèrent le long du câble et créent des bosses fixes de tension (<code>Umax</code>) et des creux (<code>Umin</code>) : ce sont les <strong>ondes stationnaires</strong>.</p>
        <ul>
          <li><strong>Coefficient de réflexion</strong> : <code>|ρ| = |ZL − Z0| / (ZL + Z0)</code> (compris entre 0 et 1). La part de puissance renvoyée vaut <strong><code>Pr / Pi = ρ²</code></strong>.</li>
          <li><strong>ROS (Rapport d'Ondes Stationnaires, ou SWR)</strong> : <code>ROS = Umax / Umin = (1 + |ρ|) / (1 − |ρ|) = (1 + √(Pr/Pi)) / (1 − √(Pr/Pi))</code>. Pour une charge purement résistive : <strong><code>ROS = Zmax / Zmin</code></strong>.</li>
          <li><strong>Conséquences d'un ROS élevé</strong> : surtensions dans le câble, pertes supplémentaires (l'énergie qui fait des allers-retours chauffe le coaxial à chaque trajet) et déclenchement de la protection ALC de l'émetteur (qui réduit sa puissance pour protéger ses transistors finaux).</li>
        </ul>`
      },
      {
        heading: "4. Adaptation d'impédance, Boîte d'accord et Baluns",
        body: `<ul>
          <li><strong>Boîte d'accord (coupleur d'antenne)</strong> : réseau de bobines et condensateurs variables (en L, en Pi ou en T) qui compense la réactance et transforme l'impédance vue par l'émetteur en <strong>50 Ω purs</strong>. Attention : placée au pied du poste, elle protège l'émetteur mais ne supprime pas les ondes stationnaires dans le câble vers l'antenne.</li>
          <li><strong>Ligne adaptatrice quart d'onde (λ/4)</strong> : un tronçon de câble de longueur électrique <code>λ/4</code> et d'impédance <code>Zq = √(Z1 × Z2)</code> adapte parfaitement deux impédances résistives (très utile pour adapter une antenne Quad ~110 Ω vers 50 Ω avec un morceau de câble TV 75 Ω !).</li>
          <li><strong>Balun (Balanced ↔ Unbalanced)</strong> : un dipôle est symétrique, un coaxial ne l'est pas. Sans balun au point d'alimentation, un <strong>courant de gaine</strong> (mode commun) redescend sur l'extérieur de la tresse : le câble rayonne dans la maison (brouillages TVI/RFI) et déforme le diagramme de l'antenne. Un <strong>balun 1:1 de courant</strong> (ou « self de choc » / ferrites sur le coax) bloque ce courant parasite ; un <strong>balun 4:1</strong> adapte en plus une impédance de 200 Ω vers 50 Ω.</li>
        </ul>`
      }
    ]
  },
  {
    id: "tech-8",
    category: "technique",
    order: 11,
    title: "Propagation des Ondes Radio : HF, Ionosphère & VHF/UHF (Cours complet)",
    duration: "16 min",
    diagram: "propagation",
    summary: "Comprendre où vont tes ondes : onde directe, onde de sol, couches ionosphériques D/E/F1/F2 jour vs nuit, MUF/FOT/LUF, zone de silence, cycle solaire et modes VHF.",
    keyPoints: [
      "3 trajets principaux : onde directe (vue optique / horizon radio), onde de sol (suit la Terre, basse HF/MF, polarisation verticale) et onde ionosphérique (rebonds HF longue distance).",
      "Ionosphère : couche D (50–90 km, JOUR UNIQUEMENT, absorbe 160m/80m/40m) · couche E (90–130 km, jour + E-sporadique l'été) · couches F1/F2 (150–400 km, fusionnent en F la nuit, permettent le DX mondial).",
      "Fenêtre HF obligatoire : LUF < Fréquence de travail < MUF. La FOT (Fréquence Optimum de Travail) vaut environ 85 % de la MUF.",
      "Zone de silence (Skip zone) : zone morte entre la fin de l'onde de sol et le point d'arrivée du premier bond ionosphérique.",
      "Cycle solaire (~11 ans) : plus il y a de taches solaires (SSN / flux SFI élevé), plus l'ionosphère est dense et plus les bandes hautes (15 m, 12 m, 10 m) s'ouvrent au DX mondial.",
      "VHF/UHF (≥ 50 MHz) : traversent normalement l'ionosphère → portée horizon radio, étendue par troposphère (ducting), E-sporadique, météores (MS), aurores ou Lune (EME)."
    ],
    mnemonics: [
      { label: "Couches D / E / F en 3 mots", trick: "<strong>D</strong> = <strong>D</strong>ay (jour uniquement, <strong>D</strong>étruit/absorbe le 160 m &amp; 80 m) · <strong>E</strong> = <strong>É</strong>té (E-sporadique magique sur 6 m / 2 m) · <strong>F</strong> = <strong>F</strong>ar (très loin : DX mondial jour &amp; nuit)." },
      { label: "Fenêtre LUF / FOT / MUF", trick: "<strong>L</strong>UF = <strong>L</strong>ow (en dessous c'est absorbé par D) · <strong>M</strong>UF = <strong>M</strong>ax (au-dessus ça file dans l'espace !) · <strong>FOT</strong> = <strong>85 %</strong> de la MUF (zone de confort)." },
      { label: "Jour vs Nuit sur les bandes HF", trick: "<strong>Le jour</strong> (soleil fort) → monte en fréquence (<strong>20 m, 15 m, 10 m</strong>). <strong>La nuit</strong> (couche D absente, F2 moins dense) → descends en fréquence (<strong>40 m, 80 m, 160 m</strong>) !" },
      { label: "Horizon radio VHF > Horizon visuel", trick: "Grâce à la légère courbure dans l'atmosphère, la radio voit environ <strong>15 % plus loin</strong> que l'œil : <code>d(km) ≈ 4,12 × (√h1 + √h2)</code> (avec h en mètres)." }
    ],
    example: {
      title: "Cas concret : choisir sa bande HF selon l'heure et calculer une portée VHF",
      steps: [
        "<strong>1. Trafic HF à 14h en été (activité solaire haute)</strong> : la couche D absorbe le 80 m (portée régionale seulement), mais F2 est fortement ionisée → la MUF dépasse 28 MHz : les bandes <strong>20 m, 15 m et 10 m</strong> permettent des contacts intercontinentaux (DX) !",
        "<strong>2. Trafic HF à minuit</strong> : la couche D a disparu et la MUF redescend vers ~10 MHz → le 10 m et le 15 m sont fermés, mais le <strong>40 m et le 80 m</strong> s'ouvrent sur toute l'Europe et le DX nocturne !",
        "<strong>3. Horizon radio en VHF (2 m)</strong> : entre un portable à <code>h1 = 4 m</code> (√4 = 2) et un relais sur une colline à <code>h2 = 100 m</code> (√100 = 10), la portée théorique vaut <code>4,12 × (2 + 10) ≈ 49 km</code>."
      ]
    },
    traps: [
      "Croire que les ondes HF « rebondissent » brutalement comme sur un miroir métallique : physiquement il s'agit d'une <strong>réfraction progressive</strong> (l'onde s'incurve dans le plasma ionisé jusqu'à redescendre vers la Terre).",
      "Confondre <strong>MUF</strong> (borne haute au-dessus de laquelle l'onde s'échappe dans l'espace) et <strong>LUF</strong> (borne basse en dessous de laquelle la couche D absorbe tout).",
      "Oublier que la <strong>couche D disparaît quasi instantanément au coucher du soleil</strong> (recombinaison rapide des ions à basse altitude) alors que la couche F reste ionisée toute la nuit."
    ],
    sections: [
      {
        heading: "1. Les 3 grandes routes d'une onde radio",
        body: `<ul>
          <li><strong>Onde directe (espace libre)</strong> : voyage en ligne droite entre l'antenne d'émission et de réception (avec une très légère courbure atmosphérique portant l'horizon radio ~15 % au-delà de l'horizon visuel). C'est le mode normal en <strong>VHF, UHF et SHF</strong> ainsi que pour les liaisons satellites.</li>
          <li><strong>Onde de sol (onde de surface)</strong> : suit la courbure de la Terre par diffraction le long du sol. Elle fonctionne surtout en <strong>polarisation verticale</strong> et aux <strong>basses fréquences</strong> (LF, MF, 160 m, 80 m). Sa portée est bien meilleure au-dessus de l'<strong>eau de mer</strong> (très conductrice) qu'au-dessus d'un sol sec ou rocheux.</li>
          <li><strong>Onde ionosphérique (onde de ciel / skywave)</strong> : en <strong>HF (3 à 30 MHz)</strong>, l'onde monte vers la haute atmosphère (60 à 400 km), est <strong>réfractée par l'ionosphère</strong> et redescend à des centaines ou milliers de kilomètres. En enchaînant plusieurs bonds Terre ↔ Ionosphère, on fait littéralement le tour du monde avec quelques watts !</li>
        </ul>`
      },
      {
        heading: "2. L'Ionosphère en détail : les couches D, E, F1 et F2",
        body: `<p>Sous l'action des <strong>rayons ultraviolets (UV) et X du Soleil</strong>, les molécules de gaz de la haute atmosphère perdent des électrons : c'est l'<strong>ionisation</strong>. Plus une couche est dense en électrons libres, plus elle peut courber des fréquences élevées.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Couche</th><th>Altitude</th><th>Présence</th><th>Rôle radioamateur</th></tr></thead>
          <tbody>
            <tr><td><strong>Couche D</strong></td><td>50 – 90 km</td><td><strong>Jour uniquement</strong> (disparaît la nuit)</td><td><strong>Éponge absorbante</strong> : atténue fortement 160 m, 80 m et un peu le 40 m le jour. Ne réfléchit pas les HF.</td></tr>
            <tr><td><strong>Couche E</strong></td><td>90 – 130 km</td><td>Jour (faible la nuit)</td><td>Rebonds moyens (~1 000–2 000 km). Siège de l'<strong>E-sporadique (Es)</strong> très dense en été (ouvre le 10 m, 6 m et parfois le 2 m !).</td></tr>
            <tr><td><strong>Couche F1</strong></td><td>150 – 220 km</td><td>Jour uniquement</td><td>Couche intermédiaire diurne ; fusionne avec F2 à la tombée de la nuit.</td></tr>
            <tr><td><strong>Couche F2 (F la nuit)</strong></td><td>220 – 400 km</td><td><strong>Jour et Nuit</strong></td><td><strong>Reine du DX mondial</strong> : bonds jusqu'à ~4 000 km en un saut ! Plus haute altitude → bonds les plus longs.</td></tr>
          </tbody>
        </table></div>`
      },
      {
        heading: "3. Zone de silence, MUF / FOT / LUF, Fading (QSB) et Cycle solaire",
        body: `<ul>
          <li><strong>Zone de silence (Skip zone)</strong> : l'onde de sol s'éteint au bout de quelques dizaines de km, tandis que le premier rayon réfléchi par l'ionosphère retombe par exemple à 600 km. Entre les deux, personne ne t'entend ! (Exception : en tirant presque à la verticale sur 80 m/40 m — mode <strong>NVIS</strong> — on supprime la zone de silence pour couvrir toute la France).</li>
          <li><strong>MUF, FOT et LUF</strong> : pour qu'un contact HF passe entre deux points, la fréquence doit être comprise entre la <strong>LUF</strong> (en dessous, la couche D absorbe le signal) et la <strong>MUF</strong> (au-dessus, l'onde perce l'ionosphère et part dans l'espace). La <strong>FOT</strong> (Fréquence Optimum de Travail ≈ <strong>85 % de la MUF</strong>) garantit la meilleure fiabilité.</li>
          <li><strong>Fading (QSB)</strong> : quand ton signal arrive au récepteur par 2 trajets légèrement différents (ex. 1 bond + 2 bonds, ou variation de l'ionosphère), les ondes s'additionnent puis s'annulent tour à tour → le signal monte et descend.</li>
          <li><strong>Ligne grise (Grey Line)</strong> : au lever et au coucher du soleil, la couche D disparaît alors que F2 est encore bien ionisée → un véritable « tunnel » de propagation DX suit le terminateur jour/nuit !</li>
          <li><strong>Cycle solaire (11 ans)</strong> : quand le Soleil présente beaucoup de taches solaires (<strong>SSN / flux SFI élevé</strong>), les UV ionisent fortement F2 et la MUF grimpe au-delà de 30 MHz (bandes 15 m, 12 m, 10 m grandes ouvertes). À l'inverse, une <strong>éruption solaire</strong> provoque un orage géomagnétique (indice <strong>K</strong> élevé) qui peut temporairement perturber ou couper la propagation HF (black-out).</li>
        </ul>`
      },
      {
        heading: "4. Les propagations exceptionnelles en VHF et UHF (50 / 144 / 432 MHz)",
        body: `<p>Normalement, au-dessus de 30–50 MHz, les ondes traversent l'ionosphère. Pourtant les radioamateurs réussissent des liaisons de 500 à 2 000 km (et même sur la Lune !) grâce à 5 phénomènes passionnants :</p>
        <ul>
          <li><strong>Propagation troposphérique (Tropo / Ducting)</strong> : lors d'anticyclones stables (inversion de température entre air chaud en altitude et air frais humide au sol), un « conduit » guide les ondes VHF/UHF sur 500 à 1 500 km.</li>
          <li><strong>E-sporadique (Es)</strong> : nuages ionisés très denses vers 110 km (surtout mai–août) permettant des liaisons soudaines de 1 000 à 2 200 km sur <strong>6 m (50 MHz)</strong> et parfois <strong>2 m (144 MHz)</strong>.</li>
          <li><strong>Meteor Scatter (MS)</strong> : les étoiles filantes laissent une traînée ionisée de quelques dixièmes de seconde qui réfléchit les signaux VHF numériques (MSK144) jusqu'à ~2 000 km.</li>
          <li><strong>Aurores boréales</strong> : rideaux ionisés vers le Nord ; on pointe les Yagi vers le Nord (voix rauque / CW déformée par effet Doppler).</li>
          <li><strong>EME (Earth-Moon-Earth / Réflexion lunaire)</strong> : la Lune sert de réflecteur passif (trajet aller-retour ~770 000 km, retard d'écho ≈ 2,5 secondes, atténuation énorme &gt; 250 dB → antennes à fort gain + modes numériques faibles signaux JT65/Q65).</li>
        </ul>`
      }
    ]
  },
  {
    id: "tech-6",
    category: "technique",
    order: 12,
    title: "Appareils de mesure et Tests en station",
    duration: "7 min",
    summary: "Bien brancher voltmètre, ampèremètre et ohmmètre, et choisir entre oscilloscope, analyseur de spectre, ROS-mètre et charge fictive.",
    keyPoints: [
      "Voltmètre : branché en PARALLÈLE, résistance interne très ÉLEVÉE (pour ne pas dériver de courant).",
      "Ampèremètre : branché en SÉRIE, résistance interne très FAIBLE (pour ne pas freiner le courant).",
      "Ohmmètre : TOUJOURS HORS TENSION sur un composant isolé du circuit.",
      "Charge fictive (50 Ω purement résistive, non inductive) : permet de tester/régler un émetteur sans rien rayonner.",
      "Oscilloscope = domaine TEMPOREL (tension vs temps) · Analyseur de spectre = domaine FRÉQUENTIEL (amplitude vs fréquence, harmoniques)."
    ],
    mnemonics: [
      { label: "Branchements A / V / Ω", trick: "<strong>A</strong>mpèremètre = <strong>A</strong>ligné en <strong>SÉRIE</strong> · <strong>V</strong>oltmètre = en <strong>V</strong>oisin (<strong>PARALLÈLE</strong>) · <strong>O</strong>hmmètre = <strong>O</strong>FF (circuit éteint !)." },
      { label: "Oscillo vs Analyseur de spectre", trick: "L'<strong>Oscilloscope</strong> montre la forme d'une vague dans le <strong>Temps</strong> · L'<strong>Analyseur de spectre</strong> montre les pics de <strong>Fréquences</strong> (fondamentale + harmoniques 2f, 3f…)." },
      { label: "Sonde 10:1 d'oscilloscope", trick: "Multiplie par 10 la résistance vue et divise la capacité parasite : indispensable pour mesurer un circuit HF sans le désaccorder !" }
    ],
    example: {
      title: "Cas concret : choisir l'appareil adapté à une question ANFR",
      steps: [
        "<em>« Je veux vérifier le taux d'harmoniques d'un émetteur »</em> → <strong>Analyseur de spectre</strong> (domaine fréquentiel).",
        "<em>« Je veux vérifier la linéarité d'un émetteur BLU (test 2 tons) »</em> → <strong>Oscilloscope</strong> (enveloppe) ou <strong>Analyseur de spectre</strong> (IMD), toujours sur <strong>charge fictive 50 Ω</strong> !",
        "<em>« Je veux trouver la fréquence de résonance d'un circuit LC passif débranché »</em> → <strong>Dip-mètre (Grid-Dip)</strong>."
      ]
    },
    traps: [
      "Brancher un ampèremètre en parallèle sur une alimentation : comme sa résistance interne est quasi nulle, cela crée un <strong>court-circuit</strong> (fusible grillé !).",
      "Mesurer une résistance à l'ohmmètre sur un montage sous tension : mesure totalement fausse et risque de détruire le multimètre.",
      "Utiliser une résistance bobinée comme charge fictive HF : son inductance parasite fausse l'impédance de 50 Ω en HF !"
    ],
    sections: [
      {
        heading: "1. Tableau récapitulatif des instruments de la station",
        body: `<ul>
          <li><strong>Wattmètre / ROS-mètre</strong> : en série entre le TX et l'antenne, mesure puissance incidente (Pi), réfléchie (Pr) et ROS.</li>
          <li><strong>Charge fictive 50 Ω</strong> : absorbe toute la puissance HF en chaleur sans rayonner (essais silencieux &amp; diagnostics CEM).</li>
          <li><strong>Fréquencemètre</strong> : mesure la fréquence exacte d'un oscillateur ou d'une porteuse.</li>
          <li><strong>Dip-mètre</strong> : couplage magnétique sans contact pour mesurer la fréquence de résonance d'une bobine + condensateur.</li>
        </ul>`
      }
    ]
  }
];
