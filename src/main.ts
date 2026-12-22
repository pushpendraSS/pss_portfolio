import "./main.css";
import WebGL from "./webgl";
import { initBinaryBackground } from "./binaryBg";
import { getTheme, onThemeChange, setTheme, toggleTheme, ThemeMode } from "./theme";

// Initialize persisted theme state and wire header toggle button
const initialTheme = getTheme();
setTheme(initialTheme);

const themeToggleBtn = document.getElementById("theme-toggle-btn");
const themeToggleLabel = document.getElementById("theme-toggle-label");

function syncThemeToggleUI(theme: ThemeMode) {
  const isLight = theme === "light";
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute("aria-pressed", isLight ? "true" : "false");
    themeToggleBtn.setAttribute(
      "title",
      isLight ? "Switch to Dark Terminal mode" : "Switch to White Terminal mode"
    );
  }
  if (themeToggleLabel) {
    themeToggleLabel.textContent = isLight ? "DARK TERM" : "WHITE TERM";
  }
}

syncThemeToggleUI(initialTheme);
onThemeChange(syncThemeToggleUI);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleTheme();
  });
}

initBinaryBackground();
WebGL();

const root = document.documentElement;
const progressBar = document.getElementById("scroll-progress-bar");
const hudPercent = document.getElementById("hud-percent");
const hudSection = document.getElementById("hud-section");
const sections = Array.from(
  document.querySelectorAll<HTMLElement>("section[data-section]")
);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/**
 * Scroll handler: updates scroll state, top progress telemetry bar,
 * subtle background grid parallax, and active section HUD readout.
 */
let rafPending = false;
function updateScrollTelemetry() {
  rafPending = false;
  const scrollY = window.scrollY;
  root.dataset.scroll = scrollY > 10 ? "true" : "false";

  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

  if (progressBar) {
    progressBar.style.transform = `scaleX(${ratio})`;
  }
  if (hudPercent) {
    hudPercent.textContent = `${String(Math.round(ratio * 100)).padStart(
      2,
      "0"
    )}%`;
  }
  if (!prefersReducedMotion) {
    root.style.setProperty("--scroll-bg-y", `${-(scrollY * 0.12).toFixed(1)}px`);
  }

  if (hudSection) {
    let activeName = "TERMINAL";
    const threshold = window.innerHeight * 0.45;
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= threshold) {
        activeName = sec.dataset.section || activeName;
      }
    }
    hudSection.textContent = activeName;
  }
}

function onScroll() {
  if (!rafPending) {
    rafPending = true;
    window.requestAnimationFrame(updateScrollTelemetry);
  }
}

updateScrollTelemetry();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll, { passive: true });

/**
 * Assign stagger indices to cascaded skill pills inside each skill group.
 */
document.querySelectorAll(".cascade-skills").forEach((list) => {
  list.querySelectorAll<HTMLElement>("li").forEach((li, index) => {
    li.style.setProperty("--i", String(index));
  });
});

/**
 * Supercomputer character-decode animation for section headings on scroll.
 */
const DECODE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>";
function decodeHeading(el: HTMLElement) {
  const target = el.dataset.text || el.textContent || "";
  if (prefersReducedMotion || !target) return;

  let iteration = 0;
  const totalFrames = target.length * 2.5;
  const timer = window.setInterval(() => {
    const resolved = Math.floor(iteration / 2.5);
    let out = "";
    for (let i = 0; i < target.length; i++) {
      if (i < resolved || target[i] === " ") {
        out += target[i];
      } else {
        out += DECODE_CHARS[Math.floor(Math.random() * DECODE_CHARS.length)];
      }
    }
    el.textContent = out;
    iteration++;
    if (iteration >= totalFrames) {
      el.textContent = target;
      window.clearInterval(timer);
    }
  }, 26);
}

/**
 * Animated numeric count-up for hero metric cards on scroll.
 */
function animateMetricCounter(el: HTMLElement) {
  const target = Number(el.dataset.countTarget);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";
  if (prefersReducedMotion || Number.isNaN(target)) return;

  const duration = 700;
  const start = performance.now();

  function step(now: number) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const current = Math.max(1, Math.round(target * eased));
    el.textContent = `${prefix}${current}${suffix}`;
    if (t < 1) {
      window.requestAnimationFrame(step);
    } else {
      el.textContent = `${prefix}${target}${suffix}`;
    }
  }
  window.requestAnimationFrame(step);
}

/**
 * IntersectionObserver for scroll-reveal panels, timeline nodes,
 * heading decode effects, and metric counters.
 */
const revealEls = document.querySelectorAll<HTMLElement>(
  ".reveal, .reveal-left, .reveal-scale"
);

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        target.classList.add("is-visible");

        if (target.classList.contains("decode-heading")) {
          decodeHeading(target);
        }

        const counter = target.querySelector<HTMLElement>(
          "[data-count-target]"
        );
        if (counter) {
          animateMetricCounter(counter);
        }

        observer.unobserve(target);
      }
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}
