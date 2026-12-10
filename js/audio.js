(function () {
  "use strict";

  window.RadioApp = window.RadioApp || {};

  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  const PREFS_KEY = "qso_prep_audio_prefs_v1";

  const PRESETS = {
    youtube: { label: "🎙️ YouTube / Podcast", rate: 1.05, pitch: 1.02, preferGender: "any", desc: "Fluide, naturel et rythmé" },
    tomtom:  { label: "🚗 GPS / TomTom",      rate: 0.94, pitch: 0.92, preferGender: "male", desc: "Posé, grave et très articulé" },
    express: { label: "⚡ Révision rapide",    rate: 1.25, pitch: 1.00, preferGender: "any", desc: "Dynamique pour réviser vite" },
    calm:    { label: "🧘 Lent & posé",        rate: 0.85, pitch: 0.96, preferGender: "female", desc: "Calme pour bien assimiler" }
  };

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { voiceUri: "", preset: "youtube", rate: 1.05, pitch: 1.02 };
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        voiceUri: selectedVoiceUri,
        preset: activePreset,
        rate,
        pitch
      }));
    } catch {}
  }

  const prefs = loadPrefs();
  let voices = [];
  let selectedVoiceUri = prefs.voiceUri || "";
  let activePreset = prefs.preset && PRESETS[prefs.preset] ? prefs.preset : "youtube";
  let rate = Number(prefs.rate) || 1.05;
  let pitch = Number(prefs.pitch) || 1.0;

  let queue = []; // [{ trackTitle, sectionTitle, text }]
  let cursor = 0;
  let isPlaying = false;
  let isPaused = false;
  let speakToken = 0;
  let keepAliveTimer = null;
  let consecutiveFastFails = 0;
  let statusNotice = "";
  let voicePanelOpen = false;
  let listeners = [];

  function notify() {
    const snap = getState();
    listeners.forEach(fn => { try { fn(snap); } catch {} });
    renderPlayerBar();
  }

  function isNaturalVoice(v) {
    return /(natural|online|neural|google|enhanced|premium|siri|denise|henri|eloise|vivienne|remy|sylvie|jean|charline|gerard|ariane|fabrice|audrey|aur[eé]lie|thomas|am[eé]lie)/i.test(v.name || "");
  }

  function formatVoiceLabel(v) {
    let name = (v.name || "Voix")
      .replace(/^Microsoft\s+/i, "")
      .replace(/\s+Online\s*\(Natural\)/i, " (Naturelle HD)")
      .replace(/\s+-\s+French\s*\([^)]+\)/i, "")
      .replace(/\s+Desktop/i, "")
      .trim();
    const lang = (v.lang || "").toUpperCase();
    const region = lang.includes("CA") ? " · QC" : lang.includes("BE") ? " · BE" : lang.includes("CH") ? " · CH" : "";
    const star = isNaturalVoice(v) ? "⭐ " : "";
    return `${star}${name}${region}`;
  }

  function loadVoices() {
    if (!synth) return;
    const all = synth.getVoices() || [];
    const fr = all.filter(v => (v.lang || "").toLowerCase().startsWith("fr"));
    // Sort: Natural/Online/Google fr-FR first, then other fr-FR, then fr-CA/BE/CH
    fr.sort((a, b) => {
      const score = (v) => {
        let s = 0;
        if (isNaturalVoice(v)) s += 100;
        if (/online|natural|neural/i.test(v.name)) s += 50;
        if (/google/i.test(v.name)) s += 40;
        if (/^fr[-_]fr$/i.test(v.lang)) s += 20;
        return s;
      };
      return score(b) - score(a);
    });
    voices = fr.length ? fr : all;

    if (!selectedVoiceUri || !voices.some(v => v.voiceURI === selectedVoiceUri)) {
      selectedVoiceUri = voices[0] ? voices[0].voiceURI : "";
    }
    notify();
  }

  if (synth) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== "undefined") {
      synth.onvoiceschanged = loadVoices;
    }
    // Some browsers populate voices asynchronously a moment after load
    setTimeout(loadVoices, 500);
  }

  // ============================================================
  // EXTRACTION PROPRE : TITRES + PARAGRAPHES UNIQUEMENT (PAS DE SCHÉMAS / TABLEAUX)
  // ============================================================
  function extractReadableHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = String(html || "");
    // Supprimer strictement les schémas, SVG, tableaux, figures et éléments visuels
    div.querySelectorAll("svg, table, .table-wrap, .diagram-box, .diagram-caption, figure, img, canvas").forEach(el => el.remove());

    // Ajouter des pauses naturelles à la fin des blocs de texte
    div.querySelectorAll("p, li, h1, h2, h3, h4, br").forEach(el => {
      if (el.tagName === "BR") {
        el.replaceWith(". ");
      } else {
        const txt = (el.textContent || "").trim();
        if (txt && !/[.!?:;]$/.test(txt)) {
          el.appendChild(document.createTextNode(". "));
        } else {
          el.appendChild(document.createTextNode(" "));
        }
      }
    });
    return (div.textContent || div.innerText || "").replace(/\s+/g, " ").trim();
  }

  // ============================================================
  // NETTOYAGE VOCAL FRANÇAIS (ZÉRO "BARRE OBLIQUE", UNITÉS NATURELLES)
  // ============================================================
  function cleanForSpeech(raw) {
    let t = extractReadableHtml(raw);

    // 1. Retirer emojis et pictogrammes
    t = t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{200D}\u{FE0F}]/gu, " ");

    // 2. Expressions avec slash "/" ayant un sens précis en français (AVANT suppression globale de "/")
    const slashPhrases = [
      [/\bT\s*\/\s*R\b/gi, " T R "],
      [/\bF\s*\/\s*B\b/g, " avant arrière "],
      [/\bI\s*\/\s*Q\b/g, " I et Q "],
      [/λ\s*\/\s*2/g, " demi-longueur d'onde "],
      [/λ\s*\/\s*4/g, " quart de longueur d'onde "],
      [/\b10\s*\/\s*20\b/g, " 10 sur 20 "],
      [/\b20\s*\/\s*20\b/g, " 20 sur 20 "],
      [/\b1\s*\/\s*2\b/g, " un demi "],
      [/\b1\s*\/\s*3\b/g, " un tiers "],
      [/\b2\s*\/\s*3\b/g, " deux tiers "],
      [/\b1\s*\/\s*4\b/g, " un quart "],
      [/\bdB\s*\/\s*100\s*m\b/gi, " décibels pour 100 mètres "],
      [/\bkm\s*\/\s*s\b/gi, " kilomètres par seconde "],
      [/\bm\s*\/\s*s\b/gi, " mètres par seconde "],
      [/\brad\s*\/\s*s\b/gi, " radians par seconde "],
      [/\bV\s*\/\s*div\b/gi, " volts par division "],
      [/\bms\s*\/\s*div\b/gi, " millisecondes par division "],
      [/\bHz\s*\/\s*div\b/gi, " hertz par division "],
      [/\b1\s*\/\s*T\b/g, " 1 divisé par T "],
      [/\b300\s*\/\s*f\b/gi, " 300 divisé par f "],
      [/\b142,5\s*\/\s*f\b/gi, " 142,5 divisé par f "],
      [/\b71,25\s*\/\s*f\b/gi, " 71,25 divisé par f "],
      [/\bf0\s*\/\s*Q\b/g, " f zéro divisé par Q "],
      [/\bZmax\s*\/\s*Zmin\b/gi, " Z max divisé par Z min "],
      [/\bL\s*\/\s*C\b/g, " L divisé par C "],
      [/\bL\s*\/\s*S\b/g, " L divisé par S "],
      [/\bU²\s*\/\s*R\b/g, " U au carré divisé par R "],
      [/\bU\s*\/\s*R\b/g, " U divisé par R "],
      [/\bR2\s*\/\s*R1\b/g, " R2 divisé par R1 "],
      [/\bN2\s*\/\s*N1\b/g, " N2 divisé par N1 "],
      [/\bP2\s*\/\s*P1\b/g, " P2 divisé par P1 "],
      [/\bPr\s*\/\s*Pi\b/g, " P réfléchie divisée par P incidente "],
      [/\b(\d+(?:,\d+)?)\s*\/\s*(\d+(?:,\d+)?)\b/g, " $1 sur $2 "],
      // Suffixes radioamateurs /P /M /MM /AM
      [/\s*\/MM\b/g, " mobile maritime "],
      [/\s*\/AM\b/g, " mobile aéronautique "],
      [/\s*\/P\b/g, " portable "],
      [/\s*\/M\b/g, " mobile "],
      // Indicatifs CEPT type DL/F4XYZ
      [/\b([A-Z0-9]{1,3})\s*\/\s*(F\d[A-Z]{2,3})\b/g, " $1, $2 "]
    ];
    slashPhrases.forEach(([re, rep]) => { t = t.replace(re, rep); });

    // 3. Remplacer TOUTE barre oblique restante par une simple pause naturelle (", " ou " ou ")
    t = t.replace(/\s*\/\s*/g, ", ");

    // 4. Rapports 1:1, 4:1, 10:1, 50:50
    t = t.replace(/\b(\d+(?:,\d+)?)\s*:\s*(\d+(?:,\d+)?)\b/g, " $1 pour $2 ");

    // 5. Unités, sigles radio et symboles mathématiques
    const replacements = [
      [/10⁻¹²/g, " 10 puissance moins 12 "],
      [/10⁻⁹/g, " 10 puissance moins 9 "],
      [/10⁻⁶/g, " 10 puissance moins 6 "],
      [/10⁻³/g, " 10 puissance moins 3 "],
      [/10³/g, " 10 puissance 3 "],
      [/10⁶/g, " 10 puissance 6 "],
      [/10⁹/g, " 10 puissance 9 "],
      [/λ/g, " lambda "],
      [/µH/g, " microhenrys "],
      [/mH/g, " millihenrys "],
      [/pF/g, " picofarads "],
      [/nF/g, " nanofarads "],
      [/µF/g, " microfarads "],
      [/MHz/g, " mégahertz "],
      [/kHz/g, " kilohertz "],
      [/GHz/g, " gigahertz "],
      [/\bHz\b/g, " hertz "],
      [/kΩ/g, " kilohms "],
      [/MΩ/g, " mégohms "],
      [/Ω/g, " ohms "],
      [/mA/g, " milliampères "],
      [/mW/g, " milliwatts "],
      [/\bdBi\b/g, " décibels isotropes "],
      [/\bdBd\b/g, " décibels dipôle "],
      [/\bdBm\b/g, " décibels milliwatts "],
      [/\bdB\b/g, " décibels "],
      [/\bUeff\b|\bVeff\b/g, " U efficace "],
      [/\bUmax\b/g, " U max "],
      [/\bUcc\b/g, " U crête à crête "],
      [/\bUmoy\b/g, " U moyenne "],
      [/\bXL\b/g, " X L "],
      [/\bXC\b/g, " X C "],
      [/\bVf\b/g, " facteur de vélocité "],
      [/\bZ0\b/g, " Z zéro "],
      [/\bf0\b/g, " f zéro "],
      [/\bANFR\b/g, " A N F R "],
      [/\bUIT\b/g, " U I T "],
      [/\bCEPT\b/g, " C E P T "],
      [/\bIARU\b/g, " I A R U "],
      [/\bBLU\b/g, " B L U "],
      [/\bSSB\b/g, " S S B "],
      [/\bCW\b/g, " C W "],
      [/\bROS\b/g, " R O S "],
      [/\bTOS\b/g, " T O S "],
      [/\bSWR\b/g, " S W R "],
      [/\bQSO\b/g, " Q S O "],
      [/\bQRM\b/g, " Q R M "],
      [/\bQRN\b/g, " Q R N "],
      [/\bQSB\b/g, " Q S B "],
      [/\bQSY\b/g, " Q S Y "],
      [/\bQRT\b/g, " Q R T "],
      [/\bQRV\b/g, " Q R V "],
      [/\bQTH\b/g, " Q T H "],
      [/\bQSL\b/g, " Q S L "],
      [/\bQRL\b/g, " Q R L "],
      [/\bQRP\b/g, " Q R P "],
      [/\bQRO\b/g, " Q R O "],
      [/\bVHF\b/g, " V H F "],
      [/\bUHF\b/g, " U H F "],
      [/\bSHF\b/g, " S H F "],
      [/\bHF\b/g, " H F "],
      [/\bCEM\b/g, " C E M "],
      [/\bAOP\b/g, " A O P "],
      [/\bPLL\b/g, " P L L "],
      [/\bDSP\b/g, " D S P "],
      [/\bSDR\b/g, " S D R "],
      [/\bCAN\b/g, " C A N "],
      [/\bCNA\b/g, " C N A "],
      [/\bBFO\b/g, " B F O "],
      [/\bCAG\b/g, " C A G "],
      [/\bFI\b/g, " fréquence intermédiaire "],
      [/\bMUF\b/g, " M U F "],
      [/\bLUF\b/g, " L U F "],
      [/\bFOT\b/g, " F O T "],
      [/\bLSB\b/g, " L S B "],
      [/\bUSB\b/g, " U S B "],
      [/\bTX\b/g, " émetteur "],
      [/\bRX\b/g, " récepteur "],
      [/\bCh\.\s*(\d+)/g, " Chapitre $1 "],
      [/\bex\.\s*/gi, " par exemple "],
      [/&/g, " et "],
      [/±/g, " plus ou moins "],
      [/≈|~/g, " environ "],
      [/≥/g, " supérieur ou égal à "],
      [/≤/g, " inférieur ou égal à "],
      [/≠/g, " différent de "],
      [/>/g, " supérieur à "],
      [/</g, " inférieur à "],
      [/→/g, ", donc "],
      [/↔/g, " et "],
      [/×/g, " multiplié par "],
      [/÷/g, " divisé par "],
      [/√/g, " racine carrée de "],
      [/²/g, " au carré "],
      [/=/g, " égale "],
      [/−(\d)/g, " moins $1"],
      [/\+(\d)/g, " plus $1"],
      [/[·•—–]/g, ", "],
      [/[«»"“”[\]{}|\\]/g, " "],
      [/\s*,\s*,+/g, ", "],
      [/\.\s*\.+/g, ". "],
      [/\s+/g, " "]
    ];
    replacements.forEach(([re, rep]) => { t = t.replace(re, rep); });

    // Ceinture et bretelles : aucune barre oblique ne peut subsister
    t = t.replace(/\//g, ", ");
    return t.trim();
  }

  function chunkText(text, maxLen = 220) {
    const cleaned = cleanForSpeech(text);
    if (!cleaned) return [];
    const sentences = cleaned.split(/(?<=[.!?])\s+/);
    const out = [];
    let buf = "";
    for (const s of sentences) {
      if ((buf + " " + s).trim().length <= maxLen) {
        buf = (buf + " " + s).trim();
      } else {
        if (buf) out.push(buf);
        if (s.length <= maxLen) {
          buf = s;
        } else {
          const parts = s.split(/,\s+/);
          let sub = "";
          for (const p of parts) {
            if ((sub + ", " + p).length <= maxLen) sub = sub ? sub + ", " + p : p;
            else { if (sub) out.push(sub); sub = p; }
          }
          buf = sub;
        }
      }
    }
    if (buf) out.push(buf);
    return out;
  }

  // ============================================================
  // CONSTRUCTEURS DE PLAYLISTS (TITRES & PARAGRAPHES SEULEMENT)
  // ============================================================
  function buildCourseSegments(course, recapOnly = false) {
    const segs = [];
    const track = `Ch. ${course.order} — ${course.title.split("(")[0].trim()}`;

    const pushChunks = (sectionTitle, rawText) => {
      chunkText(rawText).forEach(txt => segs.push({ trackTitle: track, sectionTitle, text: txt }));
    };

    pushChunks("Introduction", `Chapitre ${course.order}. ${course.title}. ${course.summary}`);

    if (!recapOnly) {
      // Lit uniquement les titres et paragraphes de chaque section (les tableaux & schémas SVG sont filtrés)
      (course.sections || []).forEach(sec => {
        const readableBody = extractReadableHtml(sec.body);
        if (readableBody) {
          pushChunks(sec.heading, `${sec.heading}. ${readableBody}`);
        }
      });
      if (course.example) {
        pushChunks("Exemple concret", `${course.example.title}. ${(course.example.steps || []).join(". ")}`);
      }
    }

    if (course.keyPoints && course.keyPoints.length) {
      pushChunks("Récapitulatif d'examen", `Récapitulatif essentiel pour l'examen. ${course.keyPoints.join(". ")}`);
    }
    if (course.mnemonics && course.mnemonics.length) {
      const mTxt = course.mnemonics.map(m => `${m.label}. ${m.trick}`).join(". ");
      pushChunks("Mémos techniques", `Moyens mnémotechniques. ${mTxt}`);
    }
    if (course.traps && course.traps.length) {
      pushChunks("Pièges ANFR", `Pièges classiques à éviter à l'examen. ${course.traps.join(". ")}`);
    }

    return segs;
  }

  function buildMemosPlaylist() {
    const segs = [];
    (window.RadioApp.COURSES || []).forEach(course => {
      const track = `Mémo Express · Ch. ${course.order}`;
      (course.mnemonics || []).forEach(m => {
        chunkText(`${m.label}. ${m.trick}`).forEach(txt => {
          segs.push({ trackTitle: track, sectionTitle: m.label, text: txt });
        });
      });
    });
    return segs;
  }

  // ============================================================
  // MOTEUR DE LECTURE
  // ============================================================
  function clearKeepAlive() {
    if (keepAliveTimer) {
      clearInterval(keepAliveTimer);
      keepAliveTimer = null;
    }
  }

  function speakCurrent() {
    if (!synth) return;
    clearKeepAlive();
    statusNotice = "";
    if (cursor < 0) cursor = 0;
    if (cursor >= queue.length) {
      isPlaying = false;
      isPaused = false;
      notify();
      return;
    }

    const token = ++speakToken;
    try { synth.cancel(); } catch {}

    const item = queue[cursor];
    const utt = new SpeechSynthesisUtterance(item.text);
    utt.lang = "fr-FR";
    utt.rate = rate;
    utt.pitch = pitch;
    const voice = voices.find(v => v.voiceURI === selectedVoiceUri);
    if (voice) utt.voice = voice;

    let startedAt = Date.now();
    utt.onstart = () => {
      startedAt = Date.now();
      consecutiveFastFails = 0;
    };

    utt.onend = () => {
      if (token !== speakToken) return;
      clearKeepAlive();
      const elapsed = Date.now() - startedAt;
      if (elapsed < 120 && item.text.length > 15) {
        consecutiveFastFails++;
        if (consecutiveFastFails >= 2) {
          isPlaying = false;
          isPaused = true;
          statusNotice = "Appuie sur ▶ Lire (ou vérifie le son de l'appareil)";
          notify();
          return;
        }
      } else {
        consecutiveFastFails = 0;
      }
      cursor++;
      if (cursor < queue.length && isPlaying) {
        speakCurrent();
      } else {
        cursor = Math.max(0, queue.length - 1);
        isPlaying = false;
        isPaused = false;
        notify();
      }
    };

    utt.onerror = (ev) => {
      if (token !== speakToken) return;
      clearKeepAlive();
      if (ev.error === "interrupted" || ev.error === "canceled") return;
      isPlaying = false;
      isPaused = true;
      statusNotice = "Synthèse vocale indisponible sur cet onglet — clique ▶ Lire";
      notify();
    };

    isPlaying = true;
    isPaused = false;
    updateMediaSession(item);
    notify();

    setTimeout(() => {
      if (token !== speakToken || !isPlaying || isPaused) return;
      startedAt = Date.now();
      try { synth.speak(utt); } catch {}
    }, 40);

    keepAliveTimer = setInterval(() => {
      if (synth.speaking && !synth.paused) {
        synth.pause();
        synth.resume();
      }
    }, 12000);
  }

  function updateMediaSession(item) {
    try {
      if ("mediaSession" in navigator && window.MediaMetadata) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: item.trackTitle || "QSO Prep Audio",
          artist: item.sectionTitle || "Formation Radioamateur HAREC",
          album: "QSO Prep — Licence ANFR"
        });
      }
    } catch {}
  }

  function startQueue(segments) {
    if (!synth) {
      alert("Ton navigateur ne supporte pas la synthèse vocale (Web Speech API). Essaie avec Chrome, Edge, Safari ou Firefox.");
      return false;
    }
    if (!segments || !segments.length) return false;
    if (!voices.length) loadVoices();
    queue = segments;
    cursor = 0;
    isPlaying = true;
    isPaused = false;
    speakCurrent();
    return true;
  }

  function playCourse(courseId, recapOnly = false) {
    const course = (window.RadioApp.COURSES || []).find(c => c.id === courseId);
    if (!course) return false;
    return startQueue(buildCourseSegments(course, recapOnly));
  }

  function playPlaylist(mode = "all") {
    let segs = [];
    if (mode === "memos") {
      segs = buildMemosPlaylist();
    } else {
      const list = (window.RadioApp.COURSES || []).filter(c => mode === "all" || c.category === mode);
      list.forEach(c => { segs = segs.concat(buildCourseSegments(c, mode === "recaps")); });
    }
    return startQueue(segs);
  }

  function speakSnippet(title, text) {
    const chunks = chunkText(text).map(t => ({ trackTitle: title, sectionTitle: "Lecture rapide", text: t }));
    return startQueue(chunks);
  }

  function applyPreset(presetKey) {
    const p = PRESETS[presetKey];
    if (!p) return;
    activePreset = presetKey;
    rate = p.rate;
    pitch = p.pitch;
    // Try to pick a matching French voice gender if available on the device
    if (voices.length > 1) {
      if (p.preferGender === "male") {
        const m = voices.find(v => /(henri|paul|thomas|remy|jean|gerard|fabrice|nicolas|antoine|claude)/i.test(v.name));
        if (m) selectedVoiceUri = m.voiceURI;
      } else if (p.preferGender === "female") {
        const f = voices.find(v => /(denise|eloise|vivienne|hortense|julie|am[eé]lie|audrey|aur[eé]lie|sylvie|charline|ariane|celine)/i.test(v.name));
        if (f) selectedVoiceUri = f.voiceURI;
      }
    }
    savePrefs();
    if (isPlaying && !isPaused) speakCurrent();
    else notify();
  }

  function testCurrentVoice() {
    if (!synth) return;
    try { synth.cancel(); } catch {}
    const utt = new SpeechSynthesisUtterance(
      "Bonjour futur radioamateur ! Bienvenue dans Q S O Prep pour réussir ton examen A N F R."
    );
    utt.lang = "fr-FR";
    utt.rate = rate;
    utt.pitch = pitch;
    const voice = voices.find(v => v.voiceURI === selectedVoiceUri);
    if (voice) utt.voice = voice;
    setTimeout(() => { try { synth.speak(utt); } catch {} }, 40);
  }

  function togglePause() {
    if (!synth || !queue.length) return;
    if (isPlaying && !isPaused) {
      isPaused = true;
      clearKeepAlive();
      try { synth.pause(); } catch {}
      notify();
    } else if (isPaused) {
      isPaused = false;
      if (synth.paused) {
        try { synth.resume(); } catch { speakCurrent(); }
        notify();
      } else {
        speakCurrent();
      }
    } else {
      if (cursor >= queue.length) cursor = 0;
      speakCurrent();
    }
  }

  function next() {
    if (!queue.length) return;
    cursor = Math.min(queue.length - 1, cursor + 1);
    speakCurrent();
  }

  function prev() {
    if (!queue.length) return;
    cursor = Math.max(0, cursor - 1);
    speakCurrent();
  }

  function cycleRate() {
    const rates = [0.85, 1.0, 1.15, 1.25, 1.5];
    const idx = rates.findIndex(r => Math.abs(r - rate) < 0.06);
    rate = rates[(idx + 1) % rates.length];
    savePrefs();
    if (isPlaying && !isPaused) speakCurrent();
    else notify();
  }

  function setVoice(uri) {
    selectedVoiceUri = uri;
    savePrefs();
    if (isPlaying && !isPaused) speakCurrent();
    else notify();
  }

  function stop() {
    speakToken++;
    clearKeepAlive();
    if (synth) { try { synth.cancel(); } catch {} }
    isPlaying = false;
    isPaused = false;
    voicePanelOpen = false;
    queue = [];
    cursor = 0;
    notify();
  }

  function getState() {
    const cur = queue[cursor] || null;
    return {
      supported: Boolean(synth),
      active: queue.length > 0,
      isPlaying,
      isPaused,
      rate,
      pitch,
      activePreset,
      cursor,
      total: queue.length,
      current: cur,
      voices,
      selectedVoiceUri
    };
  }

  // ============================================================
  // BARRE LECTEUR AUDIO FLOTTANTE + PANNEAU VOIX HD (MOBILE & PC)
  // ============================================================
  function renderPlayerBar() {
    let bar = document.getElementById("audio-player-bar");
    if (!queue.length) {
      if (bar) bar.remove();
      document.body.classList.remove("has-audio-bar");
      return;
    }

    if (!bar) {
      bar = document.createElement("div");
      bar.id = "audio-player-bar";
      bar.className = "audio-player-bar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Lecteur audio QSO Prep");
      document.body.appendChild(bar);
    }
    document.body.classList.add("has-audio-bar");

    const safeIdx = Math.min(Math.max(0, cursor), queue.length - 1);
    const cur = queue[safeIdx];
    const pct = queue.length ? Math.min(100, Math.round(((safeIdx + 1) / queue.length) * 100)) : 0;
    const rateLabel = `${String(Number(rate.toFixed(2))).replace(".", ",")}×`;
    const pitchLabel = pitch < 0.96 ? "Grave" : (pitch > 1.04 ? "Aigu" : "Normale");
    const hasNatural = voices.some(isNaturalVoice);

    bar.innerHTML = `
      ${voicePanelOpen ? `
        <div class="audio-voice-drawer" id="ap-voice-drawer">
          <div class="flex-between mb-12">
            <strong style="color:var(--text-strong);font-size:0.94rem">🎙️ Réglages de la voix (${voices.length} voix détectée${voices.length > 1 ? "s" : ""})</strong>
            <div class="flex-row">
              <button class="btn btn-sm" id="ap-test-voice">🔊 Tester</button>
              <button class="btn btn-sm" id="ap-close-drawer">Fermer</button>
            </div>
          </div>

          <div class="voice-preset-grid mb-12">
            ${Object.entries(PRESETS).map(([k, p]) => `
              <button class="btn btn-sm ${activePreset === k ? "btn-primary" : ""}" data-voice-preset="${k}" title="${p.desc}">
                ${p.label}
              </button>
            `).join("")}
          </div>

          <div class="grid-2" style="gap:10px;align-items:end">
            <div>
              <label class="field-label" for="ap-voice-full">Voix française disponible sur cet appareil</label>
              <select class="input" id="ap-voice-full" style="padding:7px 10px;font-size:0.86rem">
                ${voices.length
                  ? voices.map(v => `<option value="${v.voiceURI.replace(/"/g, "&quot;")}" ${v.voiceURI === selectedVoiceUri ? "selected" : ""}>${formatVoiceLabel(v)}</option>`).join("")
                  : `<option value="">Voix système par défaut (fr-FR)</option>`}
              </select>
            </div>
            <div class="grid-2" style="gap:10px">
              <div>
                <label class="field-label" for="ap-rate-slider">Vitesse : <span class="mono">${rateLabel}</span></label>
                <input type="range" id="ap-rate-slider" min="0.75" max="1.5" step="0.05" value="${rate}" style="width:100%" />
              </div>
              <div>
                <label class="field-label" for="ap-pitch-slider">Tonalité : <span class="mono">${pitchLabel}</span></label>
                <input type="range" id="ap-pitch-slider" min="0.75" max="1.25" step="0.05" value="${pitch}" style="width:100%" />
              </div>
            </div>
          </div>

          ${!hasNatural ? `
            <div class="voice-tip mt-12">
              💡 <strong>Astuce pour des voix ultra-naturelles façon YouTube / TomTom :</strong>
              ouvre ce site avec <strong>Microsoft Edge</strong> (PC ou smartphone) pour débloquer gratuitement les voix neuronales HD (<em>Denise, Henri, Eloise, Vivienne…</em>), ou active les voix « Améliorées » dans les paramètres de synthèse vocale de ton téléphone.
            </div>
          ` : `
            <div class="voice-tip mt-12">
              ✨ Voix naturelles HD (⭐) détectées sur ton navigateur — sélectionne-en une ci-dessus pour une écoute fluide façon podcast / GPS !
            </div>
          `}
        </div>
      ` : ""}

      <div class="audio-progress-line"><div class="audio-progress-fill" style="width:${pct}%"></div></div>
      <div class="audio-bar-inner">
        <div class="audio-bar-meta">
          <span class="audio-pulse ${isPlaying && !isPaused ? "playing" : ""}" aria-hidden="true">🎧</span>
          <div class="audio-bar-text">
            <div class="audio-bar-title">${cur ? cur.trackTitle : "Lecture audio"}</div>
            <div class="audio-bar-sub">${statusNotice ? statusNotice : `${cur ? cur.sectionTitle : ""} · ${safeIdx + 1}/${queue.length}`}</div>
          </div>
        </div>
        <div class="audio-bar-controls">
          <button class="btn btn-sm" id="ap-prev" title="Phrase précédente" ${safeIdx <= 0 ? "disabled" : ""}>⏮</button>
          <button class="btn btn-primary btn-sm" id="ap-toggle" title="Lecture / Pause">${isPlaying && !isPaused ? "⏸ Pause" : "▶ Lire"}</button>
          <button class="btn btn-sm" id="ap-next" title="Phrase suivante" ${safeIdx >= queue.length - 1 ? "disabled" : ""}>⏭</button>
          <button class="btn btn-sm mono" id="ap-rate" title="Changer la vitesse">${rateLabel}</button>
          <button class="btn btn-sm ${voicePanelOpen ? "btn-amber" : ""}" id="ap-voice-btn" title="Choisir la voix & le style (YouTube, TomTom…)">🎙️ Voix</button>
          <button class="btn btn-red btn-sm" id="ap-stop" title="Arrêter et fermer">✕</button>
        </div>
      </div>
    `;

    bar.querySelector("#ap-prev")?.addEventListener("click", prev);
    bar.querySelector("#ap-toggle")?.addEventListener("click", togglePause);
    bar.querySelector("#ap-next")?.addEventListener("click", next);
    bar.querySelector("#ap-rate")?.addEventListener("click", cycleRate);
    bar.querySelector("#ap-stop")?.addEventListener("click", stop);
    bar.querySelector("#ap-voice-btn")?.addEventListener("click", () => {
      if (!voices.length) loadVoices();
      voicePanelOpen = !voicePanelOpen;
      renderPlayerBar();
    });

    if (voicePanelOpen) {
      bar.querySelector("#ap-close-drawer")?.addEventListener("click", () => { voicePanelOpen = false; renderPlayerBar(); });
      bar.querySelector("#ap-test-voice")?.addEventListener("click", testCurrentVoice);
      bar.querySelectorAll("[data-voice-preset]").forEach(btn => {
        btn.addEventListener("click", () => applyPreset(btn.dataset.voicePreset));
      });
      bar.querySelector("#ap-voice-full")?.addEventListener("change", (e) => setVoice(e.target.value));
      bar.querySelector("#ap-rate-slider")?.addEventListener("change", (e) => {
        rate = Number(e.target.value);
        savePrefs();
        if (isPlaying && !isPaused) speakCurrent();
        else renderPlayerBar();
      });
      bar.querySelector("#ap-pitch-slider")?.addEventListener("change", (e) => {
        pitch = Number(e.target.value);
        savePrefs();
        if (isPlaying && !isPaused) speakCurrent();
        else renderPlayerBar();
      });
    }
  }

  window.RadioApp.AudioReader = {
    playCourse,
    playPlaylist,
    speakSnippet,
    togglePause,
    next,
    prev,
    cycleRate,
    setVoice,
    applyPreset,
    testCurrentVoice,
    cleanForSpeech,
    stop,
    getState,
    onChange: (fn) => { listeners.push(fn); }
  };
})();
