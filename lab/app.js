/* IPR-XR Seated Reach Lab (v0.2.0-web) — Application Controller (Bilingual UA/EN) */
(function () {
  "use strict";

  const Core = window.IPRCore;
  const Studio3D = window.IPRStudio3D;
  const STORAGE_KEY = "ipr_xr_web_store_v020";

  const I18N = {
    uk: {
      prov: "[БЕТА-ВЕРСІЯ · СИНТЕТИЧНІ ДАНІ · НЕ ДЛЯ КЛІНІЧНОГО ЗАСТОСУВАННЯ] | ipr-xr-web-0.2.0",
      caveat: "Застереження: Quest 3 не вимірює погляд, пульс, силу хвату чи клінічний ROM суглобів. Реєструється лише положення руки/контролера сидячи.",
      demo_btn: "Демо-кейси",
      pause: "ПАУЗА [P]",
      stop: "СТОП (ПРИПИНИТИ) [Esc]",
      resume: "Продовжити (підтвердження фахівця) [R]",
      tab0: "1. Профіль і Зона",
      tab1: "2. VR-Сесія",
      tab2: "3. Аналітика A/B",
      tab3: "4. Гіпотези й Експорт",
      t0_title: "1. Псевдонімний профіль і безпечна сидяча зона",
      t0_select: "Оберіть синтетичний профіль (Zero-PII):",
      t0_new_open: "+ Новий синтетичний профіль (без ПІБ)",
      t0_new_close: "Згорнути форму нового профілю",
      t0_new_goal: "Функціональна мета (МКФ/ICF, без ПІБ):",
      t0_new_safety: "Примітка безпеки:",
      t0_create_btn: "Створити синтетичний профіль (UUID)",
      t0_calib_title: "Параметри калібрування сидячої зони та протоколу",
      approve_btn: "Фахівець: підтвердити сидячу зону [Enter]",
      start_btn: "Почати контрольовану сесію [Enter]",
      order_ab: "Порядок: AB",
      order_ba: "Порядок: BA",
      skip_rating: "Не відповідати / Пропустити [S]",
      auto_off: "Авто-рух руки: ВИМК [A]",
      auto_on: "Авто-рух руки: УВІМК [A]",
      loss_btn: "Втрата трекінгу (>0.5с) [T]",
      active_hint: "Керування: рухайте мишею по 3D-сцені праворуч (коліщатко або повзунок знизу — глибина Z) чи увімкніть [A] Авто-рух руки.",
      paused_title: "ПАУЗА (потрібне підтвердження фахівця)",
      paused_desc: "Автоматичне поновлення та автопідвищення складності заборонено. Потрібне ручне підтвердження фахівця [R].",
      idle_title: "VR-Сесія не активна",
      idle_desc: "Перейдіть на вкладку «1. Профіль і Зона», затвердіть безпечну сидячу зону та натисніть «Почати контрольовану сесію».",
      t2_title: "Within-Person аналітика (Practice виключено з A/B)",
      t2_desc: "Лише описова статистика по одній людині: без p-value, без єдиного «wellness score», без авто-призначень.",
      m_lat: "Латентність (мс)",
      m_comp: "Завершення (%)",
      m_eff: "Ефективність (%)",
      t3_title: "4. Гіпотези й Експорт",
      sub0: "Гіпотези (F10)",
      sub1: "Щоденник EMA (F13)",
      sub2: "Нотатки ФТ (F14)",
      sub3: "Експорт (F08)",
      hud_warn: "ВЕБ-СИМУЛЯЦІЯ / WebXR · БЕЗ GODOT",
      cam_studio: "3/4 Студія",
      cam_pov: "Очі VR (POV)",
      cam_top: "Зверху",
      shot_btn: "Скриншот PNG",
      hud_keys: "[A] Авто-рух  [T] Втрата трекінгу  [P] Пауза  [Esc] СТОП",
      depth_lbl: "Глибина руки (Z):",
      stage_tip: "Перетягуйте сцену (у режимі 3/4) для огляду · Під час сесії рухайте курсором по сцені",
      cond_practice: "Блок Practice (ознайомлення — виключено з A/B)",
      cond_a: "Умова A (базова індикація цілі)",
      cond_b: "Умова B (базова індикація + кільце прогресу наближення)",
      trial_instr: "Сидячи спокійно торкайтеся або утримуйте вказівник у цілі в комфортній зоні. У разі болю чи дискомфорту натисніть СТОП або повідомте фахівця.",
    },
    en: {
      prov: "[BETA BUILD · SYNTHETIC DATA · NOT FOR CLINICAL USE] | ipr-xr-web-0.2.0",
      caveat: "Disclaimer: Quest 3 does not measure eye gaze, heart rate, grip force, or joint ROM. Only seated hand/controller position is logged.",
      demo_btn: "Demo Cases",
      pause: "PAUSE [P]",
      stop: "STOP (ABORT) [Esc]",
      resume: "Resume (Clinician Confirm) [R]",
      tab0: "1. Profile & Zone",
      tab1: "2. VR Session",
      tab2: "3. A/B Analytics",
      tab3: "4. Hyp & Export",
      t0_title: "1. Pseudonymous Profile & Safe Seated Zone",
      t0_select: "Select synthetic profile (Zero-PII):",
      t0_new_open: "+ New synthetic profile (no PII)",
      t0_new_close: "Collapse new profile form",
      t0_new_goal: "Functional goal (ICF, no PII):",
      t0_new_safety: "Safety note:",
      t0_create_btn: "Create Synthetic Profile (UUID)",
      t0_calib_title: "Seated Envelope & Protocol Parameters",
      approve_btn: "Clinician: Approve Seated Zone [Enter]",
      start_btn: "Start Controlled Session [Enter]",
      order_ab: "Order: AB",
      order_ba: "Order: BA",
      skip_rating: "Prefer not to answer / Skip [S]",
      auto_off: "Auto-Hand Demo: OFF [A]",
      auto_on: "Auto-Hand Demo: ON [A]",
      loss_btn: "Tracking Loss (>0.5s) [T]",
      active_hint: "Controls: move mouse over 3D scene on right (wheel or bottom slider = Z depth) or toggle [A] Auto-Hand.",
      paused_title: "PAUSED (Clinician Confirmation Required)",
      paused_desc: "Automatic resume and auto-escalation are disabled. Explicit clinician confirmation [R] is required.",
      idle_title: "VR Session Idle",
      idle_desc: "Go to '1. Profile & Zone', approve the seated safety envelope, and press 'Start Controlled Session'.",
      t2_title: "Within-Person Analytics (Practice excluded from A/B)",
      t2_desc: "Descriptive within-person statistics only: no p-values, no combined 'wellness score', no auto-prescription.",
      m_lat: "Latency (ms)",
      m_comp: "Completion (%)",
      m_eff: "Efficiency (%)",
      t3_title: "4. Hypotheses & Export",
      sub0: "Hypotheses (F10)",
      sub1: "EMA Diary (F13)",
      sub2: "PT Notes (F14)",
      sub3: "Export (F08)",
      hud_warn: "WEB SIMULATION / WebXR · NO GODOT",
      cam_studio: "3/4 Studio",
      cam_pov: "VR POV",
      cam_top: "Top View",
      shot_btn: "Screenshot PNG",
      hud_keys: "[A] Auto-Hand  [T] Tracking Loss  [P] Pause  [Esc] STOP",
      depth_lbl: "Hand Depth (Z):",
      stage_tip: "Drag 3/4 view to inspect · Move cursor in stage during active trial",
      cond_practice: "Practice Block (warm-up — excluded from A/B)",
      cond_a: "Condition A (Baseline Target Indicator)",
      cond_b: "Condition B (Baseline + Approach ProgressRing)",
      trial_instr: "While seated comfortably, reach and hold the pointer inside the target sphere. Press STOP immediately if any pain or discomfort occurs.",
    },
  };

  const RATING_QUESTIONS = {
    pre: [
      { key: "readiness", uk: "Готовність до вправи зараз (0 — зовсім не готовий, 10 — повністю готовий)", en: "Readiness for session right now (0 = not ready, 10 = fully ready)" },
      { key: "pain", uk: "Поточний біль у руці/плечі зараз (0 — немає болю, 10 — найсильніший уявний біль)", en: "Current arm/shoulder pain right now (0 = no pain, 10 = worst imaginable)" },
      { key: "pain_expectation", uk: "Очікування болю під час руху (0 — не очікую, 10 — сильний біль)", en: "Expected pain during reaching (0 = none expected, 10 = severe expected)" },
      { key: "fear", uk: "Страх або напруження руху (0 — немає, 10 — максимальний страх)", en: "Fear of movement (0 = none, 10 = maximal fear)" },
    ],
    post: [
      { key: "pain", uk: "Біль у руці/плечі після блоків (0 — немає болю, 10 — максимальний біль)", en: "Arm/shoulder pain after blocks (0 = no pain, 10 = worst imaginable)" },
      { key: "fatigue", uk: "Втома після вправи (0 — бадьорий, 10 — повне виснаження)", en: "Fatigue after exercise (0 = none, 10 = exhausted)" },
      { key: "tolerability", uk: "Переносимість сесії (0 — погана, 10 — комфортна та безпечна)", en: "Session tolerability (0 = poor, 10 = very comfortable)" },
      { key: "adverse_event", uk: "Небажані явища / запаморочення / дискомфорт? (0 = НІ, >0 = ТАК / рівень)", en: "Any adverse symptoms / dizziness / discomfort? (0 = NO, >0 = YES / severity)" },
    ],
  };

  let store = loadStore();
  let lang = "uk";
  let mainTab = 0;
  let subTab = 0;
  let chartMetric = "latency";
  let selectedProfileId = store.participants[0].participant_id;
  let newFormArm = "RIGHT";
  let newFormMode = "controller";
  let hypStatus = "testing";

  const fsm = new Core.SafetyStateMachine();
  let sessionStartMono = performance.now() * 1000;
  let activeCalib = null;
  let activeSession = null;
  let studio3D = null;

  const $ = (id) => document.getElementById(id);

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.participants) && parsed.participants.length > 0) {
          return parsed;
        }
      }
    } catch (_) {}
    return Core.createDemoSeedData();
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  function getProfile() {
    return store.participants.find((p) => p.participant_id === selectedProfileId) || store.participants[0];
  }

  function currentMonoUs() {
    return Math.round(performance.now() * 1000 - sessionStartMono);
  }

  function ensureDraftCalib() {
    const p = getProfile();
    if (!activeCalib || activeCalib.participant_id !== p.participant_id) {
      activeCalib = {
        participant_id: p.participant_id,
        arm: p.arm,
        input_mode: p.input_mode,
        zone_m: p.zone_m,
        target_radius_m: p.target_radius_m,
        dwell_ms: p.dwell_ms,
        trials_per_block: p.trials_per_block,
        seed: p.seed,
        order: p.order_default || "AB",
        targets: Core.generateTargets(p),
        geometry_hash: "",
        approved: false,
      };
    }
    return activeCalib;
  }

  // ---------- UI Switching & Translation ----------
  function setMainTab(idx) {
    mainTab = idx;
    for (let i = 0; i < 4; i++) {
      $(`tab-btn-${i}`).classList.toggle("active", i === idx);
      $(`tab-btn-${i}`).setAttribute("aria-selected", i === idx ? "true" : "false");
      $(`tab-${i}`).classList.toggle("hidden", i !== idx);
    }
    if (idx === 2) renderAnalytics();
    if (idx === 3) renderTab3();
  }

  function setSubTab(idx) {
    subTab = idx;
    for (let i = 0; i < 4; i++) {
      $(`subtab-btn-${i}`).classList.toggle("active", i === idx);
      $(`subtab-${i}`).classList.toggle("hidden", i !== idx);
    }
    renderTab3();
  }

  function applyLang() {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    $("lbl-prov-banner").textContent = t.prov;
    $("lbl-caveat").textContent = t.caveat;
    $("btn-lang").textContent = lang === "uk" ? "EN | UA" : "UA | EN";
    $("btn-demo-cases").textContent = t.demo_btn;
    $("btn-pause").textContent = t.pause;
    $("btn-stop").textContent = t.stop;
    $("btn-resume").textContent = t.resume;
    $("tab-btn-0").textContent = t.tab0;
    $("tab-btn-1").textContent = t.tab1;
    $("tab-btn-2").textContent = t.tab2;
    $("tab-btn-3").textContent = t.tab3;
    $("t0-title").textContent = t.t0_title;
    $("t0-select-lbl").textContent = t.t0_select;
    $("btn-toggle-new-profile").textContent = $("new-profile-panel").classList.contains("hidden") ? t.t0_new_open : t.t0_new_close;
    $("lbl-new-goal").textContent = t.t0_new_goal;
    $("lbl-new-safety").textContent = t.t0_new_safety;
    $("btn-create-profile").textContent = t.t0_create_btn;
    $("t0-calib-title").textContent = t.t0_calib_title;
    $("btn-approve-calib").textContent = t.approve_btn;
    $("btn-start-session").textContent = t.start_btn;
    $("btn-order-ab").textContent = t.order_ab;
    $("btn-order-ba").textContent = t.order_ba;
    $("btn-skip-rating").textContent = t.skip_rating;
    $("btn-auto-hand").textContent = studio3D && studio3D.autoMove ? t.auto_on : t.auto_off;
    $("btn-sim-tracking-loss").textContent = t.loss_btn;
    $("active-hint").textContent = t.active_hint;
    $("paused-title").textContent = t.paused_title;
    $("paused-desc").textContent = t.paused_desc;
    $("idle-sess-title").textContent = t.idle_title;
    $("idle-sess-desc").textContent = t.idle_desc;
    $("t2-title").textContent = t.t2_title;
    $("t2-desc").textContent = t.t2_desc;
    $("metric-btn-latency").textContent = t.m_lat;
    $("metric-btn-completion").textContent = t.m_comp;
    $("metric-btn-efficiency").textContent = t.m_eff;
    $("t3-title").textContent = t.t3_title;
    $("subtab-btn-0").textContent = t.sub0;
    $("subtab-btn-1").textContent = t.sub1;
    $("subtab-btn-2").textContent = t.sub2;
    $("subtab-btn-3").textContent = t.sub3;
    $("hud-warn-line").textContent = t.hud_warn;
    $("cam-btn-studio").textContent = t.cam_studio;
    $("cam-btn-pov").textContent = t.cam_pov;
    $("cam-btn-top").textContent = t.cam_top;
    $("btn-screenshot").textContent = t.shot_btn;
    $("hud-keys-line").textContent = t.hud_keys;
    $("lbl-depth-title").textContent = t.depth_lbl;
    $("lbl-stage-tip").textContent = t.stage_tip;
    renderAll();
  }

  function renderAll() {
    const p = getProfile();
    const calib = ensureDraftCalib();
    const armText = lang === "uk" ? (calib.arm === "RIGHT" ? "Права" : "Ліва") : (calib.arm === "RIGHT" ? "Right" : "Left");
    $("lbl-breadcrumb").textContent = `${fsm.state} | ${armText} | ${calib.input_mode} | ${lang === "uk" ? "Веб-симуляція (Canvas/WebXR)" : "Web Simulation (Canvas/WebXR)"}`;

    // Safety bar visibility
    const showBar = ["Calibrated", "PreRating", "Active", "Paused", "PostRating"].includes(fsm.state);
    $("safety-action-bar").classList.toggle("hidden", !showBar);
    $("btn-pause").classList.toggle("hidden", fsm.state !== "Active");
    $("btn-stop").classList.toggle("hidden", !showBar);
    $("btn-resume").classList.toggle("hidden", fsm.state !== "Paused");

    renderTab0();
    renderTab1();
    if (mainTab === 2) renderAnalytics();
    if (mainTab === 3) renderTab3();
    syncStudio();
  }

  function renderTab0() {
    const p = getProfile();
    const calib = ensureDraftCalib();
    $("t0-goal-text").textContent = (lang === "uk" ? "Функціональна мета (МКФ/ICF): " : "Functional goal (ICF): ") + (lang === "uk" ? p.functional_goal_uk : p.functional_goal_en);

    if (calib.approved && calib.geometry_hash) {
      $("t0-calib-badge").classList.remove("hidden");
      $("t0-calib-badge").textContent =
        (lang === "uk"
          ? `Сидячу зону затверджено фахівцем · Ceteris Paribus A == B | Order: ${calib.order} | Seed: ${calib.seed} | Hash: ${calib.geometry_hash.slice(0, 12)}…`
          : `Seated zone approved by clinician · Ceteris Paribus A == B | Order: ${calib.order} | Seed: ${calib.seed} | Hash: ${calib.geometry_hash.slice(0, 12)}…`);
    } else {
      $("t0-calib-badge").classList.add("hidden");
    }

    const listEl = $("profile-list");
    listEl.innerHTML = "";
    store.participants.forEach((prof) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn" + (prof.participant_id === selectedProfileId ? " active" : "");
      btn.textContent = prof.short_label;
      btn.addEventListener("click", () => {
        if (fsm.state === "Active" || fsm.state === "Paused") return;
        selectedProfileId = prof.participant_id;
        activeCalib = null;
        fsm.reset();
        ensureDraftCalib();
        studio3D && studio3D.resetHand();
        renderAll();
      });
      listEl.appendChild(btn);
    });

    // Sync preset buttons
    document.querySelectorAll("#zone-presets .btn").forEach((b) => {
      b.classList.toggle("active", Math.abs(Number(b.dataset.zone) - calib.zone_m) < 0.01);
    });
    document.querySelectorAll("#radius-presets .btn").forEach((b) => {
      b.classList.toggle("active", Math.abs(Number(b.dataset.radius) - calib.target_radius_m) < 0.002);
    });
    document.querySelectorAll("#dwell-presets .btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.dwell) === calib.dwell_ms);
    });
    document.querySelectorAll("#trial-presets .btn[data-trials]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.trials) === calib.trials_per_block);
    });
    $("btn-seed-inc").textContent = `Seed: ${calib.seed} (+1)`;
    $("btn-order-ab").classList.toggle("active", calib.order === "AB");
    $("btn-order-ba").classList.toggle("active", calib.order === "BA");
    $("btn-start-session").classList.toggle("hidden", !calib.approved);
  }

  function renderTab1() {
    const isRating = fsm.state === "PreRating" || fsm.state === "PostRating";
    const isActive = fsm.state === "Active";
    const isPaused = fsm.state === "Paused";
    $("view-rating").classList.toggle("hidden", !isRating);
    $("view-active").classList.toggle("hidden", !isActive);
    $("view-paused").classList.toggle("hidden", !isPaused);
    $("view-session-idle").classList.toggle("hidden", isRating || isActive || isPaused);

    if (isRating && activeSession) {
      const qs = RATING_QUESTIONS[activeSession.ratingPhase];
      const q = qs[activeSession.ratingIdx];
      $("rating-heading").textContent =
        (lang === "uk" ? "Коротка суб’єктивна оцінка " : "Brief Symptom Rating ") +
        `(${activeSession.ratingIdx + 1}/${qs.length})`;
      $("rating-prompt").textContent = lang === "uk" ? q.uk : q.en;
    }

    if (isActive && activeSession) {
      const blk = activeSession.blocks[activeSession.blockIdx];
      const t = I18N[lang];
      const condTitle = blk.condition === "Practice" ? t.cond_practice : (blk.condition === "A" ? t.cond_a : t.cond_b);
      $("active-cond-title").textContent = condTitle;
      $("active-instr").textContent = `${activeSession.trialIdx + 1} / ${blk.targets.length} — ${t.trial_instr}`;
      $("active-meta").textContent = `Input: ${activeCalib.input_mode} | Order: ${activeCalib.order} | GeometryHash: ${activeCalib.geometry_hash.slice(0, 10)}…`;
      $("btn-auto-hand").textContent = studio3D && studio3D.autoMove ? t.auto_on : t.auto_off;
      $("btn-auto-hand").className = "btn " + (studio3D && studio3D.autoMove ? "btn-green" : "btn-blue");
    }

    if (isPaused && fsm.events.length > 0) {
      const ev = fsm.events[fsm.events.length - 1];
      $("paused-event-log").textContent = `Event: ${ev.event_type} (${ev.reason_code}) — ${ev.details_minimal}`;
    }
  }

  // ---------- Session Lifecycle ----------
  function startSession() {
    const calib = ensureDraftCalib();
    if (!calib.approved) return;
    sessionStartMono = performance.now() * 1000;
    const sessId = `sess_${selectedProfileId.slice(0, 4)}_${String(store.sessions.length + 1).padStart(2, "0")}`;
    fsm.enterPreRating(sessId, currentMonoUs());

    const orderPair = calib.order === "BA" ? ["B", "A"] : ["A", "B"];
    const practiceTargets = calib.targets.slice(0, 2);

    activeSession = {
      session_id: sessId,
      participant_id: calib.participant_id,
      ratingPhase: "pre",
      ratingIdx: 0,
      preRatings: {},
      postRatings: {},
      blocks: [
        { condition: "Practice", targets: practiceTargets, trials: [] },
        { condition: orderPair[0], targets: calib.targets, trials: [] },
        { condition: orderPair[1], targets: calib.targets, trials: [] },
      ],
      blockIdx: 0,
      trialIdx: 0,
      trialStartMonoUs: 0,
      trialSamples: [],
      lastSampleUs: 0,
      dwellAccMs: 0,
      trackingLost: false,
    };

    $("last-session-summary").classList.add("hidden");
    setMainTab(1);
    renderAll();
  }

  function submitRating(value) {
    if (!activeSession) return;
    const phase = activeSession.ratingPhase;
    const qs = RATING_QUESTIONS[phase];
    const q = qs[activeSession.ratingIdx];
    const targetObj = phase === "pre" ? activeSession.preRatings : activeSession.postRatings;
    targetObj[q.key] = value;
    if (value === null) targetObj.missing_reason = "not_answered";

    activeSession.ratingIdx += 1;
    if (activeSession.ratingIdx >= qs.length) {
      if (phase === "pre") {
        fsm.startActive(activeSession.session_id, currentMonoUs());
        beginTrial();
      } else {
        finalizeSession();
      }
    }
    renderAll();
  }

  function beginTrial() {
    if (!activeSession) return;
    const nowUs = currentMonoUs();
    activeSession.trialStartMonoUs = nowUs;
    activeSession.lastSampleUs = nowUs - 20_000;
    activeSession.trialSamples = [];
    activeSession.dwellAccMs = 0;
    activeSession.trackingLost = false;
    studio3D && studio3D.resetHand();
  }

  function onStudioFrame(dt) {
    if (!activeSession || fsm.state !== "Active" || activeSession.trackingLost) return;
    const blk = activeSession.blocks[activeSession.blockIdx];
    const tgt = blk.targets[activeSession.trialIdx];
    if (!tgt) return;

    const nowUs = currentMonoUs();
    if (nowUs - activeSession.lastSampleUs >= 20_000) { // 50 Hz telemetry
      activeSession.lastSampleUs = nowUs;
      activeSession.trialSamples.push({
        mono_us: nowUs,
        x: Core.round4 ? Core.round4(studio3D.hand[0]) : Math.round(studio3D.hand[0] * 10000) / 10000,
        y: Math.round(studio3D.hand[1] * 10000) / 10000,
        z: Math.round(studio3D.hand[2] * 10000) / 10000,
        valid: true,
      });
    }

    const d = Math.hypot(studio3D.hand[0] - tgt[0], studio3D.hand[1] - tgt[1], studio3D.hand[2] - tgt[2]);
    if (d <= activeCalib.target_radius_m) {
      activeSession.dwellAccMs += dt * 1000;
      if (activeSession.dwellAccMs >= activeCalib.dwell_ms) {
        completeCurrentTrial(true, "");
        return;
      }
    } else {
      activeSession.dwellAccMs = Math.max(0, activeSession.dwellAccMs - dt * 450);
    }

    // Timeout at 8.0 seconds per trial
    if ((nowUs - activeSession.trialStartMonoUs) >= 8_000_000) {
      completeCurrentTrial(false, "timeout");
      return;
    }

    syncStudio();
  }

  function completeCurrentTrial(success, invalidReason) {
    const blk = activeSession.blocks[activeSession.blockIdx];
    const tgt = blk.targets[activeSession.trialIdx];
    const hitUs = currentMonoUs();
    const startPt = activeSession.trialSamples[0] || { x: studio3D.hand[0], y: studio3D.hand[1], z: studio3D.hand[2] };
    const directDist = Math.hypot(tgt[0] - startPt.x, tgt[1] - startPt.y, tgt[2] - startPt.z);
    const metrics = Core.computeTrialMetrics(activeSession.trialSamples, directDist);
    const latMs = success ? Math.round(((hitUs - activeSession.trialStartMonoUs) / 1000) * 10) / 10 : null;

    blk.trials.push({
      trial_id: `${activeSession.session_id}_b${activeSession.blockIdx}_${blk.condition}_t${String(activeSession.trialIdx + 1).padStart(2, "0")}`,
      block_id: `${activeSession.session_id}_b${activeSession.blockIdx}_${blk.condition}`,
      trial_index: activeSession.trialIdx,
      stimulus_mono_us: activeSession.trialStartMonoUs,
      hit_mono_us: success ? hitUs : "",
      success,
      valid_tracking_fraction: metrics.valid_tracking_fraction,
      path_length_m: metrics.path_length_m ?? "",
      direct_distance_m: metrics.direct_distance_m,
      path_efficiency: metrics.path_efficiency ?? "",
      hit_latency_ms: latMs ?? "",
      invalid_reason: invalidReason,
      samples: activeSession.trialSamples,
    });

    activeSession.trialIdx += 1;
    if (activeSession.trialIdx >= blk.targets.length) {
      activeSession.blockIdx += 1;
      activeSession.trialIdx = 0;
      if (activeSession.blockIdx >= activeSession.blocks.length) {
        activeSession.ratingPhase = "post";
        activeSession.ratingIdx = 0;
        fsm.enterPostRating(activeSession.session_id, currentMonoUs());
        studio3D && studio3D.setAutoMove(false);
        renderAll();
        return;
      }
    }
    beginTrial();
    renderAll();
  }

  function median(nums) {
    if (!nums.length) return null;
    const s = [...nums].sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 === 1 ? s[m] : Math.round(((s[m - 1] + s[m]) / 2) * 10) / 10;
  }

  function mean(nums) {
    if (!nums.length) return null;
    return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
  }

  function finalizeSession() {
    fsm.complete(activeSession.session_id, currentMonoUs());
    const nowIso = new Date().toISOString();
    const dateShort = nowIso.slice(5, 10);

    const blkA = activeSession.blocks.find((b) => b.condition === "A");
    const blkB = activeSession.blocks.find((b) => b.condition === "B");

    const summarize = (blk) => {
      const ok = blk.trials.filter((t) => t.success);
      const lats = ok.map((t) => Number(t.hit_latency_ms)).filter((v) => !Number.isNaN(v));
      const effs = blk.trials.map((t) => Number(t.path_efficiency)).filter((v) => t.path_efficiency !== "" && !Number.isNaN(v));
      return {
        comp: ok.length,
        tot: blk.trials.length,
        inv: blk.trials.length - ok.length,
        med: median(lats),
        eff: mean(effs),
      };
    };

    const sA = summarize(blkA);
    const sB = summarize(blkB);

    const newSess = {
      session_id: activeSession.session_id,
      participant_id: activeSession.participant_id,
      date: dateShort,
      timestamp_utc: nowIso,
      order: activeCalib.order,
      status: "completed",
      arm: activeCalib.arm,
      input_mode: activeCalib.input_mode,
      geometry_hash: activeCalib.geometry_hash,
      a_completed: sA.comp, a_total: sA.tot, a_inv: sA.inv, a_med_ms: sA.med, a_eff: sA.eff,
      b_completed: sB.comp, b_total: sB.tot, b_inv: sB.inv, b_med_ms: sB.med, b_eff: sB.eff,
      pre_pain: activeSession.preRatings.pain,
      post_pain: activeSession.postRatings.pain,
      adverse_event: Number(activeSession.postRatings.adverse_event || 0) > 0,
      synthetic: true,
      source: "web_simulation",
    };

    store.sessions.push(newSess);
    activeSession.blocks.forEach((b, bi) => {
      const sm = summarize(b);
      store.blocks.push({
        block_id: `${activeSession.session_id}_b${bi}_${b.condition}`,
        session_id: activeSession.session_id,
        block_index: bi,
        condition: b.condition,
        excluded_from_ab: b.condition === "Practice",
        geometry_hash: activeCalib.geometry_hash,
        trials_total: b.trials.length,
        trials_completed: sm.comp,
        median_hit_latency_ms: sm.med ?? "",
        mean_path_efficiency: sm.eff ?? "",
      });
      b.trials.forEach((tr) => {
        const { samples, ...row } = tr;
        store.trials.push(row);
        if (samples && samples.length) {
          store.telemetry.push({ trial_id: tr.trial_id, mono_us: samples[0].mono_us, x: samples[0].x, y: samples[0].y, z: samples[0].z, valid: samples[0].valid, source: "web_simulation" });
        }
      });
    });

    store.ratings.push(
      { rating_id: `${activeSession.session_id}_pre`, session_id: activeSession.session_id, phase: "pre", ...activeSession.preRatings, tolerability: "", adverse_event: false },
      { rating_id: `${activeSession.session_id}_post`, session_id: activeSession.session_id, phase: "post", ...activeSession.postRatings, adverse_event: newSess.adverse_event }
    );
    store.events.push(...fsm.events.filter((e) => e.session_id === activeSession.session_id));
    saveStore();

    const msg = lang === "uk"
      ? `Сесію ${newSess.session_id} збережено! Умова A: ${sA.comp}/${sA.tot} (${sA.med ?? "—"} мс) · Умова B: ${sB.comp}/${sB.tot} (${sB.med ?? "—"} мс). Дані додано в Аналітику й Експорт.`
      : `Session ${newSess.session_id} saved! Cond A: ${sA.comp}/${sA.tot} (${sA.med ?? "—"} ms) · Cond B: ${sB.comp}/${sB.tot} (${sB.med ?? "—"} ms). Added to Analytics & Export.`;
    $("last-session-summary").textContent = msg;
    $("last-session-summary").classList.remove("hidden");
    activeSession = null;
    fsm.reset();
    if (activeCalib) activeCalib.approved = false;
  }

  function syncStudio() {
    if (!studio3D) return;
    const calib = ensureDraftCalib();
    const isAct = fsm.state === "Active" || fsm.state === "Paused";
    const blk = activeSession && activeSession.blocks[activeSession.blockIdx];
    const targets = isAct && blk ? blk.targets : calib.targets;
    const activeIdx = isAct && activeSession ? activeSession.trialIdx : -1;
    const prog = isAct && activeSession ? Math.min(1, activeSession.dwellAccMs / calib.dwell_ms) : 0;

    studio3D.setState({
      arm: calib.arm,
      inputMode: calib.input_mode,
      zoneM: calib.zone_m,
      radiusM: calib.target_radius_m,
      targets,
      calibrated: calib.approved,
      phase: fsm.state,
      condition: blk ? blk.condition : "A",
      activeTargetIdx: activeIdx,
      dwellProgress: prog,
      trackingLost: activeSession ? activeSession.trackingLost : false,
    });

    const pct = Math.round(prog * 100);
    $("hud-progress-fill").style.width = `${pct}%`;
    $("hud-progress-lbl").textContent = `${pct}%`;
    $("hud-geo-line").textContent = `Origin: [0.00, 0.93, 0.00] | Targets: ${targets.length} | R=${(calib.target_radius_m * 10).toFixed(1)}cm`;
    const condTxt = isAct && blk ? `Cond ${blk.condition}${blk.condition === "B" ? ` (ProgressRing ${pct}%)` : ""}` : `${lang === "uk" ? "Веб-студія (без Godot)" : "Web Studio (no Godot)"}: ${fsm.state.toLowerCase()}`;
    $("hud-state-line").textContent = condTxt;
    const h = studio3D.hand;
    $("hud-hand-line").textContent = `Hand${studio3D.autoMove ? " (Auto)" : ""}: [${h[0].toFixed(2)}, ${h[1].toFixed(2)}, ${h[2].toFixed(2)}]`;
  }

  // ---------- Analytics SVG Charts ----------
  function renderAnalytics() {
    const p = getProfile();
    const sess = store.sessions.filter((s) => s.participant_id === p.participant_id);
    const emas = store.ema.filter((e) => e.participant_id === p.participant_id);
    $("t2-uuid-line").textContent = `UUID ${p.participant_id.slice(0, 8)} | Sessions: ${sess.length} | EMA: ${emas.length} | Practice: EXCLUDED`;

    ["latency", "completion", "efficiency"].forEach((m) => {
      $(`metric-btn-${m}`).classList.toggle("active", chartMetric === m);
    });

    // Bar chart
    const svgAb = $("svg-ab-chart");
    const titleAb = chartMetric === "latency"
      ? (lang === "uk" ? "Within-Person A vs B (Латентність, мс)" : "Within-Person A vs B (Latency, ms)")
      : chartMetric === "completion"
      ? (lang === "uk" ? "Within-Person A vs B (Завершення, %)" : "Within-Person A vs B (Completion, %)")
      : (lang === "uk" ? "Within-Person A vs B (Ефективність, %)" : "Within-Person A vs B (Path Efficiency, %)");

    let maxVal = chartMetric === "latency" ? 2800 : 100;
    if (chartMetric === "latency") {
      sess.forEach((s) => {
        maxVal = Math.max(maxVal, Number(s.a_med_ms || 0), Number(s.b_med_ms || 0));
      });
      maxVal = Math.ceil(maxVal / 500) * 500;
    }

    const baseX = 44, baseY = 132, plotW = 350, plotH = 92;
    let abHtml = `
      <text x="8" y="16" fill="#ecf3f7" font-size="11.5" font-weight="700">${titleAb}</text>
      <rect x="255" y="7" width="9" height="9" fill="#e69524"></rect>
      <text x="268" y="15" fill="#9bb0be" font-size="10.5">${lang === "uk" ? "Умова A" : "Cond A"}</text>
      <rect x="325" y="7" width="9" height="9" fill="#23d6de"></rect>
      <text x="338" y="15" fill="#9bb0be" font-size="10.5">${lang === "uk" ? "Умова B" : "Cond B"}</text>
      <line x1="${baseX}" y1="${baseY}" x2="${baseX + plotW}" y2="${baseY}" stroke="#354d63" stroke-width="1"></line>
      <line x1="${baseX}" y1="${baseY - plotH / 2}" x2="${baseX + plotW}" y2="${baseY - plotH / 2}" stroke="#203242" stroke-width="1"></line>
      <text x="6" y="${baseY + 4}" fill="#768d9b" font-size="10">0</text>
      <text x="6" y="${baseY - plotH / 2 + 4}" fill="#768d9b" font-size="10">${Math.round(maxVal / 2)}</text>
      <text x="6" y="${baseY - plotH + 4}" fill="#768d9b" font-size="10">${maxVal}</text>
    `;

    const slotW = plotW / Math.max(1, sess.length);
    sess.forEach((s, i) => {
      const vA = chartMetric === "latency" ? (s.a_med_ms || 0) : chartMetric === "completion" ? Math.round((s.a_completed / Math.max(1, s.a_total)) * 100) : Math.round((s.a_eff || 0) * 100);
      const vB = chartMetric === "latency" ? (s.b_med_ms || 0) : chartMetric === "completion" ? Math.round((s.b_completed / Math.max(1, s.b_total)) * 100) : Math.round((s.b_eff || 0) * 100);
      const hA = Math.round((vA / maxVal) * plotH);
      const hB = Math.round((vB / maxVal) * plotH);
      const cx = baseX + i * slotW + slotW * 0.5;
      const bw = Math.min(34, slotW * 0.3);
      abHtml += `
        <rect x="${cx - bw - 3}" y="${baseY - hA}" width="${bw}" height="${hA}" fill="#e69524" rx="2"></rect>
        <text x="${cx - bw / 2 - 3}" y="${baseY - hA - 4}" text-anchor="middle" fill="#ecf3f7" font-size="10">${vA}</text>
        <rect x="${cx + 3}" y="${baseY - hB}" width="${bw}" height="${hB}" fill="#23d6de" rx="2"></rect>
        <text x="${cx + bw / 2 + 3}" y="${baseY - hB - 4}" text-anchor="middle" fill="#ecf3f7" font-size="10">${vB}</text>
        <text x="${cx}" y="${baseY + 14}" text-anchor="middle" fill="#9bb0be" font-size="10">${s.session_id.replace("sess_", "")} [${s.order}]</text>
        <text x="${cx}" y="${baseY + 26}" text-anchor="middle" fill="#768d9b" font-size="9.5">A:${s.a_completed}/${s.a_total} B:${s.b_completed}/${s.b_total}</text>
      `;
    });
    svgAb.innerHTML = abHtml;

    // EMA Line chart
    const svgEma = $("svg-ema-chart");
    let emaHtml = `
      <text x="8" y="16" fill="#ecf3f7" font-size="11.5" font-weight="700">${lang === "uk" ? "Поздовжня динаміка EMA + VR Біль (0–10)" : "Longitudinal EMA + VR Pain (0–10)"}</text>
      <text x="10" y="34" fill="#ea6767" font-size="10">■ EMA ${lang === "uk" ? "Біль" : "Pain"}</text>
      <text x="85" y="34" fill="#eba038" font-size="10">■ EMA ${lang === "uk" ? "Страх" : "Fear"}</text>
      <text x="165" y="34" fill="#4ce396" font-size="10">■ EMA ${lang === "uk" ? "Ціль" : "Goal"}</text>
      <text x="245" y="34" fill="#ab7cf2" font-size="10">◆ VR ${lang === "uk" ? "Біль" : "Pain"}</text>
      <line x1="36" y1="128" x2="395" y2="128" stroke="#354d63" stroke-width="1"></line>
      <line x1="36" y1="88" x2="395" y2="88" stroke="#203242" stroke-width="1"></line>
      <line x1="36" y1="48" x2="395" y2="48" stroke="#203242" stroke-width="1"></line>
      <text x="10" y="132" fill="#768d9b" font-size="10">0</text>
      <text x="10" y="92" fill="#768d9b" font-size="10">5</text>
      <text x="10" y="52" fill="#768d9b" font-size="10">10</text>
    `;

    const drawSeries = (vals, color) => {
      const pts = [];
      vals.forEach((v, idx) => {
        if (v === "" || v === null || v === undefined) return;
        const x = 52 + (vals.length <= 1 ? 160 : (idx / (vals.length - 1)) * 320);
        const y = 128 - (Number(v) / 10) * 80;
        pts.push({ x, y, v });
      });
      if (pts.length >= 2) {
        emaHtml += `<polyline fill="none" stroke="${color}" stroke-width="2.2" points="${pts.map((pt) => `${pt.x},${pt.y}`).join(" ")}"></polyline>`;
      }
      pts.forEach((pt) => {
        emaHtml += `<circle cx="${pt.x}" cy="${pt.y}" r="3.2" fill="${color}"></circle>`;
      });
    };

    if (emas.length > 0) {
      drawSeries(emas.map((e) => e.pain_level), "#ea6767");
      drawSeries(emas.map((e) => e.movement_fear), "#eba038");
      drawSeries(emas.map((e) => e.goal_progress), "#4ce396");
      emas.forEach((e, idx) => {
        const x = 52 + (emas.length <= 1 ? 160 : (idx / (emas.length - 1)) * 320);
        emaHtml += `<text x="${x}" y="144" text-anchor="middle" fill="#9bb0be" font-size="10">${e.date || e.timestamp_utc.slice(5, 10)}</text>`;
      });
    }

    sess.forEach((s, idx) => {
      if (s.post_pain === null || s.post_pain === undefined || s.post_pain === "") return;
      const x = 75 + (sess.length <= 1 ? 130 : (idx / Math.max(1, sess.length - 1)) * 270);
      const y = 128 - (Number(s.post_pain) / 10) * 80;
      emaHtml += `<polygon points="${x},${y - 4.5} ${x + 4.5},${y} ${x},${y + 4.5} ${x - 4.5},${y}" fill="#ab7cf2"></polygon>`;
      emaHtml += `<text x="${x + 7}" y="${y + 4}" fill="#ab7cf2" font-size="10">${s.post_pain}</text>`;
    });
    svgEma.innerHTML = emaHtml;

    const listEl = $("analytics-session-list");
    listEl.innerHTML = sess.map((s) => `
      <div class="log-card">
        • <strong>${s.session_id}</strong> [${s.order} | ${s.status}]: A ${s.a_completed}/${s.a_total} (med=${s.a_med_ms ?? "—"}ms, eff=${s.a_eff ?? "—"}) | B ${s.b_completed}/${s.b_total} (med=${s.b_med_ms ?? "—"}ms, eff=${s.b_eff ?? "—"}) | PostPain=${s.post_pain ?? "null"}
      </div>
    `).join("");
  }

  // ---------- Tab 3 (Hypotheses, EMA, Notes, Export) ----------
  function renderTab3() {
    const pid = getProfile().participant_id;

    if (subTab === 0) {
      const hyps = store.hypotheses.filter((h) => h.participant_id === pid);
      $("hyp-list").innerHTML = hyps.map((h) => `
        <div class="log-card">
          <div class="log-card-head">rev.${h.revision} [${h.status}] (${h.timestamp_utc})</div>
          <div>${h.statement}</div>
          <div class="muted-note" style="margin:3px 0 0;">Alternatives: ${(h.alternatives || []).join(", ")}</div>
          <div class="muted-note" style="margin:2px 0 0;">Decision: ${h.decision}</div>
        </div>
      `).join("") || `<div class="muted-note">${lang === "uk" ? "Гіпотез поки немає." : "No hypotheses yet."}</div>`;
    } else if (subTab === 1) {
      const emas = store.ema.filter((e) => e.participant_id === pid);
      $("ema-list").innerHTML = emas.map((e) => `
        <div class="log-card">
          <strong>${e.ema_id}</strong> (${e.timestamp_utc.slice(0, 10)}): Sleep=${e.sleep_quality === "" ? "null" : e.sleep_quality}, Pain=${e.pain_level}, Fatigue=${e.fatigue_level}, Fear=${e.movement_fear}, Activity=${e.daily_activity}, Goal=${e.goal_progress}${e.missing_reason ? ` [${e.missing_reason}]` : ""}
        </div>
      `).join("");
    } else if (subTab === 2) {
      const notes = store.clinician_notes.filter((n) => n.participant_id === pid);
      $("notes-list").innerHTML = notes.map((n) => `
        <div class="log-card">
          <div class="log-card-head">${n.note_id} (${n.timestamp_utc.slice(0, 10)})</div>
          <div><strong>FACT:</strong> ${n.fact}</div>
          <div><strong>INTERPRETATION:</strong> ${n.interpretation}</div>
          <div><strong>DECISION:</strong> ${n.decision}</div>
        </div>
      `).join("") || `<div class="muted-note">${lang === "uk" ? "Нотаток поки немає." : "No clinician notes yet."}</div>`;
    } else if (subTab === 3) {
      const { manifest } = Core.exportDataContract(store);
      $("export-counts-line").textContent =
        `Participants: ${store.participants.length} | Sessions: ${store.sessions.length} | Trials: ${store.trials.length} | EMA: ${store.ema.length} | Notes: ${store.clinician_notes.length}`;
      const lines = Object.entries(manifest.file_checksums).map(([fn, sum]) =>
        `• ${fn}: rows=${manifest.row_counts[fn]} | sha256=${sum.slice(0, 16)}…`
      );
      $("export-output").textContent =
        `Export Ready -> build=${manifest.build_id} | schema=${manifest.schema_version} | synthetic=true\n` + lines.join("\n");
    }
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    $("btn-lang").addEventListener("click", () => {
      lang = lang === "uk" ? "en" : "uk";
      applyLang();
    });

    $("btn-demo-cases").addEventListener("click", () => {
      store = Core.createDemoSeedData();
      saveStore();
      selectedProfileId = store.participants[0].participant_id;
      activeCalib = null;
      activeSession = null;
      fsm.reset();
      applyLang();
    });

    for (let i = 0; i < 4; i++) {
      $(`tab-btn-${i}`).addEventListener("click", () => setMainTab(i));
      $(`subtab-btn-${i}`).addEventListener("click", () => setSubTab(i));
    }

    $("btn-toggle-new-profile").addEventListener("click", () => {
      $("new-profile-panel").classList.toggle("hidden");
      applyLang();
    });

    $("new-arm-right").addEventListener("click", () => {
      newFormArm = "RIGHT";
      $("new-arm-right").classList.add("active");
      $("new-arm-left").classList.remove("active");
    });
    $("new-arm-left").addEventListener("click", () => {
      newFormArm = "LEFT";
      $("new-arm-left").classList.add("active");
      $("new-arm-right").classList.remove("active");
    });

    const modeBtns = { controller: "new-mode-controller", hand_dwell: "new-mode-dwell", hand_touch: "new-mode-touch" };
    Object.entries(modeBtns).forEach(([mode, id]) => {
      $(id).addEventListener("click", () => {
        newFormMode = mode;
        Object.values(modeBtns).forEach((bid) => $(bid).classList.remove("active"));
        $(id).classList.add("active");
      });
    });

    $("btn-create-profile").addEventListener("click", () => {
      const goal = $("new-goal-input").value.trim();
      const safety = $("new-safety-input").value.trim();
      const piiCheck = Core.validateZeroPii({ goal, safety });
      const errBox = $("new-profile-error");
      if (!goal) {
        errBox.textContent = lang === "uk" ? "Вкажіть функціональну мету." : "Enter a functional goal.";
        errBox.classList.remove("hidden");
        return;
      }
      if (!piiCheck.ok) {
        errBox.textContent = lang === "uk" ? piiCheck.reason_uk : piiCheck.reason_en;
        errBox.classList.remove("hidden");
        return;
      }
      errBox.classList.add("hidden");
      const uid = Core.generateUuidV4();
      const newProf = {
        participant_id: uid,
        short_label: `[${store.participants.length + 1}] ${newFormArm}-${newFormMode} (${uid.slice(0, 6)})`,
        arm: newFormArm,
        input_mode: newFormMode,
        zone_m: 0.68,
        target_radius_m: 0.075,
        dwell_ms: newFormMode === "hand_dwell" ? 250 : 200,
        trials_per_block: 4,
        seed: 204 + store.participants.length * 17,
        order_default: "AB",
        functional_goal_uk: goal,
        functional_goal_en: goal,
        safety_note_uk: safety,
        safety_note_en: safety,
        synthetic: true,
        created_utc: new Date().toISOString(),
      };
      store.participants.push(newProf);
      saveStore();
      selectedProfileId = uid;
      activeCalib = null;
      $("new-goal-input").value = "";
      $("new-profile-panel").classList.add("hidden");
      renderAll();
    });

    // Calibration changes reset approval
    const updateCalibParam = (mutator) => {
      if (fsm.state === "Active" || fsm.state === "Paused") return;
      const calib = ensureDraftCalib();
      mutator(calib);
      calib.targets = Core.generateTargets(calib);
      calib.approved = false;
      calib.geometry_hash = "";
      fsm.reset();
      renderAll();
    };

    document.querySelectorAll("#zone-presets .btn").forEach((b) =>
      b.addEventListener("click", () => updateCalibParam((c) => { c.zone_m = Number(b.dataset.zone); }))
    );
    document.querySelectorAll("#radius-presets .btn").forEach((b) =>
      b.addEventListener("click", () => updateCalibParam((c) => { c.target_radius_m = Number(b.dataset.radius); }))
    );
    document.querySelectorAll("#dwell-presets .btn").forEach((b) =>
      b.addEventListener("click", () => updateCalibParam((c) => { c.dwell_ms = Number(b.dataset.dwell); }))
    );
    document.querySelectorAll("#trial-presets .btn[data-trials]").forEach((b) =>
      b.addEventListener("click", () => updateCalibParam((c) => { c.trials_per_block = Number(b.dataset.trials); }))
    );
    $("btn-seed-inc").addEventListener("click", () => updateCalibParam((c) => { c.seed += 1; }));
    $("btn-order-ab").addEventListener("click", () => updateCalibParam((c) => { c.order = "AB"; }));
    $("btn-order-ba").addEventListener("click", () => updateCalibParam((c) => { c.order = "BA"; }));

    $("btn-approve-calib").addEventListener("click", () => {
      const calib = ensureDraftCalib();
      calib.targets = Core.generateTargets(calib);
      calib.geometry_hash = Core.computeGeometryHash(calib);
      calib.approved = true;
      store.calibrations.push({
        calibration_id: `cal_${Date.now()}`,
        participant_id: calib.participant_id,
        timestamp_utc: new Date().toISOString(),
        arm: calib.arm,
        input_mode: calib.input_mode,
        zone_m: calib.zone_m,
        target_radius_m: calib.target_radius_m,
        dwell_ms: calib.dwell_ms,
        trials_per_block: calib.trials_per_block,
        seed: calib.seed,
        targets: calib.targets,
        geometry_hash: calib.geometry_hash,
      });
      saveStore();
      fsm.calibrate("calib", currentMonoUs());
      renderAll();
    });

    $("btn-start-session").addEventListener("click", startSession);

    // 0-10 Rating buttons
    const rGrid = $("rating-buttons");
    for (let i = 0; i <= 10; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "rate-btn " + (i <= 3 ? "rate-low" : (i <= 7 ? "rate-mid" : "rate-high"));
      b.textContent = String(i);
      b.addEventListener("click", () => submitRating(i));
      rGrid.appendChild(b);
    }
    $("btn-skip-rating").addEventListener("click", () => submitRating(null));

    // Safety & Simulation controls
    $("btn-auto-hand").addEventListener("click", () => {
      studio3D.setAutoMove(!studio3D.autoMove);
      renderAll();
    });

    $("btn-sim-tracking-loss").addEventListener("click", () => {
      if (fsm.state !== "Active" || !activeSession) return;
      activeSession.trackingLost = true;
      // Record an invalid gap > 100ms + trigger safety state machine > 500ms pause
      activeSession.trialSamples.push({
        mono_us: currentMonoUs() + 550_000,
        x: studio3D.hand[0], y: studio3D.hand[1], z: studio3D.hand[2], valid: false,
      });
      fsm.onTrackingLoss(activeSession.session_id, currentMonoUs(), 600);
      studio3D.setAutoMove(false);
      renderAll();
    });

    $("btn-pause").addEventListener("click", () => {
      if (fsm.state === "Active" && activeSession) {
        fsm.manualPause(activeSession.session_id, currentMonoUs());
        studio3D.setAutoMove(false);
        renderAll();
      }
    });

    $("btn-resume").addEventListener("click", () => {
      if (fsm.state === "Paused" && activeSession) {
        activeSession.trackingLost = false;
        fsm.clinicianResume(activeSession.session_id, currentMonoUs(), "clinician");
        renderAll();
      }
    });

    $("btn-stop").addEventListener("click", () => {
      if (activeSession) {
        fsm.emergencyStop(activeSession.session_id, currentMonoUs());
        store.events.push(...fsm.events.filter((e) => e.session_id === activeSession.session_id));
        saveStore();
      }
      activeSession = null;
      studio3D.setAutoMove(false);
      fsm.reset();
      renderAll();
    });

    // Analytics metric buttons
    ["latency", "completion", "efficiency"].forEach((m) => {
      $(`metric-btn-${m}`).addEventListener("click", () => {
        chartMetric = m;
        renderAnalytics();
      });
    });

    // Hypotheses (F10)
    document.querySelectorAll("#hyp-status-row .btn").forEach((b) => {
      b.addEventListener("click", () => {
        hypStatus = b.dataset.hstatus;
        document.querySelectorAll("#hyp-status-row .btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
      });
    });
    $("btn-append-hyp").addEventListener("click", () => {
      const stmt = $("hyp-stmt").value.trim();
      const altRaw = $("hyp-alt").value.trim();
      const dec = $("hyp-dec").value.trim();
      const err = $("hyp-error");
      const pii = Core.validateZeroPii({ stmt, altRaw, dec });
      if (!stmt || !altRaw) {
        err.textContent = lang === "uk" ? "Обов’язково вкажіть гіпотезу та принаймні одне альтернативне пояснення." : "Hypothesis statement and at least one alternative explanation are required.";
        err.classList.remove("hidden");
        return;
      }
      if (!pii.ok) {
        err.textContent = lang === "uk" ? pii.reason_uk : pii.reason_en;
        err.classList.remove("hidden");
        return;
      }
      err.classList.add("hidden");
      const pid = getProfile().participant_id;
      const prev = store.hypotheses.filter((h) => h.participant_id === pid);
      const rev = prev.length ? prev[prev.length - 1].revision + 1 : 1;
      store.hypotheses.push({
        hypothesis_id: prev.length ? prev[0].hypothesis_id : `hyp_${pid.slice(0, 4)}_01`,
        participant_id: pid,
        revision: rev,
        previous_revision: prev.length ? prev[prev.length - 1].revision : null,
        timestamp_utc: new Date().toISOString(),
        status: hypStatus,
        statement: stmt,
        alternatives: altRaw.split(",").map((s) => s.trim()).filter(Boolean),
        evidence_refs: store.sessions.filter((s) => s.participant_id === pid).map((s) => s.session_id),
        reviewer_role: "clinician",
        decision: dec || (lang === "uk" ? "Продовжити моніторинг без авто-ускладнення." : "Continue monitoring without auto-escalation."),
      });
      saveStore();
      $("hyp-stmt").value = "";
      $("hyp-alt").value = "";
      $("hyp-dec").value = "";
      renderTab3();
    });

    // EMA (F13)
    $("btn-add-ema").addEventListener("click", () => {
      const readNum = (id) => {
        const v = $(id).value.trim();
        return v === "" ? "" : Math.max(0, Math.min(10, Number(v)));
      };
      const row = {
        sleep_quality: readNum("ema-sleep"),
        pain_level: readNum("ema-pain"),
        fatigue_level: readNum("ema-fatigue"),
        movement_fear: readNum("ema-fear"),
        daily_activity: readNum("ema-activity"),
        goal_progress: readNum("ema-goal"),
      };
      const miss = $("ema-missing").value.trim();
      const hasBlank = Object.values(row).some((v) => v === "");
      const err = $("ema-error");
      if (hasBlank && !miss) {
        err.textContent = lang === "uk" ? "За пропуску поля обов’язково вкажіть missing_reason (напр. not_answered)." : "When leaving any field blank, missing_reason is required.";
        err.classList.remove("hidden");
        return;
      }
      err.classList.add("hidden");
      const pid = getProfile().participant_id;
      const nowIso = new Date().toISOString();
      store.ema.push({
        ema_id: `ema_${pid.slice(0, 4)}_${store.ema.length + 1}`,
        participant_id: pid,
        date: nowIso.slice(5, 10),
        timestamp_utc: nowIso,
        synthetic: true,
        ...row,
        missing_reason: miss,
      });
      saveStore();
      renderTab3();
    });

    // PT Notes (F14)
    $("btn-add-note").addEventListener("click", () => {
      const fact = $("note-fact").value.trim();
      const interp = $("note-interp").value.trim();
      const dec = $("note-dec").value.trim();
      const err = $("note-error");
      const pii = Core.validateZeroPii({ fact, interp, dec });
      if (!fact || !interp || !dec) {
        err.textContent = lang === "uk" ? "Заповніть усі три розділи: Факт, Інтерпретація, Рішення." : "Fill Fact, Interpretation, and Decision.";
        err.classList.remove("hidden");
        return;
      }
      if (!pii.ok) {
        err.textContent = lang === "uk" ? pii.reason_uk : pii.reason_en;
        err.classList.remove("hidden");
        return;
      }
      err.classList.add("hidden");
      const pid = getProfile().participant_id;
      const sess = store.sessions.filter((s) => s.participant_id === pid);
      store.clinician_notes.push({
        note_id: `note_${pid.slice(0, 4)}_${store.clinician_notes.length + 1}`,
        participant_id: pid,
        session_id: sess.length ? sess[sess.length - 1].session_id : "manual",
        timestamp_utc: new Date().toISOString(),
        fact,
        interpretation: interp,
        decision: dec,
      });
      saveStore();
      $("note-fact").value = "";
      $("note-interp").value = "";
      $("note-dec").value = "";
      renderTab3();
    });

    // Export (F08)
    $("btn-run-export").addEventListener("click", renderTab3);
    $("btn-download-zip").addEventListener("click", () => {
      const { files } = Core.exportDataContract(store);
      const zipBytes = Core.buildZip(Object.entries(files).map(([name, data]) => ({ name, data })));
      const blob = new Blob([zipBytes], { type: "application/zip" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ipr_xr_export_${new Date().toISOString().slice(0, 10)}.zip`;
      a.click();
      URL.revokeObjectURL(url);
    });
    $("btn-clear-data").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      store = Core.createDemoSeedData();
      selectedProfileId = store.participants[0].participant_id;
      activeCalib = null;
      activeSession = null;
      fsm.reset();
      renderAll();
    });

    // Camera & Depth & Screenshot & WebXR
    const camMap = { studio: "cam-btn-studio", pov: "cam-btn-pov", top: "cam-btn-top" };
    Object.entries(camMap).forEach(([mode, id]) => {
      $(id).addEventListener("click", () => {
        studio3D.setCameraMode(mode);
        Object.values(camMap).forEach((bid) => $(bid).classList.remove("active"));
        $(id).classList.add("active");
      });
    });

    $("btn-screenshot").addEventListener("click", () => {
      const dataUrl = studio3D.exportPng();
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `ipr_xr_web_${new Date().toISOString().replace(/[:.]/g, "-")}.png`;
      a.click();
    });

    $("z-depth-slider").addEventListener("input", (e) => {
      studio3D.setDepthZ(e.target.value);
      $("lbl-depth-val").textContent = `${Number(e.target.value).toFixed(2)} m`;
    });

    $("btn-webxr").addEventListener("click", async () => {
      await studio3D.toggleWebXR((st, msg) => {
        if (st === "active") $("btn-webxr").textContent = lang === "uk" ? "Вийти з WebXR сесії" : "Exit WebXR Session";
        else if (st === "unsupported") $("btn-webxr").textContent = lang === "uk" ? "WebXR: відкрийте в Meta Quest 3 Browser" : "WebXR: open in Meta Quest 3 Browser";
        else if (st === "error") $("btn-webxr").textContent = `WebXR: ${msg}`;
        else $("btn-webxr").textContent = "WebXR (Meta Quest 3)";
      });
    });

    // Hotkeys
    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.key === "Enter") {
        if (fsm.state === "Idle") $("btn-approve-calib").click();
        else if (fsm.state === "Calibrated") $("btn-start-session").click();
      } else if (e.key === "a" || e.key === "A") {
        if (fsm.state === "Active") $("btn-auto-hand").click();
      } else if (e.key === "t" || e.key === "T") {
        if (fsm.state === "Active") $("btn-sim-tracking-loss").click();
      } else if (e.key === "p" || e.key === "P") {
        if (fsm.state === "Active") $("btn-pause").click();
      } else if (e.key === "r" || e.key === "R") {
        if (fsm.state === "Paused") $("btn-resume").click();
      } else if (e.key === "s" || e.key === "S") {
        if (fsm.state === "PreRating" || fsm.state === "PostRating") $("btn-skip-rating").click();
      } else if (e.key === "Escape") {
        if (!$("safety-action-bar").classList.contains("hidden")) $("btn-stop").click();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    studio3D = new Studio3D($("studio-canvas"), {
      onFrame: onStudioFrame,
      onHandMove: (h) => {
        $("z-depth-slider").value = h[2].toFixed(2);
        $("lbl-depth-val").textContent = `${h[2].toFixed(2)} m`;
        const isAct = fsm.state === "Active";
        $("hud-hand-line").textContent = `Hand${studio3D.autoMove ? " (Auto)" : ""}: [${h[0].toFixed(2)}, ${h[1].toFixed(2)}, ${h[2].toFixed(2)}]${isAct ? "" : ""}`;
      },
      onXRFocusLost: () => {
        if (fsm.state === "Active" && activeSession) {
          fsm.onFocusLost(activeSession.session_id, currentMonoUs());
          renderAll();
        }
      },
    });

    bindEvents();
    applyLang();

    const supported = await studio3D.checkWebXRSupport();
    $("btn-webxr").textContent = supported
      ? "Запустити WebXR (Meta Quest 3)"
      : "WebXR: режим ПК-студії (для VR — Meta Quest Browser)";
  });
})();
