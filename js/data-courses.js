window.RadioApp = window.RadioApp || {};

window.RadioApp.COURSES = [
  {
    id: "reg-1",
    category: "reglementation",
    order: 1,
    title: "Organisation internationale & nationale (UIT, CEPT, ANFR, ARCEP)",
    duration: "8 min",
    summary: "Les institutions, les 3 régions UIT, le certificat HAREC, les statuts des bandes et les classes d'émission.",
    keyPoints: [
      "L'UIT (Union Internationale des Télécommunications) divise le monde en 3 régions : la France métropolitaine est en Région 1 (Europe, Afrique, Moyen-Orient, ex-URSS).",
      "En France, l'ARCEP fixe les conditions techniques d'utilisation des fréquences (décision 2012-1241) et l'ANFR gère le spectre, fait passer l'examen et attribue les indicatifs.",
      "L'examen ANFR HAREC comporte 2 épreuves : Réglementation (20 questions, 15 min) et Technique (20 questions, 30 min). Note minimale : 10/20 à chaque épreuve, +1 pt par bonne réponse, 0 pt négatif.",
      "En cas de réussite à une seule épreuve, son bénéfice est conservé 1 an (délai de carence de 2 mois avant de repasser l'épreuve échouée).",
      "Statut Primaire : prioritaire sur le secondaire. Statut Secondaire : ne doit pas brouiller le primaire et ne peut pas réclamer de protection contre lui."
    ],
    sections: [
      {
        heading: "1. Les acteurs de la réglementation",
        body: `Le service d'amateur est défini par le Règlement des Radiocommunications (RR) de l'<strong>UIT</strong> comme un service d'instruction individuelle, d'intercommunication et d'études techniques effectué par des amateurs dûment autorisés, sans intérêt pécuniaire.
        <ul>
          <li><strong>UIT (ITU)</strong> : organise les Conférences Mondiales des Radiocommunications (CMR) et définit le partage du spectre dans 3 régions (Région 1 : Europe/Afrique ; Région 2 : Amériques + Antilles/Guyane ; Région 3 : Asie/Pacifique + Nouvelle-Calédonie/Polynésie).</li>
          <li><strong>CEPT</strong> : Conférence Européenne des Administrations des Postes et Télécommunications. Elle définit le certificat harmonisé <strong>HAREC</strong> (Recommandation T/R 61-02) et la libre circulation temporaire en Europe (Recommandation T/R 61-01, jusqu'à 3 mois).</li>
          <li><strong>ARCEP</strong> : fixe les règles techniques (bandes, puissances, classes d'émission) applicables aux radioamateurs français.</li>
          <li><strong>ANFR</strong> : gère le Tableau National de Répartition des Bandes de Fréquences (TNRBF), organise l'examen gratuit et délivre les certificats et indicatifs.</li>
        </ul>`
      },
      {
        heading: "2. Classes d'émission UIT (3 caractères)",
        body: `Une classe d'émission se code sur 3 caractères essentiels à maîtriser pour l'examen :
        <ul>
          <li><strong>1er caractère (type de modulation)</strong> : <code>A</code> = AM double bande latérale · <code>J</code> = BLU porteuse supprimée · <code>R</code> = BLU porteuse réduite · <code>F</code> = Modulation de fréquence · <code>G</code> = Modulation de phase · <code>C</code> = Bande latérale résiduelle.</li>
          <li><strong>2e caractère (nature du signal modulant)</strong> : <code>1</code> = Voie numérique unique sans sous-porteuse · <code>2</code> = Numérique avec sous-porteuse · <code>3</code> = Voie analogique unique.</li>
          <li><strong>3e caractère (type d'information)</strong> : <code>A</code> = Télégraphie réception auditive (Morse) · <code>B</code> = Télégraphie réception automatique (RTTY/Data) · <code>E</code> = Téléphonie (voix) · <code>F</code> = Télévision.</li>
        </ul>
        Exemples classiques à l'examen : <strong>A1A</strong> = CW (Morse), <strong>J3E</strong> = BLU (SSB), <strong>A3E</strong> = AM phonie, <strong>F3E</strong> = FM phonie, <strong>F1B</strong> = RTTY.`
      }
    ]
  },
  {
    id: "reg-2",
    category: "reglementation",
    order: 2,
    title: "Indicatifs, Procédures de trafic, Code Q et Alphabet OTAN",
    duration: "9 min",
    summary: "Structure des indicatifs français, suffixes réglementaires, code RST, code Q et règles de trafic.",
    keyPoints: [
      "Un indicatif français comporte un préfixe (F, TK, FM, FG, FY, FR...), un chiffre (classe ou série : F4, F5, F6, F8 pour HAREC) et un suffixe de 2 ou 3 lettres.",
      "Suffixes réglementaires : /P (portable), /M (mobile terrestre), /MM (mobile maritime), /AM (mobile aéronautique). En CEPT à l'étranger, le préfixe du pays visité se place DEVANT (ex: DL/F4XYZ).",
      "L'indicatif doit être transmis au début, à la fin de chaque transmission, lors de tout changement de fréquence et au moins toutes les 15 minutes.",
      "Le trafic radioamateur doit être en langage clair (pas de chiffrement pour cacher le sens), sans but commercial, politique ou publicitaire.",
      "Code RST : Readability (1–5), Strength (1–9), Tone (1–9 en CW uniquement ; en phonie on donne seulement RS, ex: 59)."
    ],
    sections: [
      {
        heading: "1. Structure de l'indicatif et préfixes français",
        body: `En France métropolitaine, les nouveaux titulaires du certificat HAREC reçoivent un indicatif en <strong>F4</strong> suivi de 3 lettres (ex. <code>F4ABC</code>). Les radio-clubs utilisent des séries dédiées (souvent <code>F4Kxx</code>, <code>F5Kxx</code>, <code>F6Kxx</code>, <code>F8Kxx</code>). Les indicatifs temporaires d'événements commencent par <code>TM</code>.
        <p>En outre-mer, le préfixe change selon le territoire : <strong>TK</strong> (Corse), <strong>FG</strong> (Guadeloupe), <strong>FM</strong> (Martinique), <strong>FY</strong> (Guyane), <strong>FR</strong> (La Réunion), <strong>FH</strong> (Mayotte), <strong>FK</strong> (Nouvelle-Calédonie), <strong>FO</strong> (Polynésie), <strong>FP</strong> (Saint-Pierre-et-Miquelon).</p>`
      },
      {
        heading: "2. Règles d'exploitation et messages d'urgence",
        body: `<ul>
          <li><strong>Secret des correspondances</strong> : un radioamateur qui capte accidentellement une communication d'un autre service (police, aviation, etc.) ne doit ni la divulguer ni en révéler l'existence.</li>
          <li><strong>Messages de détresse</strong> : priorité absolue. <code>MAYDAY</code> en phonie / <code>SOS</code> en CW (danger grave et imminent) ; <code>PAN PAN</code> / <code>XXX</code> (urgence) ; <code>SECURITE</code> / <code>TTT</code> (sécurité navigation/météo).</li>
          <li><strong>Code Q essentiel</strong> : <code>QRM</code> (brouillage humain), <code>QRN</code> (parasites atmosphériques), <code>QSB</code> (fading), <code>QSY</code> (changer de fréquence), <code>QRT</code> (cesser d'émettre), <code>QRV</code> (prêt), <code>QTH</code> (localisation), <code>QRL</code> (fréquence occupée).</li>
        </ul>`
      }
    ]
  },
  {
    id: "reg-3",
    category: "reglementation",
    order: 3,
    title: "Bandes de fréquences, Puissances et Plans de bandes",
    duration: "10 min",
    summary: "Connaître les limites de fréquences, les puissances maximales ARCEP et les conventions IARU.",
    keyPoints: [
      "Puissances crête sortie émetteur (HAREC) : 500 W de 1,8 à 24 MHz · 250 W sur la bande 10 m (28–29,7 MHz) · 120 W à partir de 50 MHz (VHF/UHF/SHF).",
      "Exceptions notables : la bande des 60 m (5 351,5 – 5 366,5 kHz) est limitée à 15 W PIRE (statut secondaire), et les bandes 2200 m (135,7–137,8 kHz) et 630 m (472–479 kHz) à 1 W PIRE.",
      "Convention BLU (SSB) : LSB en dessous de 10 MHz (160m, 80m, 40m) et USB au-dessus de 10 MHz (20m, 17m, 15m, 12m, 10m, VHF/UHF), sauf 60 m en USB.",
      "Les bandes WARC (30 m, 17 m, 12 m) sont exemptes de concours ; le 30 m (10,1–10,15 MHz) est réservé à la CW et aux modes numériques étroits.",
      "Les bandes exclusives (primaire) principales : 160m (1,81–1,85), 40m (7–7,2), 20m (14–14,35), 17m, 15m, 12m, 10m, 2m (144–146)."
    ],
    sections: [
      {
        heading: "1. Plafonds de puissance et largeur de bande",
        body: `En France métropolitaine (décision ARCEP 2012-1241), la puissance maximale s'exprime en <strong>puissance en crête à la sortie de l'émetteur</strong> (sauf mentions particulières en PIRE/PAR comme le 60 m) :
        <ul>
          <li><strong>500 W</strong> : 1,8 MHz à 24,99 MHz (160m, 80m, 40m, 30m, 20m, 17m, 15m, 12m — sauf 60 m à 15 W PIRE).</li>
          <li><strong>250 W</strong> : 28 MHz à 29,7 MHz (bande des 10 m).</li>
          <li><strong>120 W</strong> : 50 MHz et au-delà (6m, 2m, 70cm, 23cm…).</li>
        </ul>
        <p>Attention aux limites de bandes : votre <strong>largeur de bande occupée</strong> (ex. ~2,7 kHz en BLU) ne doit jamais déborder hors de la bande allouée ! Ainsi, en LSB sur 40 m (limite basse 7000 kHz), la fréquence affichée doit rester au-dessus d'environ 7003 kHz (en pratique les segments phonie commencent plus haut selon le plan IARU, ex. 7050 kHz).</p>`
      },
      {
        heading: "2. Organisation typique d'un plan de bande IARU",
        body: `Du bas vers le haut d'une bande HF ou VHF, on retrouve généralement dans l'ordre croissant des fréquences :
        <ol>
          <li><strong>CW (télégraphie)</strong> en bas de bande (bande passante la plus étroite, ~500 Hz).</li>
          <li><strong>Modes numériques étroits</strong> (RTTY, PSK, FT8) juste au-dessus.</li>
          <li><strong>Phonie BLU (SSB)</strong> dans la partie médiane et haute.</li>
          <li><strong>FM / Relais / Satellites</strong> tout en haut sur 10 m, 6 m, 2 m et 70 cm.</li>
        </ol>`
      }
    ]
  },
  {
    id: "reg-4",
    category: "reglementation",
    order: 4,
    title: "Sécurité électrique, CEM, Foudre & Obligations administratives",
    duration: "7 min",
    summary: "Déclaration ANFR (>5 W PAR), protection des personnes, compatibilité électromagnétique et brouillages.",
    keyPoints: [
      "Toute station fixe dont la Puissance Apparente Rayonnée (PAR) dépasse 5 W doit être déclarée à l'ANFR (délai de 2 mois après installation).",
      "La tenue d'un journal de trafic (logbook) est obligatoire (article 6 de la décision ARCEP 2012-1241) et doit être conservé au moins 1 an à compter de la dernière inscription.",
      "Sécurité électrique : un disjoncteur différentiel 30 mA protège les personnes contre les chocs électriques ; le fil de terre est vert/jaune.",
      "Un courant alternatif de 30 à 50 mA traversant le cœur peut être mortel. Toujours décharger les condensateurs haute tension avant d'intervenir dans un amplificateur.",
      "Pour éliminer les rayonnements harmoniques (brouillage TV/radio), on place un filtre passe-bas en sortie de l'émetteur (avant l'antenne).",
      "En cas de brouillage d'un appareil voisin (TV, hi-fi), le radioamateur doit d'abord vérifier sa propre station (charge fictive, filtre passe-bas, mise à la terre HF)."
    ],
    sections: [
      {
        heading: "1. Compatibilité électromagnétique (CEM) et harmoniques",
        body: `Les brouillages radioélectriques peuvent avoir deux causes :
        <ul>
          <li><strong>Émission non essentielle / harmoniques</strong> : un émetteur sur 14 MHz peut générer une 2e harmonique à 28 MHz, une 3e à 42 MHz, etc. Solution : <strong>filtre passe-bas</strong> en sortie d'émetteur (atténue toutes les fréquences supérieures à la fréquence de coupure).</li>
          <li><strong>Manque d'immunité du récepteur victime (transmodulation / détection directe)</strong> : le champ HF fort est détecté par un câble d'enceinte ou un préampli TV. Solution : ferrites sur les câbles de l'appareil perturbé, filtre passe-haut sur l'entrée TV, réduction du courant de gaine coaxial (balun / self de choc).</li>
        </ul>`
      },
      {
        heading: "2. Sécurité des personnes et foudre",
        body: `<ul>
          <li><strong>Exposition aux champs EM</strong> : les antennes doivent être installées de manière à respecter les valeurs limites d'exposition du public (décret 2002-775 / recommandations ICNIRP), surtout en VHF/UHF avec des antennes à fort gain.</li>
          <li><strong>Foudre</strong> : déconnecter physiquement les câbles coaxiaux et l'alimentation secteur à l'approche d'un orage ; installer un parafoudre coaxial relié à une prise de terre dédiée à l'extérieur du bâtiment.</li>
          <li><strong>Journal de trafic (logbook)</strong> : <strong>obligatoire</strong> (article 6 de la décision ARCEP n° 2012-1241) et à conserver au moins <strong>1 an</strong> à compter de la dernière inscription (format papier ou informatique) ; il consigne date, heure UTC, fréquence, classe d'émission, indicatif du correspondant et lieu en portable/mobile.</li>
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
    summary: "Maîtriser les lois fondamentales en courant continu, les groupements de résistances et le code couleurs.",
    keyPoints: [
      "Loi d'Ohm : U = R × I. Puissance : P = U × I = R × I² = U² / R.",
      "Résistances en série : Req = R1 + R2 + ... (le courant I est identique partout, les tensions s'additionnent).",
      "Résistances en parallèle : 1/Req = 1/R1 + 1/R2 (la tension U est identique, les courants s'additionnent). Pour 2 résistances égales R : Req = R / 2.",
      "Pont diviseur de tension : Us = Ue × R2 / (R1 + R2).",
      "Code couleurs : Ne Manger Rien Ou Jeûner Voilà Bien Votre Grande Bêtise (0 Noir, 1 Marron, 2 Rouge, 3 Orange, 4 Jaune, 5 Vert, 6 Bleu, 7 Violet, 8 Gris, 9 Blanc)."
    ],
    diagram: "ohm",
    sections: [
      {
        heading: "1. Unités, multiples et loi d'Ohm",
        body: `À l'examen technique ANFR, la maîtrise des préfixes SI évite 80 % des erreurs de calcul :
        <ul>
          <li><strong>p (pico)</strong> = 10⁻¹² · <strong>n (nano)</strong> = 10⁻⁹ · <strong>µ (micro)</strong> = 10⁻⁶ · <strong>m (milli)</strong> = 10⁻³</li>
          <li><strong>k (kilo)</strong> = 10³ · <strong>M (méga)</strong> = 10⁶ · <strong>G (giga)</strong> = 10⁹</li>
        </ul>
        <p>Avec <code>U = R × I</code> et <code>P = U × I</code>, on retrouve instantanément : une charge fictive de <strong>50 Ω</strong> recevant <strong>100 W</strong> subit une tension efficace <code>U = √(P × R) = √(100 × 50) = √5000 ≈ 70,7 V</code> et un courant <code>I = √(P / R) = √2 ≈ 1,41 A</code>.</p>`
      },
      {
        heading: "2. Associations et adaptation d'impédance",
        body: `Le <strong>transfert maximal de puissance</strong> d'un générateur de résistance interne <code>Rg</code> vers une charge <code>RL</code> a lieu lorsque <strong><code>RL = Rg</code></strong> (rendement de 50 %). C'est le principe fondamental de l'adaptation d'impédance en radio (standard 50 Ω).`
      }
    ]
  },
  {
    id: "tech-2",
    category: "technique",
    order: 6,
    title: "Courant alternatif, Condensateurs, Bobines et Décibels",
    duration: "12 min",
    summary: "Valeurs efficaces, réactances XL et XC, impédance complexe et calculs rapides en décibels.",
    keyPoints: [
      "Sinusoïde : Ueff = Umax / √2 ≈ 0,707 × Umax ; Ucrête-à-crête = 2 × Umax ; f = 1 / T.",
      "Condensateur : bloque le continu, laisse passer la HF. XC = 1 / (2πfC). En parallèle les capacités s'ADDITIONNENT (Ceq = C1 + C2).",
      "Bobine (inductance) : laisse passer le continu, s'oppose à la HF. XL = 2πfL. En série les inductances s'additionnent.",
      "Déphasage : dans une bobine, la tension est en AVANCE de 90° sur le courant ; dans un condensateur, le courant est en AVANCE de 90° sur la tension.",
      "Décibels : +3 dB = ×2 en puissance (×1,41 en tension) · +6 dB = ×4 en puissance (×2 en tension) · +10 dB = ×10 en puissance · 0 dBm = 1 mW (+30 dBm = 1 W, +50 dBm = 100 W)."
    ],
    sections: [
      {
        heading: "1. Condensateurs et bobines en régime sinusoïdal",
        body: `Contrairement à une résistance pure qui dissipe de la chaleur (puissance active), un condensateur idéal et une bobine idéale ne consomment pas de puissance moyenne : ils stockent et restituent de l'énergie (énergie électrique dans C, magnétique dans L).
        <ul>
          <li><strong>Impédance série RL</strong> : <code>Z = √(R² + XL²)</code></li>
          <li><strong>Impédance série RC</strong> : <code>Z = √(R² + XC²)</code></li>
          <li><strong>Impédance série RLC</strong> : <code>Z = √(R² + (XL − XC)²)</code></li>
          <li><strong>Transformateur idéal</strong> : <code>U2 / U1 = N2 / N1 = I1 / I2</code> et rapport d'impédance <code>Z2 / Z1 = (N2 / N1)²</code> ! Attention au carré : un balun 4:1 en impédance a un rapport de spires de 2:1.</li>
        </ul>`
      },
      {
        heading: "2. Calcul mental des décibels (sans calculatrice !)",
        body: `Les décibels transforment les multiplications en additions :
        <ul>
          <li><code>+3 dB</code> → ×2 (puissance) | <code>−3 dB</code> → ÷2</li>
          <li><code>+6 dB</code> → ×4 | <code>+9 dB</code> → ×8 | <code>+10 dB</code> → ×10</li>
          <li><code>+13 dB</code> = +10 + 3 → ×10 × 2 = <strong>×20</strong></li>
          <li><code>+17 dB</code> = +20 − 3 → ×100 ÷ 2 = <strong>×50</strong></li>
        </ul>
        <p>En <strong>dBm</strong> (référence 1 mW) : 0 dBm = 1 mW, 10 dBm = 10 mW, 20 dBm = 100 mW, 30 dBm = 1 W, 40 dBm = 10 W, 47 dBm = 50 W, 50 dBm = 100 W.</p>`
      }
    ]
  },
  {
    id: "tech-3",
    category: "technique",
    order: 7,
    title: "Circuits accordés, Filtres et Semi-conducteurs",
    duration: "12 min",
    summary: "Résonance LC, facteur de qualité, filtres, diodes, transistors et classes d'amplification.",
    keyPoints: [
      "À la résonance (formule de Thomson) : XL = XC et f0 = 1 / (2π√(LC)). Si on multiplie L ou C par 4, la fréquence f0 est divisée par 2.",
      "Circuit LC série à la résonance : impédance MINIMALE (= R), courant maximal. Circuit LC parallèle (bouchon) : impédance MAXIMALE, courant de ligne minimal.",
      "Diode silicium : tension de seuil ≈ 0,6 à 0,7 V (germanium ≈ 0,3 V). Diode Zener : utilisée en inverse pour stabiliser une tension. Varicap : capacité variable selon la tension inverse.",
      "Transistor bipolaire (NPN/PNP) : commandé en courant (Ic = β × Ib). FET / MOSFET : commandé en tension (impédance d'entrée très élevée).",
      "Classes d'amplificateurs : Classe A (linéaire, rendement ~25–50 %), Classe AB (compromis linéaire utilisé en BLU/SSB), Classe C (non linéaire, rendement élevé ~70–80 %, utilisable uniquement en CW ou FM)."
    ],
    diagram: "rlc",
    sections: [
      {
        heading: "1. Résonance et filtres",
        body: `Un filtre sépare les fréquences utiles des fréquences indésirables :
        <ul>
          <li><strong>Passe-bas</strong> (bobine en série, condensateur en parallèle) : laisse passer les basses fréquences et bloque les harmoniques HF.</li>
          <li><strong>Passe-haut</strong> (condensateur en série, bobine en parallèle) : bloque le continu et les basses fréquences (ex. filtre anti-HF sur une TV).</li>
          <li><strong>Passe-bande / Coupe-bande (réjecteur)</strong> : utilise la résonance LC. La bande passante à −3 dB est liée au facteur de qualité par <code>BP = f0 / Q</code>.</li>
        </ul>`
      },
      {
        heading: "2. Redressement et classes d'amplification",
        body: `<ul>
          <li><strong>Redressement mono-alternance</strong> (1 diode) : fréquence d'ondulation = 50 Hz. <strong>Double alternance / Pont de Graetz</strong> (4 diodes) : fréquence d'ondulation = 100 Hz, plus facile à filtrer.</li>
          <li><strong>Linéarité en émission</strong> : en <strong>BLU (J3E)</strong> ou <strong>AM</strong>, l'information est portée par l'amplitude : il faut absolument un amplificateur <strong>linéaire (Classe A ou AB)</strong>, sinon on crée des produits d'intermodulation (splatters). En <strong>FM</strong> ou <strong>CW</strong> (enveloppe constante), la <strong>Classe C</strong> offre un bien meilleur rendement.</li>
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
    summary: "Architecture d'un récepteur, fréquence image, mélangeurs, modulations AM, BLU, FM et règle de Carson.",
    keyPoints: [
      "Mélangeur : combine Fsignal et FOL (oscillateur local) pour produire deux fréquences : FOL + Fsignal et |FOL − Fsignal| (la Fréquence Intermédiaire, FI).",
      "Fréquence image : Fimage = Fsignal ± 2 × FI. Un filtre passe-bande en entrée (présélecteur RF) avant le mélangeur sert à rejeter cette fréquence image.",
      "Démodulateurs : détecteur d'enveloppe (diode) pour l'AM · détecteur de produit + BFO pour la BLU et la CW · discriminateur / détecteur de rapport (+ limiteur) pour la FM.",
      "Modulation AM : taux m = Umod / Uporteuse (si m > 100 % → surmodulation et distorsion). Bande passante AM = 2 × Fmax. En BLU, on supprime la porteuse et une bande latérale : BP ≈ Fmax (~2,7 kHz).",
      "Modulation FM : largeur de bande donnée par la règle de Carson BW ≈ 2 × (Δf + Fmax). Exemple NBFM amateur : Δf = 3 kHz, Fmax = 3 kHz → BW ≈ 12 kHz."
    ],
    diagram: "superhet",
    sections: [
      {
        heading: "1. Chaîne d'un récepteur superhétérodyne",
        body: `Dans un récepteur superhétérodyne, le signal reçu est transposé sur une <strong>Fréquence Intermédiaire (FI)</strong> fixe afin de bénéficier d'une sélectivité et d'une amplification constantes quelle que soit la fréquence reçue :
        <ol>
          <li><strong>Filtre RF (présélecteur) + Ampli RF</strong> : rejette la fréquence image et fixe le facteur de bruit.</li>
          <li><strong>Mélangeur + Oscillateur Local (VFO / PLL)</strong> : génère la FI (ex. 455 kHz ou 10,7 MHz).</li>
          <li><strong>Filtre FI (quartz / céramique) + Ampli FI</strong> : assure la sélectivité (élimine les stations adjacentes).</li>
          <li><strong>Démodulateur + CAG (AGC)</strong> : extrait l'audio et maintient un niveau de sortie constant malgré le QSB.</li>
          <li><strong>Amplificateur BF (Audio)</strong> → Haut-parleur.</li>
        </ol>`
      },
      {
        heading: "2. Comparaison AM, BLU et FM",
        body: `<ul>
          <li><strong>AM</strong> : porteuse + 2 bandes latérales (LSB et USB). À 100 % de modulation, 2/3 de la puissance reste dans la porteuse (peu efficace).</li>
          <li><strong>BLU (SSB)</strong> : 100 % de la puissance dans une seule bande latérale utile, largeur de bande divisée par 2 (~2,7 kHz) → rendement DX incomparable. Générée par un modulateur équilibré + filtre à quartz (ou méthode de déphasage / SDR).</li>
          <li><strong>FM</strong> : amplitude constante (un étage limiteur supprime les parasites d'amplitude avant le discriminateur), excellente qualité audio locale en VHF/UHF.</li>
        </ul>`
      }
    ]
  },
  {
    id: "tech-5",
    category: "technique",
    order: 9,
    title: "Antennes, Lignes de transmission (ROS) et Propagation",
    duration: "13 min",
    summary: "Calcul de dipôle, gain, ROS/TOS, coaxiaux, couches ionosphériques D/E/F et propagation VHF.",
    keyPoints: [
      "Longueur d'onde : λ (m) = 300 / f (MHz). Dipôle demi-onde : L ≈ 142,5 / f(MHz), impédance ≈ 73 Ω en espace libre, polarisation selon son orientation, rayonnement maximal perpendiculaire au fil.",
      "Antenne Ground Plane (quart d'onde λ/4) : brin vertical ≈ 71,25 / f(MHz), polarisation verticale, omnidirectionnelle, impédance ≈ 36 Ω (≈ 50 Ω si radiants inclinés à 45°).",
      "Antenne Yagi-Uda : 1 radiateur (élément alimenté), 1 réflecteur (plus long ~+5 %, à l'arrière), 1 ou plusieurs directeurs (plus courts ~−5 %, vers l'avant).",
      "ROS (SWR) : vaut 1:1 quand Zcharge = Zligne. Si Zligne = 50 Ω et Zantenne = 100 Ω (ou 25 Ω), alors ROS = 2:1. Un ROS élevé provoque des pertes supplémentaires et peut déclencher la protection de l'émetteur.",
      "Ionosphère : couche D (le jour uniquement, absorbe les bandes basses 160m/80m/40m), couche E (E-sporadique en été), couches F1/F2 (se combinent en F la nuit, permettent le DX mondial en HF)."
    ],
    diagram: "propagation",
    sections: [
      {
        heading: "1. Lignes coaxiales, facteur de vélocité et ROS",
        body: `Dans un câble coaxial, l'onde se propage moins vite que dans le vide : on multiplie la longueur d'onde par le <strong>facteur de vélocité (k)</strong> (typiquement 0,66 pour un diélectrique polyéthylène plein, 0,80–0,85 pour de la mousse).
        <p>Les pertes dans un câble coaxial (exprimées en dB/100 m) <strong>augmentent avec la fréquence</strong> et avec la longueur. Une perte de 3 dB signifie que la moitié de la puissance est perdue en chaleur dans le câble !</p>
        <p>Le <strong>ROS (Rapport d'Ondes Stationnaires)</strong> dépend uniquement de l'adaptation entre la ligne et la charge (pas de la longueur du câble, hors pertes) : <code>ROS = Zmax / Zmin</code> pour une charge purement résistive.</p>`
      },
      {
        heading: "2. Propagation des ondes radio",
        body: `<ul>
          <li><strong>Onde de sol</strong> : suit la courbure terrestre, efficace surtout en BF/MF/basses HF (160m/80m) en polarisation verticale.</li>
          <li><strong>Onde ionosphérique (HF)</strong> : réfractée par les couches E et F. La <strong>MUF</strong> (Maximum Usable Frequency) est la fréquence maximale utilisable pour une liaison donnée ; la <strong>LUF</strong> est la fréquence minimale utilisable (absorption couche D). La <strong>zone de silence (skip zone)</strong> est la zone entre la fin de l'onde de sol et le premier bond ionosphérique.</li>
          <li><strong>Cycle solaire (11 ans)</strong> : plus le nombre de taches solaires (SSN / flux SFI) est élevé, plus les bandes hautes (15 m, 12 m, 10 m) sont ouvertes au DX.</li>
          <li><strong>VHF/UHF</strong> : portée quasi-optique (légèrement supérieure à l'horizon visuel), augmentée par la propagation troposphérique, l'E-sporadique (6 m / 2 m), les pluies de météores (MS), les aurores boréales et l'EME (réflexion lunaire).</li>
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
    summary: "Voltmètre, ampèremètre, oscilloscope, wattmètre/ROS-mètre, analyseur de spectre et charge fictive.",
    keyPoints: [
      "Voltmètre : se branche en PARALLÈLE, résistance interne très ÉLEVÉE (idéalement infinie).",
      "Ampèremètre : se branche en SÉRIE, résistance interne très FAIBLE (idéalement nulle).",
      "Ohmmètre : s'utilise TOUJOURS HORS TENSION sur un composant isolé (sinon mesure fausse ou destruction).",
      "Charge fictive (50 Ω purement résistive, non inductive) : indispensable pour tester un émetteur sans rayonner sur l'air.",
      "Oscilloscope : affiche la tension en fonction du temps (domaine temporel). Analyseur de spectre : affiche l'amplitude en fonction de la fréquence (domaine fréquentiel, idéal pour voir les harmoniques)."
    ],
    sections: [
      {
        heading: "1. Choisir le bon instrument",
        body: `<ul>
          <li><strong>Wattmètre / ROS-mètre</strong> : s'insère en série entre l'émetteur (ou la boîte d'accord) et l'antenne. Mesure la puissance incidente (Pi) et la puissance réfléchie (Pr).</li>
          <li><strong>Sonde de mesure haute impédance (10:1)</strong> sur un oscilloscope : réduit la capacité d'entrée pour ne pas perturber un circuit HF accordé.</li>
          <li><strong>Dip-mètre (Grid-Dip)</strong> : mesure la fréquence de résonance d'un circuit LC passif sans contact galvanique.</li>
          <li><strong>Test 2 tons (en BLU)</strong> : injecte deux fréquences audio non harmoniques pour vérifier la linéarité d'un émetteur BLU à l'oscilloscope ou à l'analyseur de spectre (mesure de l'IMD).</li>
        </ul>`
      }
    ]
  }
];
