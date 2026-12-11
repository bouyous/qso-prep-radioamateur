(function () {
  "use strict";

  window.RadioApp = window.RadioApp || {};

  // ============================================================
  // BANQUES DE RÉFLEXES PURS ANFR / HAREC (AUTOMATISATION 60 S)
  // ============================================================
  const DECKS = {
    bands: {
      id: "bands",
      icon: "📻",
      title: "Bandes & Puissances",
      subtitle: "500 W / 250 W / 120 W / 15 W PIRE · Statuts · BLU",
      badge: "badge-reg",
      items: [
        { q: "Puissance max en France sur 40 m (7 MHz) ?", a: "500 W PCSE", d: ["250 W PCSE", "120 W PCSE", "15 W PIRE"] },
        { q: "Puissance max en France sur 20 m (14 MHz) ?", a: "500 W PCSE", d: ["250 W PCSE", "120 W PCSE", "100 W PCSE"] },
        { q: "Puissance max en France sur 10 m (28 MHz) ?", a: "250 W PCSE", d: ["500 W PCSE", "120 W PCSE", "15 W PIRE"] },
        { q: "Puissance max en France sur 60 m (5,35 MHz) ?", a: "15 W PIRE", d: ["500 W PCSE", "250 W PCSE", "120 W PCSE"] },
        { q: "Puissance max en France sur 6 m (50 MHz) ?", a: "120 W PCSE", d: ["250 W PCSE", "500 W PCSE", "50 W PCSE"] },
        { q: "Puissance max en France sur 2 m (144 MHz) ?", a: "120 W PCSE", d: ["250 W PCSE", "500 W PCSE", "25 W PCSE"] },
        { q: "Puissance max en France sur 70 cm (430 MHz) ?", a: "120 W PCSE", d: ["250 W PCSE", "50 W PCSE", "15 W PIRE"] },
        { q: "Puissance max sur 2200 m et 630 m ?", a: "1 W PIRE", d: ["15 W PIRE", "120 W PCSE", "500 W PCSE"] },
        { q: "Statut de la bande des 60 m en France ?", a: "Secondaire", d: ["Primaire exclusif", "Primaire partagé", "Interdite"] },
        { q: "Statut de la bande des 70 cm (430–440 MHz) ?", a: "Secondaire", d: ["Primaire exclusif", "Primaire partagé", "Libre PMR"] },
        { q: "Phonie autorisée sur la bande 30 m (10,1 MHz) ?", a: "Non (CW / Digi uniquement)", d: ["Oui en USB", "Oui en LSB", "Oui en FM"] },
        { q: "Bande latérale usuelle sur 40 m et 80 m ?", a: "LSB (inférieure)", d: ["USB (supérieure)", "AM obligatoire", "FM étroite"] },
        { q: "Bande latérale usuelle sur 20 m (14 MHz) ?", a: "USB (supérieure)", d: ["LSB (inférieure)", "AM uniquement", "CW uniquement"] },
        { q: "Bande latérale obligatoire sur 60 m ?", a: "USB (exception < 10 MHz)", d: ["LSB", "FM", "AM"] },
        { q: "Limites de la bande des 40 m en Région 1 ?", a: "7,000 – 7,200 MHz", d: ["7,000 – 7,300 MHz", "3,500 – 3,800 MHz", "14,000 – 14,350 MHz"] },
        { q: "Limites de la bande des 2 m en France ?", a: "144 – 146 MHz", d: ["144 – 148 MHz", "140 – 144 MHz", "430 – 440 MHz"] },
        { q: "Shift relais FM standard sur 2 m (145 MHz) ?", a: "−600 kHz", d: ["−1,6 MHz", "+600 kHz", "−100 kHz"] },
        { q: "Shift relais FM standard sur 70 cm ?", a: "−1,6 MHz", d: ["−600 kHz", "+5 MHz", "−100 kHz"] },
        { q: "Seuil de déclaration ANFR d'une station fixe ?", a: "> 5 W PAR", d: ["> 100 W PCSE", "> 15 W PIRE", "> 1 W PAR"] },
        { q: "Durée de conservation du journal de trafic ?", a: "1 an minimum", d: ["6 mois", "2 ans", "5 ans"] }
      ]
    },

    classes: {
      id: "classes",
      icon: "📶",
      title: "Classes d'émission UIT",
      subtitle: "A1A, J3E, F3E, A3E, G3E, F1B, J2B, C3F",
      badge: "badge-tech",
      items: [
        { q: "Classe d'émission : A1A", a: "Télégraphie Morse (CW à l'oreille)", d: ["Phonie AM", "Phonie BLU", "Phonie FM"] },
        { q: "Classe d'émission : J3E", a: "Phonie BLU (porteuse supprimée)", d: ["Phonie AM", "Phonie FM", "Morse CW"] },
        { q: "Classe d'émission : F3E", a: "Téléphonie FM", d: ["Téléphonie PM", "Téléphonie BLU", "Téléphonie AM"] },
        { q: "Classe d'émission : A3E", a: "Téléphonie AM (double bande)", d: ["Téléphonie BLU", "Télégraphie CW", "Téléphonie FM"] },
        { q: "Classe d'émission : G3E", a: "Téléphonie modulation de phase (PM)", d: ["Téléphonie FM", "Téléphonie BLU", "Télévision ATV"] },
        { q: "Classe d'émission : F1B", a: "Télégraphie auto FSK (RTTY)", d: ["Phonie FM", "Morse manuel CW", "Phonie BLU"] },
        { q: "Classe d'émission : J2B", a: "Modes numériques en BLU (FT8/PSK)", d: ["Phonie BLU", "Phonie AM", "Télévision SSTV"] },
        { q: "Classe d'émission : C3F", a: "Télévision (bande latérale résiduelle)", d: ["Phonie FM", "Morse CW", "RTTY FSK"] },
        { q: "1er caractère « J » signifie ?", a: "BLU à porteuse supprimée", d: ["Modulation de fréquence", "Double bande AM", "Modulation de phase"] },
        { q: "1er caractère « F » signifie ?", a: "Modulation de fréquence (FM)", d: ["Modulation d'amplitude", "BLU porteuse réduite", "Impulsions"] },
        { q: "2e caractère « 3 » signifie ?", a: "Signal analogique (voix / image)", d: ["Numérique sans sous-porteuse", "Numérique avec sous-porteuse", "Aucune modulation"] },
        { q: "3e caractère « E » signifie ?", a: "Téléphonie (voix / écoute)", d: ["Télégraphie à l'oreille", "Télégraphie automatique", "Télévision"] },
        { q: "3e caractère « A » signifie ?", a: "Télégraphie reçue à l'oreille (CW)", d: ["Téléphonie AM", "Télévision", "Données automatiques"] },
        { q: "3e caractère « B » signifie ?", a: "Télégraphie automatique (machine)", d: ["Téléphonie BLU", "Balise sans info", "Télévision"] }
      ]
    },

    qcodes: {
      id: "qcodes",
      icon: "💬",
      title: "Code Q & Préfixes",
      subtitle: "QRM/QRN, QSB, QSY, DROM-COM, CEPT",
      badge: "badge-violet",
      items: [
        { q: "Code Q : QRM", a: "Brouillage d'origine humaine", d: ["Parasites atmosphériques / orages", "Signal qui varie (fading)", "Changer de fréquence"] },
        { q: "Code Q : QRN", a: "Parasites naturels (orages)", d: ["Brouillage par une autre station", "Diminuer la puissance", "Cesser d'émettre"] },
        { q: "Code Q : QSB", a: "Votre signal varie (fading)", d: ["J'accuse réception", "Changez de fréquence", "Qui m'appelle ?"] },
        { q: "Code Q : QSY", a: "Changer de fréquence", d: ["Cesser d'émettre", "Augmenter la puissance", "Ma position géographique"] },
        { q: "Code Q : QRP", a: "Faible puissance / Diminuer", d: ["Augmenter la puissance", "Cesser d'émettre", "Tout est compris"] },
        { q: "Code Q : QRO", a: "Augmenter la puissance", d: ["Diminuer la puissance", "Qui m'appelle ?", "Nom de la station"] },
        { q: "Code Q : QRT", a: "Cesser d'émettre / Fermer", d: ["Attendez", "Position géographique", "Accusé de réception"] },
        { q: "Code Q : QRZ", a: "Qui m'appelle ?", d: ["Quelle est votre position ?", "Cessez d'émettre", "Brouillage humain"] },
        { q: "Code Q : QTH", a: "Position géographique", d: ["Heure UTC", "Nom de l'opérateur", "Fréquence exacte"] },
        { q: "Code Q : QSL", a: "J'accuse réception", d: ["Signal variable", "Changez de fréquence", "En attente"] },
        { q: "Préfixe radioamateur : TK", a: "Corse", d: ["Guadeloupe", "Martinique", "Guyane"] },
        { q: "Préfixe radioamateur : FG", a: "Guadeloupe", d: ["Guyane", "La Réunion", "Polynésie"] },
        { q: "Préfixe radioamateur : FM", a: "Martinique", d: ["Mayotte", "Nouvelle-Calédonie", "Corse"] },
        { q: "Préfixe radioamateur : FR", a: "La Réunion", d: ["France métropolitaine", "Guyane", "Saint-Pierre-et-Miquelon"] },
        { q: "Préfixe radioamateur : FY", a: "Guyane", d: ["Polynésie", "Guadeloupe", "Mayotte"] },
        { q: "Préfixe radioamateur : FO", a: "Polynésie française", d: ["Nouvelle-Calédonie", "La Réunion", "Martinique"] },
        { q: "Préfixe radioamateur : FK", a: "Nouvelle-Calédonie", d: ["Corse", "Polynésie", "Guadeloupe"] },
        { q: "F4ABC en portable en Allemagne (DL) ?", a: "DL/F4ABC/P", d: ["F4ABC/DL/P", "P/DL/F4ABC", "F4ABC/P/DL"] },
        { q: "Recommandation CEPT pour le HAREC ?", a: "T/R 61-02", d: ["T/R 61-01", "ARCEP 2012-1241", "UIT Région 1"] },
        { q: "Recommandation CEPT voyage ≤ 3 mois ?", a: "T/R 61-01", d: ["T/R 61-02", "ECC 05(06)", "UIT-R M.1677"] }
      ]
    },

    dbcalc: {
      id: "dbcalc",
      icon: "📊",
      title: "Décibels & Calculs Flash",
      subtitle: "dB, dBm, dBi/dBd, ROS, Ohm, Thomson",
      badge: "badge-green",
      items: [
        { q: "+3 dB en puissance correspond à ?", a: "× 2", d: ["× 3", "× 4", "× 10"] },
        { q: "+10 dB en puissance correspond à ?", a: "× 10", d: ["× 2", "× 20", "× 100"] },
        { q: "+13 dB en puissance correspond à ?", a: "× 20 (×10 puis ×2)", d: ["× 13", "× 26", "× 100"] },
        { q: "+20 dB en puissance correspond à ?", a: "× 100", d: ["× 20", "× 10", "× 40"] },
        { q: "−3 dB en puissance correspond à ?", a: "÷ 2 (moitié)", d: ["÷ 3", "÷ 10", "−3 W"] },
        { q: "+6 dB en tension correspond à ?", a: "× 2", d: ["× 4", "× 6", "× 10"] },
        { q: "0 dBm correspond à quelle puissance ?", a: "1 mW", d: ["0 W", "1 W", "10 mW"] },
        { q: "30 dBm correspond à quelle puissance ?", a: "1 W", d: ["30 mW", "10 W", "100 W"] },
        { q: "40 dBm correspond à quelle puissance ?", a: "10 W", d: ["1 W", "40 W", "100 W"] },
        { q: "Relation entre dBi et dBd ?", a: "dBi = dBd + 2,15", d: ["dBd = dBi + 2,15", "dBi = dBd × 2", "dBi = dBd + 3"] },
        { q: "Puissance réfléchie pour un ROS de 2:1 ?", a: "≈ 11 %", d: ["25 %", "50 %", "2 %"] },
        { q: "Puissance réfléchie pour un ROS de 3:1 ?", a: "25 %", d: ["11 %", "33 %", "50 %"] },
        { q: "Antenne 100 Ω sur coaxial 50 Ω → ROS ?", a: "2 : 1", d: ["1,5 : 1", "3 : 1", "4 : 1"] },
        { q: "Antenne 150 Ω sur coaxial 50 Ω → ROS ?", a: "3 : 1", d: ["2 : 1", "1,5 : 1", "5 : 1"] },
        { q: "Deux résistances de 100 Ω en parallèle ?", a: "50 Ω", d: ["200 Ω", "100 Ω", "25 Ω"] },
        { q: "Si C est multiplié par 4 dans LC, f0 ?", a: "Divisée par 2", d: ["Divisée par 4", "Multipliée par 2", "Inchangée"] },
        { q: "Longueur d'un dipôle λ/2 sur 40 m (7,1 MHz) ?", a: "≈ 20 m", d: ["≈ 40 m", "≈ 10 m", "≈ 5 m"] },
        { q: "Longueur d'un dipôle λ/2 sur 20 m (14,2 MHz) ?", a: "≈ 10 m", d: ["≈ 20 m", "≈ 5 m", "≈ 14 m"] },
        { q: "Seuil du différentiel protégeant les personnes ?", a: "30 mA", d: ["300 mA", "16 A", "500 mA"] },
        { q: "Couche ionosphérique absorbante le jour ?", a: "Couche D", d: ["Couche F2", "Couche E", "Couche F1"] }
      ]
    }
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildPool(deckId) {
    const raw = deckId === "all"
      ? Object.values(DECKS).flatMap(d => d.items)
      : (DECKS[deckId]?.items || DECKS.bands.items);
    return shuffle(raw).map(item => {
      const choices = shuffle([item.a, ...item.d]);
      return {
        q: item.q,
        a: item.a,
        choices,
        answer: choices.indexOf(item.a)
      };
    });
  }

  window.RadioApp.Sprint = {
    DECKS,
    DURATION_SEC: 60,
    buildPool
  };
})();
