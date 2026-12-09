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
        heading: "1. Comment choisir la bonne formule de puissance en 2 secondes",
        body: `Selon les deux grandeurs données dans l'énoncé :
        <ul>
          <li>Tu connais <strong>U et I</strong> → <code>P = U × I</code></li>
          <li>Tu connais <strong>R et I</strong> → <code>P = R × I²</code> (ex. 2 A dans 50 Ω → 50 × 4 = 200 W)</li>
          <li>Tu connais <strong>U et R</strong> → <code>P = U² / R</code> (ex. 10 V sur 50 Ω → 100 / 50 = 2 W)</li>
        </ul>
        <p><strong>Adaptation d'impédance</strong> : le transfert maximal de puissance a lieu quand <code>RL = Rg</code> (c'est pourquoi toute la chaîne radio amateur est normalisée en <strong>50 Ω</strong>).</p>`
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
        heading: "1. Retenir le comportement de L et C face à la fréquence",
        body: `Imagine un tuyau qui s'oppose aux changements rapides :
        <ul>
          <li><strong>La bobine (L)</strong> s'oppose aux variations rapides de courant : en continu (0 Hz) c'est un simple fil (<code>XL = 0</code>), plus la fréquence monte, plus elle bloque (<code>XL = 2πfL</code>).</li>
          <li><strong>Le condensateur (C)</strong> a deux plaques séparées par un isolant : le continu ne passe pas (<code>XC = ∞</code>), mais plus la fréquence monte, plus le courant alternatif passe facilement (<code>XC = 1 / 2πfC</code>).</li>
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
        heading: "1. Reconnaître un filtre passe-bas vs passe-haut sur un schéma",
        body: `Astuce visuelle imparable en se rappelant que <em>L bloque la HF</em> et <em>C laisse passer la HF</em> :
        <ul>
          <li><strong>Filtre Passe-Bas</strong> : <strong>bobine L en série</strong> (bloque la HF) + <strong>condensateur C vers la masse</strong> (court-circuite la HF à la masse).</li>
          <li><strong>Filtre Passe-Haut</strong> : <strong>condensateur C en série</strong> (bloque les BF/continu) + <strong>bobine L vers la masse</strong> (évacue les BF à la masse).</li>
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
        heading: "1. Pourquoi la BLU est-elle si efficace en HF face à l'AM ?",
        body: `En <strong>AM</strong> modulée à 100 %, les <strong>2/3 de la puissance</strong> sont gaspillés dans la porteuse (qui ne porte aucune voix) et le 1/3 restant est divisé entre 2 bandes latérales redondantes (largeur <code>2 × Fmax ≈ 6 kHz</code>).
        <p>En <strong>BLU (J3E)</strong>, le <strong>modulateur équilibré</strong> supprime la porteuse et le filtre à quartz ne garde qu'une bande latérale : <strong>100 % de la puissance utile</strong> est concentrée dans <code>2,7 kHz</code> de large !</p>`
      }
    ]
  },
  {
    id: "tech-5",
    category: "technique",
    order: 9,
    title: "Antennes, Lignes de transmission (ROS) et Propagation",
    duration: "13 min",
    diagram: "propagation",
    summary: "Calcul rapide d'antennes (dipôle, GP, Yagi), gain dBi/dBd, ROS/TOS, coaxiaux et couches ionosphériques D/E/F.",
    keyPoints: [
      "λ (m) = 300 / f(MHz) · Dipôle λ/2 physique ≈ 142,5 / f(MHz) (Z ≈ 73 Ω, gain 0 dBd = 2,15 dBi) · Quart d'onde GP ≈ 71,25 / f(MHz) (Z ≈ 36 Ω, ≈ 50 Ω si radiants à 45°).",
      "Yagi-Uda : 1 radiateur alimenté, 1 réflecteur plus long (~+5 %, arrière), 1+ directeurs plus courts (~−5 %, avant).",
      "ROS (SWR) : charge résistive pure → ROS = Zmax / Zmin (ex. 150 Ω sur coax 50 Ω → ROS = 3:1). Indépendant de la longueur du câble (hors pertes).",
      "Pertes coaxiales : augmentent avec la fréquence et la longueur (−3 dB = moitié de la puissance perdue en chaleur).",
      "Ionosphère : couche D (jour, absorbe 160/80 m), couche E (E-sporadique en été), couches F1/F2 (F la nuit, rebonds DX mondiaux)."
    ],
    mnemonics: [
      { label: "Antenne Yagi-Uda", trick: "<strong>R</strong>éflecteur = <strong>R</strong>allongé (à l'a<strong>R</strong>rière) · <strong>D</strong>irecteur = <strong>D</strong>iminué (<strong>D</strong>evant, pointe la <strong>D</strong>irection)." },
      { label: "dBi vs dBd", trick: "<code>dBi = dBd + 2,15</code> — le gain <strong>i</strong>sotrope est toujours <strong>plus grand</strong> de 2,15 dB (car l'antenne isotrope rayonne dans toutes les directions, elle a moins de gain que le dipôle)." },
      { label: "Couches ionosphériques D / E / F", trick: "<strong>D</strong> = <strong>D</strong>ay (jour uniquement, <strong>D</strong>étruit les basses bandes) · <strong>E</strong> = <strong>É</strong>té (ouvertures E-sporadique 6 m / 2 m) · <strong>F</strong> = <strong>F</strong>ar (loin / DX mondial)." },
      { label: "3 nombres d'or d'antennes", trick: "<strong>300</strong> / f = λ entière · <strong>142,5</strong> / f = dipôle λ/2 · <strong>71,25</strong> / f = brin quart d'onde λ/4." }
    ],
    example: {
      title: "Cas concret : tailler un dipôle pour 7,1 MHz et vérifier un ROS",
      steps: [
        "Longueur totale du dipôle 40 m : <code>L = 142,5 / 7,1 ≈ 20,07 m</code> (soit 2 brins d'environ <strong>10,03 m</strong> chacun).",
        "Si à la résonance l'antenne présente <code>100 Ω</code> au bout d'un coaxial <code>50 Ω</code> : <code>ROS = Zmax / Zmin = 100 / 50 = 2 : 1</code>."
      ]
    },
    traps: [
      "Croire qu'on peut faire baisser le vrai ROS de l'antenne en raccourcissant le câble coaxial : FAUX ! Le ROS dépend uniquement de l'adaptation <code>Zantenne / Zligne</code>.",
      "Soustraire 2,15 au lieu d'additionner pour passer de dBd à dBi (<code>10 dBd = 12,15 dBi</code>).",
      "Confondre <strong>MUF</strong> (fréquence <em>maximale</em> réfléchie par l'ionosphère) et <strong>LUF</strong> (fréquence <em>minimale</em> non absorbée par la couche D)."
    ],
    sections: [
      {
        heading: "1. Comprendre la propagation HF vs VHF/UHF en 30 secondes",
        body: `<ul>
          <li><strong>Basses HF (160 m, 80 m)</strong> : absorbées par la couche <strong>D</strong> le jour → trafic régional le jour, DX la nuit quand la couche D disparaît.</li>
          <li><strong>Hautes HF (20 m, 15 m, 10 m)</strong> : rebondissent loin sur la couche <strong>F2</strong> le jour (d'autant mieux que le cycle solaire de 11 ans est actif).</li>
          <li><strong>VHF / UHF (2 m, 70 cm)</strong> : traversent normalement l'ionosphère → portée quasi-optique (horizon radio), étendue par la troposphère, l'E-sporadique, les météores ou la Lune (EME).</li>
        </ul>`
      }
    ]
  },
  {
    id: "tech-6",
    category: "technique",
    order: 10,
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
