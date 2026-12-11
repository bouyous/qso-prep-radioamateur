(function () {
  "use strict";

  window.RadioApp = window.RadioApp || {};

  const LEGACY_KEY = "qso_prep_harec_v1";
  const PROFILES_KEY = "qso_prep_profiles_v2";
  const SYNC_PREFIX = "QSO1.";

  function todayIso() {
    return new Date().toISOString().slice(0, 10);
  }

  function sanitizePseudo(raw) {
    const cleaned = String(raw || "").trim().replace(/\s+/g, " ").slice(0, 24);
    return cleaned;
  }

  function pseudoKey(pseudo) {
    return sanitizePseudo(pseudo).toLowerCase();
  }

  function createEmptyProgress(theme = "dark") {
    return {
      theme,
      completedCourses: [],
      answeredQuestions: {},
      bookmarks: [],
      flashcardStatus: {},
      examHistory: [],
      streakDays: 1,
      lastStudyDate: todayIso(),
      xp: 0,
      badges: [],
      srs: {},
      sprintRecords: {},
      neuro: {
        dailyActions: 0,
        dailyDate: todayIso(),
        bestCombo: 0,
        hypercorrections: 0,
        totalCorrect: 0
      }
    };
  }

  const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

  function safeCopyDict(src, maxEntries = 600) {
    const out = {};
    if (!src || typeof src !== "object" || Array.isArray(src)) return out;
    let count = 0;
    for (const k of Object.keys(src)) {
      if (FORBIDDEN_KEYS.has(k) || k.length > 64) continue;
      out[k] = src[k];
      if (++count >= maxEntries) break;
    }
    return out;
  }

  function sanitizeExamRow(ex) {
    if (!ex || typeof ex !== "object") return null;
    return {
      date: String(ex.date || "").slice(0, 32),
      label: String(ex.label || "Examen blanc").slice(0, 80),
      score: Math.max(0, Math.min(200, Number(ex.score) || 0)),
      total: Math.max(1, Math.min(200, Number(ex.total) || 20)),
      passed: Boolean(ex.passed)
    };
  }

  function normalizeProgress(raw) {
    const base = createEmptyProgress(raw && raw.theme === "light" ? "light" : "dark");
    if (!raw || typeof raw !== "object") return base;
    if (Array.isArray(raw.completedCourses)) base.completedCourses = [...new Set(raw.completedCourses.map(x => String(x).slice(0, 32)))].slice(0, 40);
    if (raw.answeredQuestions && typeof raw.answeredQuestions === "object") {
      base.answeredQuestions = safeCopyDict(raw.answeredQuestions, 500);
    }
    if (Array.isArray(raw.bookmarks)) base.bookmarks = [...new Set(raw.bookmarks.map(x => String(x).slice(0, 32)))].slice(0, 300);
    if (raw.flashcardStatus && typeof raw.flashcardStatus === "object") {
      base.flashcardStatus = safeCopyDict(raw.flashcardStatus, 500);
    }
    if (Array.isArray(raw.examHistory)) {
      base.examHistory = raw.examHistory.slice(-30).map(sanitizeExamRow).filter(Boolean);
    }
    base.streakDays = Math.max(1, Number(raw.streakDays) || 1);
    base.lastStudyDate = typeof raw.lastStudyDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastStudyDate)
      ? raw.lastStudyDate
      : todayIso();

    // Neuro / SRS / Gamification fields (100% backward compatible)
    base.xp = Math.max(0, Number(raw.xp) || 0);
    if (Array.isArray(raw.badges)) base.badges = [...new Set(raw.badges.map(x => String(x).slice(0, 32)))].slice(0, 40);
    if (raw.srs && typeof raw.srs === "object") {
      base.srs = safeCopyDict(raw.srs, 800);
    }
    if (raw.sprintRecords && typeof raw.sprintRecords === "object") {
      const cleanRecs = {};
      for (const [k, v] of Object.entries(safeCopyDict(raw.sprintRecords, 20))) {
        cleanRecs[k] = Math.max(0, Math.min(500, Number(v) || 0));
      }
      base.sprintRecords = cleanRecs;
    }
    if (raw.neuro && typeof raw.neuro === "object") {
      base.neuro = {
        dailyActions: Math.max(0, Number(raw.neuro.dailyActions) || 0),
        dailyDate: typeof raw.neuro.dailyDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.neuro.dailyDate) ? raw.neuro.dailyDate : todayIso(),
        bestCombo: Math.max(0, Number(raw.neuro.bestCombo) || 0),
        hypercorrections: Math.max(0, Number(raw.neuro.hypercorrections) || 0),
        totalCorrect: Math.max(0, Number(raw.neuro.totalCorrect) || 0)
      };
    }
    if (base.neuro.dailyDate !== todayIso()) {
      base.neuro.dailyDate = todayIso();
      base.neuro.dailyActions = 0;
    }

    // Update daily streak automatically
    const today = todayIso();
    if (base.lastStudyDate !== today) {
      const diff = Math.round((new Date(today) - new Date(base.lastStudyDate)) / 86400000);
      if (diff === 1) base.streakDays += 1;
      else if (diff > 1) base.streakDays = 1;
      base.lastStudyDate = today;
    }
    return base;
  }

  // ============================================================
  // GESTION DU REGISTRE MULTI-PSEUDOS (localStorage)
  // ============================================================
  function loadStore() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.profiles && typeof parsed.profiles === "object") {
          const keys = Object.keys(parsed.profiles);
          if (keys.length > 0) {
            if (!parsed.activeKey || !parsed.profiles[parsed.activeKey]) {
              parsed.activeKey = keys[0];
            }
            Object.keys(parsed.profiles).forEach(k => {
              parsed.profiles[k].data = normalizeProgress(parsed.profiles[k].data);
            });
            return parsed;
          }
        }
      }
    } catch {}

    // Migrate legacy v1 data if present
    let initialData = createEmptyProgress("dark");
    try {
      const legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy) initialData = normalizeProgress(JSON.parse(legacy));
    } catch {}

    const defaultPseudo = "Invité";
    const key = pseudoKey(defaultPseudo);
    return {
      activeKey: key,
      profiles: {
        [key]: {
          pseudo: defaultPseudo,
          isGuest: true,
          updatedAt: Date.now(),
          data: initialData
        }
      }
    };
  }

  function saveStore(store) {
    try {
      localStorage.setItem(PROFILES_KEY, JSON.stringify(store));
    } catch {}
  }

  // ============================================================
  // ENCODAGE COMPACT QSO1 (BITFIELDS + CHECKSUM + BASE64URL)
  // ============================================================
  function crc16(bytes) {
    let crc = 0xFFFF;
    for (let i = 0; i < bytes.length; i++) {
      crc ^= bytes[i];
      for (let b = 0; b < 8; b++) {
        crc = (crc & 1) ? ((crc >>> 1) ^ 0xA001) : (crc >>> 1);
      }
    }
    return crc & 0xFFFF;
  }

  function toBase64Url(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function fromBase64Url(str) {
    const norm = str.replace(/-/g, "+").replace(/_/g, "/");
    const pad = norm.length % 4 === 0 ? "" : "=".repeat(4 - (norm.length % 4));
    const bin = atob(norm + pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function packBits(values, bitsPerVal) {
    const totalBits = values.length * bitsPerVal;
    const out = new Uint8Array(Math.ceil(totalBits / 8));
    let bitPos = 0;
    for (let i = 0; i < values.length; i++) {
      const val = values[i] & ((1 << bitsPerVal) - 1);
      for (let b = 0; b < bitsPerVal; b++) {
        if ((val >>> b) & 1) {
          out[bitPos >> 3] |= (1 << (bitPos & 7));
        }
        bitPos++;
      }
    }
    return out;
  }

  function unpackBits(bytes, count, bitsPerVal) {
    const out = new Array(count).fill(0);
    let bitPos = 0;
    for (let i = 0; i < count; i++) {
      let val = 0;
      for (let b = 0; b < bitsPerVal; b++) {
        if ((bytes[bitPos >> 3] >>> (bitPos & 7)) & 1) {
          val |= (1 << b);
        }
        bitPos++;
      }
      out[i] = val;
    }
    return out;
  }

  function getAllFlashcardIds() {
    const ids = (window.RadioApp.FLASHCARDS || []).map(f => f.id);
    (window.RadioApp.REFERENCE?.qCodes || []).forEach(q => ids.push("QCODE-" + q.code));
    (window.RadioApp.REFERENCE?.phonetic || []).slice(0, 26).forEach(p => ids.push("NATO-" + p.letter));
    return ids;
  }

  function encodeProfile(pseudo, data) {
    const courses = window.RadioApp.COURSES || [];
    const questions = window.RadioApp.QUESTIONS || [];
    const fcIds = getAllFlashcardIds();

    const courseBits = packBits(courses.map(c => data.completedCourses.includes(c.id) ? 1 : 0), 1);
    const qStateBits = packBits(questions.map(q => {
      const entry = data.answeredQuestions[q.id];
      if (!entry) return 0;
      return entry.correct ? 2 : 1;
    }), 2);
    const qMarkBits = packBits(questions.map(q => data.bookmarks.includes(q.id) ? 1 : 0), 1);
    const fcBits = packBits(fcIds.map(id => {
      const st = data.flashcardStatus[id];
      if (st === "mastered") return 3;
      if (st === "good") return 2;
      if (st === "again") return 1;
      return 0;
    }), 2);

    const exams = (data.examHistory || []).slice(-12).map(ex => [
      ex.date || "",
      ex.label || "",
      Number(ex.score) || 0,
      Number(ex.total) || 20,
      ex.passed ? 1 : 0
    ]);

    const payloadObj = {
      v: 1,
      p: sanitizePseudo(pseudo) || "Opérateur",
      t: data.theme === "light" ? 1 : 0,
      s: Math.max(1, Number(data.streakDays) || 1),
      d: data.lastStudyDate || todayIso(),
      x: Math.max(0, Number(data.xp) || 0),
      bg: Array.isArray(data.badges) ? data.badges : [],
      c: toBase64Url(courseBits),
      q: toBase64Url(qStateBits),
      b: toBase64Url(qMarkBits),
      f: toBase64Url(fcBits),
      e: exams
    };

    const jsonBytes = new TextEncoder().encode(JSON.stringify(payloadObj));
    const check = crc16(jsonBytes);
    const framed = new Uint8Array(jsonBytes.length + 2);
    framed[0] = (check >>> 8) & 0xFF;
    framed[1] = check & 0xFF;
    framed.set(jsonBytes, 2);
    return SYNC_PREFIX + toBase64Url(framed);
  }

  function decodeProfile(codeStr) {
    if (!codeStr || typeof codeStr !== "string") throw new Error("Code de transfert vide.");
    let cleaned = codeStr.trim();
    // Allow pasting a full magic link directly into the code input!
    const hashIdx = cleaned.indexOf("sync=");
    if (hashIdx >= 0) {
      cleaned = decodeURIComponent(cleaned.slice(hashIdx + 5).split("&")[0]);
    }
    if (!cleaned.startsWith(SYNC_PREFIX)) {
      throw new Error("Format de code non reconnu (doit commencer par QSO1.).");
    }

    const framed = fromBase64Url(cleaned.slice(SYNC_PREFIX.length));
    if (framed.length < 4) throw new Error("Code de transfert incomplet.");
    const expectedCrc = (framed[0] << 8) | framed[1];
    const jsonBytes = framed.slice(2);
    if (crc16(jsonBytes) !== expectedCrc) {
      throw new Error("Code corrompu ou tronqué (vérifie que tu as copié tout le code).");
    }

    const obj = JSON.parse(new TextDecoder().decode(jsonBytes));
    if (!obj || obj.v !== 1 || !obj.p) throw new Error("Version de sauvegarde non supportée.");

    const courses = window.RadioApp.COURSES || [];
    const questions = window.RadioApp.QUESTIONS || [];
    const fcIds = getAllFlashcardIds();

    const cVals = unpackBits(fromBase64Url(obj.c || ""), courses.length, 1);
    const qVals = unpackBits(fromBase64Url(obj.q || ""), questions.length, 2);
    const bVals = unpackBits(fromBase64Url(obj.b || ""), questions.length, 1);
    const fVals = unpackBits(fromBase64Url(obj.f || ""), fcIds.length, 2);

    const completedCourses = [];
    courses.forEach((c, i) => { if (cVals[i] === 1) completedCourses.push(c.id); });

    const answeredQuestions = {};
    questions.forEach((q, i) => {
      if (qVals[i] === 1) answeredQuestions[q.id] = { correct: false, attempts: 1, wrongCount: 1 };
      else if (qVals[i] === 2) answeredQuestions[q.id] = { correct: true, attempts: 1, wrongCount: 0 };
    });

    const bookmarks = [];
    questions.forEach((q, i) => { if (bVals[i] === 1) bookmarks.push(q.id); });

    const flashcardStatus = {};
    fcIds.forEach((id, i) => {
      if (fVals[i] === 1) flashcardStatus[id] = "again";
      else if (fVals[i] === 2) flashcardStatus[id] = "good";
      else if (fVals[i] === 3) flashcardStatus[id] = "mastered";
    });

    const examHistory = Array.isArray(obj.e) ? obj.e.map(row => ({
      date: String(row[0] || ""),
      label: String(row[1] || "Examen blanc"),
      score: Number(row[2]) || 0,
      total: Number(row[3]) || 20,
      passed: Boolean(row[4])
    })) : [];

    return {
      pseudo: sanitizePseudo(obj.p),
      data: normalizeProgress({
        theme: obj.t === 1 ? "light" : "dark",
        completedCourses,
        answeredQuestions,
        bookmarks,
        flashcardStatus,
        examHistory,
        streakDays: obj.s || 1,
        lastStudyDate: obj.d || todayIso(),
        xp: Number(obj.x) || 0,
        badges: Array.isArray(obj.bg) ? obj.bg : []
      })
    };
  }

  // ============================================================
  // FUSION INTELLIGENTE (MULTI-MACHINES SANS PERTE DE PROGRÈS)
  // ============================================================
  function mergeProgress(localData, incomingData) {
    const a = normalizeProgress(localData);
    const b = normalizeProgress(incomingData);

    const completedCourses = [...new Set([...a.completedCourses, ...b.completedCourses])];
    const bookmarks = [...new Set([...a.bookmarks, ...b.bookmarks])];

    const answeredQuestions = Object.assign({}, a.answeredQuestions);
    Object.keys(b.answeredQuestions).forEach(qId => {
      const cur = answeredQuestions[qId];
      const inc = b.answeredQuestions[qId];
      if (!cur) {
        answeredQuestions[qId] = Object.assign({}, inc);
      } else {
        answeredQuestions[qId] = {
          correct: Boolean(cur.correct || inc.correct),
          attempts: Math.max(cur.attempts || 1, inc.attempts || 1),
          wrongCount: Math.max(cur.wrongCount || 0, inc.wrongCount || 0)
        };
      }
    });

    const rank = { again: 1, good: 2, mastered: 3 };
    const flashcardStatus = Object.assign({}, a.flashcardStatus);
    Object.keys(b.flashcardStatus).forEach(fcId => {
      const cur = flashcardStatus[fcId];
      const inc = b.flashcardStatus[fcId];
      if (!cur || (rank[inc] || 0) > (rank[cur] || 0)) {
        flashcardStatus[fcId] = inc;
      }
    });

    // Deduplicate exam history by date + label + score
    const examMap = new Map();
    [...a.examHistory, ...b.examHistory].forEach(ex => {
      const sig = `${ex.date}|${ex.label}|${ex.score}/${ex.total}`;
      if (!examMap.has(sig)) examMap.set(sig, ex);
    });
    const examHistory = Array.from(examMap.values()).slice(-30);

    const mergedSrs = Object.assign({}, a.srs);
    Object.keys(b.srs || {}).forEach(id => {
      const cur = mergedSrs[id];
      const inc = b.srs[id];
      if (!cur || (inc && (inc.lastReview || 0) > (cur.lastReview || 0))) {
        mergedSrs[id] = Object.assign({}, inc);
      }
    });

    const mergedSprints = Object.assign({}, a.sprintRecords || {});
    Object.keys(b.sprintRecords || {}).forEach(k => {
      mergedSprints[k] = Math.max(Number(mergedSprints[k]) || 0, Number(b.sprintRecords[k]) || 0);
    });

    return normalizeProgress({
      theme: a.theme,
      completedCourses,
      answeredQuestions,
      bookmarks,
      flashcardStatus,
      examHistory,
      streakDays: Math.max(a.streakDays, b.streakDays),
      lastStudyDate: a.lastStudyDate >= b.lastStudyDate ? a.lastStudyDate : b.lastStudyDate,
      xp: Math.max(a.xp || 0, b.xp || 0),
      badges: [...new Set([...(a.badges || []), ...(b.badges || [])])],
      srs: mergedSrs,
      sprintRecords: mergedSprints,
      neuro: {
        dailyDate: todayIso(),
        dailyActions: Math.max(
          a.neuro?.dailyDate === todayIso() ? (a.neuro.dailyActions || 0) : 0,
          b.neuro?.dailyDate === todayIso() ? (b.neuro.dailyActions || 0) : 0
        ),
        bestCombo: Math.max(a.neuro?.bestCombo || 0, b.neuro?.bestCombo || 0),
        hypercorrections: Math.max(a.neuro?.hypercorrections || 0, b.neuro?.hypercorrections || 0),
        totalCorrect: Math.max(a.neuro?.totalCorrect || 0, b.neuro?.totalCorrect || 0)
      }
    });
  }

  function buildMagicUrl(pseudo, data) {
    const code = encodeProfile(pseudo, data);
    const base = window.location.href.split("#")[0].split("?")[0];
    return `${base}#sync=${encodeURIComponent(code)}`;
  }

  function extractSyncFromUrl() {
    const hash = window.location.hash || "";
    const search = window.location.search || "";
    let raw = null;
    if (hash.includes("sync=")) {
      raw = decodeURIComponent(hash.split("sync=")[1].split("&")[0]);
    } else if (search.includes("sync=")) {
      raw = decodeURIComponent(search.split("sync=")[1].split("&")[0]);
    }
    if (!raw) return null;
    try {
      return decodeProfile(raw);
    } catch (e) {
      return { error: e.message || "Lien de synchronisation invalide." };
    }
  }

  function clearSyncFromUrl() {
    try {
      const clean = window.location.href.split("#")[0].split("?")[0];
      window.history.replaceState(null, "", clean);
    } catch {}
  }

  function exportJsonBundle(pseudo, data) {
    return JSON.stringify({
      app: "QSO Prep HAREC",
      version: 2,
      exportedAt: new Date().toISOString(),
      pseudo: sanitizePseudo(pseudo),
      data: normalizeProgress(data)
    }, null, 2);
  }

  function parseJsonBundle(text) {
    const parsed = JSON.parse(text);
    if (!parsed || !parsed.pseudo || !parsed.data) {
      throw new Error("Fichier de sauvegarde QSO Prep invalide.");
    }
    return {
      pseudo: sanitizePseudo(parsed.pseudo),
      data: normalizeProgress(parsed.data)
    };
  }

  window.RadioApp.Sync = {
    sanitizePseudo,
    pseudoKey,
    createEmptyProgress,
    normalizeProgress,
    loadStore,
    saveStore,
    encodeProfile,
    decodeProfile,
    mergeProgress,
    buildMagicUrl,
    extractSyncFromUrl,
    clearSyncFromUrl,
    exportJsonBundle,
    parseJsonBundle
  };
})();
