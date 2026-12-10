(function () {
  "use strict";

  window.RadioApp = window.RadioApp || {};

  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;

  let voices = [];
  let selectedVoiceUri = "";
  let rate = 1.0;

  let queue = []; // [{ trackTitle, sectionTitle, text }]
  let cursor = 0;
  let isPlaying = false;
  let isPaused = false;
  let speakToken = 0;
  let keepAliveTimer = null;
  let consecutiveFastFails = 0;
  let statusNotice = "";
  let listeners = [];

  function notify() {
    const snap = getState();
    listeners.forEach(fn => { try { fn(snap); } catch {} });
    renderPlayerBar();
  }

  function loadVoices() {
    if (!synth) return;
    const all = synth.getVoices() || [];
    const fr = all.filter(v => (v.lang || "").toLowerCase().startsWith("fr"));
    voices = fr.length ? fr : all;
    if (!selectedVoiceUri && voices.length) {
      // Prefer fr-FR natural/Google/Microsoft voices
      const preferred = voices.find(v => /fr[-_]fr/i.test(v.lang) && /(google|denise|henri|hortense|paul|julie|thomas|am[eé]lie|natural|online)/i.test(v.name))
        || voices.find(v => /fr[-_]fr/i.test(v.lang))
        || voices[0];
      selectedVoiceUri = preferred ? preferred.voiceURI : "";
    }
    notify();
  }

  if (synth) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== "undefined") {
      synth.onvoiceschanged = loadVoices;
    }
  }

  // ============================================================
  // NETTOYAGE INTELLIGENT DU TEXTE RADIOAMATEUR POUR VOIX FR
  // ============================================================
  function stripHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = String(html || "")
      .replace(/<\/(li|p|h1|h2|h3|tr|div)>/gi, ". ")
      .replace(/<br\s*\/?>/gi, ". ")
      .replace(/<\/td>/gi, ", ");
    return (div.textContent || div.innerText || "").replace(/\s+/g, " ").trim();
  }

  function cleanForSpeech(raw) {
    let t = stripHtml(raw);
    // Remove emojis & pictographs so TTS doesn't read "fusée", "ampoule", etc.
    t = t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ");
    // Replace technical symbols & units with spoken French
    const replacements = [
      [/λ\s*\/\s*2/g, " demi-longueur d'onde "],
      [/λ\s*\/\s*4/g, " quart de longueur d'onde "],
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
      [/\bVeff\b|\bUeff\b/g, " U efficace "],
      [/\bUmax\b/g, " U max "],
      [/\bUcc\b/g, " U crête à crête "],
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
      [/±/g, " plus ou moins "],
      [/≈/g, " environ "],
      [/≥/g, " supérieur ou égal à "],
      [/≤/g, " inférieur ou égal à "],
      [/≠/g, " différent de "],
      [/→/g, ", donc "],
      [/↔/g, " vers "],
      [/×/g, " multiplié par "],
      [/÷/g, " divisé par "],
      [/√/g, " racine carrée de "],
      [/²/g, " au carré "],
      [/·/g, ", "],
      [/\s+/g, " "]
    ];
    replacements.forEach(([re, rep]) => { t = t.replace(re, rep); });
    return t.trim();
  }

  // Split long text into ~220-char sentences so mobile/Chrome never drops speech mid-paragraph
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
          // Break long clause on commas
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
  // CONSTRUCTEURS DE PLAYLISTS (COURS, RÉCAP, MÉMOS, QCM)
  // ============================================================
  function buildCourseSegments(course, recapOnly = false) {
    const segs = [];
    const track = `Ch. ${course.order} — ${course.title.split("(")[0].trim()}`;

    const pushChunks = (sectionTitle, rawText) => {
      chunkText(rawText).forEach(txt => segs.push({ trackTitle: track, sectionTitle, text: txt }));
    };

    pushChunks("Introduction", `Chapitre ${course.order}. ${course.title}. ${course.summary}`);

    if (!recapOnly) {
      (course.sections || []).forEach(sec => {
        pushChunks(sec.heading, `${sec.heading}. ${sec.body}`);
      });
      if (course.example) {
        pushChunks("Cas concret", `${course.example.title}. ${(course.example.steps || []).join(". ")}`);
      }
    }

    if (course.keyPoints && course.keyPoints.length) {
      pushChunks("Récapitulatif d'examen", `Récapitulatif essentiel pour l'examen. ${course.keyPoints.join(". ")}`);
    }
    if (course.mnemonics && course.mnemonics.length) {
      const mTxt = course.mnemonics.map(m => `${m.label} : ${m.trick}`).join(". ");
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
  // CONTRÔLE DE LECTURE (PLAY / PAUSE / NEXT / PREV / SPEED)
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
        // Browser environment has no active TTS audio output: stop cascading instead of skipping to the end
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

    // Small 40ms delay after synth.cancel() avoids Chrome/Edge Windows immediate-cancel bug
    setTimeout(() => {
      if (token !== speakToken || !isPlaying || isPaused) return;
      startedAt = Date.now();
      try { synth.speak(utt); } catch {}
    }, 40);

    // Chrome desktop workaround: speechSynthesis sometimes stalls after 14s unless poked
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
      alert("Ton navigateur ne supporte pas la synthèse vocale (Web Speech API). Essaie avec Chrome, Safari, Edge ou Firefox.");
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

  function togglePause() {
    if (!synth || !queue.length) return;
    if (isPlaying && !isPaused) {
      isPaused = true;
      clearKeepAlive();
      try { synth.pause(); } catch {}
      // On mobile browsers where pause() is unreliable, cancel and resume from current chunk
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
    const rates = [0.85, 1.0, 1.25, 1.5];
    const idx = rates.indexOf(rate);
    rate = rates[(idx + 1) % rates.length];
    if (isPlaying && !isPaused) speakCurrent();
    else notify();
  }

  function setVoice(uri) {
    selectedVoiceUri = uri;
    if (isPlaying && !isPaused) speakCurrent();
    else notify();
  }

  function stop() {
    speakToken++;
    clearKeepAlive();
    if (synth) { try { synth.cancel(); } catch {} }
    isPlaying = false;
    isPaused = false;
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
      cursor,
      total: queue.length,
      current: cur,
      voices,
      selectedVoiceUri
    };
  }

  // ============================================================
  // BARRE LECTEUR AUDIO FLOTTANTE (PERSISTANTE EN BAS D'ÉCRAN)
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
    const rateLabel = rate === 1 ? "1×" : `${String(rate).replace(".", ",")}×`;

    bar.innerHTML = `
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
          ${voices.length > 1 ? `
            <select class="audio-voice-select" id="ap-voice" title="Choisir la voix française" aria-label="Voix">
              ${voices.map(v => `<option value="${v.voiceURI.replace(/"/g, "&quot;")}" ${v.voiceURI === selectedVoiceUri ? "selected" : ""}>${v.name.slice(0, 20)}</option>`).join("")}
            </select>
          ` : ""}
          <button class="btn btn-red btn-sm" id="ap-stop" title="Arrêter et fermer">✕</button>
        </div>
      </div>
    `;

    bar.querySelector("#ap-prev")?.addEventListener("click", prev);
    bar.querySelector("#ap-toggle")?.addEventListener("click", togglePause);
    bar.querySelector("#ap-next")?.addEventListener("click", next);
    bar.querySelector("#ap-rate")?.addEventListener("click", cycleRate);
    bar.querySelector("#ap-stop")?.addEventListener("click", stop);
    bar.querySelector("#ap-voice")?.addEventListener("change", (e) => setVoice(e.target.value));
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
    stop,
    getState,
    onChange: (fn) => { listeners.push(fn); }
  };
})();
