(() => {
  "use strict";

  const TEXTS = {
    uk: {
      "prov.banner": "БЕТА-ВЕРСІЯ v0.2.0-beta · Лише синтетичні дані · Не є сертифікованим медичним виробом",
      "prov.meta": "Quest 3 Offline APK (T10: 0 INTERNET) · WebGL2 ПК-симуляція · Hardware T01/T08: NOT RUN",
      "nav.method": "Чому ідіографія",
      "nav.tour": "Тур інтерфейсом",
      "nav.lab": "Живий 3D-симулятор",
      "nav.evidence": "Кейси та дані",
      "nav.safety": "Безпека та Quest 3",
      "nav.try": "Запустити 3D",
      "nav.menu": "Меню",
      "hero.eyebrow": "Idiographic Process-Based Rehabilitation XR · Pure Web / WebXR v0.2.0 (без Godot)",
      "hero.title": "Контрольована XR-лабораторія для персональної перевірки гіпотез у фізичній реабілітації",
      "hero.lead": "IPR-XR переносить фокус із перебору випадкових VR-ігор на відтворювані within-person порівняння (Умова A vs B) за незмінної геометрії завдання, з журналом гіпотез, поза-VR оцінками EMA, пріоритетом безпеки та відкритим контрактом даних.",
      "hero.cta_live": "Відкрити інтерактивний 3D-симулятор",
      "hero.cta_tour": "Оглянути 9 екранів",
      "hero.caveat": "Проєкт ізольований від комерційних платформ і не декларує клінічну ефективність без окремого погодження з лікарями ФРМ, біостатистиком та етичним комітетом.",
      "hero.tab_b": "Умова B (+ProgressRing)",
      "hero.tab_setup": "Калібрування сидячи",
      "hero.tab_charts": "Графіки A/B і EMA",
      "hero.cap_b": "Умова B: те саме сидяче завдання з контролером або hand tracking, але з кільцем візуального наближення (ProgressRing 37%) без зміни геометрії чи швидкості.",
      "hero.cap_setup": "Вкладка «1. Профіль і Зона»: калібрування безпечної робочої зони перед грудьми, дистанційні кільця 30/50/70 см і попередній перегляд 4 цілей у 3D-студії.",
      "hero.cap_charts": "Вкладка «3. Аналітика A/B»: медіанна латентність у межах однієї людини по сесіях (Practice виключено) + криві поза-VR EMA та VR Post-Pain.",
      "kpi.tests": "Headless unit-тестів чистого ядра без залежності від XRServer або UI",
      "kpi.contract": "Файлів контракту даних JSON/CSV із перевіркою формул і пропусків",
      "kpi.offline": "Повністю автономний Quest 3 APK (arm64-v8a) без мережевої телеметрії чи PII",
      "kpi.bilingual": "Живий двомовний інтерфейс клініциста з експортом PNG і маніфесту",
      "method.eyebrow": "Методологічна відмінність",
      "method.title": "Одне й те саме рухове завдання — прозоре порівняння всередині однієї людини",
      "method.lead": "Замість евристичного підвищення складності або непрозорих балів IPR-XR фіксує кожну спробу до мікросекунди та дає змогу перевірити конкретну клінічну гіпотезу без перебільшення причинності.",
      "method.col_axis": "Аспект системи",
      "method.col_typical": "Типовий підхід VR-реабілітації",
      "method.col_ipr": "Підхід IPR-XR (Beta v0.2)",
      "method.r1_k": "Контрольоване порівняння",
      "method.r1_typ": "Різні міні-ігри або довільні набори вправ",
      "method.r1_ipr": "Ідентична геометрія, радіус і ліміт часу (однаковий geometry_hash між Умовою A та B), порядок AB / BA",
      "method.r2_k": "Прогресія навантаження",
      "method.r2_typ": "Автоматичне підвищення складності за ігровим рахунком або правилом «80% ROM»",
      "method.r2_ipr": "Автопідвищення заборонено на рівні автомата безпеки: будь-які зміни лише за явним підтвердженням фахівця",
      "method.r3_k": "Клінічне формулювання",
      "method.r3_typ": "Неявне або обмежене нотаткою після курсу",
      "method.r3_ipr": "Append-only журнал гіпотез (F10): механізм-кандидат, прогноз, обов’язкові альтернативні пояснення та посилання на сесії",
      "method.r4_k": "Втрата трекінгу і пропуски",
      "method.r4_typ": "Мовчазне обнулення, інтерполяція або ігнорування пропусків",
      "method.r4_ipr": "Втрата трекінгу > 500 мс автоматично ставить ПАУЗА; пропуски зберігаються як null + explicit missing_reason",
      "method.r5_k": "Статистична чесність",
      "method.r5_typ": "Узагальнений «wellness score» або авто-діагноз",
      "method.r5_ipr": "Описова аналітика по одній людині без p-values за замовчуванням; Practice виключено з A/B; негативні кейси зберігаються",
      "tour.eyebrow": "Повний дослідницький цикл у деталях",
      "tour.title": "Від Zero-PII профілю до 11-файлового SHA-256 експорту за 9 кроків",
      "tour.lead": "Усі скриншоти нижче знято безпосередньо з працюючої бета-збірки Godot 4.6.3 у роздільності 1440×860. Натисніть на будь-який кадр для повноекранного перегляду.",
      "tour.prev": "Назад",
      "tour.next": "Далі",
      "common.zoom": "Збільшити",
      "common.download_png": "PNG",
      "common.close": "Закрити [Esc]",
      "lab.eyebrow": "Чиста веб-версія (HTML5 + 3D Canvas + WebXR · без Godot)",
      "lab.title": "Спробуйте веб-програму IPR-XR прямо зараз у браузері",
      "lab.lead": "Нижче запускається легка чиста веб-версія IPR-XR v0.2.0 на HTML5 + 3D Canvas + WebXR (~150 КБ, без Godot і без WebAssembly). Усі дані в цьому режимі мають мітки source=\"simulated\" і synthetic=true та не замінюють фізичного тестування на Meta Quest 3.",
      "lab.status_idle": "ЧИСТА ВЕБ-ВЕРСІЯ (HTML5 / WebXR · ~150 КБ, БЕЗ GODOT) · Натисніть «Запустити 3D-симулятор»",
      "lab.status_running": "АКТИВНА ВЕБ-ВЕРСІЯ (3D Canvas / WebXR · НЕ ЗАМІНЮЄ QUEST 3) · Працює безпосередньо у браузері",
      "lab.btn_mount": "Запустити 3D-симулятор",
      "lab.btn_unmount": "Зупинити 3D-вікно",
      "lab.btn_fullscreen": "Відкрити в окремій вкладці",
      "lab.placeholder_title": "Інтерактивний 3D-стенд Seated Reach Lab v0.2.0-beta",
      "lab.placeholder_desc": "Після запуску оберіть вкладку «1. Профіль і Зона», підтвердьте сидяче калібрування, пройдіть короткі оцінки 0–10 та активуйте [A] Авто-рух руки або наведіть мишу на золоту ціль у 3D-вікні праворуч.",
      "lab.key_mouse": "рух руки в 3D та глибина Z",
      "lab.key_auto": "автоматична траєкторія досягнення",
      "lab.key_loss": "втрата трекінгу >0.5 с → ПАУЗА",
      "lab.key_safety": "ручне відновлення / екстрений СТОП",
      "ev.eyebrow": "Відтворений бенчмарк на еталонних фікстурах",
      "ev.title": "Два синтетичні кейси (AB/BA) та верифікований контракт 11 файлів",
      "ev.lead": "Нижче наведено точні метрики з еталонного набору demo_two_profiles, який генерується headless-скриптом і перевіряється незалежним Python-валідатором.",
      "ev.case1_tab": "Кейс 1: Права рука · controller (3 сесії BA/AB/BA)",
      "ev.case2_tab": "Кейс 2: Ліва рука · hand_dwell (2 сесії AB/BA — inconclusive)",
      "ev.hyp_tag": "Журнал гіпотези та обмеження висновку",
      "contract.title": "Контракт даних v0.2.0 (11 файлів + SHA-256 маніфест)",
      "hw.eyebrow": "Інженерна та клінічна чесність",
      "hw.title": "Що підтверджено програмно, а що потребує фізичного Meta Quest 3",
      "hw.lead": "Межі вимірювання зафіксовано в архітектурі: система не видає орієнтацію голови за погляд і не вигадує клінічний об’єм рухів суглоба.",
      "hw.can_tag": "Вимірюється та верифікується у P0/Beta",
      "hw.can_title": "Підтверджені локальні вимірювання та інваріанти",
      "hw.can_1": "Положення контролера або кисті відносно сидячого origin у метрах (OpenXR LOCAL seated frame).",
      "hw.can_2": "Латентність доторку/утримання (hit_latency_ms з monotonic_us), шлях без інтерполяції розривів > 100 мс і path efficiency.",
      "hw.can_3": "Автомат безпеки: призупинення за втрати трекінгу/фокусу, заборона авто-відновлення та авто-ускладнення.",
      "hw.can_4": "Офлайн APK для Quest 3 (arm64-v8a) із 0 дозволів INTERNET та без жодного PII-ключа.",
      "hw.cannot_tag": "Не вимірюється на Quest 3 / Статус NOT RUN",
      "hw.cannot_title": "Жорсткі апаратні й клінічні застереження",
      "hw.cannot_1": "Немає eye tracking (head_direction не використовується як погляд), пульсу, сили хвату, ЕМГ чи кутової біомеханіки суглобів.",
      "hw.cannot_2": "T01 (запуск на фізичному Quest 3), T05 (апаратне зняття шолома), T08 (72+ Гц і термопрофіль) та T09 — статус NOT RUN.",
      "hw.cannot_3": "Одинична A/B сесія не доводить причинності (вплив навчання, втоми, новизни та порядку блоків).",
      "hw.cannot_4": "Критерії залучення пацієнтів, шкали болю та етичний супровід визначає виключно клінічна команда ФТ/ФРМ.",
      "road.col_gate": "Етап (Gate)",
      "road.col_scope": "Зміст робіт",
      "road.col_status": "Поточний статус",
      "road.g1_desc": "Gap Audit, ADR-001, чисте ядро (186 unit-тестів), 12 схем, Python-валідатор, WebGL2 Beta і Quest 3 APK (0 INTERNET)",
      "road.g1_st": "Виконано (Software + Build)",
      "road.g2_desc": "Двомовний інтерфейс UA/EN, поза-VR EMA форма з missingness, векторні A/B + EMA графіки, нотатки ФТ",
      "road.g2_st": "Реалізовано в бета-білді",
      "road.g3_desc": "T01, T05 (зняття шолома), T08 (72+ Гц / frame time / нагрів), T09 (юзабіліті на фізичній гарнітурі)",
      "road.g3_st": "NOT RUN — Потрібен фізичний Quest 3",
      "road.g4_desc": "Валідація шкал ФТ/ФРМ, SOP деідентифікації, біостатистичний SCED-план, етичне погодження перед добровольцями/пацієнтами",
      "road.g4_st": "Рішення клінічної команди",
      "footer.copy": "Чиста реалізація для дослідницького бета-тестування та презентацій. Лише синтетичні дані; не медичний виріб і не клінічна рекомендація.",
      "footer.top": "До початку",
    },
    en: {
      "prov.banner": "BETA BUILD v0.2.0-beta · Synthetic Data Only · Not a Certified Medical Device",
      "prov.meta": "Quest 3 Offline APK (T10: 0 INTERNET) · WebGL2 Desktop Simulation · Hardware T01/T08: NOT RUN",
      "nav.method": "Methodology",
      "nav.tour": "UI Tour",
      "nav.lab": "Live 3D Lab",
      "nav.evidence": "Cases & Data",
      "nav.safety": "Safety & Quest 3",
      "nav.try": "Launch 3D",
      "nav.menu": "Menu",
      "hero.eyebrow": "Idiographic Process-Based Rehabilitation XR · Pure Web / WebXR v0.2.0 (No Godot)",
      "hero.title": "A Controlled XR Lab for Personal Hypothesis Testing in Physical Rehabilitation",
      "hero.lead": "IPR-XR shifts focus from ad-hoc VR minigames to reproducible within-person comparisons (Condition A vs B) under identical task geometry, paired with an append-only hypothesis log, out-of-VR EMA check-ins, deterministic safety stops, and a checksummed data contract.",
      "hero.cta_live": "Open Interactive 3D Lab",
      "hero.cta_tour": "Explore 9 Screens",
      "hero.caveat": "Clean-room build isolated from commercial platforms; makes zero clinical efficacy claims prior to review by PT/PRM clinicians, biostatisticians, and ethics oversight.",
      "hero.tab_b": "Condition B (+ProgressRing)",
      "hero.tab_setup": "Seated Calibration",
      "hero.tab_charts": "A/B & EMA Charts",
      "hero.cap_b": "Condition B: identical seated reaching task using controller or hand dwell, adding only an approach ProgressRing (37%) while keeping geometry and timing invariant.",
      "hero.cap_setup": "Tab '1. Profile & Zone': chest-origin seated safety envelope, 30/50/70 cm floor reach rings, and live 3D preview of 4 deterministic target spheres.",
      "hero.cap_charts": "Tab '3. A/B Analytics': per-session within-person median hit latency (Practice excluded) plotted above longitudinal out-of-VR EMA and VR Post-Pain series.",
      "kpi.tests": "Headless pure-core unit assertions decoupled from XRServer and UI",
      "kpi.contract": "JSON/CSV contract files verified with SHA-256 checksums and formula guards",
      "kpi.offline": "Offline Meta Quest 3 APK (arm64-v8a) with zero INTERNET permissions or PII",
      "kpi.bilingual": "Live bilingual UA/EN clinician console with native PNG & manifest export",
      "method.eyebrow": "Methodological Differentiation",
      "method.title": "Identical Motor Task — Transparent Within-Person Comparison",
      "method.lead": "Instead of heuristic game difficulty scaling or opaque scores, IPR-XR records trial-level monotonic timestamps and tracks clinician hypotheses without overclaiming causality.",
      "method.col_axis": "System Dimension",
      "method.col_typical": "Conventional VR Rehabilitation",
      "method.col_ipr": "IPR-XR Protocol (Beta v0.2)",
      "method.r1_k": "Controlled Comparison",
      "method.r1_typ": "Different minigames or unstandardized exercise worlds",
      "method.r1_ipr": "Identical target coordinates, radius, and timeout (matching geometry_hash between A and B) in AB/BA sequences",
      "method.r2_k": "Load Progression",
      "method.r2_typ": "Automatic difficulty escalation via scores or universal '80% ROM' rules",
      "method.r2_ipr": "Auto-escalation is blocked by the safety state machine: any progression requires explicit clinician confirmation",
      "method.r3_k": "Clinical Formulation",
      "method.r3_typ": "Implicit or limited to post-program summary notes",
      "method.r3_ipr": "Append-only Hypothesis Log (F10): mechanism candidate, prediction, mandatory alternative explanations, and session links",
      "method.r4_k": "Tracking Loss & Missingness",
      "method.r4_typ": "Silent zero-imputation, interpolation, or dropped gaps",
      "method.r4_ipr": "Tracking loss > 500 ms triggers safety PAUSED; missing ratings stay null with explicit missing_reason",
      "method.r5_k": "Statistical Honesty",
      "method.r5_typ": "Single 'wellness score' or automated diagnosis",
      "method.r5_ipr": "Within-person descriptives with zero default p-values; Practice excluded from A/B; null/inconclusive cases preserved",
      "tour.eyebrow": "Complete Research Workflow",
      "tour.title": "From Zero-PII Profile Creation to 11-File SHA-256 Export in 9 Screens",
      "tour.lead": "Every screenshot below was captured directly from the compiled Godot 4.6.3 Beta build at 1440×860. Click any frame to inspect full-screen.",
      "tour.prev": "Prev",
      "tour.next": "Next",
      "common.zoom": "Zoom",
      "common.download_png": "PNG",
      "common.close": "Close [Esc]",
      "lab.eyebrow": "Pure Web Version (HTML5 + 3D Canvas + WebXR · No Godot)",
      "lab.title": "Test the Live IPR-XR Web App Directly in Your Browser",
      "lab.lead": "Loads the pure-Web IPR-XR v0.2.0 app built on HTML5 + 3D Canvas + WebXR (~150 KB, zero Godot / Wasm dependencies). Data recorded here is tagged source=\"simulated\" and synthetic=true and does not replace physical Meta Quest 3 validation.",
      "lab.status_idle": "PURE WEB / WEBXR (~150 KB, NO GODOT) · Click Launch to start the interactive 3D simulation",
      "lab.status_running": "PURE WEB / WEBXR ACTIVE (DOES NOT REPLACE QUEST 3) · Running Live in Browser",
      "lab.btn_mount": "Launch 3D Simulator",
      "lab.btn_unmount": "Unload 3D Scene",
      "lab.btn_fullscreen": "Open Fullscreen Tab",
      "lab.placeholder_title": "Interactive Seated Reach Lab v0.2.0-beta Sandbox",
      "lab.placeholder_desc": "Once loaded, approve calibration on Tab 1, complete 0–10 ratings, and toggle [A] Auto-Hand Demo or hover your mouse over the golden 3D target.",
      "lab.key_mouse": "3D hand reach & scroll Z depth",
      "lab.key_auto": "curved auto-hand demo trajectory",
      "lab.key_loss": "simulate tracking loss >0.5s → PAUSED",
      "lab.key_safety": "manual clinician resume / emergency STOP",
      "ev.eyebrow": "Verified Benchmark on Synthetic Fixtures",
      "ev.title": "Two Counterbalanced Cases (AB/BA) & 11-File Data Contract",
      "ev.lead": "Exact metrics computed from fixtures/synthetic/demo_two_profiles and verified independently by tools/validate_export.py.",
      "ev.case1_tab": "Case 1: Right Arm · controller (3 sessions BA/AB/BA)",
      "ev.case2_tab": "Case 2: Left Arm · hand_dwell (2 sessions AB/BA — inconclusive)",
      "ev.hyp_tag": "Hypothesis Log & Inference Boundary",
      "contract.title": "Data Contract v0.2.0 (11 Data Files + SHA-256 Manifest)",
      "hw.eyebrow": "Engineering & Clinical Honesty",
      "hw.title": "What Is Verified in Software vs. What Requires a Physical Meta Quest 3",
      "hw.lead": "Hardware boundaries are enforced in code: head orientation is never labeled as eye gaze and controller reach is never labeled as joint ROM.",
      "hw.can_tag": "Measured & Verified in P0 / Beta",
      "hw.can_title": "Verified Local Measurements & Safety Invariants",
      "hw.can_1": "Controller or tracked hand effector coordinates relative to seated chest origin in meters (OpenXR LOCAL frame).",
      "hw.can_2": "Hit latency (monotonic_us deltas), un-interpolated path length (100 ms gap rule), and path efficiency.",
      "hw.can_3": "Deterministic safety controller: automatic PAUSE on tracking/focus loss with zero auto-resume or auto-escalation.",
      "hw.can_4": "Offline Quest 3 APK (arm64-v8a) audited for zero INTERNET permissions and zero PII schema keys.",
      "hw.cannot_tag": "Not Measured on Quest 3 / Status NOT RUN",
      "hw.cannot_title": "Hardware & Methodological Guardrails",
      "hw.cannot_1": "No eye gaze tracking, heart rate, grip force, EMG, or biomechanical joint goniometry on Quest 3.",
      "hw.cannot_2": "T01 (Quest 3 device runtime), T05 (hardware headset removal), T08 (72+ Hz thermal/frame profile), and T09 remain NOT RUN.",
      "hw.cannot_3": "A single A/B session does not prove causality (practice, fatigue, novelty, and order effects remain alternatives).",
      "hw.cannot_4": "Patient eligibility, symptom thresholds, and ethics SOPs must be defined by PT/PRM clinicians and biostatisticians.",
      "road.col_gate": "Gate",
      "road.col_scope": "Scope",
      "road.col_status": "Status",
      "road.g1_desc": "Gap Audit, ADR-001, pure core (186 unit assertions), 12 JSON Schemas, Python validator, WebGL2 Beta & Quest 3 APK (0 INTERNET)",
      "road.g1_st": "Done (Software + Build)",
      "road.g2_desc": "Bilingual UA/EN toggle, out-of-VR EMA form with missingness, vector A/B + EMA plots, structured PT notes",
      "road.g2_st": "Implemented in Beta Build",
      "road.g3_desc": "T01, T05 (hardware HMD removal), T08 (72+ Hz / frame time / thermals), T09 (in-headset ergonomics)",
      "road.g3_st": "NOT RUN — Needs Physical Quest 3",
      "road.g4_desc": "Clinician measure validation, de-identification SOP, biostatistical SCED SAP, ethics approval before volunteers/patients",
      "road.g4_st": "Human Clinical Gate",
      "footer.copy": "Clean-room research beta & showcase package. Synthetic data only; not a medical device or clinical treatment.",
      "footer.top": "Back to top",
    },
  };

  const HERO_PREVIEWS = {
    b: {
      img: "./screenshots/05_condition_b_progress_ring_3d_studio.png",
      capKey: "hero.cap_b",
      title_uk: "Умова B (+ProgressRing) в 3D-студії",
      title_en: "Condition B (+ProgressRing) in 3D Studio",
    },
    setup: {
      img: "./screenshots/01_setup_3d_seated_calibration_uk.png",
      capKey: "hero.cap_setup",
      title_uk: "Калібрування безпечної зони сидячи",
      title_en: "Seated Safety Zone Calibration",
    },
    charts: {
      img: "./screenshots/07_within_person_ab_and_ema_charts_uk.png",
      capKey: "hero.cap_charts",
      title_uk: "Графіки Within-Person A vs B і EMA",
      title_en: "Within-Person A vs B & EMA Charts",
    },
  };

  const TOUR_STEPS = [
    {
      img: "./screenshots/01_setup_3d_seated_calibration_uk.png",
      tags: "F01 · F02 · F12 · T03",
      t_uk: "1. Профіль і жива 3D-студія сидячого калібрування",
      t_en: "1. Profile Selector & Seated 3D Studio Calibration",
      c_uk: "Вибір псевдонімного профілю, пресети зони (0.50 / 0.68 / 0.78 м), радіусу та утримання з негайним оновленням дротяного боксу, кілець дистанції 30/50/70 см і 4 золотих цілей прев’ю.",
      c_en: "Select a pseudonymous profile, adjust reach envelope (0.50 / 0.68 / 0.78 m), target radius, and dwell presets while previewing 30/50/70 cm distance rings and target spheres live in 3D.",
    },
    {
      img: "./screenshots/02_zero_pii_profile_and_ceteris_paribus_uk.png",
      tags: "F01 · F02 · F04 · T03 · T04",
      t_uk: "2. Створення Zero-PII профілю та Ceteris Paribus",
      t_en: "2. Zero-PII Profile Creator & Ceteris Paribus Lock",
      c_uk: "Форма створення нового профілю без ПІБ (UUID) та ручне затвердження зони фахівцем [Enter]: цілі зеленіють, а система фіксує однаковий geometry_hash для Умов A та B.",
      c_en: "Zero-PII profile creation (UUID only) and explicit clinician calibration approval [Enter]: target spheres turn green and an identical geometry_hash is locked for Conditions A and B.",
    },
    {
      img: "./screenshots/03_pre_block_symptom_rating_uk.png",
      tags: "F06 · F12 · T06",
      t_uk: "3. Перед- та післяблокові шкали оцінки (0–10)",
      t_en: "3. Pre- & Post-Block Symptom Ratings (0–10)",
      c_uk: "Прототипна шкала готовності, болю, очікування болю, страху руху, втоми, переносимості й adverse_event з окремою кнопкою пропуску [S] (пише null + missing_reason).",
      c_en: "Prototype 0–10 scales for readiness, pain, pain expectation, fear of movement, fatigue, tolerability, and adverse events with explicit Skip [S] recording null + missing_reason.",
    },
    {
      img: "./screenshots/04_condition_a_baseline_reach_3d.png",
      tags: "F03 · F04 · T04",
      t_uk: "4a. Умова A — Базове досягання (3/4 Студія)",
      t_en: "4a. Condition A — Baseline Reach (3/4 Studio)",
      c_uk: "Базова умова із золотою ціллю та бірюзовим ефектором руки: жодної шкали прогресу, ті самі координати цілей, радіус, dwell та інструкція, що й у блоці B.",
      c_en: "Baseline condition showing the golden target sphere and tracked effector without an approach progress ring, sharing identical coordinates, radius, dwell, and instructions with Block B.",
    },
    {
      img: "./screenshots/04b_condition_a_headset_pov.png",
      tags: "F03 · F09 · Desktop Camera",
      t_uk: "4b. Ракурс «Очі VR (POV)» під час активної спроби",
      t_en: "4b. Headset First-Person POV Preset During Trial",
      c_uk: "Швидке перемикання камери на позицію голови сидячого учасника для візуальної інспекції поля зору та ергономіки висоти цілей без шолома.",
      c_en: "Instant camera toggle to the seated headset eye position to verify target visibility, field-of-view clearance, and seated ergonomic height on desktop.",
    },
    {
      img: "./screenshots/05_condition_b_progress_ring_3d_studio.png",
      tags: "F04 · T04",
      t_uk: "5. Умова B — Візуальне кільце прогресу (ProgressRing)",
      t_en: "5. Condition B — Visual Approach ProgressRing",
      c_uk: "Єдина контрольована відмінність Умови B — стиснення яскравого зеленого кільця прогресу навколо тієї самої цілі (37% у HUD), що дає змогу перевіряти ефект feedback у межах сесії.",
      c_en: "Condition B's sole controlled variable: a bright emerald ProgressRing contracting around the identical target alongside the top-right progress bar.",
    },
    {
      img: "./screenshots/06_safety_tracking_loss_manual_pause_uk.png",
      tags: "F07 · F11 · T05",
      t_uk: "6. Автомат безпеки: втрата трекінгу → ПАУЗА",
      t_en: "6. Safety State Machine: Tracking Loss → PAUSED",
      c_uk: "Якщо трекінг зникає >500 мс (або при втраті фокусу OpenXR), сесія негайно зупиняється у ПАУЗА з записом tracking_lost у events.jsonl; автопоновлення заборонено.",
      c_en: "When tracking drops >500 ms (or OpenXR focus is lost), trials freeze into PAUSED with a logged tracking_lost event; automatic resume and auto-progression are blocked.",
    },
    {
      img: "./screenshots/07_within_person_ab_and_ema_charts_uk.png",
      tags: "F05 · F09 · F13 · F14 · T02 · T07",
      t_uk: "7. Векторні графіки Within-Person A/B та EMA",
      t_en: "7. Vector Within-Person A/B & Longitudinal EMA Plots",
      c_uk: "Парні стовпчики по сесіях (Practice виключено; перемикач латентності / завершення / ефективності) та часові криві поза-VR EMA (біль, страх, прогрес мети) разом із VR Post-Pain.",
      c_en: "Paired per-session A vs B bar plots (Practice excluded; Latency / Completion / Path Efficiency toggle) stacked over longitudinal EMA and VR Post-Pain curves.",
    },
    {
      img: "./screenshots/09_bilingual_en_sha256_export_f08.png",
      tags: "F08 · F10 · F12 · T06 · T10",
      t_uk: "8. Двомовний режим EN, гіпотези (F10) та SHA-256 експорт",
      t_en: "8. Bilingual EN Switch, Hypotheses (F10) & SHA-256 Export",
      c_uk: "Усе перемикається на EN одним кліком: журнал ревізій гіпотез append-only (08_bilingual_en_hypotheses_f10.png) та повний 11-файловий пакет із SHA-256 сумами (09_bilingual_en_sha256_export_f08.png).",
      c_en: "Full single-click UA/EN switching spanning append-only hypothesis revisions and the 11-file CSV/JSON research bundle verified by SHA-256 checksums.",
    },
  ];

  const CASES = {
    p1: {
      tag_uk: "status: supported_provisionally · Праворуч · controller",
      tag_en: "status: supported_provisionally · Right Arm · controller",
      title_uk: "Профіль 1 (11111111) — Досягнути верхньої кухонної полиці сидячи",
      title_en: "Profile 1 (11111111) — Reach Upper Kitchen Shelf While Seated",
      sub_uk: "3 збалансовані сесії (BA → AB → BA) у 4 спроби на блок. У sess_p1_02 зафіксовано реальну паузу через втрату трекінгу >0.5 с та явний пропуск оцінки страху (not_answered).",
      sub_en: "3 counterbalanced sessions (BA → AB → BA), 4 trials/block. Session sess_p1_02 injects a tracking-loss pause >0.5 s and an explicit missing rating (not_answered).",
      sessions: [
        { sid: "sess_p1_01 [BA]", a_hit: "3/4", b_hit: "4/4", a_ms: 2260, b_ms: 1580, a_eff: "0.82", b_eff: "0.96" },
        { sid: "sess_p1_02 [AB]", a_hit: "4/4", b_hit: "4/5*", a_ms: 2150, b_ms: 1500, a_eff: "0.84", b_eff: "0.97" },
        { sid: "sess_p1_03 [BA]", a_hit: "4/4", b_hit: "4/4", a_ms: 2010, b_ms: 1380, a_eff: "0.88", b_eff: "0.97" },
      ],
      hyp_title_uk: "Ревізія 2 (hyp_p1_01) — попередньо узгоджується без авто-ускладнення",
      hyp_title_en: "Revision 2 (hyp_p1_01) — provisionally supported without auto-escalation",
      hyp_body_uk: "У всіх 3 сесіях Умова B дала нижчу медіанну латентність (1380–1580 мс vs 2010–2260 мс) і вищу ефективність шляху (0.96–0.97 vs 0.82–0.88) за стабільного Post-Pain (2–3/10) і 0 побічних симптомів.",
      hyp_body_en: "Across all 3 sessions, Condition B produced lower median latency (1380–1580 ms vs 2010–2260 ms) and cleaner path efficiency (0.96–0.97 vs 0.82–0.88) while keeping Post-Pain stable (2–3/10) with 0 adverse events.",
      alt_uk: "Альтернативи збережено в журналі: ефект ознайомлення між сесіями, втрата трекінгу в sess_p1_02, новизна візуального індикатора.",
      alt_en: "Preserved alternatives in log: cross-session learning, tracking-loss interruption in sess_p1_02, novelty of the progress indicator.",
      ema_uk: "Поза-VR EMA (4 дні): Біль 4 → 2/10 · Страх руху 6 → 3/10 · Прогрес мети 3 → 6/10 (день 3 має explicit missingness по сну).",
      ema_en: "Out-of-VR EMA (4 days): Pain 4 → 2/10 · Movement Fear 6 → 3/10 · Goal Progress 3 → 6/10 (day 3 retains explicit sleep missingness).",
    },
    p2: {
      tag_uk: "status: inconclusive · Ліворуч · hand_dwell (250 мс)",
      tag_en: "status: inconclusive · Left Arm · hand_dwell (250 ms)",
      title_uk: "Профіль 2 (22222222) — Утримання біля чашки без контролера",
      title_en: "Profile 2 (22222222) — Cup-Level Hand Dwell Reach Without Grip",
      sub_uk: "2 збалансовані сесії (AB → BA) у режимі оптичного hand tracking без вимоги стискання контролера. Демонструє чесну фіксацію нульового ефекту без штучного підтягування результатів.",
      sub_en: "2 counterbalanced sessions (AB → BA) using optical hand tracking without grip demand, illustrating honest reporting of a null/mixed difference.",
      sessions: [
        { sid: "sess_p2_01 [AB]", a_hit: "4/4", b_hit: "4/4", a_ms: 1850, b_ms: 1810, a_eff: "0.92", b_eff: "0.93" },
        { sid: "sess_p2_02 [BA]", a_hit: "4/4", b_hit: "4/4", a_ms: 1790, b_ms: 1840, a_eff: "0.93", b_eff: "0.92" },
      ],
      hyp_title_uk: "Ревізія 2 (hyp_p2_01) — результат inconclusive (різниця < 60 мс)",
      hyp_title_en: "Revision 2 (hyp_p2_01) — inconclusive result (< 60 ms delta)",
      hyp_body_uk: "Умова A і Умова B дали майже тотожні медіани (1790–1850 мс vs 1810–1840 мс) та однакову ефективність шляху (0.92–0.93). Повідомляється про відсутність переваги B без автозміни протоколу.",
      hyp_body_en: "Condition A and Condition B yielded near-identical latencies (1790–1850 ms vs 1810–1840 ms) and path efficiencies (0.92–0.93). Null finding is preserved transparently without protocol auto-escalation.",
      alt_uk: "Альтернативи збережено в журналі: шум оптичного hand tracking, коротка доза 4 спроби, втома лівої руки наприкінці сесії (5/10).",
      alt_en: "Preserved alternatives in log: optical hand-tracking jitter, short 4-trial block dose, left-arm end-of-session fatigue (5/10).",
      ema_uk: "Поза-VR EMA (3 дні): Біль 3 → 3/10 · Втома 4 → 5/10 · Прогрес мети 4 → 5/10 (рішення терапевта: зменшити втомлюваність замість ускладнення).",
      ema_en: "Out-of-VR EMA (3 days): Pain 3 → 3/10 · Fatigue 4 → 5/10 · Goal Progress 4 → 5/10 (clinician decision: prioritize fatigue pacing).",
    },
  };

  const CONTRACTS = [
    {
      tag: "SHA-256 · Schema 0.2.0 · 11 Data Files",
      title_uk: "manifest.json — криптографічна цілісність кожного експорту",
      title_en: "manifest.json — cryptographic integrity for every exported bundle",
      desc_uk: "Кожен експорт формує незалежний SHA-256 геш і точну кількість рядків для всіх 11 файлів даних, фіксуючи версію схеми, збірки та мітку synthetic.",
      desc_en: "Every export generates SHA-256 checksums and exact row counts across all 11 data files alongside build commit, schema version, and synthetic provenance.",
      bullets_uk: [
        "Незалежний tools/validate_export.py перевіряє SHA-256, JSON Schema Draft 2020-12 і зовнішні ключі.",
        "Будь-яка ручна зміна бодай 1 символу негайно блокує валідацію (перевірено pytest).",
      ],
      bullets_en: [
        "Standalone tools/validate_export.py validates SHA-256 digests, Draft 2020-12 JSON Schemas, and foreign keys.",
        "Any 1-character file tamper triggers immediate checksum rejection (covered in pytest).",
      ],
      code: `{
  "build_id": "ipr-xr-beta-0.2.0-3afc92b-web",
  "schema_version": "0.2.0",
  "task_version": "seated_reach_v0.2",
  "synthetic": true,
  "redaction_status": "synthetic_pseudonymous_no_pii",
  "raw_telemetry_retained": true,
  "row_counts": {
    "participants.json": 2, "sessions.csv": 5, "blocks.csv": 15,
    "trials.csv": 51, "telemetry.jsonl": 4537, "ratings.csv": 70,
    "events.jsonl": 32, "hypotheses.jsonl": 4, "ema.csv": 7,
    "clinician_notes.jsonl": 3, "calibrations.jsonl": 5
  },
  "file_checksums": {
    "trials.csv": "bef15213c38f6d26...",
    "telemetry.jsonl": "c2b4d15fbc963328...",
    "ema.csv": "0e3c9fcf6f026cb7..."
  }
}`,
    },
    {
      tag: "monotonic_us · 50 Hz · 100 ms gap guard",
      title_uk: "trials.csv та telemetry.jsonl — трасовані до мікросекунди метрики",
      title_en: "trials.csv & telemetry.jsonl — microsecond-traceable kinematics",
      desc_uk: "Кожен похідний рядок у trials.csv математично перераховується валідатором із сирих семплів у системі openxr_local_seated_m із допуском 1e-3.",
      desc_en: "Every derived trial metric is mathematically recomputed by the Python validator from raw telemetry rows inside openxr_local_seated_m within 1e-3 tolerance.",
      bullets_uk: [
        "Розрізняє timeout, tracking_invalid, paused_interrupted та aborted без фіктивних нулів.",
        "При розриві семплів > 100 мс інтерполяція path_length_m заборонена (записується null + tracking_gap_exceeded).",
      ],
      bullets_en: [
        "Distinguishes timeout, tracking_invalid, paused_interrupted, and aborted without fabricating zeros.",
        "Telemetry gaps > 100 ms block path_length_m interpolation (stores null + tracking_gap_exceeded QC flag).",
      ],
      code: `trial_id,block_id,trial_index,stimulus_mono_us,hit_mono_us,success,valid_tracking_fraction,path_length_m,direct_distance_m,path_efficiency,hit_latency_ms,invalid_reason
sess_p1_01_b2_A_t03,sess_p1_01_b2_A,2,10710000,,false,1.0,0.2337,0.2286,0.9781,,timeout
sess_p1_02_b2_B_t02,sess_p1_02_b2_B,1,24830000,,false,0.0,,,,,tracking_invalid
sess_p1_03_b1_B_t01,sess_p1_03_b1_B,0,38210000,39590000,true,1.0,0.4812,0.4667,0.9699,1380.0,`,
    },
    {
      tag: "Append-Only · Required Alternatives",
      title_uk: "hypotheses.jsonl — прозора еволюція клінічних гіпотез (F10)",
      title_en: "hypotheses.jsonl — append-only clinician hypothesis history (F10)",
      desc_uk: "Нова ревізія ніколи не перезаписує попередню, зв’язується через previous_revision і примусово вимагає принаймні одне альтернативне пояснення.",
      desc_en: "New revisions never overwrite earlier versions, link backward via previous_revision, and validate non-empty alternative explanations.",
      bullets_uk: [
        "Допустимі статуси: proposed, testing, supported_provisionally, challenged, inconclusive, retired.",
        "evidence_refs посилаються виключно на реальні session_id або block_id із бандлу.",
      ],
      bullets_en: [
        "Supported statuses: proposed, testing, supported_provisionally, challenged, inconclusive, retired.",
        "evidence_refs are strictly FK-verified against real session_id or block_id keys.",
      ],
      code: `{
  "hypothesis_id": "hyp_p1_01",
  "participant_id": "11111111-1111-4111-8111-111111111101",
  "revision": 2,
  "previous_revision": 1,
  "status": "supported_provisionally",
  "alternatives": ["Ефект ознайомлення", "Втрата трекінгу в sess_p1_02", "Новизна індикатора"],
  "evidence_refs": ["sess_p1_01", "sess_p1_02", "sess_p1_03"],
  "reviewer_role": "clinician",
  "decision": "Залишити поточну зону 0.68 м без підвищення складності до клінічної оцінки."
}`,
    },
    {
      tag: "Out-of-VR EMA (F13) + PT Notes (F14)",
      title_uk: "ema.csv та clinician_notes.jsonl — щоденний контекст і розділення факту та інтерпретації",
      title_en: "ema.csv & clinician_notes.jsonl — daily context and separated fact vs interpretation",
      desc_uk: "Пов’язаний за псевдонімним UUID поза-VR щоденник (сон, біль, втома, страх, активність, прогрес мети) та структуровані нотатки терапевта.",
      desc_en: "UUID-linked out-of-VR EMA records (sleep, pain, fatigue, fear, daily activity, goal progress) alongside Fact/Interpretation/Decision clinician notes.",
      bullets_uk: [
        "Колонки тексту захищені від CSV formula injection (=, +, -, @, tab).",
        "Пропуски в EMA вимагають missing_reason; клінічні нотатки розділяють спостереження, гіпотезу і ручне рішення.",
      ],
      bullets_en: [
        "All CSV text cells neutralize spreadsheet formula prefixes (=, +, -, @, tab).",
        "Partial EMA entries require missing_reason; clinician notes separate fact, interpretation, and manual decision.",
      ],
      code: `ema_id,participant_id,timestamp_utc,synthetic,sleep_quality,pain_level,fatigue_level,movement_fear,daily_activity,goal_progress,missing_reason
ema_p1_02,11111111-...,2026-12-04T08:30:00Z,true,6,3,4,5,5,4,
ema_p1_03,11111111-...,2026-12-06T08:30:00Z,true,,3,3,4,6,5,not_answered`,
    },
    {
      tag: "Zero-PII · Offline Safety Events",
      title_uk: "participants.json та events.jsonl — псевдонімність і аудит пауз безпеки",
      title_en: "participants.json & events.jsonl — Zero-PII storage and safety audit trail",
      desc_uk: "JSON Schema і runtime-валідатор відхиляють ключі ПІБ/контактів (name, email, phone, dob, passport тощо), а кожна пауза/стоп пишеться у events.jsonl.",
      desc_en: "JSON Schema (additionalProperties: false) and runtime checks reject PII keys while every pause, tracking loss, and stop emits an immutable event.",
      bullets_uk: [
        "Таблиця відповідності «людина ↔ UUID» зберігається поза шоломом.",
        "Авто-відновлення після crash відмічає перервану сесію як interrupted_recovered замість мовчазного продовження.",
      ],
      bullets_en: [
        "Re-identification key table never resides inside the headset or export bundle.",
        "Crash checkpoint recovery marks interrupted runs as interrupted_recovered requiring manual clinician review.",
      ],
      code: `{
  "event_id": "sess_p1_02_evt_0007",
  "session_id": "sess_p1_02",
  "monotonic_us": 24830000,
  "event_type": "session_paused",
  "reason_code": "tracking_lost",
  "severity": "safety_stop",
  "actor_role": "system",
  "details_minimal": "Tracking invalid > 500ms during trial"
}`,
    },
  ];

  let lang = "uk";
  let currentTourIdx = 0;
  let currentCaseKey = "p1";
  let currentContractIdx = 0;
  let currentHeroKey = "b";
  let labMounted = false;

  const $ = (id) => document.getElementById(id);

  function setI18nText() {
    document.documentElement.lang = lang === "uk" ? "uk" : "en";
    const dict = TEXTS[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });
    const langBtn = $("nav-lang-toggle");
    if (langBtn) {
      langBtn.textContent = lang === "uk" ? "EN | UA" : "UA | EN";
    }
    const mountBtn = $("mount-webgl-btn");
    if (mountBtn) {
      mountBtn.textContent = labMounted ? dict["lab.btn_unmount"] : dict["lab.btn_mount"];
    }
    const statusLbl = $("lab-status-label");
    if (statusLbl) {
      statusLbl.textContent = labMounted ? dict["lab.status_running"] : dict["lab.status_idle"];
    }
    renderHeroPreview(currentHeroKey);
    renderTourList();
    renderTourStage(currentTourIdx);
    renderCase(currentCaseKey);
    renderContract(currentContractIdx);
  }

  function renderHeroPreview(key) {
    currentHeroKey = key;
    const item = HERO_PREVIEWS[key];
    const mapIds = {
      b: "hero-preview-tab-b",
      setup: "hero-preview-tab-setup",
      charts: "hero-preview-tab-charts",
    };
    Object.entries(mapIds).forEach(([k, id]) => {
      const btn = $(id);
      if (btn) btn.setAttribute("aria-selected", k === key ? "true" : "false");
    });
    const img = $("hero-preview-img");
    const cap = $("hero-preview-caption");
    if (img) {
      img.src = item.img;
      img.alt = lang === "uk" ? item.title_uk : item.title_en;
    }
    if (cap) {
      cap.textContent = TEXTS[lang][item.capKey];
    }
  }

  function renderTourList() {
    TOUR_STEPS.forEach((step, idx) => {
      const btn = $("tour-step-" + idx);
      if (!btn) return;
      btn.setAttribute("aria-selected", idx === currentTourIdx ? "true" : "false");
      const title = lang === "uk" ? step.t_uk : step.t_en;
      btn.innerHTML = `<span class="tour-num">0${idx + 1}</span><span><span class="tour-item-title">${title}</span><span class="tour-item-tags">${step.tags}</span></span>`;
    });
  }

  function renderTourStage(idx) {
    currentTourIdx = (idx + TOUR_STEPS.length) % TOUR_STEPS.length;
    const step = TOUR_STEPS[currentTourIdx];
    TOUR_STEPS.forEach((_, i) => {
      const btn = $("tour-step-" + i);
      if (btn) btn.setAttribute("aria-selected", i === currentTourIdx ? "true" : "false");
    });
    const img = $("tour-preview-img");
    const cap = $("tour-caption");
    const badges = $("tour-req-badges");
    const dl = $("tour-download-link");
    if (img) {
      img.src = step.img;
      img.alt = lang === "uk" ? step.t_uk : step.t_en;
    }
    if (cap) cap.textContent = lang === "uk" ? step.c_uk : step.c_en;
    if (badges) badges.textContent = step.tags;
    if (dl) dl.href = step.img;
  }

  function renderCase(key) {
    currentCaseKey = key;
    const c = CASES[key];
    const b1 = $("case-btn-p1");
    const b2 = $("case-btn-p2");
    if (b1) b1.setAttribute("aria-selected", key === "p1" ? "true" : "false");
    if (b2) b2.setAttribute("aria-selected", key === "p2" ? "true" : "false");

    $("case-status-tag").textContent = lang === "uk" ? c.tag_uk : c.tag_en;
    $("case-title").textContent = lang === "uk" ? c.title_uk : c.title_en;
    $("case-subtitle").textContent = lang === "uk" ? c.sub_uk : c.sub_en;
    $("case-hyp-title").textContent = lang === "uk" ? c.hyp_title_uk : c.hyp_title_en;
    $("case-hyp-body").textContent = lang === "uk" ? c.hyp_body_uk : c.hyp_body_en;
    $("case-alternatives").textContent = lang === "uk" ? c.alt_uk : c.alt_en;
    $("case-ema-summary").textContent = lang === "uk" ? c.ema_uk : c.ema_en;

    const bars = $("case-bars-container");
    if (!bars) return;
    const maxMs = 2600;
    const condALabel = lang === "uk" ? "Умова A" : "Cond A";
    const condBLabel = lang === "uk" ? "Умова B" : "Cond B";
    bars.innerHTML = c.sessions
      .map((s) => {
        const wA = Math.round((s.a_ms / maxMs) * 100);
        const wB = Math.round((s.b_ms / maxMs) * 100);
        return `<div class="bar-row">
          <div class="bar-label"><strong>${s.sid}</strong><span>eff: A=${s.a_eff} · B=${s.b_eff}</span></div>
          <div class="bar-track">
            <div class="bar-line"><span>${condALabel}</span><div class="bar-bg"><div class="bar-fill-a" style="width:${wA}%"></div></div><span>${s.a_ms} ms (${s.a_hit})</span></div>
            <div class="bar-line"><span>${condBLabel}</span><div class="bar-bg"><div class="bar-fill-b" style="width:${wB}%"></div></div><span>${s.b_ms} ms (${s.b_hit})</span></div>
          </div>
        </div>`;
      })
      .join("");
  }

  function renderContract(idx) {
    currentContractIdx = idx;
    CONTRACTS.forEach((_, i) => {
      const tb = $("contract-tab-" + i);
      if (tb) tb.setAttribute("aria-selected", i === idx ? "true" : "false");
    });
    const item = CONTRACTS[idx];
    $("contract-tag").textContent = item.tag;
    $("contract-card-title").textContent = lang === "uk" ? item.title_uk : item.title_en;
    $("contract-card-desc").textContent = lang === "uk" ? item.desc_uk : item.desc_en;
    const bullets = lang === "uk" ? item.bullets_uk : item.bullets_en;
    $("contract-bullets").innerHTML = bullets.map((b) => `<li>${b}</li>`).join("");
    $("contract-code-preview").textContent = item.code;
  }

  function openLightbox(src, title, caption) {
    const modal = $("lightbox-modal");
    if (!modal) return;
    $("lightbox-img").src = src;
    $("lightbox-title").textContent = title;
    $("lightbox-caption").textContent = caption;
    $("lightbox-download").href = src;
    modal.classList.add("open");
  }

  function closeLightbox() {
    const modal = $("lightbox-modal");
    if (modal) modal.classList.remove("open");
  }

  function toggleLabMount(forceMount) {
    const vp = $("lab-viewport");
    const placeholder = $("lab-placeholder");
    const mountBtn = $("mount-webgl-btn");
    const statusLbl = $("lab-status-label");
    if (!vp || !placeholder) return;

    const shouldMount = typeof forceMount === "boolean" ? forceMount : !labMounted;
    if (shouldMount && !labMounted) {
      const iframe = document.createElement("iframe");
      iframe.id = "lab-webgl-iframe";
      iframe.className = "lab-iframe";
      iframe.src = "./lab/index.html";
      iframe.title = "IPR-XR Seated Reach Lab WebGL2 Simulation";
      iframe.setAttribute("allow", "fullscreen");
      placeholder.style.display = "none";
      vp.appendChild(iframe);
      labMounted = true;
    } else if (!shouldMount && labMounted) {
      const existing = $("lab-webgl-iframe");
      if (existing) existing.remove();
      placeholder.style.display = "flex";
      labMounted = false;
    }

    if (mountBtn) {
      mountBtn.textContent = labMounted ? TEXTS[lang]["lab.btn_unmount"] : TEXTS[lang]["lab.btn_mount"];
    }
    if (statusLbl) {
      statusLbl.textContent = labMounted ? TEXTS[lang]["lab.status_running"] : TEXTS[lang]["lab.status_idle"];
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("nav-lang-toggle")?.addEventListener("click", () => {
      lang = lang === "uk" ? "en" : "uk";
      setI18nText();
    });

    const drawer = $("mobile-drawer");
    const menuBtn = $("mobile-menu-toggle");
    menuBtn?.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".mobile-nav-link").forEach((a) => {
      a.addEventListener("click", () => {
        drawer?.classList.remove("open");
        menuBtn?.setAttribute("aria-expanded", "false");
      });
    });

    $("hero-preview-tab-b")?.addEventListener("click", () => renderHeroPreview("b"));
    $("hero-preview-tab-setup")?.addEventListener("click", () => renderHeroPreview("setup"));
    $("hero-preview-tab-charts")?.addEventListener("click", () => renderHeroPreview("charts"));

    const openHeroZoom = () => {
      const item = HERO_PREVIEWS[currentHeroKey];
      openLightbox(
        item.img,
        lang === "uk" ? item.title_uk : item.title_en,
        TEXTS[lang][item.capKey]
      );
    };
    $("hero-zoom-btn")?.addEventListener("click", openHeroZoom);
    $("hero-image-trigger")?.addEventListener("click", openHeroZoom);

    TOUR_STEPS.forEach((_, idx) => {
      $("tour-step-" + idx)?.addEventListener("click", () => renderTourStage(idx));
    });
    $("tour-prev-btn")?.addEventListener("click", () => renderTourStage(currentTourIdx - 1));
    $("tour-next-btn")?.addEventListener("click", () => renderTourStage(currentTourIdx + 1));

    const openTourZoom = () => {
      const step = TOUR_STEPS[currentTourIdx];
      openLightbox(
        step.img,
        lang === "uk" ? step.t_uk : step.t_en,
        lang === "uk" ? step.c_uk : step.c_en
      );
    };
    $("tour-zoom-btn")?.addEventListener("click", openTourZoom);
    $("tour-image-trigger")?.addEventListener("click", openTourZoom);

    $("case-btn-p1")?.addEventListener("click", () => renderCase("p1"));
    $("case-btn-p2")?.addEventListener("click", () => renderCase("p2"));

    CONTRACTS.forEach((_, idx) => {
      $("contract-tab-" + idx)?.addEventListener("click", () => renderContract(idx));
    });

    $("mount-webgl-btn")?.addEventListener("click", () => toggleLabMount());
    $("mount-webgl-center-btn")?.addEventListener("click", () => toggleLabMount(true));

    $("lightbox-close")?.addEventListener("click", closeLightbox);
    $("lightbox-modal")?.addEventListener("click", (e) => {
      if (e.target === $("lightbox-modal")) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    setI18nText();
  });
})();
