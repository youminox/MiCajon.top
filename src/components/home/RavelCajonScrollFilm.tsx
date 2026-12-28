"use client";

import { useEffect, useRef } from "react";

/**
 * Exact 361-frame sky hex palette from the Ravel rebuild specification
 * (6 hex digits per frame, frame 0..360) for seamless uncropped mobile sky continuity.
 */
const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

const OVERLAY_TIMINGS: [number, number, number, number][] = [
  [-1, -0.5, 0.3, 0.55],
  [1.4, 1.65, 2.05, 2.25],
  [2.85, 3.1, 3.55, 3.75],
  [4.2, 4.32, 4.55, 4.68],
  [5.15, 5.5, 9, 10],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

/**
 * Renders a 16:9 frame (1600x900 virtual coordinates) of the MiCajon.top acoustic percussion film:
 * Act 0 (0-3.5s): Warm Baltic-birch hills & crimson rhythmic pulse ball trailing a resonant red cord
 * Act 1 (3.5-6.2s): Deep cobalt flamenco wave (#0a2a9c) of vibrating V-strings & snare coils ("Flamenco.")
 * Act 2 (6.2-9.2s): Warm ochre & toasted cedar dunes (#7a4a00) with dry Afro-Peruvian bass rings ("Peruano.")
 * Act 3 (9.2-12.2s): Rapid pull-back revealing Baltic birch frontplate grain, corner screws & soundhole ("Escucha.")
 * Act 4 (12.2-15.0s): Editorial reveal: the landscape forms the frontplate of a handcrafted cajon between percussionists ("Un solo compás.")
 */
function renderCajonSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const pCobalt = seg(t, 3.0, 4.9);
  const pOchre = seg(t, 5.7, 7.2);
  const pPullback = seg(t, 8.6, 11.4);
  const pReveal = seg(t, 11.4, 14.3);

  // Subtle acoustic sound-ring horizon glow
  const glow = ctx.createRadialGradient(W * 0.54, H * 0.42, 40, W * 0.54, H * 0.42, 760);
  glow.addColorStop(0, "rgba(255, 248, 242, 0.42)");
  glow.addColorStop(1, "rgba(224, 212, 206, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  // Camera pullback transform for Acts 3 & 4
  const worldScale = 1 - pPullback * 0.42 - pReveal * 0.24;
  const worldCenterX = W * 0.5;
  const worldCenterY = H * (0.5 + pReveal * 0.08);

  if (pReveal > 0.02) {
    // Draw warm studio backdrop + flanking musicians + handcrafted cajon cabinet frame
    ctx.save();
    ctx.globalAlpha = easeOutCubic(pReveal);

    // Warm studio floor shadow
    const floorY = H * 0.86;
    const floorGrad = ctx.createLinearGradient(0, floorY - 60, 0, H);
    floorGrad.addColorStop(0, "rgba(16, 13, 12, 0)");
    floorGrad.addColorStop(1, "rgba(16, 13, 12, 0.14)");
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, floorY - 60, W, H - (floorY - 60));

    // Three joyful minimalist percussionists in warm editorial palette (cobalt left, cream center, ochre right)
    const drawMusician = (cx: number, cy: number, tunicColor: string, scale: number, tilt: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.rotate(tilt);

      // Shoulders / torso
      ctx.fillStyle = tunicColor;
      ctx.beginPath();
      ctx.roundRect(-78, 30, 156, 220, 46);
      ctx.fill();

      // Head
      ctx.fillStyle = "#c79476";
      ctx.beginPath();
      ctx.arc(0, -34, 46, 0, Math.PI * 2);
      ctx.fill();

      // Hair crown
      ctx.fillStyle = "#1d1715";
      ctx.beginPath();
      ctx.arc(0, -44, 46, Math.PI * 1.02, Math.PI * 1.98);
      ctx.fill();

      // Smile
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, -24, 15, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      // Clapping / drumming hands
      ctx.fillStyle = "#c79476";
      ctx.beginPath();
      ctx.arc(-62, 138, 18, 0, Math.PI * 2);
      ctx.arc(62, 138, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const spread = 1 + (1 - pReveal) * 0.4;
    drawMusician(W * 0.28 * spread, H * 0.47, "#0a2a9c", 1.04, -0.04);
    drawMusician(W * 0.72 / spread + W * 0.14 * (1 - 1 / spread), H * 0.47, "#9c6216", 1.04, 0.04);
    drawMusician(W * 0.5, H * 0.34, "#dfd1c5", 1.08, 0);

    // Handcrafted Cajon outer wooden cabinet framing the landscape frontplate
    const boxW = 360;
    const boxH = 510;
    const boxX = W * 0.5 - boxW / 2;
    const boxY = H * 0.41;

    // Ground cast shadow
    ctx.fillStyle = "rgba(16, 13, 12, 0.24)";
    ctx.beginPath();
    ctx.ellipse(W * 0.5, boxY + boxH + 14, boxW * 0.62, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dark birch side shell
    ctx.fillStyle = "#261b16";
    ctx.beginPath();
    ctx.roundRect(boxX - 18, boxY - 12, boxW + 36, boxH + 24, 18);
    ctx.fill();

    // Rubber feet
    ctx.fillStyle = "#100d0c";
    ctx.fillRect(boxX + 12, boxY + boxH + 8, 36, 12);
    ctx.fillRect(boxX + boxW - 48, boxY + boxH + 8, 36, 12);

    ctx.restore();
  }

  // Clip the acoustic landscape inside the cajon frontplate as pReveal approaches 1
  if (pReveal > 0.08) {
    const tClip = easeOutCubic(pReveal);
    const boxW = W - (W - 360) * tClip;
    const boxH = H - (H - 510) * tClip;
    const boxX = (W - boxW) * 0.5;
    const boxY = (H - boxH) * (0.5 + 0.14 * tClip);
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 12 * tClip);
    ctx.clip();
  }

  ctx.translate(worldCenterX, worldCenterY);
  ctx.scale(worldScale, worldScale);
  ctx.translate(-W * 0.5, -H * 0.5);

  // Horizontal camera pan across the 3 worlds: Birch Cream -> Cobalt Flamenco -> Ochre Peruvian
  const panShift = -pCobalt * 520 - pOchre * 520 + pPullback * 480;

  // --- WORLD 1: Cream Baltic Birch Woodgrain Hills ---
  ctx.save();
  ctx.translate(panShift, 0);

  // Back birch hill
  ctx.fillStyle = "#d9c6b6";
  ctx.beginPath();
  ctx.moveTo(-400, H);
  ctx.bezierCurveTo(80, H * 0.34, 580, H * 0.3, 1080, H * 0.52);
  ctx.bezierCurveTo(1480, H * 0.68, 1780, H * 0.42, 2200, H);
  ctx.closePath();
  ctx.fill();

  // Birch woodgrain striations
  ctx.strokeStyle = "rgba(122, 74, 0, 0.14)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const yOff = H * 0.42 + i * 32;
    ctx.beginPath();
    ctx.moveTo(-320, yOff);
    ctx.bezierCurveTo(220, yOff - 55, 760, yOff + 48, 1520, yOff - 22);
    ctx.stroke();
  }

  // Front cream plywood hill
  ctx.fillStyle = "#ece0d8";
  ctx.beginPath();
  ctx.moveTo(-350, H);
  ctx.bezierCurveTo(180, H * 0.52, 620, H * 0.5, 1180, H * 0.72);
  ctx.lineTo(1180, H + 100);
  ctx.closePath();
  ctx.fill();

  // --- WORLD 2: Deep Cobalt Flamenco Snare & String Wave (#0a2a9c) ---
  const waveBaseX = 760;
  ctx.fillStyle = "#0a2a9c";
  ctx.beginPath();
  ctx.moveTo(waveBaseX - 180, H + 80);
  ctx.bezierCurveTo(
    waveBaseX + 120,
    H * 0.25,
    waveBaseX + 540,
    H * 0.2,
    waveBaseX + 920,
    H * 0.48
  );
  ctx.bezierCurveTo(
    waveBaseX + 1140,
    H * 0.64,
    waveBaseX + 1320,
    H * 0.34,
    waveBaseX + 1580,
    H + 80
  );
  ctx.closePath();
  ctx.fill();

  // Vibrating metallic flamenco V-strings and spiral snare coils across the cobalt wave
  ctx.strokeStyle = "rgba(236, 224, 216, 0.38)";
  ctx.lineWidth = 2.5;
  for (let sIdx = 0; sIdx < 9; sIdx++) {
    const sy = H * 0.38 + sIdx * 46;
    ctx.beginPath();
    for (let x = waveBaseX - 60; x <= waveBaseX + 1260; x += 40) {
      const vib = Math.sin(x * 0.025 + t * 5 + sIdx) * (9 + sIdx * 0.8);
      if (x === waveBaseX - 60) ctx.moveTo(x, sy + vib);
      else ctx.lineTo(x, sy + vib);
    }
    ctx.stroke();
  }

  // --- WORLD 3: Warm Ochre & Toasted Cedar Afro-Peruvian Dunes (#7a4a00 / #c98a2c) ---
  const duneBaseX = 1480;
  const duneGrad = ctx.createLinearGradient(duneBaseX, H * 0.24, duneBaseX + 900, H);
  duneGrad.addColorStop(0, "#d99d3b");
  duneGrad.addColorStop(0.55, "#a66614");
  duneGrad.addColorStop(1, "#7a4a00");
  ctx.fillStyle = duneGrad;
  ctx.beginPath();
  ctx.moveTo(duneBaseX - 240, H + 80);
  ctx.bezierCurveTo(
    duneBaseX + 160,
    H * 0.22,
    duneBaseX + 640,
    H * 0.28,
    duneBaseX + 1040,
    H * 0.56
  );
  ctx.lineTo(duneBaseX + 1300, H + 100);
  ctx.closePath();
  ctx.fill();

  // Acoustic Helmholtz bass rings in the ochre dunes
  ctx.strokeStyle = "rgba(255, 244, 224, 0.28)";
  ctx.lineWidth = 4;
  for (let r = 1; r <= 5; r++) {
    ctx.beginPath();
    ctx.arc(duneBaseX + 460, H * 0.58, 52 * r + Math.sin(t * 2.4 + r) * 8, 0, Math.PI * 2);
    ctx.stroke();
  }

  // --- CONTINUOUS CRIMSON ACOUSTIC CORD & RHYTHM SPHERE ---
  const ballProgress = clamp(t / 13.8, 0, 1);
  const bx = 560 + ballProgress * 1580 - pPullback * 620;
  const by =
    H * 0.56 -
    Math.sin(ballProgress * Math.PI * 3.1) * 145 +
    pReveal * 75;

  // Trailing crimson resonance thread
  ctx.strokeStyle = "#c8101a";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(140, H * 0.72);
  ctx.bezierCurveTo(
    420,
    H * 0.66,
    bx - 260,
    by + 120,
    bx,
    by
  );
  ctx.stroke();

  // Crimson acoustic percussion sphere (wound cord rosette)
  const radius = 56 * (1 - pPullback * 0.35);
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(t * 1.9);
  ctx.fillStyle = "#c8101a";
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#7d070d";
  ctx.lineWidth = 3.2;
  for (let a = 0; a < 5; a++) {
    ctx.beginPath();
    ctx.arc(
      Math.cos((a * Math.PI) / 2.5) * radius * 0.28,
      Math.sin((a * Math.PI) / 2.5) * radius * 0.28,
      radius * 0.68,
      0.2,
      Math.PI * 1.15
    );
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore(); // end panShift
  ctx.restore(); // end clip / worldScale

  // Frontplate brass screws & soundport detail during Act 3 & Act 4 reveal
  if (pPullback > 0.25) {
    const screwAlpha = clamp((pPullback - 0.25) / 0.6, 0, 1);
    ctx.save();
    ctx.globalAlpha = screwAlpha;

    if (pReveal > 0.15) {
      const boxW = 360;
      const boxH = 510;
      const boxX = W * 0.5 - boxW / 2;
      const boxY = H * 0.41;

      // Subtle wooden frontplate border
      ctx.strokeStyle = "rgba(16, 13, 12, 0.45)";
      ctx.lineWidth = 4;
      ctx.strokeRect(boxX + 4, boxY + 4, boxW - 8, boxH - 8);

      // Corner clap-corner tuning screws
      const screws = [
        [boxX + 20, boxY + 20],
        [boxX + boxW - 20, boxY + 20],
        [boxX + 20, boxY + boxH - 20],
        [boxX + boxW - 20, boxY + boxH - 20],
        [boxX + boxW / 2, boxY + 20],
      ];
      for (const [sx, sy] of screws) {
        ctx.fillStyle = "#d9c29c";
        ctx.beginPath();
        ctx.arc(sx, sy, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#100d0c";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sx - 3, sy);
        ctx.lineTo(sx + 3, sy);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

export default function RavelCajonScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const discRef = useRef<HTMLDivElement | null>(null);
  const sayRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vCtx = virtualCanvas.getContext("2d");
    if (!vCtx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stageHeight = window.innerHeight || 800;
    let cssW = window.innerWidth || 1200;
    let cssH = stageHeight;
    let dpr = 1;
    let isMobile = false;

    let s = 0;
    let lastRenderedS = -1;
    let lastTime = performance.now();
    let rafId = 0;

    function layout() {
      if (!canvas) return;
      stageHeight = Math.max(1, window.innerHeight);
      cssW = Math.max(1, window.innerWidth);
      cssH = stageHeight;
      isMobile = cssW <= 760 || (cssH > cssW && cssW <= 900);
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 2 : 1.5);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      lastRenderedS = -1;
    }

    function updateOverlays(curS: number) {
      for (let idx = 0; idx < OVERLAY_TIMINGS.length; idx++) {
        const el = sayRefs.current[idx];
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = OVERLAY_TIMINGS[idx];
        const visible = curS >= inFrom && curS <= outTo;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, n) => {
          const gap = (inTo - inFrom) * 0.18 * n;
          const a = reducedMotion ? 1 : easeOutCubic(seg(curS, inFrom + gap, inTo + gap));
          const b = reducedMotion ? 0 : seg(curS, outFrom, outTo);
          const yPct = (1 - a - b * b) * 112;
          span.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
        });

        const fades = el.querySelectorAll<HTMLElement>("[data-fade]");
        fades.forEach((node) => {
          const a = reducedMotion ? 1 : easeOutCubic(seg(curS, inFrom, inTo));
          const b = reducedMotion ? 0 : seg(curS, outFrom, outTo);
          node.style.opacity = `${(a * (1 - b)).toFixed(3)}`;
        });
      }
    }

    function updateRail(curS: number) {
      const rail = railRef.current;
      const disc = discRef.current;
      if (!rail || !disc) return;
      const p = clamp(curS / 6, 0, 1);
      const railH = Math.max(1, rail.clientHeight - 22);
      disc.style.transform = `translate3d(0, ${(p * railH).toFixed(1)}px, 0) rotate(${(p * 900).toFixed(1)}deg)`;
      rail.style.opacity = curS > 6.3 ? "0" : "1";
    }

    function drawFrame(curS: number) {
      if (!ctx || !vCtx) return;

      let filmT = evalFilmTime(clamp(curS, 0, 6));
      if (reducedMotion) {
        if (curS < 0.9) filmT = 0;
        else if (curS < 2.5) filmT = 5.04;
        else if (curS < 4.0) filmT = 7.62;
        else if (curS < 5.0) filmT = 11.0;
        else filmT = 15.0;
      }

      renderCajonSceneToVirtual(vCtx, filmT);

      const cw = canvas!.width;
      const ch = canvas!.height;
      const frameIdx = clamp(Math.round(filmT * 24), 0, 360);
      const sky = getSkyColor(frameIdx);

      ctx.clearRect(0, 0, cw, ch);

      if (isMobile) {
        // Uncropped bottom-aligned mobile rendering with seamless sky color & top 13% gradient
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cw, ch);

        const zoom = evalZoom(filmT);
        const pan = evalPan(filmT);
        const drawW = cw / zoom;
        const drawH = (drawW * 9) / 16;
        const drawX = clamp(cw / 2 - pan * drawW, cw - drawW, 0);
        const drawY = ch - drawH;

        ctx.drawImage(virtualCanvas, 0, 0, 1600, 900, drawX, drawY, drawW, drawH);

        const gradH = drawH * 0.13;
        const grad = ctx.createLinearGradient(0, drawY, 0, drawY + gradH);
        grad.addColorStop(0, sky);
        grad.addColorStop(1, "rgba(228, 217, 212, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, drawY - 2, cw, gradH + 4);
      } else {
        // Cover-fitted centred desktop rendering
        const scale = Math.max(cw / 1600, ch / 900);
        const dw = 1600 * scale;
        const dh = 900 * scale;
        const dx = (cw - dw) * 0.5;
        const dy = (ch - dh) * 0.5;
        ctx.drawImage(virtualCanvas, 0, 0, 1600, 900, dx, dy, dw, dh);
      }
    }

    function tick(now: number) {
      const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const goal = window.scrollY / stageHeight;
      if (reducedMotion) {
        s = goal;
      } else {
        const diff = goal - s;
        if (Math.abs(diff) < 0.0003) s = goal;
        else s += diff * (1 - Math.exp(-dt / 0.1));
      }

      if (Math.abs(s - lastRenderedS) > 0.0001 || lastRenderedS < 0) {
        if (s <= 7.1 || lastRenderedS < 0) {
          drawFrame(s);
        }
        updateOverlays(s);
        updateRail(s);
        window.dispatchEvent(new CustomEvent("micajon-film-scroll", { detail: { s } }));
        lastRenderedS = s;
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    s = window.scrollY / stageHeight;
    drawFrame(s);
    updateOverlays(s);
    updateRail(s);

    rafId = requestAnimationFrame(tick);
    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Progress Rail with Rotating Acoustic Rosette Sphere */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={discRef} className="ravel-rail-disc">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path d="M5 9.5 C8.5 6.5, 15.5 6.5, 19 9.5" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M4.5 13 C9 10, 15 10, 19.5 13" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M6.5 16.5 C10 14, 14 14, 17.5 16.5" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M9 4.5 C6.5 9, 6.5 15, 9 19.5" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M15 4.5 C17.5 9, 17.5 15, 15 19.5" stroke="#7d070d" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      {/* Pinned 700svh Scroll-Scrubbed Percussion Film */}
      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Un pulso carmesí recorre colinas de abedul báltico, ondas azul cobalto de cuerdas flamencas y dunas afroperuanas ocre que revelan la tapa frontal de un cajón en manos de percusionistas"
          />

          {/* Overlay s0 */}
          <div
            id="s0"
            ref={(el) => {
              sayRefs.current[0] = el;
            }}
            className="ravel-say"
          >
            <div
              className="ravel-say-s0 absolute"
              style={{ left: "var(--pad)", top: "14%" }}
            >
              <h1
                className="ravel-h"
                style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
              >
                <span className="ln">
                  <span>Todo nace de</span>
                </span>
                <span className="ln">
                  <span>un golpe.</span>
                </span>
              </h1>
              <p className="sub" style={{ marginTop: "0.9em" }}>
                <span className="ln">
                  <span>Cajones peruanos, flamencos y percusión viva.</span>
                </span>
              </p>
            </div>
          </div>

          {/* Overlay s1 */}
          <div
            id="s1"
            ref={(el) => {
              sayRefs.current[1] = el;
            }}
            className="ravel-say"
          >
            <div
              className="ravel-say-s1 absolute"
              style={{ left: "45%", top: "34%" }}
            >
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Flamenco.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Chasquido vivo y bordón afinado.</span>
                </span>
              </p>
              <div data-fade>
                <a href="#flamenco-showcase" className="more">
                  Ver el duende
                </a>
              </div>
            </div>
          </div>

          {/* Overlay s2 */}
          <div
            id="s2"
            ref={(el) => {
              sayRefs.current[2] = el;
            }}
            className="ravel-say"
          >
            <div
              className="ravel-say-s2 absolute"
              style={{ left: "var(--pad)", top: "13%" }}
            >
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Peruano.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Madera pura y grave profundo.</span>
                </span>
              </p>
            </div>
          </div>

          {/* Overlay s3 */}
          <div
            id="s3"
            ref={(el) => {
              sayRefs.current[3] = el;
            }}
            className="ravel-say"
          >
            <p
              className="ravel-say-s3 ravel-h absolute text-white drop-shadow-md"
              style={{
                left: "62%",
                top: "60%",
                fontSize: "clamp(34px, 4.6vw, 84px)",
              }}
            >
              <span className="ln">
                <span>Escucha.</span>
              </span>
            </p>
          </div>

          {/* Overlay s4 */}
          <div
            id="s4"
            ref={(el) => {
              sayRefs.current[4] = el;
            }}
            className="ravel-say"
          >
            <h2
              className="ravel-say-s4-h2 ravel-h absolute flex items-center justify-between"
              style={{
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Un solo</span>
              </span>
              <span className="ln">
                <span>compás.</span>
              </span>
            </h2>

            <p
              className="ravel-say-s4-sub sub absolute"
              style={{ left: "var(--pad)", bottom: "36px", maxWidth: "14em" }}
            >
              <span className="ln">
                <span>Del festejo limeño al tablao</span>
              </span>
              <span className="ln">
                <span>y al escenario acústico.</span>
              </span>
            </p>

            <div
              data-fade
              className="ravel-say-s4-btn absolute"
              style={{ right: "calc(var(--pad) + 36px)", bottom: "32px" }}
            >
              <a href="#recomendador" className="btn">
                Elegir mi cajón
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
