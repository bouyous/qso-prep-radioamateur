(function () {
  "use strict";

  const App = window.RadioApp;

  // ============================================================
  // ÉTAT PERSISTANT MULTI-PSEUDOS (localStorage via App.Sync)
  // ============================================================
  let store = App.Sync.loadStore();
  let state = store.profiles[store.activeKey].data;
  let pendingUrlSync = null;

  function activeProfile() {
    return store.profiles[store.activeKey];
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initialsOf(pseudo) {
    const clean = String(pseudo || "OP").trim();
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function saveState() {
    const prof = activeProfile();
    if (prof) {
      prof.data = state;
      prof.updatedAt = Date.now();
    }
    App.Sync.saveStore(store);
    updateSidebarProgress();
  }

  function switchProfileByKey(key) {
    if (!store.profiles[key]) return;
    store.activeKey = key;
    state = store.profiles[key].data;
    practiceSession = null;
    if (examSession && !examSession.finished) { stopExamTimer(); examSession = null; }
    flashcardList = [];
    applyTheme();
    saveState();
    render();
  }

  function createOrSwitchPseudo(rawPseudo, renameCurrentIfGuest = false) {
    const pseudo = App.Sync.sanitizePseudo(rawPseudo);
    if (!pseudo || pseudo.length < 2) {
      toast("Choisis un pseudo d'au moins 2 caractères.");
      return false;
    }
    const key = App.Sync.pseudoKey(pseudo);
    if (store.profiles[key]) {
      switchProfileByKey(key);
      toast(`Profil « ${store.profiles[key].pseudo} » activé.`);
      return true;
    }
    const cur = activeProfile();
    if (renameCurrentIfGuest && cur && cur.isGuest) {
      const oldKey = store.activeKey;
      const movedData = cur.data;
      delete store.profiles[oldKey];
      store.profiles[key] = {
        pseudo,
        isGuest: false,
        updatedAt: Date.now(),
        data: movedData
      };
      store.activeKey = key;
      state = movedData;
      saveState();
      toast(`Pseudo « ${pseudo} » enregistré ! Tes stats y sont associées.`);
      render();
      return true;
    }
    store.profiles[key] = {
      pseudo,
      isGuest: false,
      updatedAt: Date.now(),
      data: App.Sync.createEmptyProgress(state.theme)
    };
    switchProfileByKey(key);
    toast(`Nouveau profil « ${pseudo} » créé !`);
    return true;
  }

  function applyImportedProfile(decoded, mode = "merge") {
    const pseudo = App.Sync.sanitizePseudo(decoded.pseudo) || "Opérateur";
    const key = App.Sync.pseudoKey(pseudo);
    const existing = store.profiles[key];
    const cur = activeProfile();

    if (existing) {
      existing.data = mode === "merge"
        ? App.Sync.mergeProgress(existing.data, decoded.data)
        : App.Sync.normalizeProgress(decoded.data);
      existing.pseudo = pseudo;
      existing.isGuest = false;
      existing.updatedAt = Date.now();
    } else if (cur && cur.isGuest && mode === "merge") {
      // Upgrade guest seamlessly into the imported pseudo
      const oldKey = store.activeKey;
      const merged = App.Sync.mergeProgress(cur.data, decoded.data);
      delete store.profiles[oldKey];
      store.profiles[key] = {
        pseudo,
        isGuest: false,
        updatedAt: Date.now(),
        data: merged
      };
    } else {
      store.profiles[key] = {
        pseudo,
        isGuest: false,
        updatedAt: Date.now(),
        data: App.Sync.normalizeProgress(decoded.data)
      };
    }

    switchProfileByKey(key);
    toast(mode === "merge"
      ? `✅ Progression de « ${pseudo} » importée et fusionnée !`
      : `✅ Profil « ${pseudo} » restauré sur cette machine !`
    );
  }

  // Runtime session states
  let currentView = "dashboard";
  let activeCourseId = null;
  let courseFilter = "all";
  let audioFilter = "all";
  let courseRecallBlur = false;

  let practiceSession = null;
  let sprintSession = null;
  let sprintTimerHandle = null;
  let sprintNextTimeout = null;
  let examSession = null;
  let examTimerHandle = null;
  let examLiveFeedback = true; // true = Mode Révision (correction immédiate + quota), false = Conditions réelles ANFR

  let flashcardDeckType = "all";
  let flashcardList = [];
  let flashcardIndex = 0;
  let flashcardFlipped = false;

  let activeToolTab = "labs";
  let activeRefTab = "bands";
  let refSearchQuery = "";
  let linksFilter = "all";

  // Resistor tool state
  let resBands = [4, 7, 2, 10]; // Jaune Violet Rouge Or = 4.7 kΩ ±5%
  let resQuizTarget = null;

  // Morse quiz state
  let morseQuizTarget = null;
  let morseQuizScore = { ok: 0, total: 0 };

  // ============================================================
  // UTILITAIRES UI
  // ============================================================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function toast(msg) {
    const container = $("#toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2900);
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function computeStatsFor(dataObj) {
    const regQs = App.QUESTIONS.filter(q => q.category === "reglementation");
    const techQs = App.QUESTIONS.filter(q => q.category === "technique");
    const countMastered = (qs) => qs.filter(q => dataObj.answeredQuestions[q.id]?.correct).length;
    const regMastered = countMastered(regQs);
    const techMastered = countMastered(techQs);
    const wrongIds = Object.keys(dataObj.answeredQuestions).filter(id => !dataObj.answeredQuestions[id].correct);

    const coursePct = Math.round((dataObj.completedCourses.length / App.COURSES.length) * 100);
    const qcmPct = Math.round(((regMastered + techMastered) / App.QUESTIONS.length) * 100);
    const overallPct = Math.round(coursePct * 0.35 + qcmPct * 0.65);

    return {
      regTotal: regQs.length,
      techTotal: techQs.length,
      regMastered,
      techMastered,
      regPct: Math.round((regMastered / regQs.length) * 100),
      techPct: Math.round((techMastered / techQs.length) * 100),
      wrongIds,
      coursePct,
      qcmPct,
      overallPct
    };
  }

  function computeStats() {
    return computeStatsFor(state);
  }

  function grantNeuroReward(xp, opts = {}) {
    if (!App.Neuro) return;
    const { countAction = true, combo = 0, label = null } = opts;
    const res = App.Neuro.awardXp(state, xp, countAction);
    const unlocked = App.Neuro.checkAndUnlockBadges(state, combo);
    saveState();

    if (xp > 0) {
      App.Neuro.floatXp(label || `+${xp} XP`, combo >= 3 || res.leveledUp);
    }
    if (res.leveledUp) {
      App.Neuro.playLevelUp();
      App.Neuro.burstConfetti(42);
      toast(`🎉 Nouveau rang atteint : ${res.newRank.current.icon} ${res.newRank.current.title} (${res.newRank.current.code}) !`);
    }
    unlocked.forEach(b => {
      toast(`🏅 Badge débloqué : ${b.icon} ${b.name} — ${b.desc}`);
    });
  }

  function updateSidebarProgress() {
    const st = computeStats();
    const prof = activeProfile();
    const pctEl = $("#sidebar-pct");
    const barEl = $("#sidebar-bar");
    const pseudoEl = $("#sidebar-pseudo");
    const avatarEl = $("#sidebar-avatar");
    if (pctEl) pctEl.textContent = `${st.overallPct} %`;
    if (barEl) barEl.style.width = `${st.overallPct}%`;
    if (pseudoEl && prof) pseudoEl.textContent = prof.pseudo;
    if (avatarEl && prof) avatarEl.textContent = initialsOf(prof.pseudo);

    if (App.Neuro) {
      App.Neuro.ensureNeuroState(state);
      const rk = App.Neuro.getRank(state.xp);
      const rkEl = $("#sidebar-rank-label");
      const xpEl = $("#sidebar-xp-label");
      const xpBar = $("#sidebar-xp-bar");
      if (rkEl) rkEl.textContent = `${rk.current.icon} ${rk.current.code}`;
      if (xpEl) xpEl.textContent = `${rk.xp} XP`;
      if (xpBar) xpBar.style.width = `${rk.pct}%`;

      const dueQ = App.Neuro.getDueQuestions(state, App.QUESTIONS).length;
      const pBadge = $("#nav-practice-badge");
      if (pBadge) {
        pBadge.hidden = dueQ === 0;
        pBadge.textContent = dueQ > 99 ? "99+" : String(dueQ);
      }

      const dueFc = App.Neuro.getDueFlashcards(state, App.FLASHCARDS).length;
      const fcBadge = $("#nav-fc-badge");
      if (fcBadge) {
        fcBadge.hidden = dueFc === 0;
        fcBadge.textContent = dueFc > 99 ? "99+" : String(dueFc);
      }

      const soundBtn = $("#sound-toggle");
      if (soundBtn) {
        const on = App.Neuro.isSoundEnabled();
        soundBtn.textContent = on ? "🔊 Sons" : "🔇 Muet";
      }
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  function closeMobileSidebar() {
    $("#sidebar").classList.remove("open");
    $("#sidebar-backdrop").classList.remove("open");
  }

  function navigate(view) {
    if (examSession && !examSession.finished && view !== "exam") {
      if (!confirm("Un examen blanc est en cours. Quitter cet examen ?")) return;
      stopExamTimer();
      examSession = null;
    }
    if (sprintSession && !sprintSession.finished && view !== "sprint") {
      stopSprintTimer();
      sprintSession = null;
    }
    App.MorseEngine.stop();
    currentView = view;
    $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === view));
    $$(".mob-nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === view));
    closeMobileSidebar();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ============================================================
  // 1. VUE TABLEAU DE BORD (PILOTÉ PAR LES NEUROSCIENCES)
  // ============================================================
  function renderDashboard() {
    const st = computeStats();
    const prof = activeProfile();
    const lastExams = state.examHistory.slice(-4).reverse();

    App.Neuro.ensureNeuroState(state);
    const rk = App.Neuro.getRank(state.xp);
    const dailyActions = state.neuro.dailyActions || 0;
    const dailyTarget = App.Neuro.DAILY_GOAL_TARGET;
    const dailyPct = Math.min(100, Math.round((dailyActions / dailyTarget) * 100));
    const ringCircumference = 2 * Math.PI * 26;
    const ringOffset = ringCircumference * (1 - dailyPct / 100);
    const dueQs = App.Neuro.getDueQuestions(state, App.QUESTIONS);
    const chapterMetrics = App.Neuro.getChapterMetrics(state, App.COURSES, App.QUESTIONS);
    const dailyTip = App.Neuro.getDailyTip();
    const unlockedCount = (state.badges || []).length;

    return `
      ${prof.isGuest ? `
        <div class="pseudo-onboard">
          <div class="flex-between" style="gap:14px">
            <div>
              <strong style="color:var(--text-strong);display:block">👤 Choisis ton pseudo pour suivre ta formation sur plusieurs machines</strong>
              <span style="font-size:0.86rem;color:var(--text-muted)">Ex. ton prénom ou futur indicatif (F4NEO, Choupi…). Tes stats actuelles seront automatiquement rattachées à ce pseudo.</span>
            </div>
            <div class="flex-row" style="min-width:290px;flex:0 1 360px">
              <input class="input" id="dash-pseudo-input" placeholder="Ton pseudo (ex: F4NEO)" maxlength="24" style="flex:1" />
              <button class="btn btn-amber" id="dash-pseudo-save">Valider</button>
            </div>
          </div>
        </div>
      ` : ""}

      <div class="hero-banner hero-neuro">
        <div class="hero-neuro-left">
          <div class="hero-badge">🧠 FORMATION ADAPTATIVE HAREC · ANFR · BARÈME +1 / 0</div>
          <h1 class="hero-title">${prof.isGuest ? "Prêt à décrocher votre indicatif F4 ?" : `Bon retour ${escapeHtml(prof.pseudo)}, prêt pour votre session ?`}</h1>
          <p class="hero-text">
            ${dueQs.length > 0
              ? `<strong>${dueQs.length} notion(s)</strong> arrivent au moment optimal de révision (courbe d'Ebbinghaus). Lancez une session guidée de 5 minutes pour les ancrer durablement.`
              : `Votre cerveau apprend 2× mieux par micro-sessions quotidiennes entrelacées (Réglementation + Technique + Calcul RF).`}
          </p>
          <div class="hero-actions mt-16">
            <button class="btn btn-neuro" id="dash-start-neuro">
              🧠 Lancer ma Session Neuro (5 min)
            </button>
            <button class="btn btn-amber" data-go="sprint">⚡ Sprint 60 s</button>
            <button class="btn btn-primary" data-go="exam">⏱️ Examen blanc</button>
            <button class="btn" data-go="tools">🔬 Labos RF</button>
          </div>
        </div>

        <div class="daily-ring-card" title="Objectif quotidien recommandé par les neurosciences : 15 actions (5 à 10 min)">
          <div class="daily-ring-wrap">
            <svg viewBox="0 0 64 64" width="68" height="68">
              <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="6"/>
              <circle cx="32" cy="32" r="26" fill="none" stroke="${dailyPct >= 100 ? "var(--green)" : "var(--cyan)"}" stroke-width="6"
                stroke-linecap="round" stroke-dasharray="${ringCircumference.toFixed(1)}" stroke-dashoffset="${ringOffset.toFixed(1)}"
                transform="rotate(-90 32 32)"/>
            </svg>
            <div class="daily-ring-val">${dailyPct >= 100 ? "✓" : `${dailyActions}/${dailyTarget}`}</div>
          </div>
          <div class="daily-ring-meta">
            <div class="rank-pill" style="color:${rk.current.color}">${rk.current.icon} ${rk.current.title}</div>
            <div style="font-size:0.78rem;color:var(--text-muted)">
              ${rk.next ? `${rk.xp} / ${rk.next.minXp} XP · Prochain : ${rk.next.code}` : `${rk.xp} XP · Rang maximal !`}
            </div>
            <div style="font-size:0.78rem;color:var(--green);font-weight:700;margin-top:2px">
              🔥 Série ${state.streakDays} j · 🏅 ${unlockedCount}/${App.Neuro.BADGES.length} badges
            </div>
          </div>
        </div>
      </div>

      <div class="grid-4 mb-16">
        <div class="card stat-card">
          <span class="stat-label">Préparation globale</span>
          <span class="stat-value" style="color:var(--cyan)">${st.overallPct}%</span>
          <span class="stat-hint">${state.completedCourses.length}/${App.COURSES.length} chapitres lus</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Réglementation</span>
          <span class="stat-value" style="color:var(--amber)">${st.regMastered}/${st.regTotal}</span>
          <div class="progress-bar small mt-12"><div class="progress-fill amber" style="width:${st.regPct}%"></div></div>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Technique</span>
          <span class="stat-value" style="color:var(--cyan)">${st.techMastered}/${st.techTotal}</span>
          <div class="progress-bar small mt-12"><div class="progress-fill cyan" style="width:${st.techPct}%"></div></div>
        </div>
        <div class="card stat-card ${dueQs.length ? "card-interactive" : ""}" ${dueQs.length ? 'id="dash-start-due"' : ""}>
          <span class="stat-label">À ancrer aujourd'hui (SRS)</span>
          <span class="stat-value" style="color:${dueQs.length ? "var(--amber)" : "var(--green)"}">${dueQs.length}</span>
          <span class="stat-hint">${dueQs.length ? "Cliquer pour réviser →" : "Mémoire à jour ✓"}</span>
        </div>
      </div>

      <!-- CARTE DE RÉTENTION MÉMOIRE DES 12 CHAPITRES (HEATMAP EBBINGHAUS) -->
      <div class="card mb-16">
        <div class="flex-between mb-12">
          <div>
            <h2 style="margin:0;font-size:1.12rem;color:var(--text-strong)">🧠 Carte mémoire des 12 chapitres HAREC</h2>
            <span style="font-size:0.83rem;color:var(--text-muted)">Cliquez sur un chapitre faible ou non vu pour lancer un entraînement ciblé immédiat.</span>
          </div>
          <div class="heatmap-legend">
            <span class="hm-dot unseen"></span> Non vu
            <span class="hm-dot weak"></span> Fragile
            <span class="hm-dot learning"></span> En cours
            <span class="hm-dot strong"></span> Ancré
          </div>
        </div>
        <div class="heatmap-grid">
          ${chapterMetrics.map(m => `
            <button class="heatmap-cell hm-${m.status}" data-hm-course="${m.course.id}" title="${escapeHtml(m.course.title)} — Rétention ${m.avgRetention}%">
              <div class="hm-top">
                <span class="hm-code">${m.course.category === "reglementation" ? "⚖️" : "⚡"} Ch.${m.course.order}</span>
                <span class="mono hm-pct">${m.avgRetention}%</span>
              </div>
              <div class="hm-title">${escapeHtml(m.course.title.split("(")[0].trim())}</div>
              <div class="hm-sub">${m.dueCount > 0 ? `🔁 ${m.dueCount} à revoir` : (m.completed ? "✓ Cours lu" : `${m.seen}/${m.total} QCM`)}</div>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="flex-between mb-12">
            <h2 style="margin:0;font-size:1.12rem;color:var(--text-strong)">Accès rapides recommandés</h2>
            <span class="badge badge-tech">Programme officiel</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px">
            <button class="btn" style="justify-content:space-between" id="dash-start-wrong" ${st.wrongIds.length === 0 ? "disabled" : ""}>
              <span>🔁 Revoir mes erreurs (${st.wrongIds.length} questions)</span>
              <span>→</span>
            </button>
            <button class="btn" style="justify-content:space-between" id="dash-start-calc">
              <span>🧮 Exercices illimités de calculs techniques (Ohm, dB, λ, ROS)</span>
              <span>→</span>
            </button>
            <button class="btn" style="justify-content:space-between" data-go="flashcards">
              <span>🃏 Flashcards SM-2 (Code Q, Bandes, Formules)</span>
              <span>→</span>
            </button>
            <button class="btn" style="justify-content:space-between" data-go="audio">
              <span>🎧 Cours Audio (12 podcasts pédagogiques + mini-quiz oral)</span>
              <span>→</span>
            </button>
            <button class="btn" style="justify-content:space-between" data-go="tools">
              <span>🔬 Labos Visuels ROS, Ionosphère &amp; Morse CW</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <div class="card">
          <div class="flex-between mb-12">
            <h2 style="margin:0;font-size:1.12rem;color:var(--text-strong)">Derniers examens blancs</h2>
            <span class="badge badge-reg">Seuil : 10 / 20</span>
          </div>
          ${lastExams.length === 0 ? `
            <p style="color:var(--text-muted);font-size:0.92rem;margin:8px 0 16px">
              Aucun examen blanc enregistré pour l'instant. Simulez une vraie session ANFR pour évaluer votre niveau !
            </p>
            <button class="btn btn-primary btn-sm" data-go="exam">Passer mon premier examen blanc</button>
          ` : `
            <div style="display:flex;flex-direction:column;gap:8px">
              ${lastExams.map(ex => `
                <div class="flex-between" style="padding:10px 12px;border-radius:8px;background:var(--bg-input);border:1px solid var(--border)">
                  <div>
                    <strong style="color:var(--text-strong)">${escapeHtml(ex.label)}</strong>
                    <div style="font-size:0.78rem;color:var(--text-muted)">${escapeHtml(ex.date)}</div>
                  </div>
                  <div class="flex-row">
                    <span class="mono" style="font-weight:700">${Number(ex.score) || 0}/${Number(ex.total) || 20}</span>
                    <span class="badge ${ex.passed ? "badge-green" : "badge-red"}">${ex.passed ? "ADMIS" : "AJOURNÉ"}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          `}

          <div class="neuro-tip-inline mt-16">
            <span>💡 <strong>${dailyTip.pillar} :</strong> ${dailyTip.text}</span>
          </div>
        </div>
      </div>

      <!-- BADGES DÉBLOQUÉS -->
      <div class="card mt-20">
        <div class="flex-between mb-12">
          <h2 style="margin:0;font-size:1.08rem;color:var(--text-strong)">🏅 Trophées d'Opérateur Radioamateur</h2>
          <span class="badge badge-violet">${unlockedCount} / ${App.Neuro.BADGES.length} débloqués</span>
        </div>
        <div class="badges-grid">
          ${App.Neuro.BADGES.map(b => {
            const has = (state.badges || []).includes(b.id);
            return `
              <div class="badge-tile ${has ? "unlocked" : "locked"}" title="${escapeHtml(b.desc)}">
                <span class="badge-tile-icon">${b.icon}</span>
                <div>
                  <div class="badge-tile-name">${b.name}</div>
                  <div class="badge-tile-desc">${b.desc}</div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  // ============================================================
  // 2. VUE COURS HAREC
  // ============================================================
  function renderCourses() {
    if (activeCourseId) {
      const course = App.COURSES.find(c => c.id === activeCourseId);
      if (course) {
        const done = state.completedCourses.includes(course.id);
        const chapterQs = App.QUESTIONS.filter(q => q.courseId === course.id).length;
        const diagramHtml = course.diagram && App.DIAGRAMS[course.diagram] ? App.DIAGRAMS[course.diagram]() : "";
        const mnemonicsHtml = course.mnemonics && course.mnemonics.length ? `
          <div class="mnemonics-box">
            <h3>🧠 Mémos techniques &amp; moyens mnémotechniques</h3>
            <div class="mnemonic-grid">
              ${course.mnemonics.map(m => `
                <div class="mnemonic-item">
                  <div class="mnemonic-label">${m.label}</div>
                  <div>${m.trick}</div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : "";
        const exampleHtml = course.example ? `
          <div class="example-box">
            <h3>💡 ${course.example.title}</h3>
            <ol>
              ${course.example.steps.map(st => `<li>${st}</li>`).join("")}
            </ol>
          </div>
        ` : "";
        const trapsHtml = course.traps && course.traps.length ? `
          <div class="traps-box">
            <h3>⚠️ Pièges classiques à éviter à l'examen ANFR</h3>
            <ul>
              ${course.traps.map(tr => `<li>${tr}</li>`).join("")}
            </ul>
          </div>
        ` : "";

        const tocHtml = `
          <div class="course-toc">
            <div class="course-toc-title">Plan du cours</div>
            <div class="course-toc-list">
              ${course.sections.map((sec, idx) => `<a class="toc-chip" href="#sec-${idx}">${sec.heading}</a>`).join("")}
              ${course.example ? `<a class="toc-chip" href="#sec-example">💡 Cas concret</a>` : ""}
              <a class="toc-chip recap-chip" href="#sec-recap">📌 Récapitulatif d'examen ANFR</a>
            </div>
          </div>
        `;

        return `
          <div class="flex-between mb-16">
            <button class="btn btn-sm" id="course-back">← Retour aux chapitres</button>
            <div class="flex-row">
              <button class="btn btn-amber btn-sm" id="course-audio-full">🎧 Épisode audio</button>
              <button class="btn btn-sm ${done ? "btn-green" : ""}" id="course-toggle-done">
                ${done ? "✓ Chapitre maîtrisé" : "○ Marquer comme maîtrisé"}
              </button>
              <button class="btn btn-primary btn-sm" id="course-practice-btn">
                🎯 S'entraîner (${chapterQs} QCM)
              </button>
            </div>
          </div>

          <article class="card course-article">
            <div class="flex-row mb-12">
              <span class="badge ${course.category === "reglementation" ? "badge-reg" : "badge-tech"}">
                ${course.category === "reglementation" ? "Réglementation" : "Technique"}
              </span>
              <span class="badge badge-violet">Chapitre ${course.order} · ${course.duration}</span>
              ${course.mnemonics ? `<span class="badge badge-tech">🧠 ${course.mnemonics.length} mémos</span>` : ""}
            </div>
            <h1 class="page-title" style="font-size:1.55rem">${course.title}</h1>
            <p class="page-subtitle">${course.summary}</p>

            ${tocHtml}

            ${diagramHtml}

            ${course.sections.map((sec, idx) => `
              <h2 id="sec-${idx}">${sec.heading}</h2>
              <div>${sec.body}</div>
            `).join("")}

            ${exampleHtml ? `<div id="sec-example">${exampleHtml}</div>` : ""}

            <section class="exam-recap-section ${courseRecallBlur ? "recall-blur-active" : ""}" id="sec-recap">
              <div class="exam-recap-header">
                <h2>📌 Récapitulatif de fin de cours — Pour réviser l'examen ANFR</h2>
                <div class="flex-row">
                  <button class="btn btn-sm ${courseRecallBlur ? "btn-amber" : ""}" id="course-recall-toggle" title="Masque les réponses clés pour forcer le rappel actif (Effet Génération)">
                    ${courseRecallBlur ? "👁️ Révéler tout" : "🙈 Mode Auto-Test"}
                  </button>
                  <span class="badge badge-reg">Fiche express</span>
                </div>
              </div>
              ${courseRecallBlur ? `<div class="neuro-tip-inline mb-12"><span>🧠 <strong>Rappel actif activé :</strong> essayez de réciter chaque point mentalement, puis cliquez ou survolez un bloc flouté pour vérifier !</span></div>` : ""}

              <div class="keypoints-box" style="margin-top:0">
                <h3>⭐ Les points essentiels à connaître par cœur</h3>
                <ul>
                  ${course.keyPoints.map(kp => `<li class="recall-item">${kp}</li>`).join("")}
                </ul>
              </div>

              ${mnemonicsHtml}
              ${trapsHtml}
            </section>

            <div class="flex-between mt-20" style="padding-top:16px;border-top:1px solid var(--border)">
              <button class="btn" id="course-back-bottom">← Tous les cours</button>
              <button class="btn btn-primary" id="course-practice-bottom">🎯 Tester mes connaissances (${chapterQs} QCM) →</button>
            </div>
          </article>
        `;
      }
    }

    const filtered = App.COURSES.filter(c => courseFilter === "all" || c.category === courseFilter);
    const regCoursesCount = App.COURSES.filter(c => c.category === "reglementation").length;
    const techCoursesCount = App.COURSES.filter(c => c.category === "technique").length;
    const totalMemos = App.COURSES.reduce((acc, c) => acc + (c.mnemonics ? c.mnemonics.length : 0), 0);

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Cours structurés HAREC</h1>
          <p class="page-subtitle">Vrais cours progressifs avec schémas SVG, tableaux, cas concrets et récapitulatif d'examen ANFR en fin de chapitre.</p>
        </div>
        <div class="badge badge-green">${state.completedCourses.length} / ${App.COURSES.length} chapitres validés</div>
      </div>

      <div class="podcast-banner">
        <div class="flex-between" style="gap:12px">
          <div>
            <strong style="color:var(--text-strong);display:block">🎧 Préférez-vous apprendre en écoutant ? Découvrez les 12 Podcasts IA HAREC</strong>
            <span style="font-size:0.84rem;color:var(--text-muted)">De vrais dialogues naturels à 2 voix (Claire &amp; Marc, générés par IA Gemini Audio) avec analogies, pièges ANFR et mini-quiz oral intégré.</span>
          </div>
          <div class="flex-row">
            <button class="btn btn-amber btn-sm" data-go="audio">🎧 Ouvrir les Cours Audio →</button>
          </div>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${courseFilter === "all" ? "active" : ""}" data-cfilter="all">Tous (${App.COURSES.length})</button>
        <button class="tab-btn ${courseFilter === "reglementation" ? "active" : ""}" data-cfilter="reglementation">⚖️ Réglementation (${regCoursesCount})</button>
        <button class="tab-btn ${courseFilter === "technique" ? "active" : ""}" data-cfilter="technique">⚡ Technique (${techCoursesCount})</button>
        <button class="tab-btn ${courseFilter === "memos" ? "active" : ""}" data-cfilter="memos">🧠 Mémo Express (${totalMemos} astuces)</button>
      </div>

      ${courseFilter === "memos" ? `
        <div class="card mb-16">
          <div class="flex-between mb-12">
            <div>
              <h2 style="margin:0;font-size:1.18rem;color:var(--text-strong)">⚖️ Mémos Express — Réglementation ANFR</h2>
              <p style="margin:4px 0 0;font-size:0.86rem;color:var(--text-muted)">Tous les repères et astuces de mémorisation pour réussir l'épreuve de 15 minutes.</p>
            </div>
            <span class="badge badge-reg">20 Q / 15 min</span>
          </div>
          <div class="mnemonic-grid">
            ${App.COURSES.filter(c => c.category === "reglementation").flatMap(c => (c.mnemonics || []).map(m => `
              <div class="mnemonic-item" style="border-left-color:var(--amber)">
                <div class="flex-between">
                  <div class="mnemonic-label" style="color:var(--amber)">${m.label}</div>
                  <button class="btn btn-sm" style="padding:2px 8px;font-size:0.74rem" data-open-course="${c.id}">Ch. ${c.order} →</button>
                </div>
                <div>${m.trick}</div>
              </div>
            `)).join("")}
          </div>
        </div>

        <div class="card">
          <div class="flex-between mb-12">
            <div>
              <h2 style="margin:0;font-size:1.18rem;color:var(--text-strong)">⚡ Mémos Express — Technique &amp; Radioélectricité</h2>
              <p style="margin:4px 0 0;font-size:0.86rem;color:var(--text-muted)">Les formules mentales, astuces de calcul et pièges classiques de l'épreuve de 30 minutes.</p>
            </div>
            <span class="badge badge-tech">20 Q / 30 min</span>
          </div>
          <div class="mnemonic-grid">
            ${App.COURSES.filter(c => c.category === "technique").flatMap(c => (c.mnemonics || []).map(m => `
              <div class="mnemonic-item">
                <div class="flex-between">
                  <div class="mnemonic-label">${m.label}</div>
                  <button class="btn btn-sm" style="padding:2px 8px;font-size:0.74rem" data-open-course="${c.id}">Ch. ${c.order} →</button>
                </div>
                <div>${m.trick}</div>
              </div>
            `)).join("")}
          </div>
        </div>
      ` : `
        <div class="grid-2">
          ${filtered.map(c => {
            const done = state.completedCourses.includes(c.id);
            const qCount = App.QUESTIONS.filter(q => q.courseId === c.id).length;
            const memoCount = c.mnemonics ? c.mnemonics.length : 0;
            const cMetric = App.Neuro.getChapterMetrics(state, [c], App.QUESTIONS)[0];
            return `
              <div class="card card-interactive course-card" data-open-course="${c.id}">
                <div>
                  <div class="flex-between">
                    <span class="badge ${c.category === "reglementation" ? "badge-reg" : "badge-tech"}">
                      ${c.category === "reglementation" ? "Réglementation" : "Technique"} · Ch. ${c.order}
                    </span>
                    ${done ? `<span class="badge badge-green">✓ Maîtrisé</span>` : `<span style="font-size:0.8rem;color:var(--text-muted)">⏱ ${c.duration}</span>`}
                  </div>
                  <h3>${c.title}</h3>
                  <p>${c.summary}</p>
                </div>
                <div style="margin-top:auto">
                  <div class="flex-between" style="font-size:0.76rem;color:var(--text-muted);margin-bottom:5px">
                    <span>Rétention mémoire : <strong style="color:var(--text-strong)">${cMetric.avgRetention}%</strong></span>
                    ${cMetric.dueCount > 0 ? `<span style="color:var(--amber);font-weight:700">🔁 ${cMetric.dueCount} à revoir</span>` : `<span>${cMetric.seen}/${cMetric.total} QCM vus</span>`}
                  </div>
                  <div class="progress-bar small" style="margin-bottom:10px">
                    <div class="progress-fill ${cMetric.avgRetention >= 75 ? "" : "amber"}" style="width:${cMetric.avgRetention}%"></div>
                  </div>
                  <div class="flex-between" style="font-size:0.82rem;color:var(--text-muted);padding-top:8px;border-top:1px solid var(--border)">
                    <span>🧠 ${memoCount} mémos · ${qCount} QCM</span>
                    <span style="color:var(--cyan);font-weight:700">Lire le cours →</span>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `}
    `;
  }

  // ============================================================
  // 2B. VUE DÉDIÉE COURS AUDIO (12 PODCASTS PÉDAGOGIQUES HD)
  // ============================================================
  function renderAudioCourses() {
    const ar = App.AudioReader;
    const ast = ar ? ar.getState() : { active: false, playing: false, currentCourseId: null, activeVoice: "vivienne" };
    const voices = ar ? Object.values(ar.VOICES) : [];
    const filtered = App.COURSES.filter(c => audioFilter === "all" || c.category === audioFilter);
    const regCount = App.COURSES.filter(c => c.category === "reglementation").length;
    const techCount = App.COURSES.filter(c => c.category === "technique").length;

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">🎧 Cours Audio HAREC (Podcasts IA à 2 voix)</h1>
          <p class="page-subtitle">12 épisodes en dialogue naturel entre Claire (formatrice) et Marc (co-animateur), générés par IA vocale Gemini HD avec analogies, pièges ANFR et mini-quiz oral.</p>
        </div>
        <span class="badge badge-violet">🎙️ Claire &amp; Marc · Voix IA naturelles</span>
      </div>

      <div class="card mb-16">
        <div class="flex-between" style="gap:12px">
          <div>
            <strong style="color:var(--text-strong);display:block">🎙️ Format Podcast Conversationnel (Style NotebookLM)</strong>
            <span style="font-size:0.83rem;color:var(--text-muted)">Écoutez les épisodes à la suite en voiture, en marchant ou dans les transports — commandes compatibles écran verrouillé &amp; Bluetooth.</span>
          </div>
          <div class="flex-row">
            <button class="btn btn-primary btn-sm" data-audio-playlist="all">▶ Tout écouter (12 ép.)</button>
            <button class="btn btn-amber btn-sm" data-audio-playlist="reglementation">⚖️ Réglem. (${regCount})</button>
            <button class="btn btn-sm" data-audio-playlist="technique">⚡ Technique (${techCount})</button>
          </div>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${audioFilter === "all" ? "active" : ""}" data-afilter="all">Tous les épisodes (${App.COURSES.length})</button>
        <button class="tab-btn ${audioFilter === "reglementation" ? "active" : ""}" data-afilter="reglementation">⚖️ Réglementation (${regCount})</button>
        <button class="tab-btn ${audioFilter === "technique" ? "active" : ""}" data-afilter="technique">⚡ Technique (${techCount})</button>
      </div>

      <div class="grid-2">
        ${filtered.map(c => {
          const isCurrent = ast.active && ast.currentCourseId === c.id;
          const isPlaying = isCurrent && ast.playing;
          const durSec = ar?.getTrackDuration(c.id);
          const durLabel = durSec ? ar.fmtTime(durSec) : "~3 min";
          const qCount = App.QUESTIONS.filter(q => q.courseId === c.id).length;
          return `
            <div class="card audio-ep-card ${isCurrent ? "is-playing" : ""}">
              <div class="flex-between mb-12">
                <div class="flex-row">
                  <span class="badge ${c.category === "reglementation" ? "badge-reg" : "badge-tech"}">
                    ÉP. ${String(c.order).padStart(2, "0")} · ${c.category === "reglementation" ? "Réglementation" : "Technique"}
                  </span>
                  <span class="badge badge-violet">🧠 Mini-quiz oral</span>
                </div>
                <span class="mono" style="font-size:0.82rem;color:var(--text-muted)">⏱ ${durLabel}</span>
              </div>
              <h3 style="margin:0 0 6px;color:var(--text-strong);font-size:1.05rem">${c.title}</h3>
              <p style="margin:0 0 14px;color:var(--text-muted);font-size:0.86rem">${c.summary}</p>
              <div class="flex-between" style="padding-top:10px;border-top:1px solid var(--border)">
                <button class="btn ${isPlaying ? "btn-amber" : "btn-primary"} btn-sm" data-play-episode="${c.id}">
                  ${isPlaying ? "⏸ Pause" : (isCurrent ? "▶ Reprendre" : "▶ Écouter l'épisode")}
                </button>
                <div class="flex-row">
                  <button class="btn btn-sm" data-audio-to-qcm="${c.id}" title="Tester immédiatement ce chapitre en QCM">🎯 ${qCount} QCM</button>
                  <button class="btn btn-sm" data-audio-to-course="${c.id}" title="Voir les schémas du chapitre">📘 Fiche</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // ============================================================
  // 3. VUE ENTRAÎNEMENT QCM (+ GÉNÉRATEUR CALCULS INFINIS)
  // ============================================================
  function startPractice(mode, extra = null) {
    let qs = [];
    let title = "";
    let isInfiniteCalc = false;

    if (mode === "neuro") {
      title = "🧠 Session Neuro Quotidienne (Entrelacée & Espacée)";
      qs = App.Neuro.buildDailyNeuroSession(state, App.QUESTIONS, App.COURSES, App.generateCalcQuestion);
    } else if (mode === "due") {
      title = "🔁 Révisions dues (Courbe d'Ebbinghaus)";
      qs = App.Neuro.getDueQuestions(state, App.QUESTIONS);
    } else if (mode === "calc") {
      isInfiniteCalc = true;
      title = "Calculs techniques aléatoires (illimité)";
      qs = [App.generateCalcQuestion()];
    } else if (mode === "reglementation") {
      title = "Entraînement Réglementation";
      qs = shuffle(App.QUESTIONS.filter(q => q.category === "reglementation"));
    } else if (mode === "technique") {
      title = "Entraînement Technique";
      qs = shuffle(App.QUESTIONS.filter(q => q.category === "technique"));
    } else if (mode === "wrong") {
      const wrongIds = Object.keys(state.answeredQuestions).filter(id => !state.answeredQuestions[id].correct);
      title = "Révision de mes erreurs";
      qs = shuffle(App.QUESTIONS.filter(q => wrongIds.includes(q.id)));
    } else if (mode === "bookmarks") {
      title = "Mes questions favorites";
      qs = shuffle(App.QUESTIONS.filter(q => state.bookmarks.includes(q.id)));
    } else if (mode === "chapter" && extra) {
      const c = App.COURSES.find(x => x.id === extra);
      title = c ? `Chapitre : ${c.title}` : "Chapitre";
      qs = shuffle(App.QUESTIONS.filter(q => q.courseId === extra));
    } else {
      title = "Entraînement Mixte complet";
      qs = shuffle(App.QUESTIONS);
    }

    if (qs.length === 0) {
      toast("Aucune question disponible pour ce filtre.");
      return;
    }

    practiceSession = {
      mode,
      title,
      isInfiniteCalc,
      questions: qs,
      index: 0,
      selected: null,
      confidence: "normal", // "guess" | "normal" | "sure"
      score: 0,
      answeredCount: 0,
      combo: 0,
      bestCombo: 0,
      sessionXp: 0,
      hypercorrections: 0,
      finished: false
    };
    currentView = "practice";
    $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === "practice"));
    $$(".mob-nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === "practice"));
    render();
  }

  function renderPractice() {
    if (!practiceSession) {
      const st = computeStats();
      const dueCount = App.Neuro.getDueQuestions(state, App.QUESTIONS).length;
      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">Entraînement QCM adaptatif</h1>
            <p class="page-subtitle">Correction immédiate, répétition espacée SM-2, calibration métacognitive et combos XP.</p>
          </div>
          <span class="badge badge-tech">${App.QUESTIONS.length} questions + calculs infinis</span>
        </div>

        <div class="grid-2 mb-16">
          <div class="card card-interactive neuro-feature-card" data-start-practice="neuro">
            <div class="flex-between mb-12">
              <span class="badge badge-violet">🧠 Recommandé · 5 min</span>
              <span class="badge badge-green">10 questions mixtes</span>
            </div>
            <h3 style="margin:0 0 6px;color:var(--text-strong);font-size:1.14rem">Session Neuro Quotidienne (Entrelacement)</h3>
            <p style="margin:0;color:var(--text-muted);font-size:0.88rem">Mix optimal calculé pour votre mémoire : révisions SRS dues + chapitres fragiles + nouvelles notions + 1 calcul RF.</p>
          </div>
          <div class="card ${dueCount ? "card-interactive" : ""}" ${dueCount ? 'data-start-practice="due"' : 'style="opacity:0.65"'}>
            <div class="flex-between mb-12">
              <span class="badge ${dueCount ? "badge-reg" : "badge-green"}">🔁 Courbe d'Ebbinghaus</span>
              <span class="mono" style="font-weight:800;color:${dueCount ? "var(--amber)" : "var(--green)"}">${dueCount} due(s)</span>
            </div>
            <h3 style="margin:0 0 6px;color:var(--text-strong);font-size:1.14rem">Révisions espacées du jour (SRS)</h3>
            <p style="margin:0;color:var(--text-muted);font-size:0.88rem">${dueCount ? "Consolidez les notions prêtes à s'effacer avant de les oublier." : "Bravo ! Toutes vos révisions espacées sont à jour."}</p>
          </div>
        </div>

        <div class="grid-3 mb-16">
          <div class="card card-interactive" data-start-practice="reglementation">
            <div class="badge badge-reg mb-12">${st.regTotal} questions</div>
            <h3 style="margin:0 0 6px;color:var(--text-strong)">Réglementation</h3>
            <p style="margin:0;color:var(--text-muted);font-size:0.88rem">Bandes, puissances, UIT/CEPT, code Q, classes d'émission, sécurité &amp; CEM.</p>
          </div>
          <div class="card card-interactive" data-start-practice="technique">
            <div class="badge badge-tech mb-12">${st.techTotal} questions</div>
            <h3 style="margin:0 0 6px;color:var(--text-strong)">Technique</h3>
            <p style="margin:0;color:var(--text-muted);font-size:0.88rem">Loi d'Ohm, dB, réactance, RLC, superhétérodyne, antennes, lignes/ROS et propagation.</p>
          </div>
          <div class="card card-interactive" data-start-practice="calc">
            <div class="badge badge-violet mb-12">∞ Infini</div>
            <h3 style="margin:0 0 6px;color:var(--text-strong)">Calculs RF générés</h3>
            <p style="margin:0;color:var(--text-muted);font-size:0.88rem">Série infinie de problèmes chiffrés aléatoires (Ohm, λ, dipôle, dB, ROS, FI, Carson).</p>
          </div>
        </div>

        <div class="grid-3">
          <div class="card card-interactive" data-start-practice="all">
            <div class="badge badge-green mb-12">Complet</div>
            <h3 style="margin:0 0 6px;color:var(--text-strong)">Mixte Réglementation + Technique</h3>
            <p style="margin:0;color:var(--text-muted);font-size:0.88rem">Toute la banque mélangée pour varier les sujets.</p>
          </div>
          <div class="card ${st.wrongIds.length ? "card-interactive" : ""}" ${st.wrongIds.length ? 'data-start-practice="wrong"' : 'style="opacity:0.6"'}>
            <div class="badge badge-red mb-12">${st.wrongIds.length} question(s)</div>
            <h3 style="margin:0 0 6px;color:var(--text-strong)">Mes erreurs à revoir</h3>
            <p style="margin:0;color:var(--text-muted);font-size:0.88rem">Cible uniquement les questions auxquelles vous avez échoué.</p>
          </div>
          <div class="card ${state.bookmarks.length ? "card-interactive" : ""}" ${state.bookmarks.length ? 'data-start-practice="bookmarks"' : 'style="opacity:0.6"'}>
            <div class="badge badge-reg mb-12">${state.bookmarks.length} favori(s)</div>
            <h3 style="margin:0 0 6px;color:var(--text-strong)">Mes favoris ⭐</h3>
            <p style="margin:0;color:var(--text-muted);font-size:0.88rem">Retrouvez les questions marquées pour une révision rapide.</p>
          </div>
        </div>
      `;
    }

    if (practiceSession.finished) {
      const pct = Math.round((practiceSession.score / practiceSession.answeredCount) * 100) || 0;
      return `
        <div class="card qcm-box" style="text-align:center;padding:34px">
          <div class="badge ${pct >= 50 ? "badge-green" : "badge-red"} mb-12">Session terminée</div>
          <h1 class="page-title">${practiceSession.score} / ${practiceSession.answeredCount} (${pct} %)</h1>
          <p class="page-subtitle mb-16">${practiceSession.title}</p>
          <div class="flex-row mb-16" style="justify-content:center;gap:10px">
            <span class="badge badge-violet">⚡ +${practiceSession.sessionXp} XP gagnés</span>
            <span class="badge badge-reg">🔥 Meilleur combo : ×${practiceSession.bestCombo}</span>
            ${practiceSession.hypercorrections > 0 ? `<span class="badge badge-tech">🧠 ${practiceSession.hypercorrections} hypercorrection(s)</span>` : ""}
          </div>
          <div class="flex-row" style="justify-content:center">
            <button class="btn btn-neuro" id="practice-replay-neuro">🧠 Nouvelle session Neuro</button>
            <button class="btn btn-primary" id="practice-quit">Retour aux modes</button>
            <button class="btn" data-go="dashboard">Tableau de bord</button>
          </div>
        </div>
      `;
    }

    const q = practiceSession.questions[practiceSession.index];
    const isGenerated = practiceSession.isInfiniteCalc || Boolean(q._isGenerated);
    const isBookmarked = !isGenerated && state.bookmarks.includes(q.id);
    const letters = ["A", "B", "C", "D"];
    const answered = practiceSession.selected !== null;
    const isCorrect = answered && practiceSession.selected === q.answer;
    const isHypercorrection = answered && !isCorrect && practiceSession.confidence === "sure";
    const srsEntry = !isGenerated ? state.srs?.[q.id] : null;
    const nextReviewStr = srsEntry ? App.Neuro.formatInterval(srsEntry.interval) : null;

    return `
      <div class="qcm-box">
        <div class="qcm-meta">
          <button class="btn btn-sm" id="practice-quit">← Changer de mode</button>
          <div class="flex-row">
            ${practiceSession.combo >= 2 ? `<span class="combo-pill">🔥 Série ×${practiceSession.combo}</span>` : ""}
            <span class="badge ${q.category === "reglementation" ? "badge-reg" : "badge-tech"}">
              ${q.category === "reglementation" ? "Réglementation" : "Technique"}
            </span>
            <span class="mono" style="font-size:0.86rem;color:var(--text-muted)">
              ${practiceSession.isInfiniteCalc ? `Exercice #${practiceSession.index + 1}` : `Question ${practiceSession.index + 1} / ${practiceSession.questions.length}`}
            </span>
            <span class="badge badge-green">Score : ${practiceSession.score}/${practiceSession.answeredCount}</span>
          </div>
        </div>

        ${!practiceSession.isInfiniteCalc ? `
          <div class="progress-bar small mb-12">
            <div class="progress-fill" style="width:${Math.round(((practiceSession.index + (answered ? 1 : 0)) / practiceSession.questions.length) * 100)}%"></div>
          </div>
        ` : ""}

        <div class="card">
          <div class="flex-between mb-12">
            <div class="flex-row">
              <span class="mono" style="font-size:0.78rem;color:var(--text-muted)">ID : ${q.id}</span>
              ${q._neuroTag ? `<span class="badge badge-violet">${q._neuroTag}</span>` : ""}
              ${q.period ? `<span class="badge badge-violet">${q.period}</span>` : ""}
            </div>
            <div class="flex-row">
              ${!isGenerated ? `
                <button class="btn btn-sm" id="practice-bookmark" title="Raccourci clavier : F">${isBookmarked ? "★ Favori" : "☆ Favori"}</button>
              ` : `<span class="badge badge-violet">Généré dynamiquement</span>`}
            </div>
          </div>

          ${q.schematic && App.Q_SCHEMATICS && App.Q_SCHEMATICS[q.schematic] ? `<div class="diagram-box" style="margin:8px 0 14px">${App.Q_SCHEMATICS[q.schematic]()}</div>` : ""}

          <h2 class="qcm-question">${q.question}</h2>

          ${!answered ? `
            <div class="confidence-bar" role="group" aria-label="Niveau de confiance (métacognition)">
              <span class="confidence-label">Confiance :</span>
              <button class="conf-pill ${practiceSession.confidence === "guess" ? "active" : ""}" data-conf="guess" title="J'hésite ou je tente au hasard">🤔 J'hésite</button>
              <button class="conf-pill ${practiceSession.confidence === "normal" ? "active" : ""}" data-conf="normal" title="Confiance normale">👍 Normal</button>
              <button class="conf-pill ${practiceSession.confidence === "sure" ? "active" : ""}" data-conf="sure" title="+5 XP bonus si juste · Effet Hypercorrection si erreur">🎯 Certain (+5 XP)</button>
            </div>
          ` : ""}

          <div class="choices-list">
            ${q.choices.map((ch, idx) => {
              let cls = "choice-btn";
              if (answered) {
                if (idx === q.answer) cls += " correct";
                else if (idx === practiceSession.selected) cls += " wrong";
              }
              return `
                <button class="${cls}" data-practice-choice="${idx}" ${answered ? "disabled" : ""}>
                  <span class="choice-key">${letters[idx]}</span>
                  <span>${ch}</span>
                </button>
              `;
            }).join("")}
          </div>

          ${!answered ? `<div class="kbd-hint">Raccourcis : <kbd>A</kbd>–<kbd>D</kbd> ou <kbd>1</kbd>–<kbd>4</kbd> pour répondre · <kbd>F</kbd> favori</div>` : ""}

          ${answered ? `
            <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
              <div class="flex-between">
                <strong>${isCorrect ? "✅ Bonne réponse !" : "❌ Mauvaise réponse."}</strong>
                ${nextReviewStr ? `<span class="badge ${isCorrect ? "badge-green" : "badge-reg"}">🔁 Prochain rappel : ${nextReviewStr}</span>` : ""}
              </div>
              ${isHypercorrection ? `
                <div class="hypercorrection-note">
                  ⚡ <strong>Effet d'hypercorrection :</strong> vous étiez certain mais c'était un piège ! En neurosciences, cette surprise déclenche un pic de mémorisation qui grave durablement la vraie règle.
                </div>
              ` : ""}
              <p style="margin:8px 0 0">${q.explanation}</p>
            </div>
            <div class="flex-between mt-16">
              <button class="btn btn-sm" id="practice-finish">Terminer la session</button>
              <button class="btn btn-primary" id="practice-next">
                ${practiceSession.isInfiniteCalc ? "Nouvel exercice →" : (practiceSession.index + 1 < practiceSession.questions.length ? "Question suivante (Entrée) →" : "Voir le bilan →")}
              </button>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  // ============================================================
  // 3B. VUE SPRINT RÉFLEXE 60 SECONDES (AUTOMATISATION COGNITIVE)
  // ============================================================
  function stopSprintTimer() {
    if (sprintTimerHandle) { clearInterval(sprintTimerHandle); sprintTimerHandle = null; }
    if (sprintNextTimeout) { clearTimeout(sprintNextTimeout); sprintNextTimeout = null; }
  }

  function startSprint(deckId) {
    stopSprintTimer();
    const pool = App.Sprint.buildPool(deckId);
    const deckTitle = deckId === "all" ? "🔥 Mixte Ultime (Tous réflexes)" : `${App.Sprint.DECKS[deckId].icon} ${App.Sprint.DECKS[deckId].title}`;
    sprintSession = {
      deckId,
      title: deckTitle,
      pool,
      index: 0,
      remainingMs: App.Sprint.DURATION_SEC * 1000,
      totalMs: App.Sprint.DURATION_SEC * 1000,
      score: 0,
      answered: 0,
      combo: 0,
      bestCombo: 0,
      mistakes: [],
      lastFlash: null, // { picked, answer, ok }
      locked: false,
      finished: false,
      isNewRecord: false,
      xpEarned: 0
    };

    sprintTimerHandle = setInterval(() => {
      if (!sprintSession || sprintSession.finished) return stopSprintTimer();
      sprintSession.remainingMs = Math.max(0, sprintSession.remainingMs - 200);
      const sec = Math.ceil(sprintSession.remainingMs / 1000);
      const pct = Math.min(100, (sprintSession.remainingMs / sprintSession.totalMs) * 100);
      const tEl = $("#sprint-timer-val");
      const barEl = $("#sprint-timer-fill");
      if (tEl) {
        tEl.textContent = `${sec} s`;
        tEl.classList.toggle("urgent", sec <= 10);
      }
      if (barEl) {
        barEl.style.width = `${pct.toFixed(1)}%`;
        barEl.classList.toggle("urgent", sec <= 10);
      }
      if (sprintSession.remainingMs <= 0) finishSprint();
    }, 200);

    currentView = "sprint";
    $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === "sprint"));
    render();
  }

  function finishSprint() {
    if (!sprintSession || sprintSession.finished) return;
    stopSprintTimer();
    sprintSession.finished = true;

    if (!state.sprintRecords || typeof state.sprintRecords !== "object") state.sprintRecords = {};
    const prevBest = Number(state.sprintRecords[sprintSession.deckId]) || 0;
    const isNewRecord = sprintSession.score > prevBest && sprintSession.score > 0;
    if (isNewRecord) state.sprintRecords[sprintSession.deckId] = sprintSession.score;
    sprintSession.isNewRecord = isNewRecord;

    const xpEarned = sprintSession.score * 3 + (isNewRecord ? 25 : 0);
    sprintSession.xpEarned = xpEarned;
    if (xpEarned > 0) {
      grantNeuroReward(xpEarned, {
        countAction: true,
        combo: sprintSession.bestCombo,
        label: isNewRecord ? `🏆 RECORD ! +${xpEarned} XP` : `⚡ +${xpEarned} XP`
      });
    } else {
      saveState();
    }
    if (isNewRecord) {
      App.Neuro?.playLevelUp();
      App.Neuro?.burstConfetti(45);
    }
    render();
  }

  function handleSprintAnswer(choiceIdx) {
    if (!sprintSession || sprintSession.finished || sprintSession.locked) return;
    const item = sprintSession.pool[sprintSession.index];
    if (!item) return;
    const ok = choiceIdx === item.answer;
    sprintSession.locked = true;
    sprintSession.answered++;
    sprintSession.lastFlash = { picked: choiceIdx, answer: item.answer, ok };

    if (ok) {
      sprintSession.score++;
      sprintSession.combo++;
      if (sprintSession.combo > sprintSession.bestCombo) sprintSession.bestCombo = sprintSession.combo;
      App.Neuro?.playCorrect(sprintSession.combo);
      // Bonus +2 s toutes les 5 bonnes réponses d'affilée !
      if (sprintSession.combo > 0 && sprintSession.combo % 5 === 0) {
        sprintSession.remainingMs = Math.min(sprintSession.totalMs, sprintSession.remainingMs + 2000);
        App.Neuro?.floatXp(`🔥 ×${sprintSession.combo} · +2 s !`, true);
      }
    } else {
      sprintSession.combo = 0;
      App.Neuro?.playWrong();
      sprintSession.mistakes.push({ q: item.q, expected: item.a, picked: item.choices[choiceIdx] });
    }
    render();

    sprintNextTimeout = setTimeout(() => {
      if (!sprintSession || sprintSession.finished) return;
      sprintSession.index++;
      if (sprintSession.index >= sprintSession.pool.length) {
        sprintSession.pool = App.Sprint.buildPool(sprintSession.deckId);
        sprintSession.index = 0;
      }
      sprintSession.lastFlash = null;
      sprintSession.locked = false;
      render();
    }, ok ? 240 : 680);
  }

  function renderSprint() {
    const recs = state.sprintRecords || {};
    if (!sprintSession) {
      const decks = Object.values(App.Sprint.DECKS);
      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">⚡ Sprint Réflexe 60 secondes</h1>
            <p class="page-subtitle">Automatisez les chiffres clés de l'examen ANFR sous chrono : +2 s bonus à chaque série de 5, zéro temps mort.</p>
          </div>
          <span class="badge badge-reg">Fluidité · 45 s/Q le jour J</span>
        </div>

        <div class="neuro-tip-inline mb-16">
          <span>🧠 <strong>Automatisation cognitive :</strong> Libérer votre mémoire de travail sur les puissances, classes UIT et dB vous laisse toute votre énergie mentale pour les schémas complexes à l'examen.</span>
        </div>

        <div class="card card-interactive neuro-feature-card mb-16" data-start-sprint="all">
          <div class="flex-between">
            <div>
              <span class="badge badge-violet mb-12">🔥 Défi Ultime · 74 réflexes mélangés</span>
              <h2 style="margin:4px 0 6px;font-size:1.2rem;color:var(--text-strong)">Mixte Ultime — Tous les réflexes ANFR / HAREC</h2>
              <p style="margin:0;color:var(--text-muted);font-size:0.88rem">Bandes &amp; puissances, classes d'émission UIT, Code Q, préfixes DROM-COM, décibels et calculs flash entrelacés.</p>
            </div>
            <div style="text-align:right">
              <div style="font-size:0.78rem;color:var(--text-muted)">Record perso</div>
              <div class="mono" style="font-size:1.6rem;font-weight:800;color:var(--amber)">🏆 ${recs.all || 0}</div>
              <span class="btn btn-neuro btn-sm mt-12">▶ Lancer 60 s</span>
            </div>
          </div>
        </div>

        <div class="grid-2">
          ${decks.map(d => `
            <div class="card card-interactive" data-start-sprint="${d.id}">
              <div class="flex-between mb-12">
                <span class="badge ${d.badge}">${d.icon} ${d.items.length} réflexes</span>
                <span class="mono" style="font-weight:800;color:var(--amber)">🏆 Record : ${recs[d.id] || 0}</span>
              </div>
              <h3 style="margin:0 0 6px;color:var(--text-strong);font-size:1.08rem">${d.title}</h3>
              <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.86rem">${d.subtitle}</p>
              <span style="color:var(--cyan);font-weight:700;font-size:0.86rem">▶ Démarrer le sprint 60 s →</span>
            </div>
          `).join("")}
        </div>
      `;
    }

    if (sprintSession.finished) {
      const acc = sprintSession.answered ? Math.round((sprintSession.score / sprintSession.answered) * 100) : 0;
      const best = (state.sprintRecords || {})[sprintSession.deckId] || sprintSession.score;
      return `
        <div class="card qcm-box" style="text-align:center;padding:32px">
          <div class="badge ${sprintSession.isNewRecord ? "badge-green" : "badge-violet"} mb-12" style="font-size:0.9rem;padding:6px 14px">
            ${sprintSession.isNewRecord ? "🏆 NOUVEAU RECORD PERSONNEL !" : "⏱️ SPRINT TERMINÉ !"}
          </div>
          <h1 class="page-title" style="font-size:2.3rem">${sprintSession.score} bonnes réponses</h1>
          <p class="page-subtitle mb-16">${sprintSession.title}</p>

          <div class="flex-row mb-16" style="justify-content:center;gap:10px">
            <span class="badge badge-green">🎯 Précision : ${acc} % (${sprintSession.score}/${sprintSession.answered})</span>
            <span class="badge badge-reg">🔥 Meilleur combo : ×${sprintSession.bestCombo}</span>
            <span class="badge badge-tech">🏆 Record : ${best}</span>
            <span class="badge badge-violet">⚡ +${sprintSession.xpEarned} XP</span>
          </div>

          <div class="flex-row" style="justify-content:center">
            <button class="btn btn-neuro" id="sprint-replay">⚡ Rejouer ce sprint</button>
            <button class="btn btn-primary" id="sprint-modes">Autres thèmes</button>
            <button class="btn" data-go="dashboard">Tableau de bord</button>
          </div>
        </div>

        ${sprintSession.mistakes.length > 0 ? `
          <div class="card qcm-box mt-20">
            <h2 style="margin:0 0 12px;font-size:1.08rem;color:var(--text-strong)">🔁 Erreurs du sprint à retenir (${sprintSession.mistakes.length})</h2>
            <div style="display:flex;flex-direction:column;gap:8px">
              ${sprintSession.mistakes.map(m => `
                <div style="padding:10px 12px;border-radius:8px;background:var(--bg-input);border-left:3px solid var(--red);font-size:0.88rem">
                  <strong style="color:var(--text-strong)">${escapeHtml(m.q)}</strong><br/>
                  <span style="color:var(--red)">Ta réponse : ${escapeHtml(m.picked)}</span> ·
                  <span style="color:var(--green);font-weight:700">Bonne réponse : ${escapeHtml(m.expected)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      `;
    }

    const item = sprintSession.pool[sprintSession.index];
    const sec = Math.ceil(sprintSession.remainingMs / 1000);
    const pct = Math.min(100, (sprintSession.remainingMs / sprintSession.totalMs) * 100);
    const letters = ["A", "B", "C", "D"];
    const fl = sprintSession.lastFlash;
    const cardCls = fl ? (fl.ok ? "flash-ok" : "flash-wrong") : "";

    return `
      <div style="max-width:720px;margin:0 auto">
        <div class="sprint-hud">
          <button class="btn btn-sm" id="sprint-quit">← Quitter</button>
          <div class="flex-row">
            ${sprintSession.combo >= 2 ? `<span class="combo-pill">🔥 ×${sprintSession.combo}</span>` : ""}
            <span class="badge badge-green" style="font-size:0.9rem">Score : ${sprintSession.score}</span>
            <div class="exam-timer ${sec <= 10 ? "urgent" : ""}" id="sprint-timer-val">${sec} s</div>
          </div>
        </div>

        <div class="sprint-timer-bar">
          <div class="sprint-timer-fill ${sec <= 10 ? "urgent" : ""}" id="sprint-timer-fill" style="width:${pct.toFixed(1)}%"></div>
        </div>

        <div class="card sprint-card ${cardCls}">
          <span class="badge badge-violet">${sprintSession.title}</span>
          <div class="sprint-question">${escapeHtml(item.q)}</div>

          <div class="sprint-choice-grid">
            ${item.choices.map((ch, idx) => {
              let cls = "sprint-choice-btn";
              if (fl) {
                if (idx === fl.answer) cls += " correct";
                else if (idx === fl.picked) cls += " wrong";
              }
              return `
                <button class="${cls}" data-sprint-choice="${idx}" ${sprintSession.locked ? "disabled" : ""}>
                  <span class="choice-key">${letters[idx]}</span>
                  <span>${escapeHtml(ch)}</span>
                </button>
              `;
            }).join("")}
          </div>

          <div class="kbd-hint" style="text-align:center;margin-top:16px">
            Touches rapides : <kbd>A</kbd>–<kbd>D</kbd> ou <kbd>1</kbd>–<kbd>4</kbd> · Bonus <strong>+2 s</strong> tous les 5 combos !
          </div>
        </div>
      </div>
    `;
  }

  // ============================================================
  // 4. VUE EXAMEN BLANC ANFR CHRONOMÉTRÉ (TIRAGE PONDÉRÉ ANNALES 2016–2026)
  // ============================================================
  let lastExamQuestionIds = new Set();

  function stopExamTimer() {
    if (examTimerHandle) {
      clearInterval(examTimerHandle);
      examTimerHandle = null;
    }
  }

  function pickFresh(pool, count, usedIds) {
    const available = pool.filter(q => !usedIds.has(q.id));
    const unseenLast = shuffle(available.filter(q => !lastExamQuestionIds.has(q.id)));
    const seenLast = shuffle(available.filter(q => lastExamQuestionIds.has(q.id)));
    const picked = [...unseenLast, ...seenLast].slice(0, count);
    picked.forEach(q => usedIds.add(q.id));
    return picked;
  }

  function drawOfficialExam(category) {
    const used = new Set();
    const out = [];
    const byCourse = (cid) => App.QUESTIONS.filter(q => q.category === category && q.courseId === cid);

    if (category === "reglementation") {
      // Répartition pondérée ANFR officielle (20 questions)
      const quotas = [
        ["reg-1", 5], // UIT, CEPT, ANFR, Classes d'émission
        ["reg-2", 5], // Indicatifs, Code Q, OTAN, Trafic
        ["reg-3", 6], // Bandes, Puissances, Plans de bandes
        ["reg-4", 4]  // Sécurité, CEM, Journal de trafic, Déclaration
      ];
      quotas.forEach(([cid, n]) => out.push(...pickFresh(byCourse(cid), n, used)));
    } else {
      // Répartition pondérée ANFR officielle Technique (20 questions, incluant 2-3 schémas SVG)
      const schemPool = App.QUESTIONS.filter(q => q.category === "technique" && q.schematic);
      out.push(...pickFresh(schemPool, 3, used));
      const quotas = [
        ["tech-1", 2], // Électricité / Loi d'Ohm / Résistances
        ["tech-2", 3], // Alternatif / L-C / dB / Transfo
        ["tech-3", 2], // RLC / Filtres / Semi-conducteurs (en plus des schémas)
        ["tech-4", 3], // TX / RX / Modulations / DSP-SDR
        ["tech-5", 2], // Antennes
        ["tech-7", 2], // Lignes de transmission / Coax / ROS / Balun
        ["tech-8", 2], // Propagation / Ionosphère
        ["tech-6", 1]  // Mesures & Station
      ];
      quotas.forEach(([cid, n]) => out.push(...pickFresh(byCourse(cid), n, used)));
    }

    // Top up if ever under 20
    if (out.length < 20) {
      const rest = App.QUESTIONS.filter(q => q.category === category);
      out.push(...pickFresh(rest, 20 - out.length, used));
    }
    return shuffle(out).slice(0, 20);
  }

  function startExam(type) {
    stopExamTimer();
    let questions = [];
    let durationSec = 900;
    let label = "";

    if (type === "reglementation") {
      label = "Réglementation ANFR (Annales 2016–2026)";
      questions = drawOfficialExam("reglementation");
      durationSec = 15 * 60;
    } else if (type === "technique") {
      label = "Technique ANFR (Annales 2016–2026)";
      questions = drawOfficialExam("technique");
      durationSec = 30 * 60;
    } else {
      label = "Examen Complet HAREC (Annales 2016–2026)";
      const r = drawOfficialExam("reglementation");
      const t = drawOfficialExam("technique");
      questions = [...r, ...t];
      durationSec = 45 * 60;
    }

    lastExamQuestionIds = new Set(questions.map(q => q.id));

    examSession = {
      type,
      label: examLiveFeedback ? `${label} · Révision` : label,
      liveFeedback: examLiveFeedback,
      questions,
      answers: new Array(questions.length).fill(null),
      flagged: new Array(questions.length).fill(false),
      index: 0,
      remainingSec: durationSec,
      totalSec: durationSec,
      finished: false,
      reviewFilter: "all"
    };

    examTimerHandle = setInterval(() => {
      if (!examSession || examSession.finished) return stopExamTimer();
      examSession.remainingSec--;
      const timerEl = $("#exam-timer-val");
      if (timerEl) {
        timerEl.textContent = formatTime(Math.max(0, examSession.remainingSec));
        timerEl.classList.toggle("urgent", examSession.remainingSec <= 120);
      }
      if (examSession.remainingSec <= 0) {
        finishExam(true);
      }
    }, 1000);

    render();
  }

  function finishExam(auto = false) {
    if (!examSession || examSession.finished) return;
    stopExamTimer();
    examSession.finished = true;

    let regScore = 0, regTotal = 0, techScore = 0, techTotal = 0;
    examSession.questions.forEach((q, idx) => {
      const ok = examSession.answers[idx] === q.answer;
      if (q.category === "reglementation") { regTotal++; if (ok) regScore++; }
      else { techTotal++; if (ok) techScore++; }

      // Save to question history + SM-2 SRS
      const prev = state.answeredQuestions[q.id] || { attempts: 0, wrongCount: 0, correct: false };
      prev.attempts++;
      prev.correct = ok;
      if (!ok) prev.wrongCount++;
      state.answeredQuestions[q.id] = prev;
      App.Neuro?.recordSrs(state, q.id, ok ? 3 : 1);
    });

    const total = examSession.questions.length;
    const score = regScore + techScore;
    let passed = false;
    if (examSession.type === "full") passed = regScore >= 10 && techScore >= 10;
    else passed = score >= 10;

    examSession.result = { regScore, regTotal, techScore, techTotal, score, total, passed };

    state.examHistory.push({
      date: new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }),
      label: examSession.label,
      score,
      total,
      passed
    });
    const xpGain = passed ? 120 : 40;
    grantNeuroReward(xpGain, { countAction: true, label: passed ? `🏆 ADMIS ! +${xpGain} XP` : `+${xpGain} XP` });
    if (passed) {
      App.Neuro?.playLevelUp();
      App.Neuro?.burstConfetti(55);
    }

    if (auto) toast("⏱ Temps écoulé ! Votre examen blanc a été corrigé automatiquement.");
    render();
  }

  function renderExam() {
    const st = computeStats();
    if (!examSession) {
      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">Simulateur d'Examen Blanc ANFR</h1>
            <p class="page-subtitle">Tirage pondéré façon ANFR dans une banque de <strong>${App.QUESTIONS.length} questions d'annales (2016–2026)</strong>, chronomètre réel et barème officiel (+1 / 0 sans points négatifs).</p>
          </div>
          <span class="badge badge-violet">Annales 2016–2026 · ${st.regTotal} Régl. + ${st.techTotal} Tech.</span>
        </div>

        <div class="card mb-16">
          <div class="flex-between" style="gap:12px">
            <div>
              <strong style="color:var(--text-strong);display:block">Mode de correction de l'examen</strong>
              <span style="font-size:0.83rem;color:var(--text-muted)">
                ${examLiveFeedback
                  ? "🎓 <strong>Mode Révision :</strong> affiche immédiatement la bonne réponse + l'explication après chaque question, avec votre <strong>quota ANFR (10/20)</strong> en direct au-dessus !"
                  : "⏱️ <strong>Conditions réelles ANFR :</strong> aucun indice pendant l'épreuve, note et correction complète uniquement après avoir rendu la copie."}
              </span>
            </div>
            <div class="tabs" style="margin:0">
              <button class="tab-btn ${examLiveFeedback ? "active" : ""}" data-exam-mode="live">🎓 Correction immédiate + Quota</button>
              <button class="tab-btn ${!examLiveFeedback ? "active" : ""}" data-exam-mode="real">⏱️ Conditions réelles</button>
            </div>
          </div>
        </div>

        <div class="grid-3 mb-16">
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px">
            <div>
              <div class="badge badge-reg mb-12">Épreuve 1 · Tirage sur ${st.regTotal} Q</div>
              <h2 style="margin:0 0 8px;font-size:1.2rem;color:var(--text-strong)">Réglementation</h2>
              <p style="margin:0;color:var(--text-muted);font-size:0.9rem">
                <strong>20 questions · 15 minutes</strong><br/>
                Tirage équilibré : 5 UIT/CEPT/Classes · 5 Indicatifs/Code Q · 6 Bandes/Puissances · 4 Sécurité/CEM. Seuil 10/20.
              </p>
            </div>
            <button class="btn btn-amber" data-start-exam="reglementation">Démarrer (15 min)</button>
          </div>

          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px">
            <div>
              <div class="badge badge-tech mb-12">Épreuve 2 · Tirage sur ${st.techTotal} Q</div>
              <h2 style="margin:0 0 8px;font-size:1.2rem;color:var(--text-strong)">Technique + Schémas SVG</h2>
              <p style="margin:0;color:var(--text-muted);font-size:0.9rem">
                <strong>20 questions · 30 minutes</strong><br/>
                Tirage équilibré sur les 8 chapitres (dont 3 schémas de composants/filtres + DSP/SDR, Antennes, ROS, Propagation). Seuil 10/20.
              </p>
            </div>
            <button class="btn btn-primary" data-start-exam="technique">Démarrer (30 min)</button>
          </div>

          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;border-color:rgba(6,182,212,0.4)">
            <div>
              <div class="badge badge-green mb-12">Simulation intégrale</div>
              <h2 style="margin:0 0 8px;font-size:1.2rem;color:var(--text-strong)">Examen Complet HAREC</h2>
              <p style="margin:0;color:var(--text-muted);font-size:0.9rem">
                <strong>40 questions · 45 minutes</strong><br/>
                20 Réglementation + 20 Technique avec anti-répétition entre sessions. Il faut ≥ 10/20 à chacune des deux parties.
              </p>
            </div>
            <button class="btn btn-primary" data-start-exam="full">Lancer l'examen complet</button>
          </div>
        </div>

        <div class="card" style="font-size:0.86rem;color:var(--text-muted)">
          <strong style="color:var(--text-strong)">ℹ️ À propos de la banque d'annales (2016–2026) :</strong>
          L'ANFR ne publie pas officiellement sa base confidentielle, mais cette banque de <strong>${App.QUESTIONS.length} questions vérifiées</strong> rassemble les thèmes, calculs, schémas normalisés et réformes issus des 10 dernières années de comptes-rendus d'examens de la communauté radioamateur française (réformes 2019–2026 : gratuité, bande 60 m, suppression des points négatifs, notions DSP/SDR).
        </div>
      `;
    }

    if (examSession.finished) {
      const r = examSession.result;
      const elapsed = formatTime(examSession.totalSec - examSession.remainingSec);
      const filtered = examSession.questions.map((q, i) => ({ q, i, userAns: examSession.answers[i] }))
        .filter(item => examSession.reviewFilter === "all" || item.userAns !== item.q.answer);

      // Build chapter diagnostic breakdown
      const byTheme = new Map();
      examSession.questions.forEach((q, i) => {
        const c = App.COURSES.find(x => x.id === q.courseId);
        const key = q.courseId || q.category;
        const name = c ? `Ch. ${c.order} — ${c.title.split("(")[0].trim()}` : q.category;
        if (!byTheme.has(key)) byTheme.set(key, { name, ok: 0, total: 0 });
        const entry = byTheme.get(key);
        entry.total++;
        if (examSession.answers[i] === q.answer) entry.ok++;
      });

      return `
        <div class="card mb-16" style="text-align:center;padding:28px">
          <div class="badge ${r.passed ? "badge-green" : "badge-red"} mb-12" style="font-size:0.9rem;padding:6px 14px">
            ${r.passed ? "🎉 ADMIS À L'ÉPREUVE !" : "📚 AJOURNÉ — ENCORE UN EFFORT"}
          </div>
          <h1 class="page-title">${r.score} / ${r.total}</h1>
          <p class="page-subtitle">${examSession.label} · Temps utilisé : ${elapsed}</p>

          ${examSession.type === "full" ? `
            <div class="flex-row mt-16" style="justify-content:center">
              <span class="badge ${r.regScore >= 10 ? "badge-green" : "badge-red"}">Réglementation : ${r.regScore}/${r.regTotal}</span>
              <span class="badge ${r.techScore >= 10 ? "badge-green" : "badge-red"}">Technique : ${r.techScore}/${r.techTotal}</span>
            </div>
          ` : ""}

          <div class="flex-row mt-20" style="justify-content:center">
            <button class="btn btn-primary" id="exam-new">Nouvel examen blanc</button>
            <button class="btn" data-go="dashboard">Tableau de bord</button>
          </div>
        </div>

        <div class="card mb-16">
          <h2 style="margin:0 0 12px;font-size:1.08rem;color:var(--text-strong)">📊 Diagnostic par chapitre</h2>
          <div class="grid-2" style="gap:10px">
            ${Array.from(byTheme.values()).map(th => {
              const ratio = th.ok / th.total;
              const cls = ratio >= 0.75 ? "badge-green" : (ratio >= 0.5 ? "badge-reg" : "badge-red");
              return `
                <div class="flex-between" style="padding:9px 12px;border-radius:8px;background:var(--bg-input);border:1px solid var(--border);font-size:0.86rem">
                  <span style="color:var(--text)">${th.name}</span>
                  <span class="badge ${cls}">${th.ok} / ${th.total}</span>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="flex-between mb-12">
          <h2 style="margin:0;font-size:1.15rem;color:var(--text-strong)">Correction détaillée</h2>
          <div class="tabs" style="margin:0">
            <button class="tab-btn ${examSession.reviewFilter === "all" ? "active" : ""}" data-exam-rev="all">Toutes (${r.total})</button>
            <button class="tab-btn ${examSession.reviewFilter === "wrong" ? "active" : ""}" data-exam-rev="wrong">Erreurs uniquement (${r.total - r.score})</button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px">
          ${filtered.map(({ q, i, userAns }) => {
            const ok = userAns === q.answer;
            return `
              <div class="card" style="border-left:4px solid ${ok ? "var(--green)" : "var(--red)"}">
                <div class="flex-between mb-12">
                  <div class="flex-row">
                    <span class="badge ${q.category === "reglementation" ? "badge-reg" : "badge-tech"}">Q${i + 1} · ${q.category === "reglementation" ? "Réglementation" : "Technique"}</span>
                    ${q.period ? `<span class="badge badge-violet">${q.period}</span>` : ""}
                  </div>
                  <span class="badge ${ok ? "badge-green" : "badge-red"}">${ok ? "+1 pt" : "0 pt"}</span>
                </div>
                ${q.schematic && App.Q_SCHEMATICS && App.Q_SCHEMATICS[q.schematic] ? `<div class="diagram-box" style="margin:6px 0 12px">${App.Q_SCHEMATICS[q.schematic]()}</div>` : ""}
                <strong style="color:var(--text-strong);display:block;margin-bottom:8px">${q.question}</strong>
                <div style="font-size:0.9rem;margin-bottom:6px">
                  Votre réponse : <strong style="color:${ok ? "var(--green)" : "var(--red)"}">${userAns !== null ? q.choices[userAns] : "Aucune réponse"}</strong>
                </div>
                ${!ok ? `<div style="font-size:0.9rem;margin-bottom:6px">Bonne réponse : <strong style="color:var(--green)">${q.choices[q.answer]}</strong></div>` : ""}
                <div style="font-size:0.86rem;color:var(--text-muted)">${q.explanation}</div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    const q = examSession.questions[examSession.index];
    const letters = ["A", "B", "C", "D"];
    const answeredTotal = examSession.answers.filter(a => a !== null).length;
    const isLive = Boolean(examSession.liveFeedback);
    const userChoice = examSession.answers[examSession.index];
    const isAnswered = userChoice !== null;
    const isCorrect = isAnswered && userChoice === q.answer;

    // Calcul du quota en direct (seuil ANFR : 10/20 par épreuve)
    let regOk = 0, regAns = 0, techOk = 0, techAns = 0;
    examSession.questions.forEach((item, i) => {
      const ans = examSession.answers[i];
      if (ans === null) return;
      const ok = ans === item.answer;
      if (item.category === "reglementation") { regAns++; if (ok) regOk++; }
      else { techAns++; if (ok) techOk++; }
    });
    const totalOk = regOk + techOk;

    const renderQuotaCard = (label, okCount, ansCount, colorCls) => {
      const pct = Math.min(100, Math.round((okCount / 10) * 100));
      const reached = okCount >= 10;
      return `
        <div class="exam-quota-box ${reached ? "quota-reached" : ""}">
          <div class="flex-between" style="font-size:0.84rem;margin-bottom:6px">
            <strong style="color:var(--text-strong)">${label}</strong>
            <span class="mono" style="font-weight:800;color:${reached ? "var(--green)" : "var(--text-strong)"}">
              ${reached ? `✅ Quota atteint (${okCount}/20)` : `${okCount} / 10 requis`}
              <span style="color:var(--text-muted);font-weight:600"> · ${okCount}/${ansCount} juste(s)</span>
            </span>
          </div>
          <div class="progress-bar small">
            <div class="progress-fill ${reached ? "" : colorCls}" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    };

    return `
      <div class="qcm-box">
        <div class="flex-between mb-12">
          <div>
            <div style="font-weight:800;color:var(--text-strong)">${examSession.label}</div>
            <div style="font-size:0.84rem;color:var(--text-muted)">Répondu : ${answeredTotal} / ${examSession.questions.length} (aucun point négatif)</div>
          </div>
          <div class="flex-row">
            <div class="exam-timer ${examSession.remainingSec <= 120 ? "urgent" : ""}" id="exam-timer-val">
              ${formatTime(examSession.remainingSec)}
            </div>
            <button class="btn btn-amber btn-sm" id="exam-submit">Rendre la copie</button>
          </div>
        </div>

        ${isLive ? `
          <div class="${examSession.type === "full" ? "grid-2" : ""} mb-16" style="gap:10px">
            ${examSession.type === "full"
              ? renderQuotaCard("⚖️ Quota Réglementation", regOk, regAns, "amber") + renderQuotaCard("⚡ Quota Technique", techOk, techAns, "cyan")
              : renderQuotaCard(examSession.type === "reglementation" ? "⚖️ Quota ANFR Réglementation" : "⚡ Quota ANFR Technique", totalOk, answeredTotal, examSession.type === "reglementation" ? "amber" : "cyan")
            }
          </div>
        ` : ""}

        <div class="card">
          <div class="flex-between mb-12">
            <div class="flex-row">
              <span class="badge ${q.category === "reglementation" ? "badge-reg" : "badge-tech"}">
                Question ${examSession.index + 1} / ${examSession.questions.length} · ${q.category === "reglementation" ? "Réglementation" : "Technique"}
              </span>
              ${q.period ? `<span class="badge badge-violet">${q.period}</span>` : ""}
            </div>
            <button class="btn btn-sm" id="exam-flag">
              ${examSession.flagged[examSession.index] ? "⚑ Marquée à revoir" : "⚐ Marquer à revoir"}
            </button>
          </div>

          ${q.schematic && App.Q_SCHEMATICS && App.Q_SCHEMATICS[q.schematic] ? `<div class="diagram-box" style="margin:8px 0 14px">${App.Q_SCHEMATICS[q.schematic]()}</div>` : ""}

          <h2 class="qcm-question">${q.question}</h2>

          <div class="choices-list">
            ${q.choices.map((ch, idx) => {
              let cls = "choice-btn";
              if (isLive && isAnswered) {
                if (idx === q.answer) cls += " correct";
                else if (idx === userChoice) cls += " wrong";
              } else if (userChoice === idx) {
                cls += " selected";
              }
              return `
                <button class="${cls}" data-exam-choice="${idx}" ${isLive && isAnswered ? "disabled" : ""}>
                  <span class="choice-key">${letters[idx]}</span>
                  <span>${ch}</span>
                </button>
              `;
            }).join("")}
          </div>

          ${isLive && isAnswered ? `
            <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
              <strong>${isCorrect ? "✅ Bonne réponse ! (+1 pt vers le quota)" : "❌ Mauvaise réponse."}</strong>
              ${!isCorrect ? `<div style="margin-top:4px;font-size:0.9rem">Bonne réponse : <strong style="color:var(--green)">${q.choices[q.answer]}</strong></div>` : ""}
              <p style="margin:6px 0 0">${q.explanation}</p>
            </div>
          ` : ""}

          <div class="flex-between mt-20">
            <button class="btn" id="exam-prev" ${examSession.index === 0 ? "disabled" : ""}>← Précédente</button>
            ${examSession.index < examSession.questions.length - 1
              ? `<button class="btn btn-primary" id="exam-next">Suivante ${isLive && isAnswered ? "(Entrée) " : ""}→</button>`
              : `<button class="btn btn-amber" id="exam-submit-bottom">Terminer &amp; Voir le bilan ✓</button>`}
          </div>

          <div class="exam-nav-grid">
            ${examSession.questions.map((item, i) => {
              const ans = examSession.answers[i];
              const liveCls = isLive && ans !== null ? (ans === item.answer ? "dot-ok" : "dot-wrong") : "";
              const cls = [
                "exam-dot",
                i === examSession.index ? "current" : "",
                ans !== null ? "answered" : "",
                liveCls,
                examSession.flagged[i] ? "flagged" : ""
              ].join(" ");
              return `<button class="${cls}" data-exam-jump="${i}">${i + 1}</button>`;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ============================================================
  // 5. VUE FLASHCARDS (RÉPÉTITION ESPACÉE SM-2 ADAPTATIVE)
  // ============================================================
  function buildFlashcards(deck) {
    flashcardDeckType = deck;
    let cards = [];
    if (deck === "due") {
      cards = App.Neuro.getDueFlashcards(state, App.FLASHCARDS);
      if (cards.length === 0) cards = App.FLASHCARDS.slice();
    } else if (deck === "qcodes") {
      cards = App.REFERENCE.qCodes.map(q => ({
        id: "QCODE-" + q.code,
        category: "reglementation",
        front: `Code Q : ${q.code}`,
        back: `Question (?) : ${q.question}\nRéponse : ${q.answer}`
      }));
    } else if (deck === "phonetic") {
      cards = App.REFERENCE.phonetic.slice(0, 26).map(p => ({
        id: "NATO-" + p.letter,
        category: "reglementation",
        front: `Épellation OTAN & Morse de la lettre « ${p.letter} »`,
        back: `Mot : ${p.word}\nCode Morse : ${p.morse}`
      }));
    } else if (deck === "reglementation") {
      cards = App.FLASHCARDS.filter(c => c.category === "reglementation");
    } else if (deck === "technique") {
      cards = App.FLASHCARDS.filter(c => c.category === "technique");
    } else {
      cards = App.FLASHCARDS.slice();
    }

    // Prioritize cards due in SM-2 first, then unmastered
    const now = Date.now();
    cards.sort((a, b) => {
      const sa = state.srs?.["FC:" + a.id];
      const sb = state.srs?.["FC:" + b.id];
      const dueA = sa && sa.due <= now ? 0 : (state.flashcardStatus[a.id] === "mastered" ? 3 : 1);
      const dueB = sb && sb.due <= now ? 0 : (state.flashcardStatus[b.id] === "mastered" ? 3 : 1);
      return dueA - dueB;
    });
    flashcardList = cards;
    flashcardIndex = 0;
    flashcardFlipped = false;
  }

  function renderFlashcards() {
    if (flashcardList.length === 0) buildFlashcards(flashcardDeckType);
    const card = flashcardList[flashcardIndex] || flashcardList[0];
    const masteredCount = flashcardList.filter(c => state.flashcardStatus[c.id] === "mastered").length;
    const dueCount = App.Neuro.getDueFlashcards(state, App.FLASHCARDS).length;
    const status = state.flashcardStatus[card.id];
    const srsEntry = state.srs?.["FC:" + card.id];
    const nextIv = App.Neuro.previewIntervals(srsEntry);

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Flashcards SM-2 (Répétition Espacée)</h1>
          <p class="page-subtitle">Retournez la carte, puis évaluez l'effort de rappel : l'algorithme SM-2 calcule l'intervalle optimal avant oubli.</p>
        </div>
        <span class="badge badge-green">${masteredCount} / ${flashcardList.length} maîtrisées</span>
      </div>

      <div class="tabs">
        <button class="tab-btn ${flashcardDeckType === "due" ? "active" : ""}" data-fc-deck="due">🔥 À réviser (${dueCount})</button>
        <button class="tab-btn ${flashcardDeckType === "all" ? "active" : ""}" data-fc-deck="all">Essentiel HAREC (${App.FLASHCARDS.length})</button>
        <button class="tab-btn ${flashcardDeckType === "reglementation" ? "active" : ""}" data-fc-deck="reglementation">Réglementation</button>
        <button class="tab-btn ${flashcardDeckType === "technique" ? "active" : ""}" data-fc-deck="technique">Technique</button>
        <button class="tab-btn ${flashcardDeckType === "qcodes" ? "active" : ""}" data-fc-deck="qcodes">Code Q (25)</button>
        <button class="tab-btn ${flashcardDeckType === "phonetic" ? "active" : ""}" data-fc-deck="phonetic">Alphabet OTAN (26)</button>
      </div>

      <div class="flashcard-stage">
        <div class="flashcard ${flashcardFlipped ? "flipped" : ""}" id="flashcard-el">
          <div class="flashcard-face">
            <div class="flex-row">
              <span class="badge ${card.category === "reglementation" ? "badge-reg" : "badge-tech"}">
                Carte ${flashcardIndex + 1} / ${flashcardList.length}
              </span>
              ${status === "mastered" ? `<span class="badge badge-green">✓ Ancrée</span>` : ""}
              ${srsEntry && srsEntry.interval > 0 ? `<span class="badge badge-violet">Intervalle : ${App.Neuro.formatInterval(srsEntry.interval)}</span>` : ""}
            </div>
            <div class="flashcard-front-text">${card.front}</div>
            <div class="flashcard-hint">Cliquez ou appuyez sur <kbd>Espace</kbd> pour vérifier</div>
          </div>
          <div class="flashcard-face flashcard-back">
            <span class="badge badge-tech mb-12">Réponse</span>
            <div class="flashcard-back-text">${card.back}</div>
            <div class="flashcard-hint">Évaluez votre rappel ci-dessous (touches <kbd>1</kbd>–<kbd>4</kbd>)</div>
          </div>
        </div>
      </div>

      <div class="sm2-rating-grid">
        <button class="btn btn-red sm2-btn" data-fc-q="1" data-fc-rate="again">
          <strong>1 · ✕ À revoir</strong>
          <small>${nextIv[1]}</small>
        </button>
        <button class="btn btn-amber sm2-btn" data-fc-q="2" data-fc-rate="good">
          <strong>2 · 🤔 Difficile</strong>
          <small>${nextIv[2]}</small>
        </button>
        <button class="btn btn-primary sm2-btn" data-fc-q="3" data-fc-rate="good">
          <strong>3 · 👍 Bien</strong>
          <small>${nextIv[3]}</small>
        </button>
        <button class="btn btn-green sm2-btn" data-fc-q="4" data-fc-rate="mastered">
          <strong>4 · ⚡ Facile</strong>
          <small>${nextIv[4]}</small>
        </button>
      </div>

      <div class="flex-row mt-16" style="justify-content:center">
        <button class="btn btn-sm" id="fc-prev">← Précédente</button>
        <button class="btn btn-sm" id="fc-shuffle">🔀 Mélanger</button>
        <button class="btn btn-sm" id="fc-next">Suivante →</button>
      </div>
    `;
  }

  // ============================================================
  // 6. VUE OUTILS RF, CODE COULEURS & MORSE CW
  // ============================================================
  function formatOhms(val) {
    if (val >= 1e6) return +(val / 1e6).toFixed(2) + " MΩ";
    if (val >= 1e3) return +(val / 1e3).toFixed(2) + " kΩ";
    return +val.toFixed(2) + " Ω";
  }

  function renderResistorSVG(bands) {
    const colors = App.REFERENCE.resistorColors;
    const c1 = colors[bands[0]].hex;
    const c2 = colors[bands[1]].hex;
    const c3 = colors[bands[2]].hex;
    const c4 = colors[bands[3]].hex;
    return `
      <svg viewBox="0 0 360 100" width="100%" style="max-width:360px;display:block;margin:0 auto">
        <line x1="12" y1="50" x2="72" y2="50" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
        <line x1="288" y1="50" x2="348" y2="50" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
        <rect x="68" y="22" width="224" height="56" rx="18" fill="#d9b99b" stroke="#9c7a56" stroke-width="2"/>
        <rect x="100" y="23" width="18" height="54" fill="${c1}"/>
        <rect x="140" y="23" width="18" height="54" fill="${c2}"/>
        <rect x="180" y="23" width="18" height="54" fill="${c3}"/>
        <rect x="242" y="23" width="18" height="54" fill="${c4}"/>
      </svg>
    `;
  }

  function renderTools() {
    const colors = App.REFERENCE.resistorColors;
    const d1 = colors[resBands[0]].digit;
    const d2 = colors[resBands[1]].digit;
    const mult = colors[resBands[2]].mult;
    const tol = colors[resBands[3]].tol || "±20 %";
    const resValue = (d1 * 10 + d2) * mult;

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Boîte à outils Radioamateur &amp; Morse CW</h1>
          <p class="page-subtitle">Calculateurs RF temps réel, décodeur de résistances et entraîneur Morse avec audio Web Audio.</p>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${activeToolTab === "labs" ? "active" : ""}" data-tool-tab="labs">🔬 Labos Visuels</button>
        <button class="tab-btn ${activeToolTab === "calc" ? "active" : ""}" data-tool-tab="calc">🧮 Calculateurs RF</button>
        <button class="tab-btn ${activeToolTab === "resistor" ? "active" : ""}" data-tool-tab="resistor">🎨 Code couleurs résistances</button>
        <button class="tab-btn ${activeToolTab === "morse" ? "active" : ""}" data-tool-tab="morse">🔊 Entraîneur Morse CW</button>
      </div>

      ${activeToolTab === "labs" && App.Labs ? App.Labs.renderLabsView() : ""}

      ${activeToolTab === "calc" ? `
        <div class="grid-2">
          <!-- Calculateur Longueur d'onde & Dipôle -->
          <div class="card">
            <h3 style="margin:0 0 12px;color:var(--text-strong)">📡 Fréquence ↔ Longueur d'onde &amp; Antennes</h3>
            <label class="field-label" for="calc-freq">Fréquence (MHz)</label>
            <input class="input" id="calc-freq" type="number" step="0.01" value="14.2" />
            <div class="calc-result" id="calc-freq-out"></div>
          </div>

          <!-- Calculateur Loi d'Ohm & Puissance -->
          <div class="card">
            <h3 style="margin:0 0 12px;color:var(--text-strong)">⚡ Loi d'Ohm &amp; Puissance HF</h3>
            <div class="grid-2" style="gap:10px">
              <div>
                <label class="field-label" for="calc-p">Puissance P (W)</label>
                <input class="input" id="calc-p" type="number" step="1" value="100" />
              </div>
              <div>
                <label class="field-label" for="calc-r">Impédance R (Ω)</label>
                <input class="input" id="calc-r" type="number" step="1" value="50" />
              </div>
            </div>
            <div class="calc-result" id="calc-ohm-out"></div>
          </div>

          <!-- Calculateur Décibels & dBm -->
          <div class="card">
            <h3 style="margin:0 0 12px;color:var(--text-strong)">📊 Convertisseur Décibels (dB &amp; dBm)</h3>
            <div class="grid-2" style="gap:10px;align-items:end">
              <div>
                <label class="field-label" for="calc-p1">Entrée P1 (W)</label>
                <input class="input" id="calc-p1" type="number" step="0.1" value="5" />
              </div>
              <div>
                <label class="field-label" for="calc-p2">Sortie P2 (W)</label>
                <input class="input" id="calc-p2" type="number" step="0.1" value="100" />
              </div>
            </div>
            <div class="calc-result" id="calc-db-out"></div>
          </div>

          <!-- Calculateur Résonance LC (Thomson) -->
          <div class="card">
            <h3 style="margin:0 0 12px;color:var(--text-strong)">🌀 Résonance LC (Formule de Thomson)</h3>
            <div class="grid-2" style="gap:10px">
              <div>
                <label class="field-label" for="calc-l">Inductance L (µH)</label>
                <input class="input" id="calc-l" type="number" step="0.1" value="2.5" />
              </div>
              <div>
                <label class="field-label" for="calc-c">Capacité C (pF)</label>
                <input class="input" id="calc-c" type="number" step="1" value="50" />
              </div>
            </div>
            <div class="calc-result" id="calc-lc-out"></div>
          </div>
        </div>
      ` : ""}

      ${activeToolTab === "resistor" ? `
        <div class="grid-2">
          <div class="card">
            <h3 style="margin:0 0 12px;color:var(--text-strong)">Décodeur interactif (4 anneaux)</h3>
            <div class="diagram-box" style="margin-top:0">${renderResistorSVG(resBands)}</div>
            <div class="calc-result" style="text-align:center;font-size:1.35rem;font-weight:800">
              ${formatOhms(resValue)} &nbsp; ${tol}
            </div>
            <div class="grid-2 mt-16" style="gap:10px">
              <div>
                <label class="field-label">1er anneau (Dizaine)</label>
                <select id="res-b0">${colors.slice(0, 10).map((c, i) => `<option value="${i}" ${resBands[0] === i ? "selected" : ""}>${i} — ${c.name}</option>`).join("")}</select>
              </div>
              <div>
                <label class="field-label">2e anneau (Unité)</label>
                <select id="res-b1">${colors.slice(0, 10).map((c, i) => `<option value="${i}" ${resBands[1] === i ? "selected" : ""}>${i} — ${c.name}</option>`).join("")}</select>
              </div>
              <div>
                <label class="field-label">3e anneau (Mult.)</label>
                <select id="res-b2">${colors.map((c, i) => c.mult !== null ? `<option value="${i}" ${resBands[2] === i ? "selected" : ""}>${c.name} (×${c.mult})</option>` : "").join("")}</select>
              </div>
              <div>
                <label class="field-label">4e anneau (Tolérance)</label>
                <select id="res-b3">${colors.map((c, i) => c.tol ? `<option value="${i}" ${resBands[3] === i ? "selected" : ""}>${c.name} (${c.tol})</option>` : "").join("")}</select>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="flex-between mb-12">
              <h3 style="margin:0;color:var(--text-strong)">🎯 Mini-Quiz Code Couleurs</h3>
              <button class="btn btn-primary btn-sm" id="res-quiz-new">Nouvelle résistance</button>
            </div>
            ${!resQuizTarget ? `
              <p style="color:var(--text-muted)">Testez votre lecture rapide des résistances comme le jour de l'examen technique ANFR.</p>
              <button class="btn btn-amber" id="res-quiz-start">Lancer un défi</button>
            ` : `
              <div class="diagram-box" style="margin-top:0">${renderResistorSVG(resQuizTarget.bands)}</div>
              <div class="choices-list">
                ${resQuizTarget.choices.map((ch, idx) => {
                  let cls = "choice-btn";
                  if (resQuizTarget.picked !== null) {
                    if (idx === resQuizTarget.answer) cls += " correct";
                    else if (idx === resQuizTarget.picked) cls += " wrong";
                  }
                  return `<button class="${cls}" data-res-pick="${idx}" ${resQuizTarget.picked !== null ? "disabled" : ""}>${ch}</button>`;
                }).join("")}
              </div>
            `}
          </div>
        </div>
      ` : ""}

      ${activeToolTab === "morse" ? `
        <div class="grid-2">
          <div class="card">
            <div class="flex-between mb-12">
              <h3 style="margin:0;color:var(--text-strong)">🔊 Synthétiseur Morse (CW)</h3>
              <div class="flex-row">
                <span style="font-size:0.8rem;color:var(--text-muted)">Voyant TX</span>
                <div class="morse-lamp" id="morse-lamp"></div>
              </div>
            </div>
            <label class="field-label" for="morse-text">Texte à transmettre</label>
            <input class="input" id="morse-text" value="CQ CQ DE F4QSO K" />

            <div class="grid-2 mt-12" style="gap:10px">
              <div>
                <label class="field-label" for="morse-wpm">Vitesse : <span id="morse-wpm-val">15</span> WPM</label>
                <input type="range" id="morse-wpm" min="8" max="28" value="15" style="width:100%" />
              </div>
              <div>
                <label class="field-label" for="morse-freq">Tonalité : <span id="morse-freq-val">700</span> Hz</label>
                <input type="range" id="morse-freq" min="450" max="950" step="25" value="700" style="width:100%" />
              </div>
            </div>

            <div class="morse-display mt-12" id="morse-encoded">${App.MorseEngine.encode("CQ CQ DE F4QSO K")}</div>

            <div class="flex-row mt-16">
              <button class="btn btn-amber" id="morse-play">▶ Écouter en CW</button>
              <button class="btn" id="morse-stop">■ Stop</button>
              <button class="btn btn-sm" data-morse-preset="SOS">SOS</button>
              <button class="btn btn-sm" data-morse-preset="QTH QSL 73">QTH QSL 73</button>
            </div>
          </div>

          <div class="card">
            <div class="flex-between mb-12">
              <h3 style="margin:0;color:var(--text-strong)">🎧 Quiz auditif CW (Décodage)</h3>
              <span class="badge badge-green">Score : ${morseQuizScore.ok} / ${morseQuizScore.total}</span>
            </div>
            <p style="color:var(--text-muted);font-size:0.9rem;margin-top:0">
              Même si la CW n'est plus obligatoire pour l'examen HAREC, savoir reconnaître les balises, SOS et indicatifs reste un super atout sur l'air !
            </p>
            <div class="flex-row mb-16">
              <button class="btn btn-primary" id="morse-quiz-play">🔊 Jouer un caractère / code</button>
              ${morseQuizTarget ? `<button class="btn btn-sm" id="morse-quiz-replay">↺ Réécouter</button>` : ""}
            </div>
            ${morseQuizTarget ? `
              <div class="choices-list">
                ${morseQuizTarget.choices.map((ch, idx) => {
                  let cls = "choice-btn";
                  if (morseQuizTarget.picked !== null) {
                    if (idx === morseQuizTarget.answer) cls += " correct";
                    else if (idx === morseQuizTarget.picked) cls += " wrong";
                  }
                  return `<button class="${cls}" data-morse-pick="${idx}" ${morseQuizTarget.picked !== null ? "disabled" : ""}><strong>${ch.letter}</strong> &nbsp; (${ch.word}) ${morseQuizTarget.picked !== null ? `<span class="mono" style="margin-left:auto;color:var(--amber)">${ch.morse}</span>` : ""}</button>`;
                }).join("")}
              </div>
            ` : ""}
          </div>
        </div>
      ` : ""}
    `;
  }

  // ============================================================
  // 7. VUE MÉMENTOS & TABLES DE RÉFÉRENCE
  // ============================================================
  function renderReference() {
    const q = refSearchQuery.trim().toLowerCase();
    const ref = App.REFERENCE;

    let tableHtml = "";
    if (activeRefTab === "bands") {
      const rows = ref.bands.filter(b => !q || Object.values(b).join(" ").toLowerCase().includes(q));
      tableHtml = `
        <table>
          <thead><tr><th>Bande</th><th>Fréquences (France / R1)</th><th>Statut</th><th>Puissance max</th><th>Usage &amp; Remarques</th></tr></thead>
          <tbody>
            ${rows.map(b => `
              <tr>
                <td><strong class="mono" style="color:var(--cyan)">${b.band}</strong></td>
                <td class="mono">${b.range}</td>
                <td><span class="badge ${b.regionStatus.includes("Primaire") ? "badge-green" : "badge-reg"}">${b.regionStatus}</span></td>
                <td><strong class="mono">${b.power}</strong></td>
                <td style="font-size:0.86rem;color:var(--text-muted)">${b.notes}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>`;
    } else if (activeRefTab === "qcodes") {
      const rows = ref.qCodes.filter(x => !q || (x.code + x.question + x.answer).toLowerCase().includes(q));
      tableHtml = `
        <table>
          <thead><tr><th>Code</th><th>Question (avec ?)</th><th>Réponse / Affirmation</th></tr></thead>
          <tbody>
            ${rows.map(x => `
              <tr>
                <td><strong class="mono" style="color:var(--amber)">${x.code}</strong></td>
                <td>${x.question}</td>
                <td style="color:var(--text-muted)">${x.answer}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>`;
    } else if (activeRefTab === "phonetic") {
      const rows = ref.phonetic.filter(x => !q || (x.letter + x.word + x.morse).toLowerCase().includes(q));
      tableHtml = `
        <table>
          <thead><tr><th>Caractère</th><th>Épellation OTAN / UIT</th><th>Code Morse (CW)</th></tr></thead>
          <tbody>
            ${rows.map(x => `
              <tr>
                <td><strong class="mono" style="font-size:1.05rem;color:var(--cyan)">${x.letter}</strong></td>
                <td><strong>${x.word}</strong></td>
                <td class="mono" style="color:var(--amber);letter-spacing:0.15em">${x.morse}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>`;
    } else if (activeRefTab === "classes") {
      const rows = ref.emissionClasses.filter(x => !q || (x.code + x.mode + x.detail).toLowerCase().includes(q));
      tableHtml = `
        <table>
          <thead><tr><th>Classe UIT</th><th>Mode usuel</th><th>Décomposition des 3 caractères</th></tr></thead>
          <tbody>
            ${rows.map(x => `
              <tr>
                <td><strong class="mono" style="color:var(--amber)">${x.code}</strong></td>
                <td><strong>${x.mode}</strong></td>
                <td style="font-size:0.86rem;color:var(--text-muted)">${x.detail}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>`;
    } else if (activeRefTab === "prefixes") {
      const rows = ref.prefixes.filter(x => !q || (x.prefix + x.zone + x.note).toLowerCase().includes(q));
      tableHtml = `
        <table>
          <thead><tr><th>Préfixe</th><th>Territoire / Pays</th><th>Précisions</th></tr></thead>
          <tbody>
            ${rows.map(x => `
              <tr>
                <td><strong class="mono" style="color:var(--cyan)">${x.prefix}</strong></td>
                <td><strong>${x.zone}</strong></td>
                <td style="font-size:0.86rem;color:var(--text-muted)">${x.note}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>`;
    } else if (activeRefTab === "formulas") {
      const rows = ref.formulas.filter(x => !q || (x.name + x.formula + x.tip).toLowerCase().includes(q));
      tableHtml = `
        <table>
          <thead><tr><th>Grandeur</th><th>Formule</th><th>Unités</th><th>Astuce examen</th></tr></thead>
          <tbody>
            ${rows.map(x => `
              <tr>
                <td><strong>${x.name}</strong></td>
                <td class="mono" style="color:var(--cyan);font-weight:700">${x.formula}</td>
                <td class="mono" style="font-size:0.82rem;color:var(--text-muted)">${x.units}</td>
                <td style="font-size:0.85rem;color:var(--text-muted)">${x.tip}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>`;
    }

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Mémentos &amp; Tables de référence</h1>
          <p class="page-subtitle">Toutes les fiches indispensables à connaître sur le bout des doigts.</p>
        </div>
        <div style="min-width:270px">
          <input class="input" id="ref-search" placeholder="🔍 Filtrer (40 m, QRM, J3E, dB...)" value="${escapeHtml(refSearchQuery)}" />
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${activeRefTab === "bands" ? "active" : ""}" data-ref-tab="bands">📻 Bandes France</button>
        <button class="tab-btn ${activeRefTab === "qcodes" ? "active" : ""}" data-ref-tab="qcodes">💬 Code Q</button>
        <button class="tab-btn ${activeRefTab === "phonetic" ? "active" : ""}" data-ref-tab="phonetic">🔤 Alphabet OTAN</button>
        <button class="tab-btn ${activeRefTab === "classes" ? "active" : ""}" data-ref-tab="classes">📶 Classes d'émission</button>
        <button class="tab-btn ${activeRefTab === "prefixes" ? "active" : ""}" data-ref-tab="prefixes">🌍 Préfixes</button>
        <button class="tab-btn ${activeRefTab === "formulas" ? "active" : ""}" data-ref-tab="formulas">📐 Formulaire complet</button>
      </div>

      <div class="table-wrap">${tableHtml}</div>
    `;
  }

  // ============================================================
  // 7B. VUE LIENS UTILES (YOUTUBE, FORMATIONS, OFFICIEL, WEBSDR)
  // ============================================================
  function renderLinks() {
    const allLinks = App.USEFUL_LINKS || [];
    const filtered = allLinks.filter(l => linksFilter === "all" || l.category === linksFilter);
    const countOf = (cat) => allLinks.filter(l => l.category === cat).length;

    const badgeClass = (cat) => {
      if (cat === "youtube") return "badge-red";
      if (cat === "formation") return "badge-tech";
      if (cat === "officiel") return "badge-reg";
      return "badge-green";
    };

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">🔗 Liens utiles &amp; Cours Vidéo YouTube</h1>
          <p class="page-subtitle">Sélection vérifiée des meilleures chaînes YouTube francophones HAREC, portails officiels ANFR/REF et récepteurs WebSDR en direct.</p>
        </div>
        <span class="badge badge-violet">${allLinks.length} ressources sélectionnées</span>
      </div>

      <div class="neuro-tip-inline mb-16">
        <span>🧠 <strong>Astuce Double Codage :</strong> Regardez un cours vidéo F6KGL ou écoutez un vrai QSO sur WebSDR, puis enchaînez avec 5 QCM ici pour ancrer la notion en mémoire à long terme.</span>
      </div>

      <div class="tabs">
        <button class="tab-btn ${linksFilter === "all" ? "active" : ""}" data-lfilter="all">Tout (${allLinks.length})</button>
        <button class="tab-btn ${linksFilter === "youtube" ? "active" : ""}" data-lfilter="youtube">▶️ Cours YouTube (${countOf("youtube")})</button>
        <button class="tab-btn ${linksFilter === "formation" ? "active" : ""}" data-lfilter="formation">📚 Sites &amp; Exam'1 (${countOf("formation")})</button>
        <button class="tab-btn ${linksFilter === "officiel" ? "active" : ""}" data-lfilter="officiel">🏛️ Officiel ANFR/REF (${countOf("officiel")})</button>
        <button class="tab-btn ${linksFilter === "ecoute" ? "active" : ""}" data-lfilter="ecoute">📡 Écoute WebSDR (${countOf("ecoute")})</button>
      </div>

      <div class="grid-2">
        ${filtered.map(item => `
          <a class="card card-interactive link-card" href="${item.url}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;justify-content:space-between;gap:12px">
            <div>
              <div class="flex-between mb-12">
                <span class="badge ${badgeClass(item.category)}">${item.badge}</span>
                <span style="font-size:0.82rem;color:var(--cyan);font-weight:700">Ouvrir ↗</span>
              </div>
              <h3 style="margin:0 0 6px;color:var(--text-strong);font-size:1.05rem">${item.title}</h3>
              <p style="margin:0;color:var(--text-muted);font-size:0.87rem">${item.desc}</p>
            </div>
            <div class="flex-row" style="gap:6px;padding-top:8px;border-top:1px solid var(--border)">
              ${(item.tags || []).map(t => `<span class="badge" style="background:var(--bg-input);color:var(--text-muted);border:1px solid var(--border)">${t}</span>`).join("")}
            </div>
          </a>
        `).join("")}
      </div>
    `;
  }

  // ============================================================
  // RENDU PRINCIPAL & BINDING DES ÉVÉNEMENTS
  // ============================================================
  function bindCalculators() {
    const updateFreq = () => {
      const f = parseFloat($("#calc-freq")?.value);
      const out = $("#calc-freq-out");
      if (!out) return;
      if (!f || f <= 0) { out.innerHTML = "Entrez une fréquence > 0 MHz"; return; }
      const lam = 300 / f;
      const dip = 142.5 / f;
      const gp = 71.25 / f;
      out.innerHTML = `λ (vide) = <strong>${lam.toFixed(3)} m</strong><br/>Dipôle λ/2 (k=0,95) ≈ <strong>${dip.toFixed(2)} m</strong> (2 × ${(dip / 2).toFixed(2)} m)<br/>Quart d'onde GP (λ/4) ≈ <strong>${gp.toFixed(2)} m</strong>`;
    };

    const updateOhm = () => {
      const p = parseFloat($("#calc-p")?.value);
      const r = parseFloat($("#calc-r")?.value);
      const out = $("#calc-ohm-out");
      if (!out) return;
      if (!p || !r || p < 0 || r <= 0) { out.innerHTML = "Valeurs invalides"; return; }
      const u = Math.sqrt(p * r);
      const i = Math.sqrt(p / r);
      const umax = u * Math.SQRT2;
      out.innerHTML = `Ueff = <strong>${u.toFixed(2)} V</strong> (Ucrête = ${umax.toFixed(1)} V)<br/>Ieff = <strong>${i.toFixed(3)} A</strong>`;
    };

    const updateDb = () => {
      const p1 = parseFloat($("#calc-p1")?.value);
      const p2 = parseFloat($("#calc-p2")?.value);
      const out = $("#calc-db-out");
      if (!out) return;
      if (!p1 || !p2 || p1 <= 0 || p2 <= 0) { out.innerHTML = "Puissances > 0 requises"; return; }
      const db = 10 * Math.log10(p2 / p1);
      const dbm2 = 10 * Math.log10(p2 * 1000);
      out.innerHTML = `Gain / Perte = <strong>${db >= 0 ? "+" : ""}${db.toFixed(2)} dB</strong> (rapport ×${(p2 / p1).toFixed(2)})<br/>Niveau de P2 = <strong>${dbm2.toFixed(1)} dBm</strong>`;
    };

    const updateLC = () => {
      const l = parseFloat($("#calc-l")?.value);
      const c = parseFloat($("#calc-c")?.value);
      const out = $("#calc-lc-out");
      if (!out) return;
      if (!l || !c || l <= 0 || c <= 0) { out.innerHTML = "L et C > 0 requis"; return; }
      const fMHz = 159.15494 / Math.sqrt(l * c);
      const xl = 2 * Math.PI * (fMHz * 1e6) * (l * 1e-6);
      out.innerHTML = `f0 = <strong>${fMHz >= 1 ? fMHz.toFixed(3) + " MHz" : (fMHz * 1000).toFixed(1) + " kHz"}</strong><br/>Réactance à f0 : XL = XC = <strong>${xl.toFixed(1)} Ω</strong>`;
    };

    $("#calc-freq")?.addEventListener("input", updateFreq);
    $("#calc-p")?.addEventListener("input", updateOhm);
    $("#calc-r")?.addEventListener("input", updateOhm);
    $("#calc-p1")?.addEventListener("input", updateDb);
    $("#calc-p2")?.addEventListener("input", updateDb);
    $("#calc-l")?.addEventListener("input", updateLC);
    $("#calc-c")?.addEventListener("input", updateLC);

    updateFreq();
    updateOhm();
    updateDb();
    updateLC();
  }

  function startResistorQuiz() {
    const colors = App.REFERENCE.resistorColors;
    const d1 = 1 + Math.floor(Math.random() * 9);
    const d2 = Math.floor(Math.random() * 10);
    const mIdx = Math.floor(Math.random() * 6); // ×1 à ×100k
    const tIdx = Math.random() < 0.7 ? 10 : 11; // Or ou Argent
    const val = (d1 * 10 + d2) * colors[mIdx].mult;
    const correctStr = `${formatOhms(val)} ${colors[tIdx].tol}`;
    const rawWrongs = [
      `${formatOhms(val * 10)} ${colors[tIdx].tol}`,
      `${formatOhms(val / 10)} ${colors[tIdx].tol}`,
      `${formatOhms((d2 * 10 + d1 || 15) * colors[mIdx].mult)} ${colors[tIdx].tol}`,
      `${formatOhms(val * 2)} ${colors[tIdx].tol}`,
      `${formatOhms(val * 100)} ${colors[tIdx].tol}`
    ];
    const wrongs = [...new Set(rawWrongs.filter(w => w !== correctStr))];
    const choices = shuffle([correctStr, ...wrongs.slice(0, 3)]);
    resQuizTarget = { bands: [d1, d2, mIdx, tIdx], choices, answer: choices.indexOf(correctStr), picked: null };
    render();
  }

  function startMorseQuiz() {
    const pool = App.REFERENCE.phonetic.slice(0, 26);
    const pickedItems = shuffle(pool).slice(0, 4);
    const ansIdx = Math.floor(Math.random() * 4);
    morseQuizTarget = { choices: pickedItems, answer: ansIdx, picked: null };
    render();
    App.MorseEngine.play(pickedItems[ansIdx].letter, 14, 700, null);
  }

  function bindViewEvents() {
    // Quick navigation buttons
    $$("[data-go]").forEach(btn => btn.addEventListener("click", () => navigate(btn.dataset.go)));

    // Dashboard actions
    $("#dash-start-neuro")?.addEventListener("click", () => startPractice("neuro"));
    $("#dash-start-due")?.addEventListener("click", () => startPractice("due"));
    $("#dash-start-wrong")?.addEventListener("click", () => startPractice("wrong"));
    $("#dash-start-calc")?.addEventListener("click", () => startPractice("calc"));
    $("#dash-start-audio")?.addEventListener("click", () => {
      if (App.AudioReader?.playPlaylist("all")) toast("🎧 Lecture audio lancée (12 chapitres en mode podcast)");
    });
    $$("[data-hm-course]").forEach(btn => btn.addEventListener("click", () => {
      startPractice("chapter", btn.dataset.hmCourse);
    }));

    // Audio playlists, dedicated Cours Audio view & episode buttons (100% MP3 studio, zéro TTS de page)
    $$("[data-audio-playlist]").forEach(btn => btn.addEventListener("click", () => {
      const mode = btn.dataset.audioPlaylist;
      if (App.AudioReader?.playPlaylist(mode)) {
        const labels = { all: "Intégrale (12 épisodes)", reglementation: "Réglementation (4 ép.)", technique: "Technique (8 ép.)" };
        toast(`🎧 Cours Audio lancé : ${labels[mode] || mode}`);
      }
    }));
    $$("[data-audio-voice]").forEach(btn => btn.addEventListener("click", () => {
      App.AudioReader?.switchVoice(btn.dataset.audioVoice);
      render();
    }));
    $$("[data-afilter]").forEach(btn => btn.addEventListener("click", () => {
      audioFilter = btn.dataset.afilter;
      render();
    }));
    $$("[data-play-episode]").forEach(btn => btn.addEventListener("click", () => {
      App.AudioReader?.playCourse(btn.dataset.playEpisode);
    }));
    $$("[data-audio-to-qcm]").forEach(btn => btn.addEventListener("click", () => {
      startPractice("chapter", btn.dataset.audioToQcm);
    }));
    $$("[data-audio-to-course]").forEach(btn => btn.addEventListener("click", () => {
      activeCourseId = btn.dataset.audioToCourse;
      navigate("courses");
    }));
    $("#course-audio-full")?.addEventListener("click", () => {
      if (activeCourseId && App.AudioReader?.playCourse(activeCourseId)) toast("🎧 Épisode audio du chapitre lancé");
    });

    // Courses
    $$("[data-cfilter]").forEach(b => b.addEventListener("click", () => { courseFilter = b.dataset.cfilter; render(); }));
    $$("[data-open-course]").forEach(el => el.addEventListener("click", () => { activeCourseId = el.dataset.openCourse; render(); window.scrollTo({ top: 0 }); }));
    $("#course-back")?.addEventListener("click", () => { activeCourseId = null; render(); });
    $("#course-back-bottom")?.addEventListener("click", () => { activeCourseId = null; render(); });
    $("#course-toggle-done")?.addEventListener("click", () => {
      const idx = state.completedCourses.indexOf(activeCourseId);
      if (idx >= 0) {
        state.completedCourses.splice(idx, 1);
        toast("Chapitre retiré des maîtrisés.");
        saveState();
      } else {
        state.completedCourses.push(activeCourseId);
        App.Neuro?.playCorrect(3);
        grantNeuroReward(35, { countAction: true, label: "📘 +35 XP" });
        toast("✓ Chapitre marqué comme maîtrisé !");
      }
      render();
    });
    $("#course-recall-toggle")?.addEventListener("click", () => {
      courseRecallBlur = !courseRecallBlur;
      render();
    });
    $$(".recall-item").forEach(el => el.addEventListener("click", () => {
      el.classList.toggle("revealed");
    }));
    const launchChapterPractice = () => { const cid = activeCourseId; activeCourseId = null; startPractice("chapter", cid); };
    $("#course-practice-btn")?.addEventListener("click", launchChapterPractice);
    $("#course-practice-bottom")?.addEventListener("click", launchChapterPractice);

    // Practice QCM
    $$("[data-start-practice]").forEach(el => el.addEventListener("click", () => startPractice(el.dataset.startPractice)));
    $("#practice-replay-neuro")?.addEventListener("click", () => startPractice("neuro"));
    $("#practice-quit")?.addEventListener("click", () => { practiceSession = null; render(); });
    $("#practice-finish")?.addEventListener("click", () => { if (practiceSession) { practiceSession.finished = true; render(); } });
    $$("[data-conf]").forEach(btn => btn.addEventListener("click", () => {
      if (!practiceSession || practiceSession.selected !== null) return;
      practiceSession.confidence = btn.dataset.conf;
      render();
    }));
    $("#practice-bookmark")?.addEventListener("click", () => {
      const q = practiceSession.questions[practiceSession.index];
      const i = state.bookmarks.indexOf(q.id);
      if (i >= 0) { state.bookmarks.splice(i, 1); toast("Retiré des favoris."); }
      else { state.bookmarks.push(q.id); toast("★ Question ajoutée aux favoris."); }
      saveState();
      render();
    });
    $$("[data-practice-choice]").forEach(btn => btn.addEventListener("click", () => {
      if (!practiceSession || practiceSession.selected !== null) return;
      const choiceIdx = Number(btn.dataset.practiceChoice);
      const q = practiceSession.questions[practiceSession.index];
      const isGenerated = practiceSession.isInfiniteCalc || Boolean(q._isGenerated);
      const ok = choiceIdx === q.answer;
      practiceSession.selected = choiceIdx;
      practiceSession.answeredCount++;

      if (ok) {
        practiceSession.score++;
        practiceSession.combo++;
        if (practiceSession.combo > practiceSession.bestCombo) practiceSession.bestCombo = practiceSession.combo;
        const confBonus = practiceSession.confidence === "sure" ? 5 : 0;
        const comboBonus = practiceSession.combo >= 3 ? Math.min(10, practiceSession.combo * 2) : 0;
        const gained = 10 + confBonus + comboBonus;
        practiceSession.sessionXp += gained;
        App.Neuro?.playCorrect(practiceSession.combo);
        grantNeuroReward(gained, {
          countAction: true,
          combo: practiceSession.combo,
          label: practiceSession.combo >= 3 ? `🔥 ×${practiceSession.combo} · +${gained} XP` : `+${gained} XP`
        });
      } else {
        practiceSession.combo = 0;
        if (practiceSession.confidence === "sure") {
          practiceSession.hypercorrections++;
          App.Neuro?.ensureNeuroState(state);
          state.neuro.hypercorrections = (state.neuro.hypercorrections || 0) + 1;
        }
        App.Neuro?.playWrong();
        grantNeuroReward(3, { countAction: true, combo: 0, label: "+3 XP (effort)" });
      }

      if (!isGenerated) {
        const prev = state.answeredQuestions[q.id] || { attempts: 0, wrongCount: 0, correct: false };
        prev.attempts++;
        prev.correct = ok;
        if (!ok) prev.wrongCount++;
        state.answeredQuestions[q.id] = prev;
        // SM-2 quality basé sur justesse + confiance métacognitive
        const sm2Q = !ok ? 1 : (practiceSession.confidence === "sure" ? 4 : (practiceSession.confidence === "guess" ? 2 : 3));
        App.Neuro?.recordSrs(state, q.id, sm2Q);
        saveState();
      }
      render();
    }));
    $("#practice-next")?.addEventListener("click", () => {
      if (!practiceSession) return;
      practiceSession.confidence = "normal";
      if (practiceSession.isInfiniteCalc) {
        practiceSession.questions.push(App.generateCalcQuestion());
        practiceSession.index++;
        practiceSession.selected = null;
      } else if (practiceSession.index + 1 < practiceSession.questions.length) {
        practiceSession.index++;
        practiceSession.selected = null;
      } else {
        practiceSession.finished = true;
        if (practiceSession.score / Math.max(1, practiceSession.answeredCount) >= 0.7) {
          App.Neuro?.burstConfetti(30);
        }
      }
      render();
    });

    // Sprint 60s events
    $$("[data-start-sprint]").forEach(el => el.addEventListener("click", () => startSprint(el.dataset.startSprint)));
    $$("[data-sprint-choice]").forEach(btn => btn.addEventListener("click", () => handleSprintAnswer(Number(btn.dataset.sprintChoice))));
    $("#sprint-quit")?.addEventListener("click", () => { stopSprintTimer(); sprintSession = null; render(); });
    $("#sprint-modes")?.addEventListener("click", () => { stopSprintTimer(); sprintSession = null; render(); });
    $("#sprint-replay")?.addEventListener("click", () => { if (sprintSession) startSprint(sprintSession.deckId); });

    // Exam simulator
    $$("[data-exam-mode]").forEach(b => b.addEventListener("click", () => {
      examLiveFeedback = b.dataset.examMode === "live";
      render();
    }));
    $$("[data-start-exam]").forEach(b => b.addEventListener("click", () => startExam(b.dataset.startExam)));
    $("#exam-new")?.addEventListener("click", () => { examSession = null; render(); });
    $$("[data-exam-rev]").forEach(b => b.addEventListener("click", () => { examSession.reviewFilter = b.dataset.examRev; render(); }));
    $$("[data-exam-choice]").forEach(b => b.addEventListener("click", () => {
      if (examSession.liveFeedback && examSession.answers[examSession.index] !== null) return;
      const picked = Number(b.dataset.examChoice);
      examSession.answers[examSession.index] = picked;
      if (examSession.liveFeedback) {
        const q = examSession.questions[examSession.index];
        if (picked === q.answer) App.Neuro?.playCorrect(1);
        else App.Neuro?.playWrong();
      }
      render();
    }));
    $("#exam-flag")?.addEventListener("click", () => {
      examSession.flagged[examSession.index] = !examSession.flagged[examSession.index];
      render();
    });
    $("#exam-prev")?.addEventListener("click", () => { if (examSession.index > 0) { examSession.index--; render(); } });
    $("#exam-next")?.addEventListener("click", () => { if (examSession.index < examSession.questions.length - 1) { examSession.index++; render(); } });
    $$("[data-exam-jump]").forEach(b => b.addEventListener("click", () => { examSession.index = Number(b.dataset.examJump); render(); }));
    const confirmSubmit = () => {
      const unanswered = examSession.answers.filter(a => a === null).length;
      if (unanswered > 0 && !confirm(`Il reste ${unanswered} question(s) sans réponse (rappel : aucun point négatif !). Corriger quand même ?`)) return;
      finishExam(false);
    };
    $("#exam-submit")?.addEventListener("click", confirmSubmit);
    $("#exam-submit-bottom")?.addEventListener("click", confirmSubmit);

    // Flashcards SM-2
    $$("[data-fc-deck]").forEach(b => b.addEventListener("click", () => { buildFlashcards(b.dataset.fcDeck); render(); }));
    $("#flashcard-el")?.addEventListener("click", () => {
      flashcardFlipped = !flashcardFlipped;
      $("#flashcard-el").classList.toggle("flipped", flashcardFlipped);
      App.Neuro?.playFlip();
    });
    $$("[data-fc-rate]").forEach(b => b.addEventListener("click", () => {
      const card = flashcardList[flashcardIndex];
      const q = Number(b.dataset.fcQ) || 3;
      state.flashcardStatus[card.id] = b.dataset.fcRate;
      App.Neuro?.recordSrs(state, "FC:" + card.id, q);
      if (q >= 3) App.Neuro?.playCorrect(1);
      else App.Neuro?.playFlip();
      grantNeuroReward(q >= 3 ? 8 : 4, { countAction: true, label: q >= 3 ? "+8 XP" : "+4 XP" });
      flashcardIndex = (flashcardIndex + 1) % flashcardList.length;
      flashcardFlipped = false;
      render();
    }));
    $("#fc-prev")?.addEventListener("click", () => { flashcardIndex = (flashcardIndex - 1 + flashcardList.length) % flashcardList.length; flashcardFlipped = false; render(); });
    $("#fc-next")?.addEventListener("click", () => { flashcardIndex = (flashcardIndex + 1) % flashcardList.length; flashcardFlipped = false; render(); });
    $("#fc-shuffle")?.addEventListener("click", () => { flashcardList = shuffle(flashcardList); flashcardIndex = 0; flashcardFlipped = false; toast("Cartes mélangées !"); render(); });

    // Tools & Visual Labs
    $$("[data-tool-tab]").forEach(b => b.addEventListener("click", () => { App.MorseEngine.stop(); activeToolTab = b.dataset.toolTab; render(); }));
    if (currentView === "tools" && activeToolTab === "labs" && App.Labs) App.Labs.bindLabsEvents(render);
    if (currentView === "tools" && activeToolTab === "calc") bindCalculators();

    [0, 1, 2, 3].forEach(idx => {
      $(`#res-b${idx}`)?.addEventListener("change", (e) => { resBands[idx] = Number(e.target.value); render(); });
    });
    $("#res-quiz-start")?.addEventListener("click", startResistorQuiz);
    $("#res-quiz-new")?.addEventListener("click", startResistorQuiz);
    $$("[data-res-pick]").forEach(b => b.addEventListener("click", () => {
      resQuizTarget.picked = Number(b.dataset.resPick);
      render();
    }));

    // Morse controls
    const morseTextEl = $("#morse-text");
    const morseWpmEl = $("#morse-wpm");
    const morseFreqEl = $("#morse-freq");
    morseTextEl?.addEventListener("input", () => {
      const enc = $("#morse-encoded");
      if (enc) enc.textContent = App.MorseEngine.encode(morseTextEl.value);
    });
    morseWpmEl?.addEventListener("input", () => { $("#morse-wpm-val").textContent = morseWpmEl.value; });
    morseFreqEl?.addEventListener("input", () => { $("#morse-freq-val").textContent = morseFreqEl.value; });
    $("#morse-play")?.addEventListener("click", () => {
      const lamp = $("#morse-lamp");
      App.MorseEngine.play(
        morseTextEl.value,
        Number(morseWpmEl.value),
        Number(morseFreqEl.value),
        (on) => lamp && lamp.classList.toggle("on", on)
      );
    });
    $("#morse-stop")?.addEventListener("click", () => App.MorseEngine.stop());
    $$("[data-morse-preset]").forEach(b => b.addEventListener("click", () => {
      morseTextEl.value = b.dataset.morsePreset;
      $("#morse-encoded").textContent = App.MorseEngine.encode(morseTextEl.value);
    }));
    $("#morse-quiz-play")?.addEventListener("click", startMorseQuiz);
    $("#morse-quiz-replay")?.addEventListener("click", () => {
      if (morseQuizTarget) App.MorseEngine.play(morseQuizTarget.choices[morseQuizTarget.answer].letter, 14, 700, null);
    });
    $$("[data-morse-pick]").forEach(b => b.addEventListener("click", () => {
      if (!morseQuizTarget || morseQuizTarget.picked !== null) return;
      morseQuizTarget.picked = Number(b.dataset.morsePick);
      morseQuizScore.total++;
      if (morseQuizTarget.picked === morseQuizTarget.answer) morseQuizScore.ok++;
      render();
    }));

    // Reference tabs & search
    $$("[data-ref-tab]").forEach(b => b.addEventListener("click", () => { activeRefTab = b.dataset.refTab; render(); }));
    $$("[data-lfilter]").forEach(b => b.addEventListener("click", () => { linksFilter = b.dataset.lfilter; render(); }));
    const searchEl = $("#ref-search");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        refSearchQuery = e.target.value;
        const pos = searchEl.selectionStart;
        render();
        const newEl = $("#ref-search");
        if (newEl) { newEl.focus(); newEl.setSelectionRange(pos, pos); }
      });
    }

    // Dashboard quick pseudo onboarding
    const saveDashPseudo = () => {
      const val = $("#dash-pseudo-input")?.value;
      createOrSwitchPseudo(val, true);
    };
    $("#dash-pseudo-save")?.addEventListener("click", saveDashPseudo);
    $("#dash-pseudo-input")?.addEventListener("keydown", (e) => { if (e.key === "Enter") saveDashPseudo(); });

    // Incoming URL magic link banner actions
    $("#url-sync-merge")?.addEventListener("click", () => {
      if (!pendingUrlSync || pendingUrlSync.error) return;
      applyImportedProfile(pendingUrlSync, "merge");
      pendingUrlSync = null;
      App.Sync.clearSyncFromUrl();
      render();
    });
    $("#url-sync-replace")?.addEventListener("click", () => {
      if (!pendingUrlSync || pendingUrlSync.error) return;
      applyImportedProfile(pendingUrlSync, "replace");
      pendingUrlSync = null;
      App.Sync.clearSyncFromUrl();
      render();
    });
    $("#url-sync-dismiss")?.addEventListener("click", () => {
      pendingUrlSync = null;
      App.Sync.clearSyncFromUrl();
      render();
    });

    // Profile & Multi-machine Sync view events
    const doCreatePseudo = () => {
      const input = $("#new-pseudo-input");
      if (!input) return;
      if (createOrSwitchPseudo(input.value, false)) input.value = "";
    };
    $("#create-pseudo-btn")?.addEventListener("click", doCreatePseudo);
    $("#new-pseudo-input")?.addEventListener("keydown", (e) => { if (e.key === "Enter") doCreatePseudo(); });

    $("#rename-pseudo-btn")?.addEventListener("click", () => {
      const cur = activeProfile();
      const next = prompt("Nouveau pseudo pour ce profil :", cur.pseudo);
      if (!next) return;
      const clean = App.Sync.sanitizePseudo(next);
      if (clean.length < 2) { toast("Pseudo trop court (2 caractères min)."); return; }
      const newKey = App.Sync.pseudoKey(clean);
      if (newKey !== store.activeKey && store.profiles[newKey]) {
        toast("Ce pseudo existe déjà sur cette machine.");
        return;
      }
      const oldKey = store.activeKey;
      const data = cur.data;
      delete store.profiles[oldKey];
      store.profiles[newKey] = { pseudo: clean, isGuest: false, updatedAt: Date.now(), data };
      store.activeKey = newKey;
      state = data;
      saveState();
      toast(`Profil renommé en « ${clean} ».`);
      render();
    });

    $$("[data-switch-profile]").forEach(btn => btn.addEventListener("click", () => {
      switchProfileByKey(btn.dataset.switchProfile);
      toast(`Profil « ${activeProfile().pseudo} » activé.`);
    }));

    $$("[data-delete-profile]").forEach(btn => btn.addEventListener("click", () => {
      const key = btn.dataset.deleteProfile;
      const keys = Object.keys(store.profiles);
      if (keys.length <= 1) { toast("Impossible de supprimer le dernier profil."); return; }
      const target = store.profiles[key];
      if (!target || !confirm(`Supprimer définitivement le profil « ${target.pseudo} » de cette machine ?`)) return;
      delete store.profiles[key];
      if (store.activeKey === key) {
        const nextKey = Object.keys(store.profiles)[0];
        switchProfileByKey(nextKey);
      } else {
        saveState();
        render();
      }
      toast(`Profil « ${target.pseudo} » supprimé.`);
    }));

    const copyText = async (txt, okMsg) => {
      try {
        await navigator.clipboard.writeText(txt);
        toast(okMsg);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        toast(okMsg);
      }
    };

    $("#copy-magic-link")?.addEventListener("click", () => {
      const url = App.Sync.buildMagicUrl(activeProfile().pseudo, state);
      copyText(url, "🔗 Lien magique copié ! Ouvre-le sur ton autre appareil.");
    });

    $("#share-magic-link")?.addEventListener("click", async () => {
      const url = App.Sync.buildMagicUrl(activeProfile().pseudo, state);
      if (navigator.share) {
        try {
          await navigator.share({
            title: `QSO Prep — Progression de ${activeProfile().pseudo}`,
            text: `Reprends ma révision radioamateur HAREC (${activeProfile().pseudo}) :`,
            url
          });
        } catch {}
      } else {
        copyText(url, "🔗 Lien magique copié !");
      }
    });

    $("#copy-sync-code")?.addEventListener("click", () => {
      const code = App.Sync.encodeProfile(activeProfile().pseudo, state);
      copyText(code, "📋 Code de transfert QSO1 copié !");
    });

    $("#download-json-backup")?.addEventListener("click", () => {
      const prof = activeProfile();
      const json = App.Sync.exportJsonBundle(prof.pseudo, state);
      const blob = new Blob([json], { type: "application/json" });
      const a = document.createElement("a");
      const slug = prof.pseudo.toLowerCase().replace(/[^a-z0-9_-]+/g, "-") || "profil";
      a.href = URL.createObjectURL(blob);
      a.download = `qso-prep-${slug}-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      toast("💾 Fichier de sauvegarde téléchargé.");
    });

    const handleCodeImport = (mode) => {
      const raw = $("#import-sync-input")?.value || "";
      try {
        const decoded = App.Sync.decodeProfile(raw);
        applyImportedProfile(decoded, mode);
      } catch (e) {
        toast("❌ " + (e.message || "Code invalide."));
      }
    };
    $("#import-code-merge")?.addEventListener("click", () => handleCodeImport("merge"));
    $("#import-code-replace")?.addEventListener("click", () => handleCodeImport("replace"));

    $("#import-json-file")?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const decoded = App.Sync.parseJsonBundle(String(reader.result || ""));
          applyImportedProfile(decoded, "merge");
        } catch (err) {
          toast("❌ " + (err.message || "Fichier JSON invalide."));
        }
      };
      reader.readAsText(file);
    });
  }

  // ============================================================
  // 8. VUE PROFIL PAR PSEUDO & SYNCHRONISATION MULTI-MACHINES
  // ============================================================
  function renderProfile() {
    const prof = activeProfile();
    const syncCode = App.Sync.encodeProfile(prof.pseudo, state);
    const magicUrl = App.Sync.buildMagicUrl(prof.pseudo, state);
    const allKeys = Object.keys(store.profiles);

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Profil par pseudo &amp; Sync multi-machines</h1>
          <p class="page-subtitle">Gère plusieurs pseudos sur cet appareil et transfère ta progression vers un autre PC, tablette ou smartphone en 1 clic.</p>
        </div>
        <span class="badge badge-tech">100 % autonome · Sans serveur</span>
      </div>

      <div class="grid-2 mb-16">
        <!-- Profil actif & liste des pseudos -->
        <div class="card">
          <div class="flex-between mb-12">
            <h2 style="margin:0;font-size:1.12rem;color:var(--text-strong)">👤 Pseudos sur cette machine</h2>
            <button class="btn btn-sm" id="rename-pseudo-btn">✏️ Renommer « ${escapeHtml(prof.pseudo)} »</button>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
            ${allKeys.map(k => {
              const p = store.profiles[k];
              const pst = computeStatsFor(p.data);
              const isAct = k === store.activeKey;
              return `
                <div class="profile-row ${isAct ? "active-profile" : ""}">
                  <div class="flex-row">
                    <div class="profile-avatar" style="width:30px;height:30px;font-size:0.78rem">${escapeHtml(initialsOf(p.pseudo))}</div>
                    <div>
                      <strong style="color:var(--text-strong)">${escapeHtml(p.pseudo)}</strong>
                      ${isAct ? `<span class="badge badge-green" style="margin-left:6px">Actif</span>` : ""}
                      <div style="font-size:0.78rem;color:var(--text-muted)">
                        ${pst.overallPct} % prêt · ${p.data.completedCourses.length}/${App.COURSES.length} cours · ${pst.regMastered + pst.techMastered}/${App.QUESTIONS.length} QCM · ${p.data.examHistory.length} exam(s)
                      </div>
                    </div>
                  </div>
                  <div class="flex-row">
                    ${!isAct ? `<button class="btn btn-primary btn-sm" data-switch-profile="${escapeHtml(k)}">Utiliser</button>` : ""}
                    ${allKeys.length > 1 ? `<button class="btn btn-red btn-sm" data-delete-profile="${escapeHtml(k)}" title="Supprimer">✕</button>` : ""}
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <label class="field-label" for="new-pseudo-input">Ajouter un autre pseudo (ex. radio-club, famille)</label>
          <div class="flex-row">
            <input class="input" id="new-pseudo-input" placeholder="Pseudo (ex: F4ABC)" maxlength="24" style="flex:1" />
            <button class="btn btn-amber" id="create-pseudo-btn">+ Créer</button>
          </div>
        </div>

        <!-- Envoyer vers une autre machine -->
        <div class="card">
          <h2 style="margin:0 0 8px;font-size:1.12rem;color:var(--text-strong)">📤 Continuer sur une autre machine</h2>
          <p style="margin:0 0 14px;font-size:0.88rem;color:var(--text-muted)">
            Copie ton <strong>lien magique</strong> (envoie-le par mail, SMS ou WhatsApp) et ouvre-le sur ton autre appareil pour reprendre instantanément le profil <strong>${escapeHtml(prof.pseudo)}</strong>.
          </p>

          <div class="flex-row mb-16">
            <button class="btn btn-primary" id="copy-magic-link">🔗 Copier le lien magique</button>
            ${navigator.share ? `<button class="btn btn-amber" id="share-magic-link">📲 Partager</button>` : ""}
            <button class="btn" id="download-json-backup">💾 Fichier .json</button>
          </div>

          <label class="field-label" for="export-sync-code">Ou copie ton code de transfert compact (inclut une vérification anti-erreur)</label>
          <textarea class="sync-code-box" id="export-sync-code" rows="3" readonly>${escapeHtml(syncCode)}</textarea>
          <div class="flex-between mt-12">
            <span style="font-size:0.78rem;color:var(--text-muted)">Taille : ${syncCode.length} caractères · URL : ${magicUrl.length} car.</span>
            <button class="btn btn-sm" id="copy-sync-code">📋 Copier le code</button>
          </div>
        </div>
      </div>

      <!-- Importer depuis une autre machine -->
      <div class="card">
        <h2 style="margin:0 0 8px;font-size:1.12rem;color:var(--text-strong)">📥 Reprendre une progression depuis une autre machine</h2>
        <p style="margin:0 0 12px;font-size:0.88rem;color:var(--text-muted)">
          Colle ci-dessous un <strong>code QSO1…</strong> ou un <strong>lien magique complet</strong>, ou charge un fichier <code>.json</code>.
          Le mode <strong>Fusionner</strong> conserve tes réussites des deux appareils sans rien écraser !
        </p>

        <textarea class="sync-code-box" id="import-sync-input" rows="3" placeholder="Colle ici ton code QSO1.... ou ton lien magique https://...#sync=QSO1..."></textarea>

        <div class="flex-between mt-16">
          <div class="flex-row">
            <button class="btn btn-primary" id="import-code-merge">🔀 Importer &amp; Fusionner (recommandé)</button>
            <button class="btn" id="import-code-replace">📥 Importer en remplaçant</button>
          </div>
          <label class="btn btn-sm" style="cursor:pointer">
            📂 Charger un fichier .json
            <input type="file" id="import-json-file" accept=".json,application/json" style="display:none" />
          </label>
        </div>
      </div>
    `;
  }

  function renderIncomingSyncBanner() {
    if (!pendingUrlSync) return "";
    if (pendingUrlSync.error) {
      return `
        <div class="sync-banner" style="border-color:var(--red)">
          <div class="flex-between">
            <div>
              <strong style="color:var(--red)">❌ Lien de synchronisation invalide</strong>
              <div style="font-size:0.88rem;color:var(--text-muted)">${escapeHtml(pendingUrlSync.error)}</div>
            </div>
            <button class="btn btn-sm" id="url-sync-dismiss">Fermer</button>
          </div>
        </div>
      `;
    }
    const pst = computeStatsFor(pendingUrlSync.data);
    return `
      <div class="sync-banner">
        <div class="flex-between" style="gap:14px">
          <div>
            <span class="badge badge-green mb-12">🔄 Progression détectée dans le lien</span>
            <div style="font-size:1.05rem;font-weight:800;color:var(--text-strong)">
              Reprendre le profil « ${escapeHtml(pendingUrlSync.pseudo)} » sur cette machine ?
            </div>
            <div style="font-size:0.86rem;color:var(--text-muted);margin-top:4px">
              ${pst.overallPct} % prêt · ${pendingUrlSync.data.completedCourses.length}/${App.COURSES.length} cours ·
              ${pst.regMastered + pst.techMastered}/${App.QUESTIONS.length} QCM maîtrisés ·
              ${pendingUrlSync.data.examHistory.length} examen(s) blanc(s)
            </div>
          </div>
          <div class="flex-row">
            <button class="btn btn-primary" id="url-sync-merge">✓ Importer &amp; Fusionner</button>
            <button class="btn btn-sm" id="url-sync-replace">Remplacer</button>
            <button class="btn btn-sm" id="url-sync-dismiss">Ignorer</button>
          </div>
        </div>
      </div>
    `;
  }

  function updateDocumentTitle() {
    const titles = {
      dashboard: "QSO Prep — Licence Radioamateur ANFR / HAREC : Cours, 180 QCM & Examen Blanc",
      courses: activeCourseId
        ? `${(App.COURSES.find(c => c.id === activeCourseId)?.title || "Cours")} — QSO Prep HAREC`
        : "12 Cours HAREC (Réglementation & Technique) — QSO Prep Radioamateur",
      audio: "12 Cours Audio HAREC (Podcasts Pédagogiques HD) — QSO Prep",
      practice: "Entraînement QCM Radioamateur (180 Annales ANFR) — QSO Prep",
      sprint: "Sprint Réflexe 60 secondes (HAREC / ANFR) — QSO Prep",
      exam: "Simulateur d'Examen Blanc ANFR Chronométré — QSO Prep HAREC",
      flashcards: "Flashcards Radioamateur (HAREC, Code Q, OTAN) — QSO Prep",
      tools: "Outils RF, Code Couleurs & Entraîneur Morse CW — QSO Prep",
      reference: "Mémentos & Bandes Radioamateur France (ARCEP) — QSO Prep",
      links: "Liens utiles & Cours YouTube Radioamateur (HAREC / ANFR) — QSO Prep",
      profile: "Profil & Synchronisation Multi-Machines — QSO Prep"
    };
    document.title = titles[currentView] || titles.dashboard;
  }

  // ============================================================
  // VISIONNEUSE PLEIN ÉCRAN & ZOOM POUR TOUS LES SCHÉMAS SVG
  // ============================================================
  function closeDiagramLightbox() {
    const existing = $("#diagram-lightbox");
    if (existing) {
      existing.remove();
      document.body.style.overflow = "";
    }
  }

  function openDiagramLightbox(boxEl) {
    const svg = boxEl.querySelector("svg");
    if (!svg) return;
    closeDiagramLightbox();

    const caption = boxEl.querySelector(".diagram-caption")?.textContent?.trim() || "Schéma agrandi";
    let zoomPct = 100;

    const overlay = document.createElement("div");
    overlay.id = "diagram-lightbox";
    overlay.className = "diagram-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", caption);

    overlay.innerHTML = `
      <div class="diagram-lightbox-bar">
        <div class="diagram-lightbox-title">${escapeHtml(caption)}</div>
        <div class="diagram-lightbox-controls">
          <button class="btn btn-sm" id="lb-zoom-out" aria-label="Dézoomer">−</button>
          <span class="mono" id="lb-zoom-val" style="min-width:46px;text-align:center;font-size:0.84rem;font-weight:700;color:var(--cyan)">100%</span>
          <button class="btn btn-sm" id="lb-zoom-in" aria-label="Zoomer">+</button>
          <button class="btn btn-sm" id="lb-zoom-reset" aria-label="Réinitialiser le zoom">↺</button>
          <button class="btn btn-amber btn-sm" id="lb-close" aria-label="Fermer le plein écran">✕ Fermer</button>
        </div>
      </div>
      <div class="diagram-lightbox-stage" id="lb-stage">
        <div class="diagram-lightbox-inner" id="lb-inner"></div>
      </div>
    `;

    const clonedSvg = svg.cloneNode(true);
    clonedSvg.removeAttribute("width");
    clonedSvg.removeAttribute("height");
    clonedSvg.style.maxWidth = "none";

    const inner = overlay.querySelector("#lb-inner");
    inner.appendChild(clonedSvg);
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    const applyZoom = () => {
      const stage = overlay.querySelector("#lb-stage");
      const baseW = Math.max(stage.clientWidth - 32, 320);
      // On narrow mobile portrait, start at 100% of stage width and allow zooming up to 300%
      inner.style.width = `${Math.round(baseW * (zoomPct / 100))}px`;
      overlay.querySelector("#lb-zoom-val").textContent = `${zoomPct}%`;
    };

    applyZoom();
    // On small mobile screens, automatically give a slight readable boost if SVG viewBox is wide (>550px)
    const vb = clonedSvg.getAttribute("viewBox");
    if (vb && window.innerWidth <= 640) {
      const vbW = Number(vb.split(/\s+/)[2]) || 0;
      if (vbW >= 550) {
        zoomPct = 150;
        applyZoom();
      }
    }

    overlay.querySelector("#lb-zoom-in").addEventListener("click", () => { zoomPct = Math.min(300, zoomPct + 25); applyZoom(); });
    overlay.querySelector("#lb-zoom-out").addEventListener("click", () => { zoomPct = Math.max(75, zoomPct - 25); applyZoom(); });
    overlay.querySelector("#lb-zoom-reset").addEventListener("click", () => { zoomPct = 100; applyZoom(); });
    overlay.querySelector("#lb-close").addEventListener("click", closeDiagramLightbox);
    overlay.addEventListener("click", (e) => { if (e.target === overlay || e.target.id === "lb-stage") closeDiagramLightbox(); });
  }

  function enhanceDiagrams() {
    $$(".diagram-box").forEach(box => {
      if (!box.querySelector("svg")) return;
      box.setAttribute("role", "button");
      box.setAttribute("tabindex", "0");
      box.setAttribute("title", "Cliquer ou toucher pour agrandir en plein écran");
      if (!box.querySelector(".diagram-zoom-hint")) {
        const hint = document.createElement("div");
        hint.className = "diagram-zoom-hint";
        hint.textContent = "🔍 Agrandir en plein écran";
        box.appendChild(hint);
      }
      box.addEventListener("click", () => openDiagramLightbox(box));
      box.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDiagramLightbox(box);
        }
      });
    });
  }

  function render() {
    const root = $("#main-content");
    let html = "";
    switch (currentView) {
      case "dashboard": html = renderDashboard(); break;
      case "courses": html = renderCourses(); break;
      case "audio": html = renderAudioCourses(); break;
      case "practice": html = renderPractice(); break;
      case "sprint": html = renderSprint(); break;
      case "exam": html = renderExam(); break;
      case "flashcards": html = renderFlashcards(); break;
      case "tools": html = renderTools(); break;
      case "reference": html = renderReference(); break;
      case "links": html = renderLinks(); break;
      case "profile": html = renderProfile(); break;
      default: html = renderDashboard();
    }
    root.innerHTML = renderIncomingSyncBanner() + html;
    updateDocumentTitle();
    bindViewEvents();
    enhanceDiagrams();
  }

  // ============================================================
  // INITIALISATION GLOBALE
  // ============================================================
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    updateSidebarProgress();

    // Detect incoming #sync=QSO1... link
    pendingUrlSync = App.Sync.extractSyncFromUrl();
    window.addEventListener("hashchange", () => {
      const detected = App.Sync.extractSyncFromUrl();
      if (detected) {
        pendingUrlSync = detected;
        render();
      }
    });

    $("#sidebar-profile-pill")?.addEventListener("click", () => navigate("profile"));

    $$(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.dataset.view));
    });
    $$(".mob-nav-btn").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.dataset.view));
    });

    $("#sound-toggle")?.addEventListener("click", () => {
      const on = App.Neuro?.toggleSound();
      updateSidebarProgress();
      toast(on ? "🔊 Sons de feedback activés" : "🔇 Sons de feedback coupés");
    });

    const toggleTheme = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    };
    $("#theme-toggle").addEventListener("click", toggleTheme);
    $("#theme-toggle-mobile").addEventListener("click", toggleTheme);

    $("#reset-progress-btn").addEventListener("click", () => {
      const prof = activeProfile();
      if (!confirm(`Effacer la progression du profil « ${prof.pseudo} » (cours, QCM, favoris, examens) ?`)) return;
      state = App.Sync.createEmptyProgress(state.theme);
      prof.data = state;
      practiceSession = null;
      examSession = null;
      stopExamTimer();
      saveState();
      toast(`Progression de « ${prof.pseudo} » réinitialisée.`);
      render();
    });

    $("#menu-toggle").addEventListener("click", () => {
      $("#sidebar").classList.toggle("open");
      $("#sidebar-backdrop").classList.toggle("open");
    });
    $("#sidebar-backdrop").addEventListener("click", closeMobileSidebar);

    // Keyboard shortcuts (Ergonomie humaine fluide : QCM, Exam, Flashcards, Lightbox)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && $("#diagram-lightbox")) {
        closeDiagramLightbox();
        return;
      }
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const keyLower = e.key.toLowerCase();
      const choiceMap = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };

      // Flashcards shortcuts
      if (currentView === "flashcards") {
        if (e.code === "Space") {
          e.preventDefault();
          const el = $("#flashcard-el");
          if (el) { flashcardFlipped = !flashcardFlipped; el.classList.toggle("flipped", flashcardFlipped); App.Neuro?.playFlip(); }
          return;
        }
        if (["1", "2", "3", "4"].includes(e.key)) {
          const btn = $(`[data-fc-q="${e.key}"]`);
          if (btn) { e.preventDefault(); btn.click(); }
          return;
        }
        if (e.key === "ArrowLeft") { $("#fc-prev")?.click(); return; }
        if (e.key === "ArrowRight") { $("#fc-next")?.click(); return; }
      }

      // Practice QCM shortcuts
      if (currentView === "practice" && practiceSession && !practiceSession.finished) {
        if (practiceSession.selected === null && choiceMap[keyLower] !== undefined) {
          const btn = $(`[data-practice-choice="${choiceMap[keyLower]}"]`);
          if (btn) { e.preventDefault(); btn.click(); }
          return;
        }
        if (practiceSession.selected !== null && (e.key === "Enter" || e.key === "ArrowRight")) {
          e.preventDefault();
          $("#practice-next")?.click();
          return;
        }
        if (keyLower === "f") {
          $("#practice-bookmark")?.click();
          return;
        }
      }

      // Sprint 60s shortcuts
      if (currentView === "sprint" && sprintSession && !sprintSession.finished && !sprintSession.locked) {
        if (choiceMap[keyLower] !== undefined) {
          e.preventDefault();
          handleSprintAnswer(choiceMap[keyLower]);
          return;
        }
      }

      // Exam shortcuts
      if (currentView === "exam" && examSession && !examSession.finished) {
        if (choiceMap[keyLower] !== undefined) {
          const btn = $(`[data-exam-choice="${choiceMap[keyLower]}"]`);
          if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
          return;
        }
        if (examSession.liveFeedback && examSession.answers[examSession.index] !== null && e.key === "Enter") {
          e.preventDefault();
          ($("#exam-next") || $("#exam-submit-bottom"))?.click();
          return;
        }
        if (e.key === "ArrowLeft") { $("#exam-prev")?.click(); return; }
        if (e.key === "ArrowRight") { $("#exam-next")?.click(); return; }
      }
    });

    // Sync live playback indicator on the dedicated Cours Audio page & reward completed episodes
    window.addEventListener("qso-audio-change", () => {
      if (currentView === "audio") render();
    });
    window.addEventListener("qso-audio-ended", () => {
      grantNeuroReward(25, { countAction: true, label: "🎧 Épisode terminé · +25 XP" });
    });

    render();
  });
})();
