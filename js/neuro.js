(function () {
  "use strict";

  window.RadioApp = window.RadioApp || {};

  const DAY_MS = 86400000;
  const SOUND_PREF_KEY = "qso_prep_sound_fx_v1";

  // ============================================================
  // 1. RANGS OPÉRATEUR RADIO & BADGES (PROGRESSION INTRINSÈQUE)
  // ============================================================
  const RANKS = [
    { level: 1, minXp: 0,    code: "SWL",   title: "Écouteur SWL",        icon: "🎧", color: "#94a3b8" },
    { level: 2, minXp: 150,  code: "QRP",   title: "Apprenti Ondes",      icon: "📻", color: "#06b6d4" },
    { level: 3, minXp: 400,  code: "QSO",   title: "Opérateur en Herbe",  icon: "📡", color: "#38bdf8" },
    { level: 4, minXp: 800,  code: "HF",    title: "Technicien HF/VHF",   icon: "⚡", color: "#f59e0b" },
    { level: 5, minXp: 1400, code: "DX",    title: "Chasseur de DX",      icon: "🌍", color: "#a78bfa" },
    { level: 6, minXp: 2200, code: "HAREC", title: "Candidat HAREC Prêt", icon: "🎓", color: "#10b981" },
    { level: 7, minXp: 3500, code: "F4",    title: "Indicatif F4 Maîtrisé", icon: "🏆", color: "#fbbf24" }
  ];

  const BADGES = [
    { id: "first_qso",     icon: "📡", name: "Premier QSO",        desc: "Répondre à 10 questions QCM" },
    { id: "combo_5",       icon: "🔥", name: "Porteuse Stable",    desc: "Enchaîner 5 bonnes réponses d'affilée" },
    { id: "combo_10",      icon: "⚡", name: "Signal 59+",         desc: "Enchaîner 10 bonnes réponses d'affilée" },
    { id: "daily_goal",    icon: "🎯", name: "Rythme Neuronal",    desc: "Atteindre l'objectif quotidien (15 actions)" },
    { id: "streak_3",      icon: "🗓️", name: "Consolidation 3j",   desc: "Réviser 3 jours consécutifs" },
    { id: "streak_7",      icon: "🧠", name: "Mémoire Long Terme", desc: "Réviser 7 jours consécutifs" },
    { id: "course_half",   icon: "📘", name: "Mi-Parcours HAREC",  desc: "Valider 6 chapitres de cours" },
    { id: "course_all",    icon: "🎓", name: "Programme Complet",  desc: "Valider les 12 chapitres HAREC" },
    { id: "exam_pass",     icon: "🏅", name: "Admis ANFR",         desc: "Réussir un examen blanc (≥ 10/20)" },
    { id: "srs_master",    icon: "💎", name: "Ancrage Profond",    desc: "Ancrer 25 notions en répétition espacée" }
  ];

  const NEURO_TIPS = [
    { pillar: "Répétition espacée (Ebbinghaus)", text: "Réviser juste avant d'oublier multiplie par 3 la durée de rétention en mémoire à long terme." },
    { pillar: "Effet Test (Roediger & Karpicke)", text: "Se tester activement ancre 2× mieux qu'une relecture passive : chaque QCM renforce vos synapses." },
    { pillar: "Entrelacement (Bjork)", text: "Mélanger Réglementation, Technique et Calculs dans une même session force le cerveau à discriminer les concepts." },
    { pillar: "Hypercorrection (Métacognition)", text: "Se tromper sur une réponse dont on était sûr crée un fort signal de correction qui grave la vraie règle durablement." },
    { pillar: "Double Codage (Paivio)", text: "Associer un schéma interactif ou un son Morse à une formule crée deux chemins d'accès indépendants en mémoire." },
    { pillar: "Consolidation nocturne (Dehaene)", text: "Des sessions courtes de 5 à 15 min chaque jour valent mieux qu'un marathon : votre cerveau consolide pendant le sommeil." }
  ];

  function getRank(xp) {
    const val = Math.max(0, Number(xp) || 0);
    let current = RANKS[0];
    let next = RANKS[1] || null;
    for (let i = 0; i < RANKS.length; i++) {
      if (val >= RANKS[i].minXp) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pct = next
      ? Math.min(100, Math.round(((val - current.minXp) / (next.minXp - current.minXp)) * 100))
      : 100;
    return { current, next, xp: val, pct };
  }

  function getDailyTip() {
    const dayNum = Math.floor(Date.now() / DAY_MS);
    return NEURO_TIPS[dayNum % NEURO_TIPS.length];
  }

  // ============================================================
  // 2. MOTEUR SM-2 ADAPTATIF (RÉPÉTITION ESPACÉE QCM & FLASHCARDS)
  // ============================================================
  // quality: 1 = À revoir (échec), 2 = Difficile, 3 = Bien, 4 = Facile
  function computeSm2(prev, quality, nowMs = Date.now()) {
    const q = Math.max(1, Math.min(4, Number(quality) || 3));
    let ease = prev && Number.isFinite(prev.ease) ? prev.ease : 2.5;
    let reps = prev && Number.isFinite(prev.reps) ? prev.reps : 0;
    let interval = prev && Number.isFinite(prev.interval) ? prev.interval : 0;

    if (q === 1) {
      reps = 0;
      interval = 0; // à revoir aujourd'hui (~10 min)
      ease = Math.max(1.3, +(ease - 0.25).toFixed(2));
    } else {
      if (reps === 0) {
        interval = q === 2 ? 1 : (q === 3 ? 2 : 4);
      } else if (reps === 1) {
        interval = q === 2 ? 3 : (q === 3 ? 6 : 10);
      } else {
        const mult = q === 2 ? 1.2 : (q === 4 ? ease * 1.3 : ease);
        interval = Math.max(interval + 1, Math.round(interval * mult));
      }
      reps += 1;
      const delta = q === 2 ? -0.14 : (q === 4 ? 0.15 : 0.02);
      ease = Math.max(1.3, Math.min(3.0, +(ease + delta).toFixed(2)));
    }

    const due = interval === 0
      ? nowMs + 10 * 60 * 1000
      : nowMs + interval * DAY_MS;

    return { ease, reps, interval, due, lastReview: nowMs };
  }

  function formatInterval(days) {
    if (days <= 0) return "< 10 min";
    if (days === 1) return "1 jour";
    if (days < 30) return `${days} jours`;
    const months = Math.round(days / 30);
    return months === 1 ? "1 mois" : `${months} mois`;
  }

  function previewIntervals(prev) {
    return {
      1: formatInterval(computeSm2(prev, 1).interval),
      2: formatInterval(computeSm2(prev, 2).interval),
      3: formatInterval(computeSm2(prev, 3).interval),
      4: formatInterval(computeSm2(prev, 4).interval)
    };
  }

  function recordSrs(state, itemId, quality) {
    if (!state.srs || typeof state.srs !== "object") state.srs = {};
    const prev = state.srs[itemId];
    state.srs[itemId] = computeSm2(prev, quality, Date.now());
    return state.srs[itemId];
  }

  // Estime la rétention actuelle (0..100%) selon la courbe d'Ebbinghaus R = e^(-t/S)
  function getItemRetention(state, itemId, nowMs = Date.now()) {
    const entry = state.srs && state.srs[itemId];
    if (entry && entry.lastReview) {
      if (entry.reps === 0) return 22;
      const elapsedDays = Math.max(0, (nowMs - entry.lastReview) / DAY_MS);
      const stability = Math.max(1, entry.interval * 1.45);
      const r = Math.exp(-elapsedDays / stability);
      return Math.max(15, Math.min(100, Math.round(r * 100)));
    }
    // Fallback sur l'historique QCM existant (rétrocompatibilité totale)
    const ans = state.answeredQuestions && state.answeredQuestions[itemId];
    if (ans) return ans.correct ? 78 : 25;
    return 0; // jamais vu
  }

  function isItemDue(state, itemId, nowMs = Date.now()) {
    const entry = state.srs && state.srs[itemId];
    if (entry && entry.due) return entry.due <= nowMs;
    const ans = state.answeredQuestions && state.answeredQuestions[itemId];
    if (ans && !ans.correct) return true;
    return false;
  }

  function getDueQuestions(state, questions) {
    const now = Date.now();
    return questions
      .filter(q => isItemDue(state, q.id, now))
      .sort((a, b) => {
        const da = (state.srs && state.srs[a.id]?.due) || 0;
        const db = (state.srs && state.srs[b.id]?.due) || 0;
        return da - db;
      });
  }

  function getDueFlashcards(state, cards) {
    const now = Date.now();
    return cards.filter(c => {
      const entry = state.srs && state.srs["FC:" + c.id];
      if (entry && entry.due) return entry.due <= now;
      return state.flashcardStatus[c.id] === "again";
    });
  }

  function getChapterMetrics(state, courses, questions) {
    const now = Date.now();
    return courses.map(c => {
      const qs = questions.filter(q => q.courseId === c.id);
      const total = qs.length;
      let seen = 0;
      let sumRet = 0;
      let dueCount = 0;
      qs.forEach(q => {
        const ret = getItemRetention(state, q.id, now);
        if (ret > 0) {
          seen++;
          sumRet += ret;
        }
        if (isItemDue(state, q.id, now)) dueCount++;
      });
      const avgRetention = total > 0 ? Math.round(sumRet / total) : 0;
      const completed = state.completedCourses.includes(c.id);
      let status = "unseen";
      if (seen === 0 && !completed) status = "unseen";
      else if (avgRetention >= 75) status = "strong";
      else if (avgRetention >= 45 || completed) status = "learning";
      else status = "weak";

      return {
        course: c,
        total,
        seen,
        dueCount,
        avgRetention,
        completed,
        status
      };
    });
  }

  // ============================================================
  // 3. GÉNÉRATEUR DE SESSION NEURO QUOTIDIENNE (ENTRELACEMENT 5 MIN)
  // ============================================================
  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildDailyNeuroSession(state, questions, courses, generateCalcFn) {
    const picked = [];
    const usedIds = new Set();
    const pushUnique = (q, tag) => {
      if (!q || usedIds.has(q.id)) return false;
      usedIds.add(q.id);
      picked.push(Object.assign({}, q, { _neuroTag: tag }));
      return true;
    };

    // 1. Jusqu'à 4 révisions SRS dues (courbe d'oubli prioritaire)
    const due = getDueQuestions(state, questions);
    due.slice(0, 4).forEach(q => pushUnique(q, "🔁 Rappel espacé"));

    // 2. Jusqu'à 3 questions des chapitres les plus faibles (entrelacement ciblé)
    const metrics = getChapterMetrics(state, courses, questions)
      .sort((a, b) => a.avgRetention - b.avgRetention);
    for (const m of metrics) {
      if (picked.length >= 7) break;
      const pool = shuffleArr(questions.filter(q => q.courseId === m.course.id && !usedIds.has(q.id)));
      if (pool[0]) pushUnique(pool[0], `🎯 Renforcement Ch.${m.course.order}`);
    }

    // 3. 2 découvertes (questions jamais vues, en alternant Régl. et Tech.)
    const unseenReg = shuffleArr(questions.filter(q => q.category === "reglementation" && !state.answeredQuestions[q.id] && !usedIds.has(q.id)));
    const unseenTech = shuffleArr(questions.filter(q => q.category === "technique" && !state.answeredQuestions[q.id] && !usedIds.has(q.id)));
    if (unseenReg[0] && picked.length < 9) pushUnique(unseenReg[0], "✨ Nouvelle notion");
    if (unseenTech[0] && picked.length < 9) pushUnique(unseenTech[0], "✨ Nouvelle notion");

    // Compléter jusqu'à 9 si nécessaire
    const rest = shuffleArr(questions.filter(q => !usedIds.has(q.id)));
    for (const q of rest) {
      if (picked.length >= 9) break;
      pushUnique(q, "🧠 Consolidation");
    }

    // 4. 1 calcul RF dynamique pour stimuler le raisonnement procédural
    if (typeof generateCalcFn === "function") {
      const calcQ = generateCalcFn();
      calcQ._neuroTag = "🧮 Calcul réflexe RF";
      calcQ._isGenerated = true;
      picked.push(calcQ);
    }

    // Entrelacer les questions (ne pas regrouper tout d'un même type)
    return shuffleArr(picked);
  }

  // ============================================================
  // 4. XP, OBJECTIF QUOTIDIEN & BADGES
  // ============================================================
  const DAILY_GOAL_TARGET = 15; // 15 actions (QCM / flashcards) ≈ 5-10 min optimales

  function todayIso() {
    return new Date().toISOString().slice(0, 10);
  }

  function ensureNeuroState(state) {
    if (!state.srs || typeof state.srs !== "object") state.srs = {};
    if (!Number.isFinite(state.xp)) state.xp = 0;
    if (!Array.isArray(state.badges)) state.badges = [];
    if (!state.neuro || typeof state.neuro !== "object") {
      state.neuro = { dailyActions: 0, dailyDate: todayIso(), bestCombo: 0, hypercorrections: 0, totalCorrect: 0 };
    }
    const today = todayIso();
    if (state.neuro.dailyDate !== today) {
      state.neuro.dailyDate = today;
      state.neuro.dailyActions = 0;
    }
    return state;
  }

  function awardXp(state, amount, countDailyAction = true) {
    ensureNeuroState(state);
    const oldLevel = getRank(state.xp).current.level;
    state.xp = Math.max(0, (state.xp || 0) + amount);
    if (countDailyAction) {
      state.neuro.dailyActions = (state.neuro.dailyActions || 0) + 1;
    }
    const newRank = getRank(state.xp);
    const leveledUp = newRank.current.level > oldLevel;
    return { leveledUp, newRank, amount };
  }

  function checkAndUnlockBadges(state, currentCombo = 0) {
    ensureNeuroState(state);
    if (currentCombo > (state.neuro.bestCombo || 0)) {
      state.neuro.bestCombo = currentCombo;
    }

    const totalAnswered = Object.keys(state.answeredQuestions || {}).length;
    const srsAnchored = Object.values(state.srs || {}).filter(x => x && x.reps >= 2).length;
    const passedExam = (state.examHistory || []).some(e => e.passed);

    const conditions = {
      first_qso: totalAnswered >= 10,
      combo_5: (state.neuro.bestCombo || 0) >= 5,
      combo_10: (state.neuro.bestCombo || 0) >= 10,
      daily_goal: (state.neuro.dailyActions || 0) >= DAILY_GOAL_TARGET,
      streak_3: (state.streakDays || 0) >= 3,
      streak_7: (state.streakDays || 0) >= 7,
      course_half: (state.completedCourses || []).length >= 6,
      course_all: (state.completedCourses || []).length >= 12,
      exam_pass: passedExam,
      srs_master: srsAnchored >= 25
    };

    const newlyUnlocked = [];
    BADGES.forEach(b => {
      if (conditions[b.id] && !state.badges.includes(b.id)) {
        state.badges.push(b.id);
        newlyUnlocked.push(b);
      }
    });
    return newlyUnlocked;
  }

  // ============================================================
  // 5. MOTEUR SONORE WEB AUDIO (MICRO-FEEDBACK DOPAMINERGIQUE)
  // ============================================================
  let fxCtx = null;
  let soundEnabled = true;
  try {
    const saved = localStorage.getItem(SOUND_PREF_KEY);
    if (saved !== null) soundEnabled = saved === "1";
  } catch {}

  function isSoundEnabled() {
    return soundEnabled;
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    try { localStorage.setItem(SOUND_PREF_KEY, soundEnabled ? "1" : "0"); } catch {}
    if (soundEnabled) playTone(587.33, 0.08, "sine", 0.09);
    return soundEnabled;
  }

  function getFxCtx() {
    if (!soundEnabled) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!fxCtx) fxCtx = new AC();
      if (fxCtx.state === "suspended") fxCtx.resume();
      return fxCtx;
    } catch {
      return null;
    }
  }

  function playTone(freq, duration, type = "sine", vol = 0.08, delay = 0) {
    const ctx = getFxCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playCorrect(combo = 1) {
    const boost = Math.min(combo - 1, 7) * 35;
    playTone(523.25 + boost, 0.11, "sine", 0.09, 0);
    playTone(659.25 + boost, 0.16, "triangle", 0.08, 0.07);
    if (combo >= 3) {
      playTone(783.99 + boost, 0.2, "sine", 0.07, 0.14);
    }
  }

  function playWrong() {
    playTone(230, 0.14, "triangle", 0.08, 0);
    playTone(185, 0.2, "sine", 0.07, 0.1);
  }

  function playFlip() {
    playTone(440, 0.055, "sine", 0.05, 0);
  }

  function playLevelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => playTone(f, 0.22, "triangle", 0.09, i * 0.08));
  }

  // ============================================================
  // 6. MICRO-ANIMATIONS (CONFETTIS & FLOATING XP)
  // ============================================================
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function floatXp(text, isGold = false) {
    if (prefersReducedMotion()) return;
    const el = document.createElement("div");
    el.className = "xp-float" + (isGold ? " gold" : "");
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1150);
  }

  function burstConfetti(count = 36) {
    if (prefersReducedMotion()) return;
    const colors = ["#06b6d4", "#f59e0b", "#10b981", "#8b5cf6", "#38bdf8", "#fbbf24"];
    const wrap = document.createElement("div");
    wrap.className = "confetti-wrap";
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "confetti-piece";
      p.style.left = `${15 + Math.random() * 70}%`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dx", `${(Math.random() - 0.5) * 260}px`);
      p.style.setProperty("--dy", `${-120 - Math.random() * 200}px`);
      p.style.setProperty("--rot", `${(Math.random() - 0.5) * 720}deg`);
      p.style.animationDelay = `${Math.random() * 0.18}s`;
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 1700);
  }

  window.RadioApp.Neuro = {
    RANKS,
    BADGES,
    DAILY_GOAL_TARGET,
    getRank,
    getDailyTip,
    computeSm2,
    formatInterval,
    previewIntervals,
    recordSrs,
    getItemRetention,
    isItemDue,
    getDueQuestions,
    getDueFlashcards,
    getChapterMetrics,
    buildDailyNeuroSession,
    ensureNeuroState,
    awardXp,
    checkAndUnlockBadges,
    isSoundEnabled,
    toggleSound,
    playCorrect,
    playWrong,
    playFlip,
    playLevelUp,
    floatXp,
    burstConfetti
  };
})();
