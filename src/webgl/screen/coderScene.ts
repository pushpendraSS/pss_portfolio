import * as THREE from "three";
import { getTheme, ThemeMode } from "../../theme";

export type CoderSceneHandle = {
  group: THREE.Group;
  tick: (deltaTime: number, elapsedTime: number) => void;
  triggerKeystroke: () => void;
  setTheme: (theme: ThemeMode) => void;
  dispose: () => void;
};

type AmbientParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  phase: number;
  color: [number, number, number];
};

type SparkParticle = {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: [number, number, number];
};

type OrbitalParticle = {
  angle: number;
  speed: number;
  rx: number;
  ry: number;
  tilt: number;
  size: number;
  phase: number;
  color: [number, number, number];
};

type FloatingGlyph = {
  text: string;
  x: number;
  y: number;
  vy: number;
  phase: number;
  alpha: number;
  color: string;
};

const VERTEX_SHADER = `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vAlpha = aAlpha;
    vColor = aColor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize;
  }
`;

const FRAGMENT_SHADER = `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    // Bright core + soft phosphor halo
    float halo = smoothstep(0.5, 0.05, dist);
    float core = smoothstep(0.24, 0.0, dist);
    float intensity = halo * 0.7 + core * 0.55;
    gl_FragColor = vec4(vColor, intensity * vAlpha);
  }
`;

const DARK_PARTICLE_PALETTE: [number, number, number][] = [
  [0.2, 1.0, 0.42],   // phosphor green
  [0.55, 1.0, 0.7],   // bright mint
  [0.0, 0.9, 1.0],    // telemetry cyan
  [0.14, 0.82, 0.38], // deep emerald
];

const LIGHT_PARTICLE_PALETTE: [number, number, number][] = [
  [0.04, 0.48, 0.24], // deep emerald
  [0.0, 0.47, 0.6],   // crisp teal
  [0.08, 0.62, 0.34], // bright forest green
  [0.07, 0.36, 0.22], // slate emerald
];

const CODE_TOKENS = ["</>", "{ }", "01", "=>", "λ", "API", "10", "::"];

/**
 * Renders an animated retro-phosphor coder at a supercomputer workstation
 * with multi-layered WebGL particle effects directly inside the CRT scene.
 */
