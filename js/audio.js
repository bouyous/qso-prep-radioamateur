(function () {
  "use strict";

  window.RadioApp = window.RadioApp || {};

  const PREFS_KEY = "qso_prep_podcast_prefs_v3";
  const NEURAL_VOICES = {
    vivienne: {
      id: "vivienne",
      short: "🎙️ Vivienne",
      name: "🎙️ Vivienne — Podcast Studio",
      desc: "Voix féminine chaleureuse, fluide et naturelle (HD)",
      accent: "btn-primary",
      label: "🎙️ Vivienne · Podcast Studio (Féminine HD)"
    },
    henri: {
      id: "henri",
      short: "📻 Henri",
      name: "📻 Henri — Radio & Documentaire",
      desc: "Voix masculine posée et claire, idéale en voiture ou en trajet",
      accent: "btn-amber",
      label: "📻 Henri · Radio & Documentaire (Masculine HD)"
    },
    remy: {
      id: "remy",
      short: "🎓 Rémy",
      name: "🎓 Rémy — Prof & Conférence",
      desc: "Voix masculine dynamique et pédagogique (HD)",
      accent: "btn-green",
      label: "🎓 Rémy · Prof & Conférence (Masculine HD)"
    }
  };

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { voice: "vivienne", rate: 1.0, volume: 1.0, muted: false };
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ voice: activeVoice, rate, volume, muted }));
    } catch {}
  }

  const prefs = loadPrefs();
  let activeVoice = NEURAL_VOICES[prefs.voice] ? prefs.voice : "vivienne";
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
  // LECTEUR PODCAST MP3 100 % STUDIO (SANS SYNTHÈSE VOCALE DE PAGE)
  // ============================================================
  const audioEl = new Audio();
  audioEl.preload = "metadata";
  audioEl.preservesPitch = true;
  audioEl.volume = effectiveVolume();

  let active = false;
  let playlist = []; // [{ id, title, order }]
  let trackIdx = 0;
  let isSeeking = false;
  let voiceMenuOpen = false;
  let manifestData = null;

  // Charge optionnellement audio/manifest.json pour les durées exactes
  try {
    fetch("audio/manifest.json?v=4")
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (data) {
          manifestData = data;
          notifyStateChange();
        }
      })
      .catch(() => {});
  } catch {}

  function notifyStateChange() {
    try {
      window.dispatchEvent(new CustomEvent("qso-audio-change"));
    } catch {}
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function currentMp3Url(courseId, voiceId) {
    return `audio/${voiceId}/${courseId}.mp3?v=4`;
  }

  function getTrackDuration(courseId) {
    const tr = manifestData?.tracks?.[courseId]?.[activeVoice];
    return tr && Number.isFinite(tr.duration) ? tr.duration : null;
  }

  function updateMediaSession() {
    try {
      if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
      const tr = playlist[trackIdx];
      if (!tr) return;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: tr.title,
        artist: NEURAL_VOICES[activeVoice].label,
        album: "QSO Prep — Cours Audio HAREC"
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
    active = true;
    trackIdx = Math.max(0, Math.min(playlist.length - 1, index));
    const tr = playlist[trackIdx];
    if (!tr) return;

    audioEl.src = currentMp3Url(tr.id, activeVoice);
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
    updateMediaSession();
    renderBar();
    notifyStateChange();
  }

  audioEl.addEventListener("play", () => { renderBar(); notifyStateChange(); });
  audioEl.addEventListener("pause", () => { renderBar(); notifyStateChange(); });
  audioEl.addEventListener("timeupdate", () => {
    if (!active || isSeeking) return;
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
    if (!active) return;
    const finished = playlist[trackIdx];
    if (finished) {
      try {
        window.dispatchEvent(new CustomEvent("qso-audio-ended", { detail: { courseId: finished.id } }));
      } catch {}
    }
    if (trackIdx + 1 < playlist.length) {
      loadAndPlayMp3(trackIdx + 1, 0);
    } else {
      renderBar();
      notifyStateChange();
    }
  });

  function switchVoice(vKey) {
    if (!NEURAL_VOICES[vKey]) return;
    const prevDur = active && Number.isFinite(audioEl.duration) ? audioEl.duration : 0;
    const prevRatio = prevDur > 0 ? Math.min(0.99, (audioEl.currentTime || 0) / prevDur) : 0;
    const wasPlaying = active && !audioEl.paused && !audioEl.ended;
    activeVoice = vKey;
    savePrefs();
    if (active && playlist[trackIdx]) {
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
        if (wasPlaying) audioEl.play().catch(() => {});
        renderBar();
      };
      audioEl.addEventListener("loadedmetadata", resumeAt);
      audioEl.load();
      updateMediaSession();
    }
    renderBar();
    notifyStateChange();
  }

  function seekBy(deltaSec) {
    if (!active || !Number.isFinite(audioEl.duration)) return;
    audioEl.currentTime = Math.max(0, Math.min(audioEl.duration, (audioEl.currentTime || 0) + deltaSec));
  }

  function prevTrack() {
    if (!active) return;
    if ((audioEl.currentTime || 0) > 4) {
      audioEl.currentTime = 0;
    } else if (trackIdx > 0) {
      loadAndPlayMp3(trackIdx - 1, 0);
    }
  }

  function nextTrack() {
    if (!active) return;
    if (trackIdx + 1 < playlist.length) loadAndPlayMp3(trackIdx + 1, 0);
  }

  function togglePlayPause() {
    if (!active) return;
    if (audioEl.paused) {
      if (audioEl.ended && trackIdx >= playlist.length - 1) audioEl.currentTime = 0;
      audioEl.play().catch(() => {});
    } else {
      audioEl.pause();
    }
    renderBar();
    notifyStateChange();
  }

  function cycleRate() {
    const rates = [0.85, 1.0, 1.15, 1.25, 1.5];
    const idx = rates.findIndex(r => Math.abs(r - rate) < 0.06);
    rate = rates[(idx + 1) % rates.length];
    savePrefs();
    if (active) {
      audioEl.playbackRate = rate;
      audioEl.preservesPitch = true;
    }
    renderBar();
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
    active = false;
    playlist = [];
    trackIdx = 0;
    voiceMenuOpen = false;
    renderBar();
    notifyStateChange();
  }

  // ============================================================
  // API PUBLIQUE
  // ============================================================
  function playCourse(courseId) {
    const courses = window.RadioApp.COURSES || [];
    const idx = courses.findIndex(c => c.id === courseId);
    if (idx < 0) return false;
    // Si le même épisode est déjà chargé, bascule simplement Lecture/Pause
    if (active && playlist[trackIdx]?.id === courseId) {
      togglePlayPause();
      return true;
    }
    playlist = courses.map(c => ({
      id: c.id,
      order: c.order,
      title: `Ép. ${c.order} — ${c.title.split("(")[0].trim()}`
    }));
    loadAndPlayMp3(idx, 0);
    return true;
  }

  function playPlaylist(kind = "all") {
    const courses = window.RadioApp.COURSES || [];
    const list = courses.filter(c => kind === "all" || c.category === kind);
    if (!list.length) return false;
    playlist = list.map(c => ({
      id: c.id,
      order: c.order,
      title: `Ép. ${c.order} — ${c.title.split("(")[0].trim()}`
    }));
    loadAndPlayMp3(0, 0);
    return true;
  }

  function getState() {
    const tr = active ? playlist[trackIdx] : null;
    return {
      active,
      playing: active && !audioEl.paused && !audioEl.ended,
      currentCourseId: tr ? tr.id : null,
      activeVoice,
      rate
    };
  }

  // ============================================================
  // BARRE LECTEUR PODCAST FLOTTANTE
  // ============================================================
  function renderBar() {
    let bar = document.getElementById("audio-player-bar");
    if (!active) {
      if (bar) bar.remove();
      document.body.classList.remove("has-audio-bar");
      return;
    }

    if (!bar) {
      bar = document.createElement("div");
      bar.id = "audio-player-bar";
      bar.className = "audio-player-bar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Lecteur Cours Audio QSO Prep");
      document.body.appendChild(bar);
    }
    document.body.classList.add("has-audio-bar");

    const rateLabel = `${String(Number(rate.toFixed(2))).replace(".", ",")}×`;
    const effVol = effectiveVolume();
    const volPct = Math.round(effVol * 100);
    const tr = playlist[trackIdx] || playlist[0];
    const cur = audioEl.currentTime || 0;
    const dur = audioEl.duration || 0;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
    const playing = !audioEl.paused && !audioEl.ended;

    bar.innerHTML = `
      ${voiceMenuOpen ? `
        <div class="audio-voice-drawer">
          <div class="flex-between mb-12">
            <strong style="color:var(--text-strong);font-size:0.94rem">🎙️ Choisis ta voix Podcast HD</strong>
            <button class="btn btn-sm" id="ap-close-drawer">Fermer</button>
          </div>
          <div class="grid-3" style="gap:8px">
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
            <div class="audio-bar-title">${tr ? tr.title : "Cours Audio HAREC"}</div>
            <div class="audio-bar-sub">
              ${NEURAL_VOICES[activeVoice].short} · Piste ${trackIdx + 1}/${playlist.length} ·
              <span class="mono" id="ap-t-cur">${fmtTime(cur)}</span> / <span class="mono" id="ap-t-dur">${fmtTime(dur)}</span>
            </div>
          </div>
        </div>

        <div class="audio-seek-wrap">
          <input type="range" id="ap-seek" min="0" max="1000" value="${Math.round(pct * 10)}" aria-label="Position dans l'épisode" />
        </div>

        <div class="audio-bar-controls">
          <button class="btn btn-sm" id="ap-prev" title="Épisode précédent">⏮</button>
          <button class="btn btn-sm mono" id="ap-back15" title="Reculer de 15 s">−15s</button>
          <button class="btn btn-primary btn-sm" id="ap-toggle">${playing ? "⏸ Pause" : "▶ Lire"}</button>
          <button class="btn btn-sm mono" id="ap-fwd15" title="Avancer de 15 s">+15s</button>
          <button class="btn btn-sm" id="ap-next" title="Épisode suivant" ${trackIdx >= playlist.length - 1 ? "disabled" : ""}>⏭</button>
          <button class="btn btn-sm mono" id="ap-rate" title="Vitesse de lecture">${rateLabel}</button>
          <div class="audio-vol-wrap" title="Volume (${volPct}%)">
            <button class="audio-vol-btn" id="ap-mute" type="button" aria-label="Couper ou réactiver le son">${volumeIcon(effVol)}</button>
            <input type="range" id="ap-vol" min="0" max="100" value="${volPct}" aria-label="Volume" />
            <span class="audio-vol-pct mono" id="ap-vol-pct">${volPct}%</span>
          </div>
          <button class="btn btn-sm ${voiceMenuOpen ? "btn-amber" : ""}" id="ap-voice-btn" title="Changer la voix HD">${NEURAL_VOICES[activeVoice].short} ▾</button>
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
  }

  window.RadioApp.AudioReader = {
    VOICES: NEURAL_VOICES,
    playCourse,
    playPlaylist,
    switchVoice,
    togglePause: togglePlayPause,
    next: nextTrack,
    prev: prevTrack,
    seekBy,
    cycleRate,
    setVolume,
    toggleMute,
    getState,
    getTrackDuration,
    fmtTime,
    stop: stopAll
  };
})();
