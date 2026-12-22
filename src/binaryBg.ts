import { getTheme, onThemeChange, ThemeMode } from "./theme";

/**
 * Animated Binary / Machine Language background canvas for the hero & mainframe stage.
 * Renders streaming binary columns with occasional machine-code hex bytes behind
 * the transparent 3D WebGL supercomputer, adapting to Dark and White Terminal modes.
 */
export function initBinaryBackground() {
  const canvas = document.getElementById("binary-bg") as HTMLCanvasElement | null;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let currentTheme: ThemeMode = getTheme();

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const FONT_SIZE = 15;
  const COL_WIDTH = 22;
  const MACHINE_TOKENS = [
    "0",
    "1",
    "0",
    "1",
    "0",
    "1",
    "1",
    "0",
    "0",
    "1",
    "01",
    "10",
    "11",
    "00",
    "A",
    "F",
    "E",
    "C",
  ];

  type Column = {
    y: number;
    speed: number;
    length: number;
    bright: boolean;
    chars: string[];
  };

  let width = 0;
  let height = 0;
  let columns: Column[] = [];

  function randomChar() {
    return MACHINE_TOKENS[Math.floor(Math.random() * MACHINE_TOKENS.length)];
  }

  function resize() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const numCols = Math.ceil(width / COL_WIDTH);
    const maxRows = Math.ceil(height / FONT_SIZE) + 12;
    columns = Array.from({ length: numCols }, () => {
      const length = 10 + Math.floor(Math.random() * 18);
      return {
        y: Math.random() * (maxRows + length) - length,
        speed: 0.14 + Math.random() * 0.28,
        length,
        bright: Math.random() > 0.65,
        chars: Array.from({ length: maxRows + 24 }, randomChar),
      };
    });
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });

  // Fade binary stream subtly when scrolling deep into reading content so text stays crisp
  let heroFade = 1;
  function updateHeroFade() {
    const scrollRatio = window.scrollY / Math.max(1, window.innerHeight);
    // Full richness in hero (0..1.4vh), gently settles to subtle 0.28 ambiance in body sections
    heroFade = Math.max(0.28, Math.min(1, 1 - (scrollRatio - 1.1) * 0.65));
  }
  updateHeroFade();
  window.addEventListener("scroll", updateHeroFade, { passive: true });

  let lastTime = performance.now();
  let frameCount = 0;

  function renderFrame(now: number) {
    if (!ctx) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    frameCount++;

    // Transparent clear so mainframe obsidian background & subtle coordinate grid show cleanly
    ctx.clearRect(0, 0, width, height);

    ctx.font = `500 ${FONT_SIZE}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    const stepFactor = dt * 60;

    for (let c = 0; c < columns.length; c++) {
      const col = columns[c];
      const x = c * COL_WIDTH + COL_WIDTH * 0.5;
      const headRow = Math.floor(col.y);

      for (let t = 0; t < col.length; t++) {
        const row = headRow - t;
        const y = row * FONT_SIZE;
        if (y < -FONT_SIZE || y > height + FONT_SIZE) continue;

        const charIdx =
          ((row % col.chars.length) + col.chars.length) % col.chars.length;

        // Occasional live bit-flip for authentic machine-code feel
        if (!prefersReducedMotion && frameCount % 9 === 0 && Math.random() < 0.035) {
          col.chars[charIdx] = randomChar();
        }

        const fade = 1 - t / col.length;
        let alpha = fade * fade * (col.bright ? 0.42 : 0.24) * heroFade;

        if (currentTheme === "light") {
          const lightAlpha = fade * fade * (col.bright ? 0.26 : 0.14) * heroFade;
          if (t === 0) {
            ctx.fillStyle = `rgba(0, 119, 153, ${(0.52 * heroFade).toFixed(3)})`;
          } else if (t === 1) {
            ctx.fillStyle = `rgba(11, 122, 62, ${(0.36 * heroFade).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(15, 95, 52, ${lightAlpha.toFixed(3)})`;
          }
        } else {
          if (t === 0) {
            // Leading bit glows gently
            ctx.fillStyle = `rgba(175, 255, 205, ${(0.72 * heroFade).toFixed(3)})`;
          } else if (t === 1) {
            ctx.fillStyle = `rgba(51, 255, 102, ${(0.52 * heroFade).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(34, 197, 94, ${alpha.toFixed(3)})`;
          }
        }

        ctx.fillText(col.chars[charIdx], x, y);
      }

      if (!prefersReducedMotion) {
        col.y += col.speed * stepFactor;
        if ((col.y - col.length) * FONT_SIZE > height + 40) {
          col.y = -Math.random() * 14;
          col.speed = 0.14 + Math.random() * 0.28;
          col.length = 10 + Math.floor(Math.random() * 18);
          col.bright = Math.random() > 0.65;
        }
      }
    }

    if (!prefersReducedMotion) {
      window.requestAnimationFrame(renderFrame);
    }
  }

  onThemeChange((nextTheme) => {
    currentTheme = nextTheme;
    if (prefersReducedMotion) {
      window.requestAnimationFrame(renderFrame);
    }
  });

  window.requestAnimationFrame(renderFrame);
}
