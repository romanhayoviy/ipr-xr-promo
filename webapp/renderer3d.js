/* IPR-XR Seated Reach Lab — Interactive 3D Studio Canvas + Optional WebXR (Quest 3)
 * Pure HTML5 Canvas 3D projection + WebXR Device API hook (zero external dependencies).
 */
(function (root) {
  "use strict";

  class IPRStudio3D {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.cb = callbacks || {};

      this.cameraMode = "studio"; // 'studio' | 'pov' | 'top'
      this.yaw = -0.52;
      this.pitch = 0.28;
      this.dragging = false;
      this.lastPtr = null;

      this.hand = [0.14, 1.04, -0.24];
      this.targetHand = [0.14, 1.04, -0.24];
      this.trail = [];
      this.autoMove = false;
      this.autoPhase = 0;

      // Scene state mirrored from app
      this.state = {
        arm: "RIGHT",
        inputMode: "controller",
        zoneM: 0.68,
        radiusM: 0.075,
        targets: [],
        calibrated: false,
        phase: "Idle", // Idle | Calibrated | PreRating | Active | Paused | PostRating | Completed | Stopped
        condition: "A", // Practice | A | B
        activeTargetIdx: -1,
        dwellProgress: 0, // 0..1
        trackingLost: false,
      };

      // Optional WebXR state
      this.xrSession = null;
      this.xrSupported = false;
      this._rafId = null;
      this._lastTime = performance.now();

      this._bindEvents();
      this._resize();
      this._startLoop();
    }

    _bindEvents() {
      const c = this.canvas;
      window.addEventListener("resize", () => this._resize());

      c.addEventListener("mousedown", (e) => {
        if (e.button === 2 || e.shiftKey || this.state.phase !== "Active") {
          this.dragging = true;
          this.lastPtr = { x: e.clientX, y: e.clientY };
        }
      });
      window.addEventListener("mouseup", () => {
        this.dragging = false;
        this.lastPtr = null;
      });
      c.addEventListener("contextmenu", (e) => e.preventDefault());

      c.addEventListener("mousemove", (e) => {
        const rect = c.getBoundingClientRect();
        if (this.dragging && this.lastPtr && this.cameraMode === "studio") {
          const dx = e.clientX - this.lastPtr.x;
          const dy = e.clientY - this.lastPtr.y;
          this.yaw += dx * 0.007;
          this.pitch = Math.max(-0.2, Math.min(1.1, this.pitch + dy * 0.006));
          this.lastPtr = { x: e.clientX, y: e.clientY };
          return;
        }
        if (this.state.phase === "Active" && !this.autoMove && !this.state.trackingLost) {
          const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
          const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
          const spanX = Math.max(0.28, this.state.zoneM * 0.52);
          const xBias = this.state.arm === "RIGHT" ? 0.06 : -0.06;
          this.hand[0] = Math.max(-0.45, Math.min(0.45, nx * spanX + xBias));
          this.hand[1] = Math.max(0.72, Math.min(1.42, 1.05 - ny * 0.36));
          this._notifyHand();
        }
      });

      c.addEventListener("wheel", (e) => {
        if (this.state.phase === "Active" && !this.autoMove) {
          e.preventDefault();
          const dz = e.deltaY > 0 ? 0.04 : -0.04;
          const minZ = -(this.state.zoneM + 0.05);
          this.hand[2] = Math.max(minZ, Math.min(-0.08, this.hand[2] + dz));
          this._notifyHand();
        }
      }, { passive: false });

      c.addEventListener("touchmove", (e) => {
        if (this.state.phase === "Active" && !this.autoMove && e.touches.length > 0) {
          e.preventDefault();
          const rect = c.getBoundingClientRect();
          const t = e.touches[0];
          const nx = ((t.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
          const ny = ((t.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
          const spanX = Math.max(0.28, this.state.zoneM * 0.52);
          this.hand[0] = Math.max(-0.45, Math.min(0.45, nx * spanX));
          this.hand[1] = Math.max(0.72, Math.min(1.42, 1.05 - ny * 0.36));
          this._notifyHand();
        }
      }, { passive: false });
    }

    _notifyHand() {
      if (this.cb.onHandMove) {
        this.cb.onHandMove([...this.hand]);
      }
    }

    setState(patch) {
      Object.assign(this.state, patch);
    }

    setCameraMode(mode) {
      this.cameraMode = mode;
    }

    setDepthZ(zVal) {
      const minZ = -(this.state.zoneM + 0.05);
      this.hand[2] = Math.max(minZ, Math.min(-0.08, Number(zVal)));
      this._notifyHand();
    }

    setAutoMove(enabled) {
      this.autoMove = Boolean(enabled);
      this.autoPhase = 0;
    }

    resetHand() {
      const xSign = this.state.arm === "RIGHT" ? 0.14 : -0.14;
      this.hand = [xSign, 1.02, -0.22];
      this.trail = [];
      this._notifyHand();
    }

    _resize() {
      const parent = this.canvas.parentElement;
      if (!parent) return;
      const w = Math.max(320, parent.clientWidth);
      const h = Math.max(300, parent.clientHeight);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.width = w;
      this.height = h;
      this.dpr = dpr;
    }

    // ---------- 3D Math & Projection ----------
    _getCameraBasis() {
      let camPos, target, fov;
      if (this.cameraMode === "pov") {
        camPos = [0.0, 1.24, 0.08];
        target = [this.state.arm === "RIGHT" ? 0.04 : -0.04, 1.02, -0.48];
        fov = 1.05;
      } else if (this.cameraMode === "top") {
        camPos = [0.0, 2.35, -0.34];
        target = [0.0, 0.90, -0.35];
        fov = 0.85;
      } else {
        const dist = 1.55;
        target = [this.state.arm === "RIGHT" ? 0.02 : -0.02, 0.96, -0.32];
        camPos = [
          target[0] + dist * Math.sin(this.yaw) * Math.cos(this.pitch),
          target[1] + dist * Math.sin(this.pitch) + 0.12,
          target[2] + dist * Math.cos(this.yaw) * Math.cos(this.pitch),
        ];
        fov = 0.92;
      }

      const f = norm3(sub3(target, camPos));
      const worldUp = this.cameraMode === "top" ? [0, 0, -1] : [0, 1, 0];
      const r = norm3(cross3(f, worldUp));
      const u = cross3(r, f);
      return { camPos, f, r, u, fov };
    }

    _project(pt, cam) {
      const rel = sub3(pt, cam.camPos);
      const cx = dot3(rel, cam.r);
      const cy = dot3(rel, cam.u);
      const cz = dot3(rel, cam.f);
      if (cz <= 0.05) return null;
      const scale = (Math.min(this.width, this.height) * 0.9) / (cz * cam.fov);
      return {
        x: this.width * 0.5 + cx * scale,
        y: this.height * 0.5 - cy * scale,
        z: cz,
        scale,
      };
    }

    _updateAutoHand(dt) {
      if (this.state.phase !== "Active" || this.state.trackingLost) return;
      if (this.autoMove && this.state.activeTargetIdx >= 0 && this.state.targets[this.state.activeTargetIdx]) {
        const tgt = this.state.targets[this.state.activeTargetIdx];
        this.autoPhase += dt;
        const speed = 2.6;
        // Curved minimum-jerk-like guidance toward active target
        const arc = Math.sin(this.autoPhase * 2.2) * 0.025;
        this.hand[0] += (tgt[0] - this.hand[0]) * Math.min(1, dt * speed);
        this.hand[1] += (tgt[1] + arc - this.hand[1]) * Math.min(1, dt * speed);
        this.hand[2] += (tgt[2] - this.hand[2]) * Math.min(1, dt * speed);
        this._notifyHand();
      }

      // Record visual trail
      if (this.trail.length === 0 || dist3(this.trail[this.trail.length - 1], this.hand) > 0.012) {
        this.trail.push([...this.hand]);
        if (this.trail.length > 36) this.trail.shift();
      }
    }

    _startLoop() {
      const tick = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - this._lastTime) / 1000));
        this._lastTime = now;
        this._updateAutoHand(dt);
        if (this.cb.onFrame) this.cb.onFrame(dt, now);
        this.render();
        this._rafId = requestAnimationFrame(tick);
      };
      this._rafId = requestAnimationFrame(tick);
    }

    render() {
      const ctx = this.ctx;
      if (!ctx) return;
      if (this.canvas.width === 0) this._resize();

      ctx.save();
      ctx.scale(this.dpr, this.dpr);

      // Studio gradient background matching Godot dark room
      const grad = ctx.createLinearGradient(0, 0, 0, this.height);
      grad.addColorStop(0, "#1c2b3a");
      grad.addColorStop(1, "#111b26");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);

      const cam = this._getCameraBasis();

      // 1. Floor plane & 30/50/70cm distance rings
      this._drawFloorAndRings(ctx, cam);

      // 2. Seated Chest Origin Ring [0.00, 0.93, 0.00]
      this._drawOriginTorus(ctx, cam, [0.0, 0.93, 0.0]);

      // 3. Safe Seated Zone Wireframe Box
      this._drawZoneBox(ctx, cam);

      // 4. Depth-sorted 3D objects (Targets + ProgressRing + Hand Trail + Hand Effector)
      const drawList = [];
      const targets = this.state.targets || [];
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        const p = this._project(t, cam);
        if (!p) continue;
        const isActive = this.state.phase === "Active" && i === this.state.activeTargetIdx;
        // During active session, show active target prominently and subtle ghost of upcoming/done targets
        drawList.push({
          z: p.z,
          draw: () => this._drawTarget(ctx, p, i, isActive),
        });
      }

      // Trail
      if (this.state.phase === "Active" && this.trail.length > 1) {
        drawList.push({
          z: 0.9,
          draw: () => this._drawTrail(ctx, cam),
        });
      }

      // Hand / Controller Effector
      const hp = this._project(this.hand, cam);
      if (hp) {
        drawList.push({
          z: hp.z,
          draw: () => this._drawHandEffector(ctx, cam, hp),
        });
      }

      drawList.sort((a, b) => b.z - a.z);
      for (const item of drawList) item.draw();

      ctx.restore();
    }

    _drawFloorAndRings(ctx, cam) {
      const floorY = 0.0;
      // Subtle floor grid
      ctx.strokeStyle = "rgba(116, 165, 201, 0.10)";
      ctx.lineWidth = 1;
      for (let g = -1.2; g <= 1.21; g += 0.3) {
        this._drawSegment3D(ctx, cam, [g, floorY, 0.2], [g, floorY, -1.4]);
        this._drawSegment3D(ctx, cam, [-1.2, floorY, g - 0.5], [1.2, floorY, g - 0.5]);
      }
      // 30 / 50 / 70 cm rings on floor centered under chest origin (0, 0, 0)
      const radii = [0.30, 0.50, 0.70];
      for (const rad of radii) {
        ctx.strokeStyle = rad === 0.50 ? "rgba(77, 173, 224, 0.42)" : "rgba(77, 173, 224, 0.28)";
        ctx.lineWidth = rad === 0.50 ? 2 : 1.5;
        ctx.beginPath();
        let started = false;
        const steps = 48;
        for (let i = 0; i <= steps; i++) {
          const ang = (i / steps) * Math.PI * 2;
          const pt = [Math.cos(ang) * rad, floorY, Math.sin(ang) * rad];
          const p = this._project(pt, cam);
          if (!p) { started = false; continue; }
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
    }

    _drawOriginTorus(ctx, cam, origin) {
      ctx.strokeStyle = "#b5f3ff";
      ctx.lineWidth = 6;
      ctx.beginPath();
      let started = false;
      const rad = 0.065;
      for (let i = 0; i <= 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        const p = this._project([origin[0] + Math.cos(a) * rad, origin[1], origin[2] + Math.sin(a) * rad], cam);
        if (!p) { started = false; continue; }
        if (!started) { ctx.moveTo(p.x, p.y); started = true; }
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    _drawZoneBox(ctx, cam) {
      const zM = this.state.zoneM;
      const xShift = this.state.arm === "RIGHT" ? 0.08 : -0.08;
      const hx = Math.max(0.24, zM * 0.48);
      const x0 = xShift - hx, x1 = xShift + hx;
      const y0 = 0.76, y1 = 1.30;
      const z0 = -0.14, z1 = -Math.max(0.36, zM * 0.90);

      const verts = [
        [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
        [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1],
      ];
      const proj = verts.map((v) => this._project(v, cam));

      // Fill subtle translucent faces
      const faces = [
        [0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5],
      ];
      ctx.fillStyle = "rgba(88, 166, 209, 0.08)";
      for (const f of faces) {
        if (f.some((idx) => !proj[idx])) continue;
        ctx.beginPath();
        ctx.moveTo(proj[f[0]].x, proj[f[0]].y);
        for (let k = 1; k < f.length; k++) ctx.lineTo(proj[f[k]].x, proj[f[k]].y);
        ctx.closePath();
        ctx.fill();
      }

      const edges = [
        [0,1],[1,2],[2,3],[3,0],
        [4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7],
      ];
      ctx.strokeStyle = this.state.calibrated ? "rgba(130, 214, 232, 0.52)" : "rgba(176, 214, 234, 0.42)";
      ctx.lineWidth = 1.25;
      for (const [a, b] of edges) {
        if (!proj[a] || !proj[b]) continue;
        ctx.beginPath();
        ctx.moveTo(proj[a].x, proj[a].y);
        ctx.lineTo(proj[b].x, proj[b].y);
        ctx.stroke();
      }
    }

    _drawTarget(ctx, p, idx, isActive) {
      const rPx = Math.max(8, this.state.radiusM * p.scale);
      const inSession = this.state.phase === "Active" || this.state.phase === "Paused";

      if (inSession && !isActive) {
        // Non-active target in session shown very faint or skipped
        return;
      }

      if (isActive) {
        // Condition B ProgressRing (bright contracting emerald torus around golden target)
        if (this.state.condition === "B") {
          const prog = Math.max(0, Math.min(1, this.state.dwellProgress));
          const ringR = rPx * (1.58 - 0.35 * prog);
          ctx.beginPath();
          ctx.arc(p.x, p.y, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(28, 242, 157, 0.92)";
          ctx.lineWidth = Math.max(4, rPx * 0.14);
          ctx.stroke();

          if (prog > 0) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, ringR * 0.85, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 3;
            ctx.stroke();
          }
        }

        // Neutral gray halo ring (present in both A and B)
        ctx.beginPath();
        ctx.arc(p.x, p.y, rPx * 1.15, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(182, 194, 204, 0.72)";
        ctx.lineWidth = Math.max(3, rPx * 0.09);
        ctx.stroke();

        // Active golden 3D sphere
        const sg = ctx.createRadialGradient(p.x - rPx * 0.32, p.y - rPx * 0.32, rPx * 0.12, p.x, p.y, rPx);
        sg.addColorStop(0, "#fff89a");
        sg.addColorStop(0.55, "#f2db38");
        sg.addColorStop(1, "#a68d14");
        ctx.beginPath();
        ctx.arc(p.x, p.y, rPx, 0, Math.PI * 2);
        ctx.fillStyle = sg;
        ctx.fill();
      } else {
        // Preview spheres (Amber before approval, Emerald after Ceteris Paribus approval)
        const sg = ctx.createRadialGradient(p.x - rPx * 0.3, p.y - rPx * 0.3, rPx * 0.1, p.x, p.y, rPx);
        if (this.state.calibrated) {
          sg.addColorStop(0, "rgba(104, 232, 178, 0.72)");
          sg.addColorStop(1, "rgba(27, 130, 96, 0.42)");
        } else {
          sg.addColorStop(0, "rgba(220, 206, 108, 0.68)");
          sg.addColorStop(1, "rgba(128, 120, 56, 0.36)");
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, rPx, 0, Math.PI * 2);
        ctx.fillStyle = sg;
        ctx.fill();
      }
    }

    _drawTrail(ctx, cam) {
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < this.trail.length; i++) {
        const p = this._project(this.trail[i], cam);
        if (!p) { started = false; continue; }
        if (!started) { ctx.moveTo(p.x, p.y); started = true; }
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = "rgba(45, 240, 248, 0.42)";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    _drawHandEffector(ctx, cam, hp) {
      // Forearm capsule behind hand effector
      const wrist = [
        this.hand[0] + (this.state.arm === "RIGHT" ? 0.06 : -0.06),
        this.hand[1] - 0.05,
        this.hand[2] + 0.14,
      ];
      const wp = this._project(wrist, cam);
      if (wp) {
        ctx.beginPath();
        ctx.moveTo(wp.x, wp.y);
        ctx.lineTo(hp.x, hp.y);
        ctx.strokeStyle = "rgba(102, 132, 168, 0.65)";
        ctx.lineWidth = Math.max(8, 0.022 * hp.scale);
        ctx.lineCap = "round";
        ctx.stroke();
      }

      const rPx = Math.max(7, 0.032 * hp.scale);
      const hg = ctx.createRadialGradient(hp.x - rPx * 0.3, hp.y - rPx * 0.3, rPx * 0.1, hp.x, hp.y, rPx);
      if (this.state.trackingLost) {
        hg.addColorStop(0, "#ffb4a8");
        hg.addColorStop(1, "#a6342f");
      } else {
        hg.addColorStop(0, "#a8ffff");
        hg.addColorStop(0.5, "#2de8f2");
        hg.addColorStop(1, "#0f7885");
      }
      ctx.beginPath();
      ctx.arc(hp.x, hp.y, rPx, 0, Math.PI * 2);
      ctx.fillStyle = hg;
      ctx.fill();
    }

    _drawSegment3D(ctx, cam, a, b) {
      const pa = this._project(a, cam);
      const pb = this._project(b, cam);
      if (!pa || !pb) return;
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.stroke();
    }

    exportPng() {
      return this.canvas.toDataURL("image/png");
    }

    // ---------- Optional Native WebXR (Meta Quest 3 Browser) ----------
    async checkWebXRSupport() {
      if (typeof navigator === "undefined" || !navigator.xr) {
        this.xrSupported = false;
        return false;
      }
      try {
        this.xrSupported = await navigator.xr.isSessionSupported("immersive-vr");
      } catch (_) {
        this.xrSupported = false;
      }
      return this.xrSupported;
    }

    async toggleWebXR(onStatus) {
      if (this.xrSession) {
        await this.xrSession.end();
        this.xrSession = null;
        if (onStatus) onStatus("ended");
        return;
      }
      if (!navigator.xr) {
        if (onStatus) onStatus("unsupported");
        return;
      }
      try {
        const session = await navigator.xr.requestSession("immersive-vr", {
          optionalFeatures: ["local-floor", "hand-tracking"],
        });
        this.xrSession = session;
        const glCanvas = document.createElement("canvas");
        const gl = glCanvas.getContext("webgl2", { xrCompatible: true }) || glCanvas.getContext("webgl", { xrCompatible: true });
        await session.updateRenderState({ baseLayer: new XRWebGLLayer(session, gl) });
        const refSpace = await session.requestReferenceSpace("local");

        session.addEventListener("end", () => {
          this.xrSession = null;
          if (this.cb.onXRFocusLost) this.cb.onXRFocusLost();
          if (onStatus) onStatus("ended");
        });

        const xrFrame = (_t, frame) => {
          if (!this.xrSession) return;
          const pose = frame.getViewerPose(refSpace);
          if (pose && gl) {
            const layer = session.renderState.baseLayer;
            gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
            gl.clearColor(0.08, 0.13, 0.18, 1.0);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
          }
          // Read active hand / controller pose from WebXR inputSources
          for (const src of session.inputSources) {
            const wantHand = this.state.arm === "RIGHT" ? "right" : "left";
            if (src.handedness === wantHand && src.gripSpace) {
              const gPose = frame.getPose(src.gripSpace, refSpace);
              if (gPose) {
                const p = gPose.transform.position;
                this.hand = [p.x, p.y + 0.93, p.z];
                this._notifyHand();
              }
            }
          }
          session.requestAnimationFrame(xrFrame);
        };
        session.requestAnimationFrame(xrFrame);
        if (onStatus) onStatus("active");
      } catch (err) {
        if (onStatus) onStatus("error", err && err.message ? err.message : String(err));
      }
    }
  }

  function sub3(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross3(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0],
    ];
  }
  function norm3(v) {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  }
  function dist3(a, b) {
    return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  }

  root.IPRStudio3D = IPRStudio3D;
})(typeof globalThis !== "undefined" ? globalThis : this);
