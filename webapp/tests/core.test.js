const test = require("node:test");
const assert = require("node:assert/strict");
const Core = require("../core.js");

test("SHA-256 matches NIST test vectors in pure JS", () => {
  assert.equal(
    Core.sha256Hex(""),
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  );
  assert.equal(
    Core.sha256Hex("abc"),
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
  );
  // UTF-8 Cyrillic deterministic digest
  const uaHash = Core.sha256Hex("IPR-XR Реабілітація");
  assert.equal(uaHash.length, 64);
  assert.equal(uaHash, Core.sha256Hex("IPR-XR Реабілітація"));
});

test("Zero-PII validator rejects personal keys, emails, and phones", () => {
  assert.equal(Core.validateZeroPii({ goal: "Сидяче досягання правою рукою" }).ok, true);
  assert.equal(Core.validateZeroPii({ full_name: "Іван Петренко" }).ok, false);
  assert.equal(Core.validateZeroPii({ goal: "Надіслати на test@example.com" }).ok, false);
  assert.equal(Core.validateZeroPii({ note: "Тел +380 67 123 45 67" }).ok, false);
});

test("CSV sanitizer neutralizes spreadsheet formula injection", () => {
  assert.equal(Core.sanitizeCsvText("=CMD()"), "'=CMD()");
  assert.equal(Core.sanitizeCsvText("+1+1"), "'+1+1");
  assert.equal(Core.sanitizeCsvText("-2+3"), "'-2+3");
  assert.equal(Core.sanitizeCsvText("@SUM(A1)"), "'@SUM(A1)");
  assert.equal(Core.sanitizeCsvText("\tbad"), "'\tbad");
  assert.equal(Core.sanitizeCsvText("Нормальна нотатка"), "Нормальна нотатка");
});

test("Ceteris Paribus geometry_hash is deterministic and identical for A and B", () => {
  const params = {
    arm: "RIGHT",
    input_mode: "controller",
    zone_m: 0.68,
    target_radius_m: 0.075,
    dwell_ms: 200,
    trials_per_block: 4,
    seed: 204,
  };
  const targets = Core.generateTargets(params);
  assert.equal(targets.length, 4);
  const hashA = Core.computeGeometryHash({ ...params, targets });
  const hashB = Core.computeGeometryHash({ ...params, targets });
  assert.equal(hashA, hashB);

  const altered = Core.computeGeometryHash({ ...params, zone_m: 0.78, targets });
  assert.notEqual(hashA, altered);
});

test("SafetyStateMachine pauses on >500ms tracking loss and forbids auto-resume/auto-escalation", () => {
  const fsm = new Core.SafetyStateMachine();
  fsm.calibrate("s1", 1000);
  fsm.enterPreRating("s1", 2000);
  fsm.startActive("s1", 3000);
  assert.equal(fsm.state, "Active");

  // <= 500ms does not pause
  fsm.onTrackingLoss("s1", 3500, 300);
  assert.equal(fsm.state, "Active");

  // > 500ms transitions to Paused
  const evt = fsm.onTrackingLoss("s1", 4200, 600);
  assert.equal(fsm.state, "Paused");
  assert.equal(evt.reason_code, "tracking_lost");

  // System cannot auto-resume
  assert.throws(() => fsm.clinicianResume("s1", 5000, "system"));
  assert.equal(fsm.state, "Paused");

  // Clinician can manually resume
  fsm.clinicianResume("s1", 5500, "clinician");
  assert.equal(fsm.state, "Active");

  // Auto-escalation is strictly blocked
  assert.throws(() => fsm.autoEscalateAttempt());
});

test("computeTrialMetrics enforces 100ms gap rule against interpolation", () => {
  const validSamples = [
    { mono_us: 0, x: 0, y: 1, z: 0, valid: true },
    { mono_us: 20_000, x: 0.1, y: 1, z: 0, valid: true },
    { mono_us: 40_000, x: 0.2, y: 1, z: 0, valid: true },
  ];
  const mOk = Core.computeTrialMetrics(validSamples, 0.2);
  assert.equal(mOk.tracking_gap_exceeded, false);
  assert.equal(mOk.path_length_m, 0.2);
  assert.equal(mOk.path_efficiency, 1.0);

  const gappedSamples = [
    { mono_us: 0, x: 0, y: 1, z: 0, valid: true },
    { mono_us: 150_000, x: 0.2, y: 1, z: 0, valid: true }, // 150ms gap > 100ms
  ];
  const mGap = Core.computeTrialMetrics(gappedSamples, 0.2);
  assert.equal(mGap.tracking_gap_exceeded, true);
  assert.equal(mGap.path_length_m, null);
  assert.equal(mGap.path_efficiency, null);
});

test("Demo seed data, 11+1 SHA-256 export contract, and ZIP builder are valid", () => {
  const seed = Core.createDemoSeedData();
  assert.equal(seed.participants.length, 2);
  assert.equal(seed.sessions.length, 5);
  for (const h of seed.hypotheses) {
    assert.ok(Array.isArray(h.alternatives) && h.alternatives.length >= 1);
  }

  const { files, manifest } = Core.exportDataContract(seed);
  const keys = Object.keys(files);
  assert.equal(keys.length, 12); // 11 data files + manifest.json
  assert.equal(manifest.schema_version, "0.2.0");
  assert.equal(manifest.synthetic, true);
  for (const [k, sum] of Object.entries(manifest.file_checksums)) {
    assert.match(sum, /^[a-f0-9]{64}$/);
    assert.equal(sum, Core.sha256Hex(files[k]));
  }

  const zip = Core.buildZip(Object.entries(files).map(([name, data]) => ({ name, data })));
  assert.equal(zip[0], 0x50); // 'P'
  assert.equal(zip[1], 0x4b); // 'K'
  assert.equal(zip[2], 0x03);
  assert.equal(zip[3], 0x04);
});
