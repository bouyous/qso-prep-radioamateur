(function () {
  "use strict";

  window.RadioApp = window.RadioApp || {};

  const PREFS_KEY = "qso_prep_podcast_prefs_v2";
  const NEURAL_VOICES = {
    siwis:   { id: "siwis",   short: "🎙️ Siwis",   name: "🎙️ Siwis — Podcast / YouTube",        desc: "Voix féminine fluide, dynamique et naturelle",         accent: "btn-primary", label: "🎙️ Siwis · Podcast / YouTube (Féminine HD)" },
    tom:     { id: "tom",     short: "🚗 Tom",     name: "🚗 Tom — GPS / TomTom",               desc: "Voix masculine posée et articulée, idéale en trajet",  accent: "btn-amber",   label: "🚗 Tom · GPS / TomTom (Masculine HD)" },
    jessica: { id: "jessica", short: "📻 Jessica", name: "📻 Jessica — Radio / Studio",         desc: "Voix féminine douce et calme, studio UPMC HD",         accent: "btn-primary", label: "📻 Jessica · Radio / Studio (Féminine HD)" },
    pierre:  { id: "pierre",  short: "🎓 Pierre",  name: "🎓 Pierre — Prof / Conférence",       desc: "Voix masculine chaleureuse et pédagogique, studio HD", accent: "btn-amber",   label: "🎓 Pierre · Prof / Conférence (Masculine HD)" },
    henri:   { id: "henri",   short: "📖 Henri",   name: "📖 Henri — Livre Audio / Docu",       desc: "Voix masculine grave et posée, rythme documentaire",   accent: "btn-green",   label: "📖 Henri · Livre Audio / Docu (Masculine HD)" }
  };

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { voice: "siwis", rate: 1.0, volume: 1.0, muted: false };
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ voice: activeVoice, rate, volume, muted }));
    } catch {}
  }

  const prefs = loadPrefs();
  let activeVoice = NEURAL_VOICES[prefs.voice] ? prefs.voice : "siwis";
  let rate = Number(prefs.rate) || 1.0;
  let volume = Number.isFinite(Number(prefs.volume)) ? Math.max(0, Math.min(1, Number(prefs.volume))) : 1.0;
  let muted = Boolean(prefs.muted);

  function effectiveVolume() {
    return muted ? 0 : volume;
  }

  function volumeIcon(v) {
    if (v <= 0.001) return "🔇";
    if (v < 0.5) return "🔉";
    return "🔊";
  }

  // ============================================================
  // MOTEUR 1 : LECTEUR PODCAST MP3 (VOIX NEURONALES HD SIWIS & TOM)
  // ============================================================
  const audioEl = new Audio();
  audioEl.preload = "metadata";
  audioEl.preservesPitch = true;
  audioEl.volume = effectiveVolume();

  let mode = null; // "mp3" | "tts" | null
  let playlist = []; // [{ id, title, order }]
  let trackIdx = 0;
  let isSeeking = false;
  let voiceMenuOpen = false;

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function currentMp3Url(courseId, voiceId) {
    return `audio/${voiceId}/${courseId}.mp3?v=2`;
  }

  function updateMediaSessionMp3() {
    try {
      if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
      const tr = playlist[trackIdx];
      if (!tr) return;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: tr.title,
        artist: NEURAL_VOICES[activeVoice].label,
        album: "QSO Prep — Licence Radioamateur HAREC"
      });
      navigator.mediaSession.setActionHandler("play", () => audioEl.play().catch(() => {}));
      navigator.mediaSession.setActionHandler("pause", () => audioEl.pause());
      navigator.mediaSession.setActionHandler("previoustrack", () => prevTrack());
      navigator.mediaSession.setActionHandler("nexttrack", () => nextTrack());
      navigator.mediaSession.setActionHandler("seekbackward", () => seekBy(-15));
      navigator.mediaSession.setActionHandler("seekforward", () => seekBy(15));
    } catch {}
  }

  function loadAndPlayMp3(index, startAtSec = 0) {
    stopTtsOnly();
    mode = "mp3";
    trackIdx = Math.max(0, Math.min(playlist.length - 1, index));
    const tr = playlist[trackIdx];
    if (!tr) return;

    const url = currentMp3Url(tr.id, activeVoice);
    audioEl.src = url;
    audioEl.playbackRate = rate;
    audioEl.preservesPitch = true;
    audioEl.volume = effectiveVolume();

    const onMeta = () => {
      audioEl.removeEventListener("loadedmetadata", onMeta);
      if (startAtSec > 0 && Number.isFinite(audioEl.duration)) {
        audioEl.currentTime = Math.min(startAtSec, Math.max(0, audioEl.duration - 1));
      }
      renderBar();
    };
    audioEl.addEventListener("loadedmetadata", onMeta);

    audioEl.play().catch(() => {});
    updateMediaSessionMp3();
    renderBar();
  }

  audioEl.addEventListener("play", () => renderBar());
  audioEl.addEventListener("pause", () => renderBar());
  audioEl.addEventListener("timeupdate", () => {
    if (mode !== "mp3" || isSeeking) return;
    const bar = document.getElementById("audio-player-bar");
    if (!bar) return;
    const cur = audioEl.currentTime || 0;
    const dur = audioEl.duration || 0;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
    const fill = bar.querySelector("#ap-prog-fill");
    const range = bar.querySelector("#ap-seek");
    const tCur = bar.querySelector("#ap-t-cur");
    const tDur = bar.querySelector("#ap-t-dur");
    if (fill) fill.style.width = `${pct.toFixed(1)}%`;
    if (range && dur > 0) range.value = String(Math.round(pct * 10));
    if (tCur) tCur.textContent = fmtTime(cur);
    if (tDur) tDur.textContent = fmtTime(dur);
  });
  audioEl.addEventListener("ended", () => {
    if (mode !== "mp3") return;
    if (trackIdx + 1 < playlist.length) {
      loadAndPlayMp3(trackIdx + 1, 0);
    } else {
      renderBar();
    }
  });
  audioEl.addEventListener("error", () => {
    if (mode !== "mp3") return;
    // Graceful fallback to clean browser TTS if MP3 unreachable offline
    const tr = playlist[trackIdx];
    if (tr) {
      const course = (window.RadioApp.COURSES || []).find(c => c.id === tr.id);
      if (course) startTtsSegments(buildCourseTtsFallback(course, false));
    }
  });

  function switchVoice(vKey) {
    if (!NEURAL_VOICES[vKey]) return;
    const prevDur = mode === "mp3" && Number.isFinite(audioEl.duration) ? audioEl.duration : 0;
    const prevRatio = prevDur > 0 ? Math.min(0.99, (audioEl.currentTime || 0) / prevDur) : 0;
    activeVoice = vKey;
    savePrefs();
    if (mode === "mp3" && playlist[trackIdx]) {
      const tr = playlist[trackIdx];
      audioEl.pause();
      audioEl.src = currentMp3Url(tr.id, activeVoice);
      audioEl.playbackRate = rate;
      audioEl.preservesPitch = true;
      audioEl.volume = effectiveVolume();
      const resumeAt = () => {
        audioEl.removeEventListener("loadedmetadata", resumeAt);
        if (prevRatio > 0 && Number.isFinite(audioEl.duration)) {
          audioEl.currentTime = Math.min(prevRatio * audioEl.duration, Math.max(0, audioEl.duration - 1));
        }
        audioEl.play().catch(() => {});
        renderBar();
      };
      audioEl.addEventListener("loadedmetadata", resumeAt);
      audioEl.load();
      updateMediaSessionMp3();
    }
    renderBar();
  }

  function seekBy(deltaSec) {
    if (mode !== "mp3" || !Number.isFinite(audioEl.duration)) return;
    audioEl.currentTime = Math.max(0, Math.min(audioEl.duration, (audioEl.currentTime || 0) + deltaSec));
  }

  function prevTrack() {
    if (mode === "mp3") {
      if ((audioEl.currentTime || 0) > 4) {
        audioEl.currentTime = 0;
      } else if (trackIdx > 0) {
        loadAndPlayMp3(trackIdx - 1, 0);
      }
    } else if (mode === "tts") {
      ttsCursor = Math.max(0, ttsCursor - 1);
      speakTtsCurrent();
    }
  }

  function nextTrack() {
    if (mode === "mp3") {
      if (trackIdx + 1 < playlist.length) loadAndPlayMp3(trackIdx + 1, 0);
    } else if (mode === "tts") {
      ttsCursor = Math.min(ttsQueue.length - 1, ttsCursor + 1);
      speakTtsCurrent();
    }
  }

  function togglePlayPause() {
    if (mode === "mp3") {
      if (audioEl.paused) {
        if (audioEl.ended && trackIdx >= playlist.length - 1) audioEl.currentTime = 0;
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
      renderBar();
    } else if (mode === "tts") {
      toggleTtsPause();
    }
  }

  function cycleRate() {
    const rates = [0.85, 1.0, 1.15, 1.25, 1.5];
    const idx = rates.findIndex(r => Math.abs(r - rate) < 0.06);
    rate = rates[(idx + 1) % rates.length];
    savePrefs();
    if (mode === "mp3") {
      audioEl.playbackRate = rate;
      audioEl.preservesPitch = true;
      renderBar();
    } else if (mode === "tts" && ttsPlaying && !ttsPaused) {
      speakTtsCurrent();
    } else {
      renderBar();
    }
  }

  function applyVolumeUi() {
    const v = effectiveVolume();
    audioEl.volume = v;
    const bar = document.getElementById("audio-player-bar");
    if (!bar) return;
    const btn = bar.querySelector("#ap-mute");
    const slider = bar.querySelector("#ap-vol");
    const pct = bar.querySelector("#ap-vol-pct");
    if (btn) btn.textContent = volumeIcon(v);
    if (slider) slider.value = String(Math.round(v * 100));
    if (pct) pct.textContent = `${Math.round(v * 100)}%`;
  }

  function setVolume(val) {
    const clamped = Math.max(0, Math.min(1, Number(val)));
    if (clamped <= 0.001) {
      muted = true;
    } else {
      muted = false;
      volume = clamped;
    }
    savePrefs();
    applyVolumeUi();
  }

  function toggleMute() {
    if (muted || volume <= 0.001) {
      muted = false;
      if (volume <= 0.001) volume = 0.7;
    } else {
      muted = true;
    }
    savePrefs();
    applyVolumeUi();
  }

  function stopAll() {
    audioEl.pause();
    audioEl.removeAttribute("src");
    audioEl.load();
    stopTtsOnly();
    mode = null;
    playlist = [];
    trackIdx = 0;
    voiceMenuOpen = false;
    renderBar();
  }

  // ============================================================
  // MOTEUR 2 : SYNTHÈSE VOCALE PROPRE (QCM, FLASHCARDS, MÉMOS)
  // ============================================================
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  let ttsQueue = [];
  let ttsCursor = 0;
  let ttsPlaying = false;
  let ttsPaused = false;
  let ttsToken = 0;

  function cleanForSpeech(raw) {
    const div = document.createElement("div");
    div.innerHTML = String(raw || "");
    div.querySelectorAll("svg, table, .table-wrap, .diagram-box, figure, img, canvas").forEach(el => el.remove());
    let t = (div.textContent || "").replace(/\s+/g, " ").trim();
    t = t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{200D}\u{FE0F}]/gu, " ");
    const rules = [
      [/\bT\s*\/\s*R\b/gi, " T R "],
      [/\bI\s*\/\s*Q\b/g, " I et Q "],
      [/λ\s*\/\s*2/g, " demi-longueur d'onde "],
      [/λ\s*\/\s*4/g, " quart de longueur d'onde "],
      [/\b10\s*\/\s*20\b/g, " 10 sur 20 "],
      [/\bdB\s*\/\s*100\s*m\b/gi, " décibels pour 100 mètres "],
      [/\s*\/MM\b/g, " mobile maritime "],
      [/\s*\/AM\b/g, " mobile aéronautique "],
      [/\s*\/P\b/g, " portable "],
      [/\s*\/M\b/g, " mobile "],
      [/\s*\/\s*/g, ", "],
      [/\b(\d+(?:,\d+)?)\s*:\s*(\d+(?:,\d+)?)\b/g, " $1 pour $2 "],
      [/λ/g, " lambda "], [/µH/g, " microhenrys "], [/pF/g, " picofarads "],
      [/MHz/g, " mégahertz "], [/kHz/g, " kilohertz "], [/\bHz\b/g, " hertz "],
      [/kΩ/g, " kilohms "], [/MΩ/g, " mégohms "], [/Ω/g, " ohms "],
      [/\bdBi\b/g, " décibels isotropes "], [/\bdBd\b/g, " décibels dipôle "],
      [/\bdBm\b/g, " décibels milliwatts "], [/\bdB\b/g, " décibels "],
      [/\bANFR\b/g, " A N F R "], [/\bUIT\b/g, " U I T "], [/\bCEPT\b/g, " C E P T "],
      [/\bBLU\b/g, " B L U "], [/\bROS\b/g, " R O S "], [/\bCW\b/g, " C W "],
      [/±/g, " plus ou moins "], [/≈|~/g, " environ "], [/→/g, ", donc "],
      [/×/g, " multiplié par "], [/÷/g, " divisé par "], [/√/g, " racine carrée de "],
      [/²/g, " au carré "], [/=/g, " égale "], [/[·•—–]/g, ", "],
      [/[«»"“”[\]{}|\\]/g, " "], [/\s+/g, " "]
    ];
    rules.forEach(([re, rep]) => { t = t.replace(re, rep); });
    return t.replace(/\//g, ", ").trim();
  }

  function buildCourseTtsFallback(course, recapOnly) {
    const out = [];
    const tr = `Ch. ${course.order} — ${course.title.split("(")[0].trim()}`;
    out.push({ trackTitle: tr, sectionTitle: "Introduction", text: cleanForSpeech(`Chapitre ${course.order}. ${course.title}. ${course.summary}`) });
    if (!recapOnly) {
      (course.sections || []).forEach(sec => {
        const body = cleanForSpeech(sec.body);
        if (body) out.push({ trackTitle: tr, sectionTitle: sec.heading, text: cleanForSpeech(`${sec.heading}. ${body}`) });
      });
    }
    if (course.keyPoints?.length) {
      out.push({ trackTitle: tr, sectionTitle: "Récapitulatif d'examen", text: cleanForSpeech(`Récapitulatif pour l'examen. ${course.keyPoints.join(". ")}`) });
    }
    if (course.mnemonics?.length) {
      out.push({ trackTitle: tr, sectionTitle: "Mémos techniques", text: cleanForSpeech(course.mnemonics.map(m => `${m.label}. ${m.trick}`).join(". ")) });
    }
    return out;
  }

  function stopTtsOnly() {
    ttsToken++;
    if (synth) { try { synth.cancel(); } catch {} }
    ttsPlaying = false;
    ttsPaused = false;
    ttsQueue = [];
    ttsCursor = 0;
  }

  function speakTtsCurrent() {
    if (!synth || ttsCursor >= ttsQueue.length) {
      ttsPlaying = false;
      ttsPaused = false;
      renderBar();
      return;
    }
    const tok = ++ttsToken;
    try { synth.cancel(); } catch {}
    const item = ttsQueue[ttsCursor];
    const utt = new SpeechSynthesisUtterance(item.text);
    utt.lang = "fr-FR";
    utt.rate = rate;
    utt.volume = effectiveVolume();
    const allV = synth.getVoices() || [];
    const fr = allV.filter(v => (v.lang || "").toLowerCase().startsWith("fr"));
    if (fr.length) {
      const pref = activeVoice === "tom"
        ? (fr.find(v => /(henri|paul|thomas|remy|jean)/i.test(v.name)) || fr[0])
        : (fr.find(v => /(denise|eloise|google|hortense|julie|am[eé]lie)/i.test(v.name)) || fr[0]);
      utt.voice = pref;
    }
    let startedAt = Date.now();
    utt.onstart = () => { startedAt = Date.now(); };
    utt.onend = () => {
      if (tok !== ttsToken) return;
      if (Date.now() - startedAt < 120 && item.text.length > 20) {
        ttsPlaying = false; ttsPaused = true; renderBar(); return;
      }
      ttsCursor++;
      if (ttsCursor < ttsQueue.length && ttsPlaying) speakTtsCurrent();
      else { ttsCursor = Math.max(0, ttsQueue.length - 1); ttsPlaying = false; ttsPaused = false; renderBar(); }
    };
    utt.onerror = (ev) => {
      if (tok !== ttsToken || ev.error === "interrupted" || ev.error === "canceled") return;
      ttsPlaying = false; ttsPaused = true; renderBar();
    };
    ttsPlaying = true;
    ttsPaused = false;
    renderBar();
    setTimeout(() => { if (tok === ttsToken && ttsPlaying && !ttsPaused) { startedAt = Date.now(); try { synth.speak(utt); } catch {} } }, 40);
  }

  function startTtsSegments(segs) {
    audioEl.pause();
    if (!synth || !segs.length) return false;
    mode = "tts";
    ttsQueue = segs;
    ttsCursor = 0;
    speakTtsCurrent();
    return true;
  }

  function toggleTtsPause() {
    if (!synth || !ttsQueue.length) return;
    if (ttsPlaying && !ttsPaused) {
      ttsPaused = true;
      try { synth.pause(); } catch {}
      renderBar();
    } else {
      ttsPaused = false;
      if (synth.paused) { try { synth.resume(); } catch { speakTtsCurrent(); } renderBar(); }
      else speakTtsCurrent();
    }
  }

  // ============================================================
  // API PUBLIQUE (PLAY COURSE / PLAYLIST / SNIPPET)
  // ============================================================
  function playCourse(courseId, recapOnly = false) {
    const courses = window.RadioApp.COURSES || [];
    const idx = courses.findIndex(c => c.id === courseId);
    if (idx < 0) return false;
    if (recapOnly) {
      return startTtsSegments(buildCourseTtsFallback(courses[idx], true));
    }
    // Play full studio neural MP3 podcast starting from this chapter, chaining to next chapters!
    playlist = courses.map(c => ({ id: c.id, order: c.order, title: `Ch. ${c.order} — ${c.title.split("(")[0].trim()}` }));
    loadAndPlayMp3(idx, 0);
    return true;
  }

  function playPlaylist(kind = "all") {
    const courses = window.RadioApp.COURSES || [];
    if (kind === "memos") {
      const segs = [];
      courses.forEach(c => {
        (c.mnemonics || []).forEach(m => {
          segs.push({ trackTitle: `Mémo · Ch. ${c.order}`, sectionTitle: m.label, text: cleanForSpeech(`${m.label}. ${m.trick}`) });
        });
      });
      return startTtsSegments(segs);
    }
    const list = courses.filter(c => kind === "all" || c.category === kind);
    if (!list.length) return false;
    playlist = list.map(c => ({ id: c.id, order: c.order, title: `Ch. ${c.order} — ${c.title.split("(")[0].trim()}` }));
    loadAndPlayMp3(0, 0);
    return true;
  }

  function speakSnippet(title, text) {
    const clean = cleanForSpeech(text);
    if (!clean) return false;
    return startTtsSegments([{ trackTitle: title, sectionTitle: "Lecture rapide", text: clean }]);
  }

  // ============================================================
  // BARRE LECTEUR PODCAST FLOTTANTE (TIMELINE + VOIX HD SIWIS / TOM)
  // ============================================================
  function renderBar() {
    let bar = document.getElementById("audio-player-bar");
    if (!mode) {
      if (bar) bar.remove();
      document.body.classList.remove("has-audio-bar");
      return;
    }

    if (!bar) {
      bar = document.createElement("div");
      bar.id = "audio-player-bar";
      bar.className = "audio-player-bar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Lecteur Podcast QSO Prep");
      document.body.appendChild(bar);
    }
    document.body.classList.add("has-audio-bar");

    const rateLabel = `${String(Number(rate.toFixed(2))).replace(".", ",")}×`;
    const effVol = effectiveVolume();
    const volPct = Math.round(effVol * 100);
    const volControlHtml = `
      <div class="audio-vol-wrap" title="Volume de la voix (${volPct}%)">
        <button class="audio-vol-btn" id="ap-mute" type="button" aria-label="Couper ou réactiver le son">${volumeIcon(effVol)}</button>
        <input type="range" id="ap-vol" min="0" max="100" value="${volPct}" aria-label="Volume de la voix" />
        <span class="audio-vol-pct mono" id="ap-vol-pct">${volPct}%</span>
      </div>
    `;

    if (mode === "mp3") {
      const tr = playlist[trackIdx] || playlist[0];
      const cur = audioEl.currentTime || 0;
      const dur = audioEl.duration || 0;
      const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
      const playing = !audioEl.paused && !audioEl.ended;

      bar.innerHTML = `
        ${voiceMenuOpen ? `
          <div class="audio-voice-drawer">
            <div class="flex-between mb-12">
              <strong style="color:var(--text-strong);font-size:0.94rem">🎙️ Choisis ta voix neuronale HD (5 voix Podcast MP3)</strong>
              <button class="btn btn-sm" id="ap-close-drawer">Fermer</button>
            </div>
            <div class="grid-2" style="gap:8px">
              ${Object.values(NEURAL_VOICES).map(v => `
                <button class="btn ${activeVoice === v.id ? v.accent : ""}" style="justify-content:flex-start;padding:10px 12px" data-pick-voice="${v.id}">
                  <div style="text-align:left">
                    <div><strong>${v.name}</strong></div>
                    <div style="font-size:0.76rem;opacity:0.85">${v.desc}</div>
                  </div>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="audio-progress-line"><div class="audio-progress-fill" id="ap-prog-fill" style="width:${pct.toFixed(1)}%"></div></div>
        <div class="audio-bar-inner">
          <div class="audio-bar-meta">
            <span class="audio-pulse ${playing ? "playing" : ""}" aria-hidden="true">🎧</span>
            <div class="audio-bar-text">
              <div class="audio-bar-title">${tr ? tr.title : "Podcast HAREC"}</div>
              <div class="audio-bar-sub">
                ${NEURAL_VOICES[activeVoice].short} · Piste ${trackIdx + 1}/${playlist.length} ·
                <span class="mono" id="ap-t-cur">${fmtTime(cur)}</span> / <span class="mono" id="ap-t-dur">${fmtTime(dur)}</span>
              </div>
            </div>
          </div>

          <div class="audio-seek-wrap">
            <input type="range" id="ap-seek" min="0" max="1000" value="${Math.round(pct * 10)}" aria-label="Position dans le cours" />
          </div>

          <div class="audio-bar-controls">
            <button class="btn btn-sm" id="ap-prev" title="Chapitre précédent">⏮</button>
            <button class="btn btn-sm mono" id="ap-back15" title="Reculer de 15 s">−15s</button>
            <button class="btn btn-primary btn-sm" id="ap-toggle">${playing ? "⏸ Pause" : "▶ Lire"}</button>
            <button class="btn btn-sm mono" id="ap-fwd15" title="Avancer de 15 s">+15s</button>
            <button class="btn btn-sm" id="ap-next" title="Chapitre suivant" ${trackIdx >= playlist.length - 1 ? "disabled" : ""}>⏭</button>
            <button class="btn btn-sm mono" id="ap-rate" title="Vitesse de lecture">${rateLabel}</button>
            ${volControlHtml}
            <button class="btn btn-sm ${voiceMenuOpen ? "btn-amber" : ""}" id="ap-voice-btn" title="Choisir parmi les 5 voix neuronales HD">${NEURAL_VOICES[activeVoice].short} ▾</button>
            <button class="btn btn-red btn-sm" id="ap-stop" title="Fermer le lecteur">✕</button>
          </div>
        </div>
      `;

      bar.querySelector("#ap-prev")?.addEventListener("click", prevTrack);
      bar.querySelector("#ap-back15")?.addEventListener("click", () => seekBy(-15));
      bar.querySelector("#ap-toggle")?.addEventListener("click", togglePlayPause);
      bar.querySelector("#ap-fwd15")?.addEventListener("click", () => seekBy(15));
      bar.querySelector("#ap-next")?.addEventListener("click", nextTrack);
      bar.querySelector("#ap-rate")?.addEventListener("click", cycleRate);
      bar.querySelector("#ap-mute")?.addEventListener("click", toggleMute);
      bar.querySelector("#ap-vol")?.addEventListener("input", (e) => setVolume(Number(e.target.value) / 100));
      bar.querySelector("#ap-stop")?.addEventListener("click", stopAll);
      bar.querySelector("#ap-voice-btn")?.addEventListener("click", () => { voiceMenuOpen = !voiceMenuOpen; renderBar(); });
      bar.querySelector("#ap-close-drawer")?.addEventListener("click", () => { voiceMenuOpen = false; renderBar(); });
      bar.querySelectorAll("[data-pick-voice]").forEach(b => b.addEventListener("click", () => {
        voiceMenuOpen = false;
        switchVoice(b.dataset.pickVoice);
      }));

      const seekEl = bar.querySelector("#ap-seek");
      if (seekEl) {
        seekEl.addEventListener("input", () => {
          isSeeking = true;
          if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
            const targetSec = (Number(seekEl.value) / 1000) * audioEl.duration;
            const tCur = bar.querySelector("#ap-t-cur");
            const fill = bar.querySelector("#ap-prog-fill");
            if (tCur) tCur.textContent = fmtTime(targetSec);
            if (fill) fill.style.width = `${(Number(seekEl.value) / 10).toFixed(1)}%`;
          }
        });
        seekEl.addEventListener("change", () => {
          if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
            audioEl.currentTime = (Number(seekEl.value) / 1000) * audioEl.duration;
          }
          isSeeking = false;
        });
      }
      return;
    }

    // Mode TTS court (Mémos, QCM, Flashcards)
    const safeIdx = Math.min(Math.max(0, ttsCursor), Math.max(0, ttsQueue.length - 1));
    const item = ttsQueue[safeIdx];
    const pct = ttsQueue.length ? Math.min(100, Math.round(((safeIdx + 1) / ttsQueue.length) * 100)) : 0;

    bar.innerHTML = `
      <div class="audio-progress-line"><div class="audio-progress-fill" style="width:${pct}%"></div></div>
      <div class="audio-bar-inner">
        <div class="audio-bar-meta">
          <span class="audio-pulse ${ttsPlaying && !ttsPaused ? "playing" : ""}" aria-hidden="true">🔊</span>
          <div class="audio-bar-text">
            <div class="audio-bar-title">${item ? item.trackTitle : "Lecture rapide"}</div>
            <div class="audio-bar-sub">${item ? item.sectionTitle : ""} · ${safeIdx + 1}/${ttsQueue.length}</div>
          </div>
        </div>
        <div class="audio-bar-controls">
          <button class="btn btn-sm" id="ap-prev" ${safeIdx <= 0 ? "disabled" : ""}>⏮</button>
          <button class="btn btn-primary btn-sm" id="ap-toggle">${ttsPlaying && !ttsPaused ? "⏸ Pause" : "▶ Lire"}</button>
          <button class="btn btn-sm" id="ap-next" ${safeIdx >= ttsQueue.length - 1 ? "disabled" : ""}>⏭</button>
          <button class="btn btn-sm mono" id="ap-rate">${rateLabel}</button>
          ${volControlHtml}
          <button class="btn btn-red btn-sm" id="ap-stop">✕</button>
        </div>
      </div>
    `;
    bar.querySelector("#ap-prev")?.addEventListener("click", prevTrack);
    bar.querySelector("#ap-toggle")?.addEventListener("click", togglePlayPause);
    bar.querySelector("#ap-next")?.addEventListener("click", nextTrack);
    bar.querySelector("#ap-rate")?.addEventListener("click", cycleRate);
    bar.querySelector("#ap-mute")?.addEventListener("click", toggleMute);
    bar.querySelector("#ap-vol")?.addEventListener("input", (e) => setVolume(Number(e.target.value) / 100));
    bar.querySelector("#ap-stop")?.addEventListener("click", stopAll);
  }

  window.RadioApp.AudioReader = {
    playCourse,
    playPlaylist,
    speakSnippet,
    switchVoice,
    togglePause: togglePlayPause,
    next: nextTrack,
    prev: prevTrack,
    seekBy,
    cycleRate,
    setVolume,
    toggleMute,
    cleanForSpeech,
    stop: stopAll
  };
})();