export default function CoderScene(parentGroup: THREE.Group): CoderSceneHandle {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const group = new THREE.Group();
  // Position in the right-hand showcase area beside the welcome title
  const CENTER_X = 1.185;
  const CENTER_Y = -0.295;
  const PLANE_W = 0.56;
  const PLANE_H = 0.64;

  group.position.set(CENTER_X, CENTER_Y, 0);
  parentGroup.add(group);

  // ---------------------------------------------------------------------------
  // 1. ANIMATED CODER WORKSTATION CANVAS TEXTURE
  // ---------------------------------------------------------------------------
  const CANVAS_W = 384;
  const CANVAS_H = 448;
  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext("2d");

  const coderTexture = new THREE.CanvasTexture(canvas);
  coderTexture.minFilter = THREE.LinearFilter;
  coderTexture.magFilter = THREE.LinearFilter;

  const coderPlane = new THREE.Mesh(
    new THREE.PlaneBufferGeometry(PLANE_W, PLANE_H),
    new THREE.MeshBasicMaterial({
      map: coderTexture,
      transparent: true,
      depthWrite: false,
    })
  );
  coderPlane.position.set(0, 0, -0.02);
  group.add(coderPlane);

  // Pre-seed deterministic code lines for floating holographic monitors
  const leftCodeLines = Array.from({ length: 14 }, (_, i) => ({
    indent: (i % 3) * 10,
    segments: [
      { w: 18 + ((i * 13) % 26), cyan: i % 4 === 0 },
      { w: 12 + ((i * 7) % 22), cyan: i % 5 === 2 },
    ],
  }));

  const rightCodeLines = Array.from({ length: 12 }, (_, i) => ({
    indent: ((i + 1) % 3) * 8,
    segments: [
      { w: 14 + ((i * 17) % 24), cyan: i % 3 === 1 },
      { w: 16 + ((i * 11) % 20), cyan: false },
    ],
  }));

  const floatingGlyphs: FloatingGlyph[] = Array.from({ length: 7 }, (_, i) => ({
    text: CODE_TOKENS[i % CODE_TOKENS.length],
    x: 42 + ((i * 53) % (CANVAS_W - 84)),
    y: 75 + ((i * 49) % 225),
    vy: 14 + (i % 4) * 5,
    phase: i * 1.15,
    alpha: 0.65,
    color: i % 3 === 0 ? "#00e5ff" : "#33ff66",
  }));

  let currentTheme: ThemeMode = getTheme();
  let lastElapsedTime = 0;
  let typingEnergy = 0;
  let canvasAccumulator = 0;

  function activePalette() {
    return currentTheme === "light"
      ? LIGHT_PARTICLE_PALETTE
      : DARK_PARTICLE_PALETTE;
  }

  function drawRoundedRect(
    c: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function renderCoderCanvas(t: number, dt: number) {
    if (!ctx) return;
    const c = ctx;
    c.clearRect(0, 0, CANVAS_W, CANVAS_H);

    const isLight = currentTheme === "light";
    const cx = CANVAS_W * 0.5;
    const motionScale = prefersReducedMotion ? 0 : 1;
    const speedBoost = 1 + typingEnergy * 1.4;
    const bob = Math.sin(t * 2.5) * 3.0 * motionScale;
    const headTilt = Math.sin(t * 1.4) * 0.035 * motionScale;

    // Theme-aware palette for crisp dark phosphor vs clean white terminal
    const pPrimary = isLight ? "#0b7a3e" : "#33ff66";
    const pBright = isLight ? "#095c2f" : "#66ff99";
    const pMint = isLight ? "#0d8c4a" : "#8cffb0";
    const pCyan = isLight ? "#007799" : "#00e5ff";
    const pPanelFill = isLight ? "rgba(235, 246, 240, 0.94)" : "rgba(4, 20, 12, 0.78)";
    const pFigureFill = isLight ? "#e6f2eb" : "#081c11";
    const pHoodFill = isLight ? "#ddece3" : "#06180e";
    const pFaceFill = isLight ? "#cfe4d8" : "#0b2416";
    const pLaptopFill = isLight ? "#f4faf6" : "#071a10";
    const pKbFill = isLight ? "#dcebe2" : "#0d2e1c";

    // 1) Soft radial phosphor aura behind the coder
    const aura = c.createRadialGradient(cx, 225, 16, cx, 225, 175);
    aura.addColorStop(
      0,
      isLight
        ? `rgba(11, 122, 62, ${(0.12 + typingEnergy * 0.06).toFixed(3)})`
        : `rgba(40, 235, 110, ${(0.18 + typingEnergy * 0.08).toFixed(3)})`
    );
    aura.addColorStop(
      0.55,
      isLight ? "rgba(0, 119, 153, 0.05)" : "rgba(0, 210, 240, 0.06)"
    );
    aura.addColorStop(1, "rgba(0, 0, 0, 0)");
    c.fillStyle = aura;
    c.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // 2) Subtle HUD corner brackets & status header
    c.save();
    c.strokeStyle = isLight
      ? "rgba(11, 122, 62, 0.55)"
      : "rgba(51, 255, 102, 0.45)";
    c.lineWidth = 2;
    const pad = 12;
    const brk = 18;
    // Top-left
    c.beginPath();
    c.moveTo(pad, pad + brk);
    c.lineTo(pad, pad);
    c.lineTo(pad + brk, pad);
    // Top-right
    c.moveTo(CANVAS_W - pad - brk, pad);
    c.lineTo(CANVAS_W - pad, pad);
    c.lineTo(CANVAS_W - pad, pad + brk);
    // Bottom-left
    c.moveTo(pad, CANVAS_H - pad - brk);
    c.lineTo(pad, CANVAS_H - pad);
    c.lineTo(pad + brk, CANVAS_H - pad);
    // Bottom-right
    c.moveTo(CANVAS_W - pad - brk, CANVAS_H - pad);
    c.lineTo(CANVAS_W - pad, CANVAS_H - pad);
    c.lineTo(CANVAS_W - pad, CANVAS_H - pad - brk);
    c.stroke();

    // Live status pill at top
    const ledBlink = 0.55 + 0.45 * Math.sin(t * 5.0 * motionScale);
    c.fillStyle = isLight
      ? `rgba(11, 122, 62, ${ledBlink.toFixed(2)})`
      : `rgba(51, 255, 102, ${ledBlink.toFixed(2)})`;
    c.beginPath();
    c.arc(30, 27, 4, 0, Math.PI * 2);
    c.fill();

    c.font = '600 11px "Share Tech Mono", monospace';
    c.fillStyle = isLight
      ? "rgba(11, 92, 48, 0.9)"
      : "rgba(130, 255, 175, 0.8)";
    c.fillText("DEV_NODE // CODING", 42, 31);
    c.fillStyle = isLight
      ? "rgba(0, 119, 153, 0.9)"
      : "rgba(0, 229, 255, 0.72)";
    c.textAlign = "right";
    c.fillText(typingEnergy > 0.25 ? "BURST" : "SYNC", CANVAS_W - 22, 31);
    c.textAlign = "left";
    c.restore();

    // 3) Rotating holographic tech ring behind the coder
    c.save();
    c.translate(cx, 198 + bob * 0.4);
    c.rotate(t * 0.22 * motionScale);
    c.strokeStyle = isLight
      ? "rgba(11, 122, 62, 0.28)"
      : "rgba(51, 255, 102, 0.22)";
    c.lineWidth = 1.5;
    c.setLineDash([12, 9]);
    c.beginPath();
    c.arc(0, 0, 104, 0, Math.PI * 2);
    c.stroke();

    c.rotate(-t * 0.48 * motionScale);
    c.strokeStyle = isLight
      ? "rgba(0, 119, 153, 0.28)"
      : "rgba(0, 229, 255, 0.24)";
    c.setLineDash([5, 11]);
    c.beginPath();
    c.arc(0, 0, 84, 0, Math.PI * 2);
    c.stroke();
    c.restore();

    // 4) Floating holographic code panels (left & right of the coder)
    const scrollPx = (t * 20 * speedBoost * motionScale) % 140;

    // Left floating terminal window
    c.save();
    drawRoundedRect(c, 16, 68, 104, 96, 6);
    c.fillStyle = pPanelFill;
    c.fill();
    c.strokeStyle = isLight
      ? "rgba(11, 122, 62, 0.72)"
      : "rgba(51, 255, 102, 0.65)";
    c.lineWidth = 1.5;
    c.stroke();

    // Panel top chrome
    c.fillStyle = isLight
      ? "rgba(11, 122, 62, 0.14)"
      : "rgba(51, 255, 102, 0.22)";
    c.fillRect(17, 69, 102, 14);
    c.fillStyle = pPrimary;
    c.fillRect(23, 74, 4, 4);
    c.fillStyle = pCyan;
    c.fillRect(31, 74, 4, 4);

    c.save();
    c.beginPath();
    c.rect(20, 86, 96, 74);
    c.clip();
    for (let i = 0; i < leftCodeLines.length; i++) {
      const line = leftCodeLines[i];
      const ly = 90 + ((i * 11 - scrollPx + 154) % 154) - 10;
      let lx = 24 + line.indent;
      for (const seg of line.segments) {
        c.fillStyle = seg.cyan
          ? isLight
            ? "rgba(0, 119, 153, 0.85)"
            : "rgba(0, 229, 255, 0.85)"
          : isLight
          ? "rgba(11, 122, 62, 0.8)"
          : "rgba(51, 255, 102, 0.8)";
        c.fillRect(lx, ly, seg.w, 4);
        lx += seg.w + 5;
      }
    }
    c.restore();
    c.restore();

    // Right floating telemetry & code window
    c.save();
    drawRoundedRect(c, CANVAS_W - 120, 62, 104, 100, 6);
    c.fillStyle = pPanelFill;
    c.fill();
    c.strokeStyle = isLight
      ? "rgba(0, 119, 153, 0.68)"
      : "rgba(0, 229, 255, 0.62)";
    c.lineWidth = 1.5;
    c.stroke();

    c.fillStyle = isLight
      ? "rgba(0, 119, 153, 0.14)"
      : "rgba(0, 229, 255, 0.18)";
    c.fillRect(CANVAS_W - 119, 63, 102, 14);
    c.fillStyle = pCyan;
    c.fillRect(CANVAS_W - 113, 68, 4, 4);
    c.fillStyle = pPrimary;
    c.fillRect(CANVAS_W - 105, 68, 4, 4);

    // Code lines inside right panel
    c.save();
    c.beginPath();
    c.rect(CANVAS_W - 116, 80, 96, 46);
    c.clip();
    const rScroll = (t * 25 * speedBoost * motionScale) % 120;
    for (let i = 0; i < rightCodeLines.length; i++) {
      const line = rightCodeLines[i];
      const ly = 84 + ((i * 10 - rScroll + 120) % 120) - 10;
      let lx = CANVAS_W - 112 + line.indent;
      for (const seg of line.segments) {
        c.fillStyle = seg.cyan
          ? isLight
            ? "rgba(0, 119, 153, 0.85)"
            : "rgba(0, 229, 255, 0.85)"
          : isLight
          ? "rgba(11, 122, 62, 0.78)"
          : "rgba(110, 255, 165, 0.8)";
        c.fillRect(lx, ly, seg.w, 3.5);
        lx += seg.w + 5;
      }
    }
    c.restore();

    // Live throughput waveform at bottom of right panel
    c.strokeStyle = pPrimary;
    c.lineWidth = 1.8;
    c.beginPath();
    for (let wx = 0; wx <= 88; wx += 4) {
      const px = CANVAS_W - 112 + wx;
      const py =
        144 +
        Math.sin(wx * 0.22 + t * 6.5 * motionScale) * (6 + typingEnergy * 4) +
        Math.cos(wx * 0.45 - t * 3.5 * motionScale) * 2.5;
      if (wx === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.stroke();
    c.restore();

    // 5) Floating holographic code tokens around the coder
    c.save();
    c.font = '700 13px "Share Tech Mono", monospace';
    for (const g of floatingGlyphs) {
      if (!prefersReducedMotion) {
        g.y -= g.vy * dt * (1 + typingEnergy * 0.7);
        if (g.y < 52) {
          g.y = 305;
          g.x = 34 + Math.random() * (CANVAS_W - 68);
        }
      }
      const norm = 1 - (g.y - 52) / (305 - 52);
      const fade = Math.sin(Math.max(0, Math.min(1, norm)) * Math.PI);
      const gx = g.x + Math.sin(t * 2.0 + g.phase) * 7 * motionScale;
      c.globalAlpha = fade * (isLight ? 0.82 : 0.72);
      c.fillStyle =
        g.color === "#00e5ff" ? pCyan : pPrimary;
      c.fillText(g.text, gx, g.y);
    }
    c.restore();

    // 6) THE CODER FIGURE (hoodie, headphones, glowing terminal glasses)
    c.save();
    c.translate(cx, 200 + bob);

    // Shoulders & Hoodie torso
    c.fillStyle = pFigureFill;
    c.strokeStyle = pPrimary;
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(-78, 128);
    c.quadraticCurveTo(-74, 52, -40, 36);
    c.lineTo(40, 36);
    c.quadraticCurveTo(74, 52, 78, 128);
    c.closePath();
    c.fill();
    c.stroke();

    // Hoodie collar / cowl & subtle vertical zipper highlight
    c.strokeStyle = isLight
      ? "rgba(0, 119, 153, 0.65)"
      : "rgba(0, 229, 255, 0.55)";
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-26, 36);
    c.quadraticCurveTo(0, 62, 26, 36);
    c.stroke();

    c.strokeStyle = isLight
      ? "rgba(11, 122, 62, 0.35)"
      : "rgba(51, 255, 102, 0.35)";
    c.beginPath();
    c.moveTo(0, 50);
    c.lineTo(0, 96);
    c.stroke();

    // Head group with subtle rhythmic nod/tilt
    c.save();
    c.translate(0, -10);
    c.rotate(headTilt);

    // Outer hood silhouette framing head
    c.fillStyle = pHoodFill;
    c.strokeStyle = pPrimary;
    c.lineWidth = 2.6;
    c.beginPath();
    c.arc(0, -8, 46, Math.PI * 0.82, Math.PI * 2.18);
    c.quadraticCurveTo(44, 34, 24, 42);
    c.lineTo(-24, 42);
    c.quadraticCurveTo(-44, 34, -40, 14);
    c.closePath();
    c.fill();
    c.stroke();

    // Inner face shadow & neck
    c.fillStyle = pFaceFill;
    c.beginPath();
    c.ellipse(0, -2, 31, 35, 0, 0, Math.PI * 2);
    c.fill();

    // Over-ear studio headphones band
    c.strokeStyle = pCyan;
    c.lineWidth = 3.5;
    c.beginPath();
    c.arc(0, -10, 48, Math.PI * 1.08, Math.PI * 1.92);
    c.stroke();

    // Left & Right glowing headphone earcups
    for (const side of [-1, 1]) {
      drawRoundedRect(c, side * 44 - 7, -18, 14, 30, 5);
      c.fillStyle = pHoodFill;
      c.fill();
      c.strokeStyle = pCyan;
      c.lineWidth = 2.2;
      c.stroke();

      c.fillStyle = pPrimary;
      c.fillRect(side * 44 - 2, -10, 4, 14);
    }

    // Glowing terminal glasses reflecting scrolling code
    const glassGlow = 0.8 + 0.2 * Math.sin(t * 7.0 * motionScale);
    c.save();
    c.shadowColor = pPrimary;
    c.shadowBlur = isLight ? 4 : 10;

    // Left & right lenses
    for (const lx of [-24, 4]) {
      drawRoundedRect(c, lx, -10, 20, 13, 3);
      c.fillStyle = isLight
        ? `rgba(11, 122, 62, ${(0.2 * glassGlow).toFixed(2)})`
        : `rgba(38, 245, 120, ${(0.28 * glassGlow).toFixed(2)})`;
      c.fill();
      c.strokeStyle = pBright;
      c.lineWidth = 2.2;
      c.stroke();

      // Tiny reflected scrolling code scanbars inside each lens
      const refOffset = (t * 18 * motionScale) % 9;
      c.fillStyle = isLight ? "#095c2f" : "#b8ffd2";
      c.fillRect(lx + 3, -7 + (refOffset % 6), 11, 2);
      c.fillStyle = pCyan;
      c.fillRect(lx + 4, -3 + ((refOffset + 3) % 5), 8, 2);
    }

    // Glasses bridge
    c.strokeStyle = pBright;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-4, -4);
    c.lineTo(4, -4);
    c.stroke();
    c.restore();

    c.restore(); // end head

    // 7) ANIMATED TYPING HANDS (reaching toward keyboard behind laptop)
    const leftTap =
      Math.sin(t * 14 * speedBoost * motionScale) > 0.15 ? -4 : 0;
    const rightTap =
      Math.sin(t * 14 * speedBoost * motionScale + 2.1) > 0.15 ? -4 : 0;

    for (const [hx, tap] of [
      [-72, leftTap],
      [72, rightTap],
    ]) {
      c.fillStyle = pFigureFill;
      c.strokeStyle = pPrimary;
      c.lineWidth = 2.2;
      drawRoundedRect(c, hx - 12, 128 + tap, 24, 16, 6);
      c.fill();
      c.stroke();
    }

    c.restore(); // end coder figure

    // 8) WORKSTATION LAPTOP / SUPERCOMPUTER TERMINAL DECK IN FRONT OF CODER
    c.save();
    // Upward phosphor glow cone emitted from the laptop screen
    const screenCone = c.createLinearGradient(cx, 330, cx, 215);
    screenCone.addColorStop(
      0,
      isLight
        ? `rgba(11, 122, 62, ${(0.18 + typingEnergy * 0.1).toFixed(2)})`
        : `rgba(51, 255, 102, ${(0.34 + typingEnergy * 0.16).toFixed(2)})`
    );
    screenCone.addColorStop(1, "rgba(51, 255, 102, 0)");
    c.fillStyle = screenCone;
    c.beginPath();
    c.moveTo(cx - 56, 326);
    c.lineTo(cx - 88, 218);
    c.lineTo(cx + 88, 218);
    c.lineTo(cx + 56, 326);
    c.closePath();
    c.fill();

    // Laptop lid (sleek back facing viewer)
    c.fillStyle = pLaptopFill;
    c.strokeStyle = pPrimary;
    c.lineWidth = 2.8;
    drawRoundedRect(c, cx - 64, 276, 128, 76, 8);
    c.fill();
    c.stroke();

    // Inner bezel trim on laptop back
    drawRoundedRect(c, cx - 56, 284, 112, 60, 5);
    c.strokeStyle = isLight
      ? "rgba(0, 119, 153, 0.5)"
      : "rgba(0, 229, 255, 0.45)";
    c.lineWidth = 1.4;
    c.stroke();

    // Glowing `>_` emblem on the back of the coder's workstation
    c.save();
    c.shadowColor = pPrimary;
    c.shadowBlur = isLight ? 4 : 10;
    c.strokeStyle = pBright;
    c.lineWidth = 3.2;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(cx - 18, 304);
    c.lineTo(cx - 5, 314);
    c.lineTo(cx - 18, 324);
    c.stroke();

    const cursorOn = Math.floor(t * 2.5) % 2 === 0 || typingEnergy > 0.2;
    if (cursorOn) {
      c.fillStyle = pCyan;
      c.fillRect(cx + 2, 320, 18, 4.5);
    }
    c.restore();

    // Mechanical keyboard glowing base strip
    drawRoundedRect(c, cx - 78, 352, 156, 12, 4);
    c.fillStyle = pKbFill;
    c.fill();
    c.strokeStyle = pPrimary;
    c.lineWidth = 2;
    c.stroke();

    // Animated individual backlit keycap LEDs firing while typing
    for (let k = 0; k < 12; k++) {
      const activeKey =
        Math.sin(t * (10 + (k % 5) * 3) * speedBoost + k * 1.9) > 0.45;
      c.fillStyle = activeKey
        ? k % 3 === 0
          ? pCyan
          : pMint
        : isLight
        ? "rgba(11, 122, 62, 0.28)"
        : "rgba(51, 255, 102, 0.28)";
      c.fillRect(cx - 68 + k * 11.5, 356, 7, 4);
    }

    // 9) Steaming coffee mug on the right side of the desk
    const mugX = 316;
    const mugY = 336;
    drawRoundedRect(c, mugX, mugY, 24, 28, 4);
    c.fillStyle = pLaptopFill;
    c.fill();
    c.strokeStyle = pPrimary;
    c.lineWidth = 2;
    c.stroke();
    // Mug handle
    c.beginPath();
    c.arc(mugX + 24, mugY + 14, 7, -Math.PI * 0.5, Math.PI * 0.5);
    c.stroke();
    // Rising steam wisps
    c.strokeStyle = isLight
      ? "rgba(11, 122, 62, 0.5)"
      : "rgba(130, 255, 185, 0.55)";
    c.lineWidth = 1.6;
    for (let s = 0; s < 2; s++) {
      const sx = mugX + 7 + s * 10;
      c.beginPath();
      for (let sy = 0; sy <= 18; sy += 3) {
        const wave = Math.sin(t * 3.5 * motionScale + sy * 0.35 + s * 2.0) * 2.8;
        if (sy === 0) c.moveTo(sx + wave, mugY - 4);
        else c.lineTo(sx + wave, mugY - 4 - sy);
      }
      c.stroke();
    }

    // 10) Neon Desk Horizon & Subtle Perspective Grid Floor
    const deskGrad = c.createLinearGradient(16, 366, CANVAS_W - 16, 366);
    deskGrad.addColorStop(
      0,
      isLight ? "rgba(11, 122, 62, 0.2)" : "rgba(51, 255, 102, 0.15)"
    );
    deskGrad.addColorStop(
      0.5,
      isLight ? "rgba(11, 122, 62, 0.9)" : "rgba(51, 255, 102, 0.95)"
    );
    deskGrad.addColorStop(
      1,
      isLight ? "rgba(0, 119, 153, 0.45)" : "rgba(0, 229, 255, 0.35)"
    );
    c.strokeStyle = deskGrad;
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(18, 366);
    c.lineTo(CANVAS_W - 18, 366);
    c.stroke();

    // Perspective desk grid lines below desk
    c.strokeStyle = isLight
      ? "rgba(11, 122, 62, 0.24)"
      : "rgba(51, 255, 102, 0.22)";
    c.lineWidth = 1.2;
    for (let row = 1; row <= 3; row++) {
      const gy = 366 + row * 16;
      c.beginPath();
      c.moveTo(28 - row * 4, gy);
      c.lineTo(CANVAS_W - 28 + row * 4, gy);
      c.stroke();
    }
    for (let col = -4; col <= 4; col++) {
      c.beginPath();
      c.moveTo(cx + col * 32, 366);
      c.lineTo(cx + col * 52, 418);
      c.stroke();
    }

    c.restore();

    coderTexture.needsUpdate = true;
  }

  // ---------------------------------------------------------------------------
  // 2. MULTI-LAYER GPU PARTICLE SYSTEM (Ambient Stream + Typing Sparks + Orbit)
  // ---------------------------------------------------------------------------
  const AMBIENT_COUNT = 72;
  const SPARK_COUNT = 48;
  const ORBIT_COUNT = 26;
  const TOTAL_PARTICLES = AMBIENT_COUNT + SPARK_COUNT + ORBIT_COUNT;

  const positions = new Float32Array(TOTAL_PARTICLES * 3);
  const colors = new Float32Array(TOTAL_PARTICLES * 3);
  const sizes = new Float32Array(TOTAL_PARTICLES);
  const alphas = new Float32Array(TOTAL_PARTICLES);

  const ambientParticles: AmbientParticle[] = [];
  function resetAmbientParticle(p: AmbientParticle, randomY = false) {
    const palette = activePalette();
    const col = palette[Math.floor(Math.random() * palette.length)];
    p.x = (Math.random() - 0.5) * (PLANE_W * 1.02);
    p.y = randomY
      ? (Math.random() - 0.5) * PLANE_H
      : -PLANE_H * 0.44 + Math.random() * 0.14;
    p.vx = (Math.random() - 0.5) * 0.035;
    p.vy = 0.055 + Math.random() * 0.09;
    p.maxLife = 2.6 + Math.random() * 3.0;
    p.life = randomY ? Math.random() * p.maxLife : 0;
    p.size = 4.0 + Math.random() * 6.5;
    p.phase = Math.random() * Math.PI * 2;
    p.color = col;
  }

  for (let i = 0; i < AMBIENT_COUNT; i++) {
    const p: AmbientParticle = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 3,
      size: 5,
      phase: 0,
      color: activePalette()[0],
    };
    resetAmbientParticle(p, true);
    ambientParticles.push(p);
  }

  const sparkParticles: SparkParticle[] = Array.from(
    { length: SPARK_COUNT },
    () => ({
      active: false,
      x: 0,
      y: -0.18,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
      size: 6,
      color: activePalette()[1],
    })
  );

  let nextSparkIdx = 0;
  function spawnTypingBurst(count: number, intense = false) {
    const palette = activePalette();
    const isLight = currentTheme === "light";
    for (let n = 0; n < count; n++) {
      const s = sparkParticles[nextSparkIdx];
      nextSparkIdx = (nextSparkIdx + 1) % SPARK_COUNT;

      s.active = true;
      s.x = (Math.random() - 0.5) * 0.18;
      s.y = -0.17 + (Math.random() - 0.5) * 0.04;
      const angle = Math.PI * 0.18 + Math.random() * Math.PI * 0.64;
      const speed = (intense ? 0.18 : 0.11) + Math.random() * 0.16;
      s.vx = Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1) * 0.75;
      s.vy = Math.abs(Math.sin(angle)) * speed + 0.05;
      s.life = 0;
      s.maxLife = 0.65 + Math.random() * 0.75;
      s.size = (intense ? 7.5 : 5.5) + Math.random() * 5.0;
      s.color = intense
        ? isLight
          ? Math.random() > 0.45
            ? [0.0, 0.47, 0.6]
            : [0.04, 0.48, 0.24]
          : Math.random() > 0.45
          ? [0.0, 0.95, 1.0]
          : [0.6, 1.0, 0.78]
        : palette[Math.floor(Math.random() * palette.length)];
    }
  }

  const orbitParticles: OrbitalParticle[] = Array.from(
    { length: ORBIT_COUNT },
    (_, i) => ({
      angle: (i / ORBIT_COUNT) * Math.PI * 2,
      speed: (i % 2 === 0 ? 1 : -1) * (0.45 + (i % 4) * 0.14),
      rx: 0.19 + (i % 3) * 0.032,
      ry: 0.095 + (i % 3) * 0.022,
      tilt: i % 2 === 0 ? 0.28 : -0.24,
      size: 4.5 + (i % 4) * 1.4,
      phase: i * 0.7,
      color:
        currentTheme === "light"
          ? i % 3 === 0
            ? [0.0, 0.47, 0.6]
            : [0.05, 0.52, 0.26]
          : i % 3 === 0
          ? [0.0, 0.92, 1.0]
          : [0.28, 1.0, 0.52],
    })
  );

  const particleGeo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  const colAttr = new THREE.BufferAttribute(colors, 3);
  const sizeAttr = new THREE.BufferAttribute(sizes, 1);
  const alphaAttr = new THREE.BufferAttribute(alphas, 1);

  particleGeo.setAttribute("position", posAttr);
  particleGeo.setAttribute("aColor", colAttr);
  particleGeo.setAttribute("aSize", sizeAttr);
  particleGeo.setAttribute("aAlpha", alphaAttr);

  const particleMat = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending:
      currentTheme === "light" ? THREE.NormalBlending : THREE.AdditiveBlending,
  });

  const particlePoints = new THREE.Points(particleGeo, particleMat);
  particlePoints.position.set(0, 0, -0.012);
  group.add(particlePoints);

  let autoSparkTimer = 0;

  function updateParticles(dt: number, elapsed: number) {
    const step = prefersReducedMotion ? 0 : dt;
    let idx = 0;

    // A) Ambient rising data particles
    for (let i = 0; i < AMBIENT_COUNT; i++) {
      const p = ambientParticles[i];
      if (!prefersReducedMotion) {
        p.life += step;
        p.x += (p.vx + Math.sin(elapsed * 1.8 + p.phase) * 0.025) * step;
        p.y += p.vy * (1 + typingEnergy * 0.55) * step;
        if (p.life >= p.maxLife || p.y > PLANE_H * 0.52) {
          resetAmbientParticle(p, false);
        }
      }

      const norm = Math.max(0, Math.min(1, p.life / p.maxLife));
      const fade = Math.sin(norm * Math.PI);

      positions[idx * 3] = p.x;
      positions[idx * 3 + 1] = p.y;
      positions[idx * 3 + 2] = 0;

      colors[idx * 3] = p.color[0];
      colors[idx * 3 + 1] = p.color[1];
      colors[idx * 3 + 2] = p.color[2];

      sizes[idx] = p.size * (0.75 + 0.35 * fade);
      alphas[idx] = fade * 0.75;
      idx++;
    }

    // B) Typing spark burst particles
    if (!prefersReducedMotion) {
      autoSparkTimer += step * (1 + typingEnergy * 2.0);
      if (autoSparkTimer >= 0.22) {
        autoSparkTimer = 0;
        spawnTypingBurst(2, false);
      }
    }

    for (let i = 0; i < SPARK_COUNT; i++) {
      const s = sparkParticles[i];
      if (s.active && !prefersReducedMotion) {
        s.life += step;
        s.x += s.vx * step;
        s.y += s.vy * step;
        s.vy -= 0.16 * step; // gentle arc gravity
        if (s.life >= s.maxLife) {
          s.active = false;
        }
      }

      const norm = s.active ? Math.max(0, Math.min(1, s.life / s.maxLife)) : 1;
      const alpha = s.active ? (1 - norm) * (1 - norm) * 0.95 : 0;

      positions[idx * 3] = s.x;
      positions[idx * 3 + 1] = s.y;
      positions[idx * 3 + 2] = 0.002;

      colors[idx * 3] = s.color[0];
      colors[idx * 3 + 1] = s.color[1];
      colors[idx * 3 + 2] = s.color[2];

      sizes[idx] = s.size * (1 - norm * 0.45);
      alphas[idx] = alpha;
      idx++;
    }

    // C) Orbiting neural/code aura particles around coder's workstation
    for (let i = 0; i < ORBIT_COUNT; i++) {
      const o = orbitParticles[i];
      if (!prefersReducedMotion) {
        o.angle += o.speed * (1 + typingEnergy * 0.9) * step;
      }

      const rawX = Math.cos(o.angle) * o.rx;
      const rawY = Math.sin(o.angle) * o.ry;
      const cosT = Math.cos(o.tilt);
      const sinT = Math.sin(o.tilt);
      const ox = rawX * cosT - rawY * sinT;
      const oy = rawX * sinT + rawY * cosT + 0.025;

      const shimmer = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 3.5 + o.phase));

      positions[idx * 3] = ox;
      positions[idx * 3 + 1] = oy;
      positions[idx * 3 + 2] = 0.001;

      colors[idx * 3] = o.color[0];
      colors[idx * 3 + 1] = o.color[1];
      colors[idx * 3 + 2] = o.color[2];

      sizes[idx] = o.size * (0.85 + typingEnergy * 0.35);
      alphas[idx] = shimmer * 0.72;
      idx++;
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    sizeAttr.needsUpdate = true;
    alphaAttr.needsUpdate = true;
  }

  // Paint initial frame immediately so first CRT render shows the coder
  renderCoderCanvas(0, 0);
  updateParticles(0, 0);

  function setTheme(theme: ThemeMode) {
    currentTheme = theme;
    const isLight = theme === "light";
    particleMat.blending = isLight
      ? THREE.NormalBlending
      : THREE.AdditiveBlending;
    particleMat.needsUpdate = true;

    const palette = activePalette();
    for (let i = 0; i < ambientParticles.length; i++) {
      ambientParticles[i].color = palette[i % palette.length];
    }
    for (let i = 0; i < orbitParticles.length; i++) {
      orbitParticles[i].color = isLight
        ? i % 3 === 0
          ? [0.0, 0.47, 0.6]
          : [0.05, 0.52, 0.26]
        : i % 3 === 0
        ? [0.0, 0.92, 1.0]
        : [0.28, 1.0, 0.52];
    }
    renderCoderCanvas(lastElapsedTime, 0);
    updateParticles(0, lastElapsedTime);
  }

  function triggerKeystroke() {
    typingEnergy = Math.min(1.0, typingEnergy + 0.45);
    if (!prefersReducedMotion) {
      spawnTypingBurst(5, true);
    }
  }

  function tick(deltaTime: number, elapsedTime: number) {
    lastElapsedTime = elapsedTime;
    const dt = Math.min(0.05, Math.max(0, deltaTime));
    typingEnergy = Math.max(0, typingEnergy - dt * 1.15);

    // Update GPU particles every frame (smooth 60fps + CRT phosphor trails)
    updateParticles(dt, elapsedTime);

    // Redraw 2D coder canvas at ~30fps for crisp animation with low CPU cost
    canvasAccumulator += dt;
    if (!prefersReducedMotion && canvasAccumulator >= 1 / 30) {
      renderCoderCanvas(elapsedTime, canvasAccumulator);
      canvasAccumulator = 0;
    }
  }

  function dispose() {
    coderTexture.dispose();
    coderPlane.geometry.dispose();
    (coderPlane.material as THREE.Material).dispose();
    particleGeo.dispose();
    particleMat.dispose();
  }

  return { group, tick, triggerKeystroke, setTheme, dispose };
}
