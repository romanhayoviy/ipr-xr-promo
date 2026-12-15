/* IPR-XR Seated Reach Lab — Pure Core (Web-first, Zero-Godot, Zero-Dependencies)
 * Build: ipr-xr-web-0.2.0 | Schema: 0.2.0 | Task: seated_reach_v0.2
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (typeof root !== "undefined") {
    root.IPRCore = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const BUILD_INFO = Object.freeze({
    build_id: "ipr-xr-web-0.2.0",
    schema_version: "0.2.0",
    task_version: "seated_reach_v0.2",
    engine: "HTML5-Canvas-WebXR-PureJS",
    synthetic_only: true,
  });

  const SEATED_ORIGIN = Object.freeze([0.0, 0.93, 0.0]);
  const GAP_INTERPOLATION_LIMIT_US = 100_000; // 100 ms
  const TRACKING_LOSS_PAUSE_MS = 500; // >500 ms triggers safety PAUSED

  const FORBIDDEN_PII_KEYS = new Set([
    "name", "full_name", "fullname", "first_name", "last_name", "surname", "pib",
    "email", "e_mail", "mail", "phone", "telephone", "mobile", "tel",
    "dob", "date_of_birth", "birthdate", "birth_date",
    "passport", "id_number", "rnokpp", "inn", "ssn",
    "address", "home_address", "street", "city_address",
  ]);

  // ---------- Pure JS UTF-8 & SHA-256 (works offline & on file://) ----------
  function utf8ToBytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(String(str));
    }
    const s = unescape(encodeURIComponent(String(str)));
    const out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }

  const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);

  function sha256Bytes(bytes) {
    const H = new Uint32Array([
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ]);
    const len = bytes.length;
    const bitLenHi = Math.floor((len * 8) / 0x100000000);
    const bitLenLo = (len * 8) >>> 0;
    const paddedLen = Math.ceil((len + 9) / 64) * 64;
    const msg = new Uint8Array(paddedLen);
    msg.set(bytes);
    msg[len] = 0x80;
    const view = new DataView(msg.buffer);
    view.setUint32(paddedLen - 8, bitLenHi, false);
    view.setUint32(paddedLen - 4, bitLenLo, false);

    const W = new Uint32Array(64);
    for (let off = 0; off < paddedLen; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = view.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = ((W[i - 15] >>> 7) | (W[i - 15] << 25)) ^ ((W[i - 15] >>> 18) | (W[i - 15] << 14)) ^ (W[i - 15] >>> 3);
        const s1 = ((W[i - 2] >>> 17) | (W[i - 2] << 15)) ^ ((W[i - 2] >>> 19) | (W[i - 2] << 13)) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + SHA256_K[i] + W[i]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    let hex = "";
    for (let i = 0; i < 8; i++) hex += H[i].toString(16).padStart(8, "0");
    return hex;
  }

  function sha256Hex(str) {
    return sha256Bytes(utf8ToBytes(str));
  }

  // ---------- Pure JS Store ZIP builder ----------
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function buildZip(entries) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    for (const entry of entries) {
      const nameBytes = utf8ToBytes(entry.name);
      const dataBytes = entry.data instanceof Uint8Array ? entry.data : utf8ToBytes(entry.data);
      const crc = crc32(dataBytes);
      const sz = dataBytes.length;

      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, sz, true);
      lv.setUint32(22, sz, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      localParts.push(lh, dataBytes);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, sz, true);
      cv.setUint32(24, sz, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);
      centralParts.push(ch);

      offset += lh.length + sz;
    }
    const cdSize = centralParts.reduce((a, b) => a + b.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    const totalLen = offset + cdSize + 22;
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (const p of localParts) { out.set(p, pos); pos += p.length; }
    for (const p of centralParts) { out.set(p, pos); pos += p.length; }
    out.set(eocd, pos);
    return out;
  }

  // ---------- CSV Formula Injection Guard ----------
  function sanitizeCsvText(val) {
    if (val === null || val === undefined) return "";
    let s = String(val);
    if (s.length > 0 && /^[=+\-@\t\r]/.test(s)) {
      s = "'" + s;
    }
    return s;
  }

  function formatCsvCell(val) {
    if (val === null || val === undefined || val === "") return "";
    let s = typeof val === "number" || typeof val === "boolean" ? String(val) : sanitizeCsvText(val);
    if (/[",\n\r]/.test(s)) {
      s = '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function toCsv(headers, rows) {
    const lines = [headers.join(",")];
    for (const row of rows) {
      lines.push(headers.map((h) => formatCsvCell(row[h])).join(","));
    }
    return lines.join("\n") + "\n";
  }

  // ---------- Zero-PII Validator ----------
  function validateZeroPii(payload) {
    const emailRe = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
    const phoneRe = /(?:\+?\d[\d\s\-()]{7,}\d)/;
    const piiWordRe = /\b(ПІБ|паспорт|іпн|рнокпп|адреса|дата народження)\s*:/i;

    function walk(node, path) {
      if (node === null || node === undefined) return null;
      if (typeof node === "string") {
        if (emailRe.test(node)) return { ok: false, field: path, reason_uk: "Виявлено e-mail (заборонено Zero-PII)", reason_en: "Email detected (blocked by Zero-PII)" };
        if (phoneRe.test(node)) return { ok: false, field: path, reason_uk: "Виявлено телефонний номер (заборонено Zero-PII)", reason_en: "Phone number detected (blocked by Zero-PII)" };
        if (piiWordRe.test(node)) return { ok: false, field: path, reason_uk: "Виявлено ідентифікаційні дані (заборонено Zero-PII)", reason_en: "Personal identifier detected (blocked by Zero-PII)" };
        return null;
      }
      if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) {
          const res = walk(node[i], `${path}[${i}]`);
          if (res) return res;
        }
        return null;
      }
      if (typeof node === "object") {
        for (const k of Object.keys(node)) {
          if (FORBIDDEN_PII_KEYS.has(k.toLowerCase())) {
            return { ok: false, field: k, reason_uk: `Заборонений PII-ключ «${k}»`, reason_en: `Forbidden PII key "${k}"` };
          }
          const res = walk(node[k], path ? `${path}.${k}` : k);
          if (res) return res;
        }
      }
      return null;
    }

    const err = walk(payload, "");
    return err || { ok: true };
  }

  function generateUuidV4() {
    const r = () => Math.floor(Math.random() * 16).toString(16);
    const y = () => (8 + Math.floor(Math.random() * 4)).toString(16);
    return (
      `${r()}${r()}${r()}${r()}${r()}${r()}${r()}${r()}-` +
      `${r()}${r()}${r()}${r()}-4${r()}${r()}${r()}-` +
      `${y()}${r()}${r()}${r()}-` +
      `${r()}${r()}${r()}${r()}${r()}${r()}${r()}${r()}${r()}${r()}${r()}${r()}`
    );
  }

  // ---------- Deterministic Target Generator & Ceteris Paribus Hash ----------
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function round4(n) {
    return Math.round(n * 10000) / 10000;
  }

  function generateTargets(params) {
    const count = Number(params.trials_per_block || 4);
    const zoneM = Number(params.zone_m || 0.68);
    const radiusM = Number(params.target_radius_m || 0.075);
    const arm = params.arm === "LEFT" ? "LEFT" : "RIGHT";
    const seed = Number(params.seed || 204);
    const rng = mulberry32(seed + (arm === "LEFT" ? 7919 : 101));

    const xSign = arm === "RIGHT" ? 1 : -1;
    const minZ = -Math.max(0.24, zoneM * 0.42);
    const maxZ = -Math.max(0.32, zoneM * 0.84);
    const boxHalfX = Math.max(0.22, zoneM * 0.46);
    const targets = [];

    for (let i = 0; i < count; i++) {
      let cand = null;
      for (let tries = 0; tries < 40; tries++) {
        const x = round4(xSign * (0.04 + rng() * (boxHalfX - radiusM - 0.04)) + (rng() - 0.5) * 0.16);
        const y = round4(0.84 + rng() * (0.42 - radiusM * 0.4));
        const z = round4(minZ + rng() * (maxZ - minZ));
        const dx = x - SEATED_ORIGIN[0];
        const dy = y - SEATED_ORIGIN[1];
        const dz = z - SEATED_ORIGIN[2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const tooClose = targets.some((t) => {
          const d = Math.hypot(t[0] - x, t[1] - y, t[2] - z);
          return d < radiusM * 2.55;
        });
        if (dist >= 0.25 && dist <= zoneM * 0.96 && !tooClose) {
          cand = [x, y, z];
          break;
        }
      }
      if (!cand) {
        const frac = (i + 1) / (count + 1);
        cand = [
          round4(xSign * (0.06 + frac * 0.18)),
          round4(0.92 + ((i % 2) === 0 ? 0.16 : -0.04)),
          round4(-(0.30 + frac * (zoneM * 0.48))),
        ];
      }
      targets.push(cand);
    }
    return targets;
  }

  function computeGeometryHash(calib) {
    const canonical = JSON.stringify({
      task_version: BUILD_INFO.task_version,
      arm: calib.arm,
      input_mode: calib.input_mode,
      zone_m: round4(Number(calib.zone_m)),
      target_radius_m: round4(Number(calib.target_radius_m)),
      dwell_ms: Number(calib.dwell_ms),
      trials_per_block: Number(calib.trials_per_block),
      seed: Number(calib.seed),
      targets: calib.targets,
    });
    return sha256Hex(canonical);
  }

  // ---------- Deterministic Safety State Machine (F07, F11) ----------
  class SafetyStateMachine {
    constructor() {
      this.state = "Idle";
      this.autoEscalationBlocked = true;
      this.events = [];
      this._evtSeq = 0;
    }

    _emit(sessionId, monoUs, eventType, reasonCode, severity, actorRole, details) {
      this._evtSeq += 1;
      const evt = {
        event_id: `${sessionId || "sys"}_evt_${String(this._evtSeq).padStart(4, "0")}`,
        session_id: sessionId || "sys",
        monotonic_us: Math.round(monoUs),
        event_type: eventType,
        reason_code: reasonCode,
        severity,
        actor_role: actorRole,
        details_minimal: details,
      };
      this.events.push(evt);
      return evt;
    }

    calibrate(sessionId, monoUs) {
      this.state = "Calibrated";
      return this._emit(sessionId, monoUs, "calibration_approved", "clinician_confirm", "info", "clinician", "Seated envelope and Ceteris Paribus geometry locked");
    }

    enterPreRating(sessionId, monoUs) {
      if (this.state !== "Calibrated" && this.state !== "Idle") {
        throw new Error(`Invalid transition ${this.state} -> PreRating`);
      }
      this.state = "PreRating";
      return this._emit(sessionId, monoUs, "pre_rating_started", "session_init", "info", "clinician", "Pre-block symptom scales started");
    }

    startActive(sessionId, monoUs) {
      if (this.state !== "PreRating" && this.state !== "Calibrated") {
        throw new Error(`Invalid transition ${this.state} -> Active`);
      }
      this.state = "Active";
      return this._emit(sessionId, monoUs, "session_active", "pre_rating_complete", "info", "clinician", "Controlled reaching trials started");
    }

    manualPause(sessionId, monoUs) {
      if (this.state !== "Active") return null;
      this.state = "Paused";
      return this._emit(sessionId, monoUs, "session_paused", "clinician_pause", "warning", "clinician", "Manual pause triggered by clinician");
    }

    onTrackingLoss(sessionId, monoUs, lostDurationMs) {
      if (this.state !== "Active") return null;
      if (Number(lostDurationMs) > TRACKING_LOSS_PAUSE_MS) {
        this.state = "Paused";
        return this._emit(sessionId, monoUs, "session_paused", "tracking_lost", "safety_stop", "system", `Tracking invalid > ${TRACKING_LOSS_PAUSE_MS}ms during trial`);
      }
      return null;
    }

    onFocusLost(sessionId, monoUs) {
      if (this.state !== "Active") return null;
      this.state = "Paused";
      return this._emit(sessionId, monoUs, "session_paused", "xr_focus_lost", "safety_stop", "system", "OpenXR / WebXR focus lost (headset removed)");
    }

    clinicianResume(sessionId, monoUs, actorRole) {
      if (this.state !== "Paused") return null;
      if (actorRole !== "clinician") {
        throw new Error("Safety invariant: automatic or non-clinician resume is forbidden");
      }
      this.state = "Active";
      return this._emit(sessionId, monoUs, "session_resumed", "clinician_confirm", "info", "clinician", "Manually resumed after safety pause");
    }

    autoEscalateAttempt() {
      throw new Error("Safety invariant: automatic difficulty escalation is disabled in IPR-XR");
    }

    enterPostRating(sessionId, monoUs) {
      if (this.state !== "Active" && this.state !== "Paused") {
        throw new Error(`Invalid transition ${this.state} -> PostRating`);
      }
      this.state = "PostRating";
      return this._emit(sessionId, monoUs, "post_rating_started", "blocks_finished", "info", "system", "Post-block symptom scales started");
    }

    complete(sessionId, monoUs) {
      this.state = "Completed";
      return this._emit(sessionId, monoUs, "session_completed", "post_rating_complete", "info", "clinician", "Session finalized and saved locally");
    }

    emergencyStop(sessionId, monoUs) {
      this.state = "Stopped";
      return this._emit(sessionId, monoUs, "session_stopped", "emergency_stop", "safety_stop", "clinician", "Emergency STOP pressed");
    }

    reset() {
      this.state = "Idle";
    }
  }

  // ---------- Trial Metrics (100 ms gap guard) ----------
  function computeTrialMetrics(samples, directDistanceM) {
    if (!samples || samples.length === 0) {
      return {
        valid_tracking_fraction: 0.0,
        path_length_m: null,
        direct_distance_m: round4(directDistanceM),
        path_efficiency: null,
        tracking_gap_exceeded: true,
      };
    }
    let validCount = 0;
    let gapExceeded = false;
    let pathLen = 0;
    let prevValid = null;

    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      if (i > 0 && (s.mono_us - samples[i - 1].mono_us) > GAP_INTERPOLATION_LIMIT_US) {
        gapExceeded = true;
      }
      if (s.valid) {
        validCount += 1;
        if (prevValid) {
          if ((s.mono_us - prevValid.mono_us) > GAP_INTERPOLATION_LIMIT_US) {
            gapExceeded = true;
          } else {
            pathLen += Math.hypot(s.x - prevValid.x, s.y - prevValid.y, s.z - prevValid.z);
          }
        }
        prevValid = s;
      }
    }

    const vfrac = round4(validCount / samples.length);
    if (gapExceeded || validCount < 2) {
      return {
        valid_tracking_fraction: vfrac,
        path_length_m: null,
        direct_distance_m: round4(directDistanceM),
        path_efficiency: null,
        tracking_gap_exceeded: true,
      };
    }

    const cleanPath = round4(pathLen);
    const eff = cleanPath > 0 ? round4(Math.min(1.0, directDistanceM / cleanPath)) : null;
    return {
      valid_tracking_fraction: vfrac,
      path_length_m: cleanPath,
      direct_distance_m: round4(directDistanceM),
      path_efficiency: eff,
      tracking_gap_exceeded: false,
    };
  }

  // ---------- Demo Seed Data (Synthetic Fixtures matching P1 & P2) ----------
  function createDemoSeedData() {
    const p1Id = "11111111-1111-4111-8111-111111111101";
    const p2Id = "22222222-2222-4222-8222-222222222202";

    const t1 = generateTargets({ arm: "RIGHT", zone_m: 0.68, target_radius_m: 0.075, dwell_ms: 200, trials_per_block: 4, seed: 204 });
    const t2 = generateTargets({ arm: "LEFT", zone_m: 0.50, target_radius_m: 0.095, dwell_ms: 250, trials_per_block: 4, seed: 309 });

    const calib1 = {
      calibration_id: "cal_p1_01",
      participant_id: p1Id,
      timestamp_utc: "2026-12-03T09:00:00Z",
      arm: "RIGHT",
      input_mode: "controller",
      zone_m: 0.68,
      target_radius_m: 0.075,
      dwell_ms: 200,
      trials_per_block: 4,
      seed: 204,
      targets: t1,
    };
    calib1.geometry_hash = computeGeometryHash(calib1);

    const calib2 = {
      calibration_id: "cal_p2_01",
      participant_id: p2Id,
      timestamp_utc: "2026-12-04T10:00:00Z",
      arm: "LEFT",
      input_mode: "hand_dwell",
      zone_m: 0.50,
      target_radius_m: 0.095,
      dwell_ms: 250,
      trials_per_block: 4,
      seed: 309,
      targets: t2,
    };
    calib2.geometry_hash = computeGeometryHash(calib2);

    const participants = [
      {
        participant_id: p1Id,
        short_label: "[1] RIGHT-controller (111111)",
        arm: "RIGHT",
        input_mode: "controller",
        zone_m: 0.68,
        target_radius_m: 0.075,
        dwell_ms: 200,
        trials_per_block: 4,
        seed: 204,
        order_default: "BA",
        functional_goal_uk: "Досягнути верхньої кухонної полиці сидячи правою рукою (посттравматичне обмеження + очікування болю)",
        functional_goal_en: "Reach upper kitchen shelf while seated with right arm (post-injury limitation + pain expectation)",
        safety_note_uk: "Безпечна зона сидячи, без різких рухів",
        safety_note_en: "Seated safety zone, avoid abrupt movements",
        synthetic: true,
        created_utc: "2026-12-01T09:00:00Z",
      },
      {
        participant_id: p2Id,
        short_label: "[2] LEFT-hand_dwell (222222)",
        arm: "LEFT",
        input_mode: "hand_dwell",
        zone_m: 0.50,
        target_radius_m: 0.095,
        dwell_ms: 250,
        trials_per_block: 4,
        seed: 309,
        order_default: "AB",
        functional_goal_uk: "Утримання біля чашки сидячи лівою рукою без стискання контролера (слабкий хват)",
        functional_goal_en: "Cup-level seated hand dwell with left arm without gripping controller (weak grip)",
        safety_note_uk: "Сидяча опора, короткі блоки при втомі",
        safety_note_en: "Seated support, short blocks on fatigue",
        synthetic: true,
        created_utc: "2026-12-02T09:00:00Z",
      },
    ];

    const sessions = [
      {
        session_id: "sess_p1_01", participant_id: p1Id, date: "12-03", timestamp_utc: "2026-12-03T09:15:00Z",
        order: "BA", status: "completed", arm: "RIGHT", input_mode: "controller", geometry_hash: calib1.geometry_hash,
        a_completed: 3, a_total: 4, a_inv: 1, a_med_ms: 2260.0, a_eff: 0.82,
        b_completed: 4, b_total: 4, b_inv: 0, b_med_ms: 1580.0, b_eff: 0.96,
        pre_pain: 3, post_pain: 3.0, adverse_event: false, synthetic: true, source: "simulated",
      },
      {
        session_id: "sess_p1_02", participant_id: p1Id, date: "12-05", timestamp_utc: "2026-12-05T09:15:00Z",
        order: "AB", status: "completed", arm: "RIGHT", input_mode: "controller", geometry_hash: calib1.geometry_hash,
        a_completed: 4, a_total: 4, a_inv: 0, a_med_ms: 2150.0, a_eff: 0.84,
        b_completed: 4, b_total: 5, b_inv: 1, b_med_ms: 1500.0, b_eff: 0.97,
        pre_pain: 2, post_pain: 2.0, adverse_event: false, synthetic: true, source: "simulated",
      },
      {
        session_id: "sess_p1_03", participant_id: p1Id, date: "12-07", timestamp_utc: "2026-12-07T09:15:00Z",
        order: "BA", status: "completed", arm: "RIGHT", input_mode: "controller", geometry_hash: calib1.geometry_hash,
        a_completed: 4, a_total: 4, a_inv: 0, a_med_ms: 2010.0, a_eff: 0.88,
        b_completed: 4, b_total: 4, b_inv: 0, b_med_ms: 1380.0, b_eff: 0.97,
        pre_pain: 2, post_pain: 2.0, adverse_event: false, synthetic: true, source: "simulated",
      },
      {
        session_id: "sess_p2_01", participant_id: p2Id, date: "12-04", timestamp_utc: "2026-12-04T10:15:00Z",
        order: "AB", status: "completed", arm: "LEFT", input_mode: "hand_dwell", geometry_hash: calib2.geometry_hash,
        a_completed: 4, a_total: 4, a_inv: 0, a_med_ms: 1850.0, a_eff: 0.92,
        b_completed: 4, b_total: 4, b_inv: 0, b_med_ms: 1810.0, b_eff: 0.93,
        pre_pain: 3, post_pain: 3.0, adverse_event: false, synthetic: true, source: "simulated",
      },
      {
        session_id: "sess_p2_02", participant_id: p2Id, date: "12-06", timestamp_utc: "2026-12-06T10:15:00Z",
        order: "BA", status: "completed", arm: "LEFT", input_mode: "hand_dwell", geometry_hash: calib2.geometry_hash,
        a_completed: 4, a_total: 4, a_inv: 0, a_med_ms: 1790.0, a_eff: 0.93,
        b_completed: 4, b_total: 4, b_inv: 0, b_med_ms: 1840.0, b_eff: 0.92,
        pre_pain: 3, post_pain: 3.0, adverse_event: false, synthetic: true, source: "simulated",
      },
    ];

    const blocks = [];
    const trials = [];
    const telemetry = [];
    const ratings = [];
    for (const s of sessions) {
      const bNames = s.order === "AB" ? ["Practice", "A", "B"] : ["Practice", "B", "A"];
      for (let bi = 0; bi < bNames.length; bi++) {
        const cond = bNames[bi];
        const bid = `${s.session_id}_b${bi}_${cond}`;
        const nTrials = cond === "Practice" ? 2 : (cond === "A" ? s.a_total : s.b_total);
        const nComp = cond === "Practice" ? 2 : (cond === "A" ? s.a_completed : s.b_completed);
        const medMs = cond === "Practice" ? 2400 : (cond === "A" ? s.a_med_ms : s.b_med_ms);
        const eff = cond === "Practice" ? 0.80 : (cond === "A" ? s.a_eff : s.b_eff);
        blocks.push({
          block_id: bid, session_id: s.session_id, block_index: bi, condition: cond,
          excluded_from_ab: cond === "Practice", geometry_hash: s.geometry_hash,
          trials_total: nTrials, trials_completed: nComp, median_hit_latency_ms: medMs, mean_path_efficiency: eff,
        });
        for (let ti = 0; ti < nTrials; ti++) {
          const ok = ti < nComp;
          const isTrackInv = s.session_id === "sess_p1_02" && cond === "B" && ti === nTrials - 1;
          const isTimeout = !ok && !isTrackInv;
          const stimUs = 10_000_000 + bi * 12_000_000 + ti * 2_800_000;
          const lat = ok ? medMs + (ti - 1) * 45 : null;
          const hitUs = ok ? stimUs + Math.round(lat * 1000) : null;
          const dirDist = round4(0.38 + (ti % 3) * 0.04);
          const pathLen = isTrackInv ? null : round4(dirDist / eff);
          trials.push({
            trial_id: `${bid}_t${String(ti + 1).padStart(2, "0")}`,
            block_id: bid,
            trial_index: ti,
            stimulus_mono_us: stimUs,
            hit_mono_us: hitUs ?? "",
            success: ok,
            valid_tracking_fraction: isTrackInv ? 0.0 : 1.0,
            path_length_m: pathLen ?? "",
            direct_distance_m: dirDist,
            path_efficiency: isTrackInv ? "" : eff,
            hit_latency_ms: lat ?? "",
            invalid_reason: isTrackInv ? "tracking_invalid" : (isTimeout ? "timeout" : ""),
          });
          telemetry.push({
            trial_id: `${bid}_t${String(ti + 1).padStart(2, "0")}`,
            mono_us: stimUs,
            x: 0.05, y: 0.95, z: -0.15, valid: !isTrackInv, source: "simulated",
          });
        }
      }
      ratings.push(
        { rating_id: `${s.session_id}_pre`, session_id: s.session_id, phase: "pre", readiness: 7, pain: s.pre_pain, pain_expectation: s.pre_pain + 1, fear: s.session_id === "sess_p1_02" ? null : 4, fatigue: 3, tolerability: "", adverse_event: false, missing_reason: s.session_id === "sess_p1_02" ? "not_answered" : "" },
        { rating_id: `${s.session_id}_post`, session_id: s.session_id, phase: "post", readiness: 7, pain: s.post_pain, pain_expectation: s.post_pain, fear: 3, fatigue: 4, tolerability: 8, adverse_event: false, missing_reason: "" }
      );
    }

    const events = [
      { event_id: "sess_p1_02_evt_0001", session_id: "sess_p1_02", monotonic_us: 24830000, event_type: "session_paused", reason_code: "tracking_lost", severity: "safety_stop", actor_role: "system", details_minimal: "Tracking invalid > 500ms during trial" },
      { event_id: "sess_p1_02_evt_0002", session_id: "sess_p1_02", monotonic_us: 29410000, event_type: "session_resumed", reason_code: "clinician_confirm", severity: "info", actor_role: "clinician", details_minimal: "Clinician verified posture and resumed" },
    ];

    const hypotheses = [
      {
        hypothesis_id: "hyp_p1_01", participant_id: p1Id, revision: 1, previous_revision: null,
        timestamp_utc: "2026-12-01T09:10:00Z", status: "proposed",
        statement: "За однакових моторних вимог видимий індикатор наближення (Умова B) зменшить час досягання та покращить завершення без посилення болю.",
        alternatives: ["Ефект навчання між блоками", "Втома наприкінці сесії", "Новизна візуального індикатора", "Порядок AB/BA"],
        evidence_refs: ["sess_p1_01"], reviewer_role: "clinician",
        decision: "Перевірити у повторних AB/BA сесіях за незмінної геометрії.",
      },
      {
        hypothesis_id: "hyp_p1_01", participant_id: p1Id, revision: 2, previous_revision: 1,
        timestamp_utc: "2026-12-07T11:00:00Z", status: "supported_provisionally",
        statement: "Ревізія 2: у 3 збалансованих сесіях (BA/AB/BA) Умова B дала стабільно нижчу латентність та вищу ефективність шляху без посилення болю чи побічних симптомів.",
        alternatives: ["Ефект ознайомлення (sess_p1_01 -> sess_p1_03)", "Втрата трекінгу в sess_p1_02", "Новизна візуального індикатора"],
        evidence_refs: ["sess_p1_01", "sess_p1_02", "sess_p1_03"], reviewer_role: "clinician",
        decision: "Залишити поточну зону 0.68 м без підвищення складності до клінічної оцінки.",
      },
      {
        hypothesis_id: "hyp_p2_01", participant_id: p2Id, revision: 1, previous_revision: null,
        timestamp_utc: "2026-12-04T09:50:00Z", status: "proposed",
        statement: "У режимі слабкого хвату hand_dwell візуальне кільце прогресу (Умова B) зменшить латентність утримання біля цілі лівою рукою.",
        alternatives: ["Оптичний шум трекінгу кисті", "Втома лівої руки", "Малий обсяг блоку (4 спроби)"],
        evidence_refs: ["sess_p2_01"], reviewer_role: "clinician",
        decision: "Провести контрольовані сесії AB та BA у зоні 0.50 м.",
      },
      {
        hypothesis_id: "hyp_p2_01", participant_id: p2Id, revision: 2, previous_revision: 1,
        timestamp_utc: "2026-12-06T11:30:00Z", status: "inconclusive",
        statement: "Ревізія 2: різниця між Умовою A (1790–1850 мс) та Умовою B (1810–1840 мс) становить < 60 мс за однакової ефективності (0.92–0.93). Повідомляємо про відсутність переваги.",
        alternatives: ["Шум оптичного hand tracking", "Коротка доза 4 спроби", "Втома лівої руки наприкінці сесії (5/10)"],
        evidence_refs: ["sess_p2_01", "sess_p2_02"], reviewer_role: "clinician",
        decision: "Знизити втомлюваність замість ускладнення завдання.",
      },
    ];

    const ema = [
      { ema_id: "ema_p1_01", participant_id: p1Id, date: "12-02", timestamp_utc: "2026-12-02T08:30:00Z", synthetic: true, sleep_quality: 6, pain_level: 4, fatigue_level: 5, movement_fear: 6, daily_activity: 4, goal_progress: 3, missing_reason: "" },
      { ema_id: "ema_p1_02", participant_id: p1Id, date: "12-04", timestamp_utc: "2026-12-04T08:30:00Z", synthetic: true, sleep_quality: 6, pain_level: 3, fatigue_level: 4, movement_fear: 5, daily_activity: 5, goal_progress: 4, missing_reason: "" },
      { ema_id: "ema_p1_03", participant_id: p1Id, date: "12-06", timestamp_utc: "2026-12-06T08:30:00Z", synthetic: true, sleep_quality: "", pain_level: 3, fatigue_level: 3, movement_fear: 4, daily_activity: 6, goal_progress: 5, missing_reason: "not_answered" },
      { ema_id: "ema_p1_04", participant_id: p1Id, date: "12-07", timestamp_utc: "2026-12-07T08:30:00Z", synthetic: true, sleep_quality: 7, pain_level: 2, fatigue_level: 3, movement_fear: 3, daily_activity: 7, goal_progress: 6, missing_reason: "" },
      { ema_id: "ema_p2_01", participant_id: p2Id, date: "12-03", timestamp_utc: "2026-12-03T08:30:00Z", synthetic: true, sleep_quality: 6, pain_level: 3, fatigue_level: 4, movement_fear: 4, daily_activity: 5, goal_progress: 4, missing_reason: "" },
      { ema_id: "ema_p2_02", participant_id: p2Id, date: "12-05", timestamp_utc: "2026-12-05T08:30:00Z", synthetic: true, sleep_quality: 6, pain_level: 3, fatigue_level: 4, movement_fear: 4, daily_activity: 5, goal_progress: 5, missing_reason: "" },
      { ema_id: "ema_p2_03", participant_id: p2Id, date: "12-06", timestamp_utc: "2026-12-06T08:30:00Z", synthetic: true, sleep_quality: 5, pain_level: 3, fatigue_level: 5, movement_fear: 4, daily_activity: 5, goal_progress: 5, missing_reason: "" },
    ];

    const clinician_notes = [
      { note_id: "note_p1_01", participant_id: p1Id, session_id: "sess_p1_02", timestamp_utc: "2026-12-05T09:40:00Z", fact: "Зафіксовано втрату трекінгу >500 мс у блоці B; паузу оброблено штатно, відновлення виконано вручну.", interpretation: "Перерва не спричинила зростання болю (Post-Pain 2/10), пропуск оцінки страху збережено явно.", decision: "Продовжити серію BA без зміни радіусу цілі." },
      { note_id: "note_p1_02", participant_id: p1Id, session_id: "sess_p1_03", timestamp_utc: "2026-12-07T09:45:00Z", fact: "У трьох сесіях медіана Умови B 1380–1580 мс проти 2010–2260 мс в Умові A; ефективність 0.96–0.97.", interpretation: "Попередньо підтримується гіпотеза користі візуального орієнтира, зберігаються альтернативні пояснення.", decision: "Утримувати зону 0.68 м і обговорити перенесення в побутову навичку." },
      { note_id: "note_p2_01", participant_id: p2Id, session_id: "sess_p2_02", timestamp_utc: "2026-12-06T10:45:00Z", fact: "Безкнопковий режим hand_dwell 250 мс забезпечив 100% завершення без контролера при слабкому хваті.", interpretation: "Різниця між A і B відсутня (<60 мс), але наприкінці сесії спостерігається втома лівої руки (EMA 5/10).", decision: "Зберегти 4 спроби на блок із додатковою паузою між блоками." },
    ];

    return {
      participants,
      calibrations: [calib1, calib2],
      sessions,
      blocks,
      trials,
      telemetry,
      ratings,
      events,
      hypotheses,
      ema,
      clinician_notes,
    };
  }

  // ---------- 11+1 SHA-256 Data Contract Export ----------
  function toJsonl(arr) {
    return arr.map((item) => JSON.stringify(item)).join("\n") + (arr.length ? "\n" : "");
  }

  function exportDataContract(store) {
    const files = {
      "participants.json": JSON.stringify({ schema_version: BUILD_INFO.schema_version, synthetic: true, participants: store.participants }, null, 2) + "\n",
      "sessions.csv": toCsv(["session_id", "participant_id", "timestamp_utc", "order", "status", "arm", "input_mode", "geometry_hash", "a_completed", "a_total", "a_med_ms", "a_eff", "b_completed", "b_total", "b_med_ms", "b_eff", "pre_pain", "post_pain", "adverse_event", "synthetic", "source"], store.sessions),
      "blocks.csv": toCsv(["block_id", "session_id", "block_index", "condition", "excluded_from_ab", "geometry_hash", "trials_total", "trials_completed", "median_hit_latency_ms", "mean_path_efficiency"], store.blocks),
      "trials.csv": toCsv(["trial_id", "block_id", "trial_index", "stimulus_mono_us", "hit_mono_us", "success", "valid_tracking_fraction", "path_length_m", "direct_distance_m", "path_efficiency", "hit_latency_ms", "invalid_reason"], store.trials),
      "telemetry.jsonl": toJsonl(store.telemetry),
      "ratings.csv": toCsv(["rating_id", "session_id", "phase", "readiness", "pain", "pain_expectation", "fear", "fatigue", "tolerability", "adverse_event", "missing_reason"], store.ratings),
      "events.jsonl": toJsonl(store.events),
      "hypotheses.jsonl": toJsonl(store.hypotheses),
      "ema.csv": toCsv(["ema_id", "participant_id", "timestamp_utc", "synthetic", "sleep_quality", "pain_level", "fatigue_level", "movement_fear", "daily_activity", "goal_progress", "missing_reason"], store.ema),
      "clinician_notes.jsonl": toJsonl(store.clinician_notes.map((n) => ({
        ...n,
        fact: sanitizeCsvText(n.fact),
        interpretation: sanitizeCsvText(n.interpretation),
        decision: sanitizeCsvText(n.decision),
      }))),
      "calibrations.jsonl": toJsonl(store.calibrations),
    };

    const rowCounts = {
      "participants.json": store.participants.length,
      "sessions.csv": store.sessions.length,
      "blocks.csv": store.blocks.length,
      "trials.csv": store.trials.length,
      "telemetry.jsonl": store.telemetry.length,
      "ratings.csv": store.ratings.length,
      "events.jsonl": store.events.length,
      "hypotheses.jsonl": store.hypotheses.length,
      "ema.csv": store.ema.length,
      "clinician_notes.jsonl": store.clinician_notes.length,
      "calibrations.jsonl": store.calibrations.length,
    };

    const checksums = {};
    for (const [fn, content] of Object.entries(files)) {
      checksums[fn] = sha256Hex(content);
    }

    const manifest = {
      build_id: BUILD_INFO.build_id,
      exported_utc: new Date().toISOString(),
      schema_version: BUILD_INFO.schema_version,
      task_version: BUILD_INFO.task_version,
      synthetic: true,
      source: "web_simulation",
      redaction_status: "synthetic_pseudonymous_no_pii",
      raw_telemetry_retained: true,
      row_counts: rowCounts,
      file_checksums: checksums,
    };

    files["manifest.json"] = JSON.stringify(manifest, null, 2) + "\n";
    return { files, manifest };
  }

  return {
    BUILD_INFO,
    SEATED_ORIGIN,
    GAP_INTERPOLATION_LIMIT_US,
    TRACKING_LOSS_PAUSE_MS,
    sha256Hex,
    sha256Bytes,
    crc32,
    buildZip,
    sanitizeCsvText,
    formatCsvCell,
    toCsv,
    validateZeroPii,
    generateUuidV4,
    generateTargets,
    computeGeometryHash,
    SafetyStateMachine,
    computeTrialMetrics,
    createDemoSeedData,
    exportDataContract,
  };
});
