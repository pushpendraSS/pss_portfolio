import * as THREE from "three";
import DeltaTime, { resetDeltaTime } from "../DeltaTime";
import Screen from "./screen/";
import Stats from "stats.js";
import { loadAssists } from "./loader";
import { buildSupercomputer } from "./supercomputer";
import { createCrtBrowser } from "./crtBrowser";
import { Vector3 } from "three";
import { getTheme, onThemeChange, ThemeMode } from "../theme";
import {
  adjustBass,
  adjustTreble,
  adjustVolume,
  AudioChangeDetail,
  AudioFrameTelemetry,
  fillAudioTelemetry,
  getAudioState,
  nextTrack,
  onAudioChange,
  playPowerToggle,
  prevTrack,
  resetEq,
  setBass,
  setTreble,
  setVolume,
  stopMusic,
  toggleMusic,
  toggleMute,
} from "../audio";

function valMap(x: number, from: [number, number], to: [number, number]) {
  const y = ((x - from[0]) / (from[1] - from[0])) * (to[1] - to[0]) + to[0];

  if (to[0] < to[1]) {
    if (y < to[0]) return to[0];
    if (y > to[1]) return to[1];
  } else {
    if (y > to[0]) return to[0];
    if (y < to[1]) return to[1];
  }

  return y;
}

let viewHeight = document.documentElement.clientHeight;
let scroll = window.scrollY / document.documentElement.clientHeight;
window.addEventListener(
  "scroll",
  () => {
    scroll = window.scrollY / viewHeight;
  },
  { passive: true }
);

export default function WebGL() {
  loadAssists((assists) => {
    const stats = new Stats();
    const hash = window.location.hash;
    if (hash && hash.toLowerCase() === "#debug") {
      stats.showPanel(0);
      document.body.appendChild(stats.dom);

      const textarea = document.getElementById(
        "textarea"
      ) as HTMLTextAreaElement;
      textarea.style.zIndex = "3";
      textarea.style.opacity = "1";
    }

    // Canvas
    const canvas = document.querySelector("canvas.webgl") as HTMLCanvasElement;
    if (!canvas) {
      console.error("no canvas");
      return;
    }

    const isMobile = window.matchMedia(
      "(max-width: 860px), (pointer: coarse)"
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const sizes = {
      width: document.documentElement.clientWidth,
      height: window.innerHeight,
      portraitOffset: valMap(
        window.innerHeight / document.documentElement.clientWidth,
        [0.75, 1.85],
        [0, 1.85]
      ),
    };

    // Scene — Transparent background so animated binary machine-code canvas shines behind!
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040907, 0.055);

    // Studio & Mainframe Lighting
    const ambientLight = new THREE.AmbientLight(0x88ffd0, 0.42);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x5c6b73, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xd8ffee, 1.15);
    keyLight.position.set(2.5, 4.0, -3.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x00e5ff, 0.85);
    rimLight.position.set(-4.0, 2.0, 3.0);
    scene.add(rimLight);

    const underGlow = new THREE.PointLight(0x16a34a, 0.85, 9);
    underGlow.position.set(0, -2.1, -1.5);
    scene.add(underGlow);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      48,
      sizes.width / sizes.height,
      0.1,
      100
    );
    camera.position.set(0, 0, -2.6);
    camera.rotation.set(-Math.PI, 0, Math.PI);
    scene.add(camera);

    // Controls / Parallax
    const controlProps = {
      computerHeight: 0.75,
      computerAngle: -Math.PI * 0.18,
      computerHorizontal: -0.35,
    };

    let mousedown: { x: number; y: number } | null = null;
    let pointerDownPos: { x: number; y: number } | null = null;

    function checkIfTouch(event: PointerEvent) {
      if (event.pointerType !== "mouse") {
        mousedown = null;
        computerParallax.x = 0;
        computerParallax.y = 0;
      }
    }
    const computerParallax = { x: 0, y: 0 };

    // Raycaster for 3D Monitor Power & Speaker Buttons (cached canvas rect avoids forced reflow)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let canvasRect = canvas.getBoundingClientRect();

    function getPointerNdc(event: PointerEvent) {
      pointerNdc.x =
        ((event.clientX - canvasRect.left) / Math.max(1, canvasRect.width)) *
          2 -
        1;
      pointerNdc.y =
        -((event.clientY - canvasRect.top) / Math.max(1, canvasRect.height)) *
          2 +
        1;
    }

    // Renderer (alpha: true lets #binary-bg animate behind the 3D supercomputer)
    const maxPixelRatio = isMobile ? 1.5 : 2;
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      stencil: false,
      powerPreference: isMobile ? "default" : "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
    renderer.outputEncoding = THREE.sRGBEncoding;

    let crtBrowser: ReturnType<typeof createCrtBrowser> | undefined;

    function updateCanvasSize(width: number, height: number) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, maxPixelRatio)
      );
      canvasRect = canvas.getBoundingClientRect();
      crtBrowser?.resize(width, height);
    }

    const onResize = () => {
      viewHeight = document.documentElement.clientHeight;
      sizes.width = document.documentElement.clientWidth;
      sizes.height = window.innerHeight;
      updateCanvasSize(sizes.width, sizes.height);
      sizes.portraitOffset = valMap(
        sizes.height / sizes.width,
        [0.75, 1.85],
        [0, 1.85]
      );
      requestFrame();
    };
    window.addEventListener("resize", onResize, { passive: true });

    // Interactive CRT Screen Engine + Terminal
    const screen = Screen(assists, renderer, isMobile);

    // Build Procedural 3D Supercomputer Mainframe Terminal
    const supercomputer = buildSupercomputer(
      screen.screenRenderEngine.material,
      assists.environmentMapTexture
    );
    scene.add(supercomputer.group);

    // 3D-synced CRT Web Browser + Projects Hub + Scrollable YouTube Feed
    crtBrowser = createCrtBrowser(sizes.width, sizes.height, () => {
      // Pause built-in synth music and close any running game so audio doesn't clash
      stopMusic();
      window.dispatchEvent(
        new CustomEvent("crt-game-command", { detail: { action: "stop" } })
      );
      if (!screen.screenRenderEngine.isPoweredOn()) {
        setMonitorPower(true);
      }
    });

    // Stop CRT browser if a CRT arcade game launches
    window.addEventListener("crt-game-command", (ev: Event) => {
      const detail = (ev as CustomEvent<{ action: string }>).detail;
      if (detail?.action === "start") {
        if (crtBrowser?.isActive()) crtBrowser.close();
        if (!screen.screenRenderEngine.isPoweredOn()) setMonitorPower(true);
      }
    });

    // Apply Light (White Terminal) / Dark (Obsidian Mainframe) theme across 3D scene
    function applySceneTheme(theme: ThemeMode) {
      const isLight = theme === "light";
      scene.fog = new THREE.FogExp2(
        isLight ? 0xf2f5f3 : 0x040907,
        isLight ? 0.032 : 0.055
      );

      if (isLight) {
        // Balanced 3-point product-render studio lighting for pearl-white hardware
        ambientLight.color.setHex(0xffffff);
        ambientLight.intensity = 0.18;
        hemiLight.color.setHex(0xffffff);
        hemiLight.groundColor.setHex(0x64748b);
        hemiLight.intensity = 0.72;
        keyLight.color.setHex(0xffffff);
        keyLight.intensity = 0.85;
        rimLight.color.setHex(0xdbeafe);
        rimLight.intensity = 0.48;
        underGlow.color.setHex(0x94a3b8);
        underGlow.intensity = 0.12;
      } else {
        ambientLight.color.setHex(0x88ffd0);
        ambientLight.intensity = 0.42;
        hemiLight.intensity = 0;
        keyLight.color.setHex(0xd8ffee);
        keyLight.intensity = 1.15;
        rimLight.color.setHex(0x00e5ff);
        rimLight.intensity = 0.85;
        underGlow.color.setHex(0x16a34a);
        underGlow.intensity = 0.85;
      }

      supercomputer.setTheme(theme);
      screen.setTheme(theme);
    }

    applySceneTheme(getTheme());
    const unsubSceneTheme = onThemeChange((theme) => {
      applySceneTheme(theme);
      requestFrame(20);
    });

    // Sync Power + Stereo Speaker + Mobile Command & Gamepad HUD controls
    const hardwareHud = document.getElementById("crt-hardware-hud");
    const termScrollHud = document.getElementById("crt-term-scroll-hud");
    const mobileFabBar = document.getElementById("mobile-fab-bar");
    const mobileOpenConsoleBtn = document.getElementById("mobile-open-console-btn");
    const mobileConsoleCloseBtn = document.getElementById("mobile-console-close");
    const mobileMusicBtn = document.getElementById("mobile-music-btn");
    const mobileMusicIcon = document.getElementById("mobile-music-icon");
    const mobileEqBtn = document.getElementById("mobile-eq-btn");
    const mobilePwrBtn = document.getElementById("mobile-pwr-btn");
    const mobileTermUpBtn = document.getElementById("mobile-term-up");
    const mobileTermDownBtn = document.getElementById("mobile-term-down");
    const mobileCmdDock = document.getElementById("mobile-cmd-dock");
    const mobileCmdForm = document.getElementById("mobile-cmd-form");
    const mobileCmdInput = document.getElementById(
      "mobile-cmd-input"
    ) as HTMLInputElement | null;
    const mobileHistUp = document.getElementById("mobile-hist-up");
    const mobileHistDown = document.getElementById("mobile-hist-down");
    const mobileQuickBtns = Array.from(
      document.querySelectorAll<HTMLButtonElement>("[data-quick-cmd]")
    );
    const mobileGamepad = document.getElementById("crt-mobile-gamepad");
    const mobileGameBtns = Array.from(
      document.querySelectorAll<HTMLButtonElement>("[data-game-key]")
    );
    const termScrollUpBtn = document.getElementById("term-scroll-up");
    const termScrollDownBtn = document.getElementById("term-scroll-down");

    function setMobileConsoleOpen(open: boolean) {
      if (mobileCmdDock) mobileCmdDock.dataset.open = open ? "true" : "false";
      if (mobileOpenConsoleBtn) {
        mobileOpenConsoleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      }
      if (open) {
        setEqDrawerOpen(false);
      }
    }

    mobileOpenConsoleBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = mobileCmdDock?.dataset.open === "true";
      setMobileConsoleOpen(!isOpen);
    });
    mobileConsoleCloseBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      setMobileConsoleOpen(false);
    });
    mobileMusicBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMusic();
    });
    mobileEqBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = eqDrawer?.dataset.open === "true";
      if (!isOpen) setMobileConsoleOpen(false);
      setEqDrawerOpen(!isOpen);
    });
    mobilePwrBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMonitorPower();
    });

    // Wire Mobile Terminal Quick-Bar & History Controls
    mobileCmdForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const val = mobileCmdInput?.value.trim() || "";
      if (!val) return;
      window.dispatchEvent(
        new CustomEvent("crt-run-command", { detail: { cmd: val } })
      );
      if (mobileCmdInput) {
        mobileCmdInput.value = "";
        mobileCmdInput.blur();
      }
      setMobileConsoleOpen(false);
    });

    mobileHistUp?.addEventListener("click", (e) => {
      e.stopPropagation();
      window.dispatchEvent(
        new CustomEvent("crt-history-step", { detail: { dir: -1, targetInput: true } })
      );
    });
    mobileHistDown?.addEventListener("click", (e) => {
      e.stopPropagation();
      window.dispatchEvent(
        new CustomEvent("crt-history-step", { detail: { dir: 1, targetInput: true } })
      );
    });

    mobileQuickBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const cmd = btn.dataset.quickCmd;
        if (!cmd) return;
        window.dispatchEvent(
          new CustomEvent("crt-run-command", { detail: { cmd } })
        );
        setMobileConsoleOpen(false);
      });
    });

    // Wire Mobile Touch Arcade Gamepad buttons (continuous hold for D-pad / Fire)
    mobileGameBtns.forEach((btn) => {
      const code = btn.dataset.gameKey;
      if (!code) return;
      const send = (pressed: boolean) => {
        window.dispatchEvent(
          new CustomEvent("crt-game-input", { detail: { code, pressed } })
        );
      };
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        send(true);
      });
      const release = (e: Event) => {
        e.stopPropagation();
        send(false);
      };
      btn.addEventListener("pointerup", release);
      btn.addEventListener("pointerleave", release);
      btn.addEventListener("pointercancel", release);
      btn.addEventListener("click", (e) => e.stopPropagation());
    });

    function bindHoldScroll(btn: HTMLElement | null, lines: number) {
      if (!btn) return;
      let holdTimer: number | undefined;
      const step = () => {
        window.dispatchEvent(
          new CustomEvent("crt-terminal-scroll", { detail: { lines } })
        );
      };
      const stopHold = () => {
        if (holdTimer !== undefined) {
          window.clearInterval(holdTimer);
          holdTimer = undefined;
        }
      };
      btn.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        step();
        stopHold();
        holdTimer = window.setInterval(step, 95);
      });
      btn.addEventListener("pointerup", stopHold);
      btn.addEventListener("pointerleave", stopHold);
      btn.addEventListener("pointercancel", stopHold);
      btn.addEventListener("click", (e) => e.stopPropagation());
    }
    bindHoldScroll(termScrollUpBtn, -2);
    bindHoldScroll(termScrollDownBtn, 2);
    bindHoldScroll(mobileTermUpBtn, -2);
    bindHoldScroll(mobileTermDownBtn, 2);
    const powerHudBtn = document.getElementById("crt-power-btn");
    const powerHudLabel = document.getElementById("crt-power-label");
    const speakerHud = document.getElementById("crt-speaker-hud");
    const spkMuteBtn = document.getElementById("spk-mute-btn");
    const spkVolDownBtn = document.getElementById("spk-vol-down");
    const spkVolUpBtn = document.getElementById("spk-vol-up");
    const spkVolLabel = document.getElementById("spk-vol-label");
    const spkMusicBtn = document.getElementById("spk-music-btn");
    const spkMusicIcon = document.getElementById("spk-music-icon");
    const spkEqBtn = document.getElementById("spk-eq-btn");
    const eqDrawer = document.getElementById("crt-eq-drawer");
    const eqResetBtn = document.getElementById("eq-reset-btn");
    const eqCloseBtn = document.getElementById("eq-close-btn");
    const musicPrevBtn = document.getElementById("music-prev-btn");
    const musicToggleBtn = document.getElementById("music-toggle-btn");
    const musicNextBtn = document.getElementById("music-next-btn");
    const musicPlayIcon = document.getElementById("music-play-icon");
    const musicTrackName = document.getElementById("music-track-name");
    const bassSlider = document.getElementById(
      "eq-bass-slider"
    ) as HTMLInputElement | null;
    const trebleSlider = document.getElementById(
      "eq-treble-slider"
    ) as HTMLInputElement | null;
    const eqVolSlider = document.getElementById(
      "eq-vol-slider"
    ) as HTMLInputElement | null;
    const eqVolVal = document.getElementById("eq-vol-val");
    const eqMuteBtn = document.getElementById("eq-mute-btn");
    const bassValEl = document.getElementById("eq-bass-val");
    const trebleValEl = document.getElementById("eq-treble-val");
    const bassDownBtn = document.getElementById("eq-bass-down");
    const bassUpBtn = document.getElementById("eq-bass-up");
    const trebleDownBtn = document.getElementById("eq-treble-down");
    const trebleUpBtn = document.getElementById("eq-treble-up");
    const spkBarBtns = Array.from(
      document.querySelectorAll<HTMLButtonElement>("#spk-vol-bars .spk-bar")
    );
    let rebootTimer: number | undefined;

    function formatDb(db: number) {
      return `${db > 0 ? "+" : ""}${db}dB`;
    }

    function setEqDrawerOpen(open: boolean) {
      if (eqDrawer) eqDrawer.dataset.open = open ? "true" : "false";
      if (spkEqBtn) spkEqBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (mobileEqBtn) mobileEqBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    function syncSpeakerHud(detail: Pick<AudioChangeDetail, "volume" | "muted" | "bass" | "treble" | "musicPlaying" | "track">) {
      const effectivelyMuted = detail.muted || detail.volume === 0;
      if (speakerHud) {
        speakerHud.dataset.muted = effectivelyMuted ? "true" : "false";
        speakerHud.dataset.playing = detail.musicPlaying ? "true" : "false";
      }
      if (spkMuteBtn) {
        spkMuteBtn.setAttribute(
          "aria-pressed",
          effectivelyMuted ? "true" : "false"
        );
      }
      if (spkVolLabel) {
        spkVolLabel.textContent = effectivelyMuted ? "MUTE" : `${detail.volume}%`;
      }
      if (eqVolSlider) eqVolSlider.value = String(effectivelyMuted ? 0 : detail.volume);
      if (eqVolVal) eqVolVal.textContent = effectivelyMuted ? "MUTE" : `${detail.volume}%`;
      if (eqMuteBtn) eqMuteBtn.textContent = effectivelyMuted ? "🔇" : "🔊";

      const litCount = effectivelyMuted ? 0 : Math.ceil((detail.volume / 100) * 5);
      spkBarBtns.forEach((btn, idx) => {
        btn.classList.toggle("is-lit", idx < litCount);
      });

      const playGlyph = detail.musicPlaying ? "❚❚" : "▶";
      if (spkMusicIcon) spkMusicIcon.textContent = playGlyph;
      if (mobileMusicIcon) mobileMusicIcon.textContent = playGlyph;
      if (musicPlayIcon) musicPlayIcon.textContent = playGlyph;
      if (spkMusicBtn) {
        spkMusicBtn.setAttribute("aria-pressed", detail.musicPlaying ? "true" : "false");
      }
      if (mobileMusicBtn) {
        mobileMusicBtn.setAttribute("aria-pressed", detail.musicPlaying ? "true" : "false");
        mobileMusicBtn.classList.toggle("is-playing", detail.musicPlaying);
      }
      if (musicToggleBtn) {
        musicToggleBtn.setAttribute("aria-pressed", detail.musicPlaying ? "true" : "false");
      }
      if (musicTrackName) {
        musicTrackName.textContent = detail.track.name;
      }
      if (bassSlider) bassSlider.value = String(detail.bass);
      if (trebleSlider) trebleSlider.value = String(detail.treble);
      if (bassValEl) bassValEl.textContent = formatDb(detail.bass);
      if (trebleValEl) trebleValEl.textContent = formatDb(detail.treble);
    }

    syncSpeakerHud(getAudioState());
    const unsubAudioHud = onAudioChange((detail) => {
      syncSpeakerHud(detail);
      requestFrame(6);
    });

    eqVolSlider?.addEventListener("input", () => {
      setVolume(Number(eqVolSlider.value), false);
    });
    eqMuteBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMute(true);
    });

    spkMusicBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMusic();
    });
    spkEqBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = eqDrawer?.dataset.open === "true";
      setEqDrawerOpen(!isOpen);
    });
    eqCloseBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      setEqDrawerOpen(false);
    });
    eqResetBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      resetEq();
    });
    musicPrevBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      prevTrack();
    });
    musicToggleBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMusic();
    });
    musicNextBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      nextTrack();
    });
    bassSlider?.addEventListener("input", () => {
      setBass(Number(bassSlider.value));
    });
    trebleSlider?.addEventListener("input", () => {
      setTreble(Number(trebleSlider.value));
    });
    bassDownBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      adjustBass(-2);
    });
    bassUpBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      adjustBass(2);
    });
    trebleDownBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      adjustTreble(-2);
    });
    trebleUpBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      adjustTreble(2);
    });

    window.addEventListener("crt-eq-toggle", (ev: Event) => {
      const detail = (ev as CustomEvent<{ open?: boolean }>).detail;
      const isOpen = eqDrawer?.dataset.open === "true";
      setEqDrawerOpen(detail?.open ?? !isOpen);
    });

    spkMuteBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMute(true);
    });
    spkVolDownBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      adjustVolume(-10, true);
    });
    spkVolUpBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      adjustVolume(10, true);
    });
    spkBarBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const level = Number(btn.dataset.level || "0");
        setVolume(level, true);
      });
    });

    function syncPowerHud(isOn: boolean) {
      if (powerHudBtn) {
        powerHudBtn.dataset.power = isOn ? "on" : "off";
        powerHudBtn.setAttribute("aria-pressed", isOn ? "true" : "false");
      }
      if (mobilePwrBtn) {
        mobilePwrBtn.dataset.power = isOn ? "on" : "off";
        mobilePwrBtn.setAttribute("aria-pressed", isOn ? "true" : "false");
      }
      if (powerHudLabel) {
        powerHudLabel.textContent = isOn ? "CRT PWR: ON" : "CRT PWR: OFF";
      }
    }

    function setMonitorPower(on: boolean, silent = false) {
      if (rebootTimer) {
        window.clearTimeout(rebootTimer);
        rebootTimer = undefined;
      }
      if (!silent) playPowerToggle(on);
      screen.screenRenderEngine.setPower(on);
      syncPowerHud(on);
      requestFrame(45);
      if (!on) {
        stopMusic();
        if (crtBrowser?.isActive()) {
          window.setTimeout(() => {
            if (!screen.screenRenderEngine.isPoweredOn()) {
              crtBrowser?.close();
            }
          }, 360);
        }
      }
    }

    function toggleMonitorPower() {
      const next = !screen.screenRenderEngine.isPoweredOn();
      setMonitorPower(next);
    }

    function rebootMonitor() {
      setMonitorPower(false);
      rebootTimer = window.setTimeout(() => {
        setMonitorPower(true);
      }, 750);
    }

    syncPowerHud(true);

    if (powerHudBtn) {
      powerHudBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleMonitorPower();
      });
    }

    window.addEventListener("crt-power-command", (ev: Event) => {
      const detail = (ev as CustomEvent<{ action: string }>).detail;
      if (!detail) return;
      if (detail.action === "off") setMonitorPower(false);
      else if (detail.action === "on") setMonitorPower(true);
      else if (detail.action === "toggle") toggleMonitorPower();
      else if (detail.action === "reboot") rebootMonitor();
    });

    const interactiveBezelButtons = [
      supercomputer.powerBtnMesh,
      supercomputer.volDownBtnMesh,
      supercomputer.volUpBtnMesh,
      supercomputer.muteBtnMesh,
    ];

    canvas.addEventListener(
      "pointermove",
      (event) => {
        checkIfTouch(event);
        if (mousedown) {
          computerParallax.x +=
            (event.clientX - mousedown.x) / (window.innerWidth * 0.5);
          computerParallax.x = valMap(computerParallax.x, [-1, 1], [-1, 1]);

          computerParallax.y +=
            (event.clientY - mousedown.y) / (window.innerHeight * 0.5);
          computerParallax.y = valMap(computerParallax.y, [-1, 1], [-1, 1]);

          mousedown = { x: event.clientX, y: event.clientY };
        } else if (event.pointerType === "mouse") {
          // Hover cue on 3D power & speaker volume buttons
          getPointerNdc(event);
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObjects(
            interactiveBezelButtons,
            false
          );
          canvas.style.cursor = hits.length > 0 ? "pointer" : "default";
        }
      },
      { passive: true }
    );

    canvas.addEventListener(
      "pointerdown",
      (event) => {
        pointerDownPos = { x: event.clientX, y: event.clientY };
        checkIfTouch(event);
        mousedown = { x: event.clientX, y: event.clientY };
      },
      { passive: true }
    );

    canvas.addEventListener("pointerup", (event) => {
      if (pointerDownPos) {
        const dist = Math.hypot(
          event.clientX - pointerDownPos.x,
          event.clientY - pointerDownPos.y
        );
        // Clean click (not drag) on 3D bezel power or speaker buttons
        if (dist < 8) {
          getPointerNdc(event);
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObjects(
            interactiveBezelButtons,
            false
          );
          if (hits.length > 0) {
            const hitObj = hits[0].object;
            if (hitObj === supercomputer.powerBtnMesh) {
              toggleMonitorPower();
            } else if (hitObj === supercomputer.volDownBtnMesh) {
              adjustVolume(-10, true);
            } else if (hitObj === supercomputer.volUpBtnMesh) {
              adjustVolume(10, true);
            } else if (hitObj === supercomputer.muteBtnMesh) {
              toggleMute(true);
            }
          }
        }
      }
      pointerDownPos = null;
    });

    document.addEventListener(
      "pointerup",
      (event) => {
        checkIfTouch(event);
        mousedown = null;
      },
      { passive: true }
    );

    // Animate — Visibility-aware, viewport-observed, single-RAF render loop
    const clock = new THREE.Clock();
    const lookAtTarget = new Vector3(0, 0, 0);
    const audioTelemetry: AudioFrameTelemetry = {
      volume: 70,
      muted: false,
      activity: 0,
      bassEnergy: 0,
      trebleEnergy: 0,
      streaming: false,
    };

    let rafId: number | null = null;
    let disposed = false;
    let isTabVisible = !document.hidden;
    let isHeroInViewport = true;
    let isCanvasIntersecting = true;
    let lastOpacity = -1;
    let reducedMotionDirtyFrames = 6; // Ensure initial CRT warm-up renders cleanly

    // Non-fixed hero stage sentinel (0..185vh) lets IntersectionObserver pause WebGL when scrolled into portfolio body
    const heroSentinel = document.createElement("div");
    heroSentinel.id = "webgl-stage-sentinel";
    heroSentinel.setAttribute("aria-hidden", "true");
    heroSentinel.style.cssText =
      "position:absolute;top:0;left:0;width:1px;height:185vh;pointer-events:none;z-index:-1;";
    document.body.prepend(heroSentinel);

    function syncHeroOpacity(opacity: number) {
      if (Math.abs(opacity - lastOpacity) <= 0.001) return;
      lastOpacity = opacity;
      const hidden = opacity <= 0.05;
      const opacityStr = `${opacity}`;

      canvas.style.opacity = opacityStr;
      canvas.style.pointerEvents = hidden ? "none" : "auto";
      if (hardwareHud) {
        hardwareHud.style.opacity = opacityStr;
        hardwareHud.style.pointerEvents = hidden ? "none" : "";
        if (hidden && eqDrawer) {
          setEqDrawerOpen(false);
        }
      }
      if (termScrollHud) {
        termScrollHud.style.opacity = opacityStr;
        termScrollHud.style.pointerEvents = hidden ? "none" : "auto";
      }
      if (mobileFabBar) {
        mobileFabBar.style.opacity = opacityStr;
        mobileFabBar.style.pointerEvents = hidden ? "none" : "auto";
      }
      if (mobileCmdDock) {
        mobileCmdDock.style.opacity = opacityStr;
        if (hidden) {
          mobileCmdDock.dataset.open = "false";
        }
      }
      if (mobileGamepad) {
        mobileGamepad.style.opacity = opacityStr;
      }
    }

    function canRender(): boolean {
      return !disposed && isTabVisible && isHeroInViewport && isCanvasIntersecting;
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function startLoop() {
      if (rafId !== null || !canRender()) return;
      resetDeltaTime();
      clock.getDelta();
      rafId = window.requestAnimationFrame(tick);
    }

    function requestFrame(frames = 4) {
      if (prefersReducedMotion) {
        reducedMotionDirtyFrames = Math.max(reducedMotionDirtyFrames, frames);
      }
      if (canRender() && rafId === null) {
        startLoop();
      }
    }

    const heroObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroSentinel) {
            isHeroInViewport = entry.isIntersecting;
          } else if (entry.target === canvas) {
            isCanvasIntersecting = entry.isIntersecting;
          }
        }
        if (canRender()) {
          requestFrame(4);
        } else {
          // Ensure faded-out state is cleanly synced before pausing GPU work
          if (!isHeroInViewport) syncHeroOpacity(0);
          stopLoop();
        }
      },
      {
        threshold: 0,
        rootMargin: "120px 0px 120px 0px",
      }
    );
    heroObserver.observe(heroSentinel);
    heroObserver.observe(canvas);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        requestFrame(4);
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onScrollWake = () => {
      const opacity = valMap(scroll, [1.2, 1.75], [1, 0]);
      syncHeroOpacity(opacity);
      if (opacity > 0.005) {
        requestFrame(4);
      }
    };
    window.addEventListener("scroll", onScrollWake, { passive: true });

    // Wake on-demand reduced-motion rendering on user interaction
    const onUserInteractionWake = () => {
      if (prefersReducedMotion) requestFrame(8);
    };
    window.addEventListener("keydown", onUserInteractionWake, { passive: true });
    canvas.addEventListener("pointermove", onUserInteractionWake, { passive: true });
    canvas.addEventListener("pointerup", onUserInteractionWake, { passive: true });

    const tick = () => {
      rafId = null;
      if (!canRender()) return;

      stats.begin();

      const deltaTime = DeltaTime();
      const elapsedTime = clock.getElapsedTime();

      const zoomFac = valMap(scroll, [0, 1], [0, 1]);

      // Pull camera back on scroll to reveal full supercomputer mainframe
      camera.position.z = valMap(
        scroll,
        [0, 1],
        [-2.55 - sizes.portraitOffset, -7.2 - sizes.portraitOffset]
      );

      const isPortrait = sizes.height > sizes.width;
      const idleSway = prefersReducedMotion
        ? 0
        : Math.sin(elapsedTime * 0.35) * 0.03 * zoomFac;

      // Smooth 3D showcase orbit & tilt on scroll (nudge slightly up on portrait mobile so CRT stays centered above bottom bar)
      supercomputer.group.position.x =
        controlProps.computerHorizontal * zoomFac;
      supercomputer.group.position.y = valMap(
        scroll,
        [0, 1],
        [isPortrait ? 0.14 : 0, controlProps.computerHeight]
      );
      supercomputer.group.rotation.y =
        controlProps.computerAngle * zoomFac + idleSway;
      supercomputer.group.rotation.x = valMap(scroll, [0, 1], [0, 0.14]);

      const targetCamX = computerParallax.x * valMap(scroll, [0, 1], [0.25, 3.2]);
      const targetCamY = computerParallax.y * valMap(scroll, [0, 1], [0.25, 1.2]);
      camera.position.x = targetCamX * 0.1 + camera.position.x * 0.9;
      camera.position.y = targetCamY * 0.1 + camera.position.y * 0.9;

      lookAtTarget.set(0, -0.1 * zoomFac, 0);
      camera.lookAt(lookAtTarget);

      const opacity = valMap(scroll, [1.2, 1.75], [1, 0]);
      syncHeroOpacity(opacity);

      // Skip GPU rendering completely once scrolled past the hero fade threshold
      if (opacity <= 0.005) {
        stats.end();
        return;
      }

      const powerLevel = screen.screenRenderEngine.getPowerLevel();
      const browserActive = Boolean(crtBrowser?.isActive());
      fillAudioTelemetry(
        audioTelemetry,
        Boolean(crtBrowser?.isStreamingAudio())
      );

      screen.tick(deltaTime, elapsedTime, browserActive);
      supercomputer.tick(elapsedTime, powerLevel, audioTelemetry);
      crtBrowser?.tick(camera, supercomputer.group, opacity, powerLevel);

      renderer.setRenderTarget(null);
      renderer.render(scene, camera);

      stats.end();

      // Under prefers-reduced-motion, pause once transitions/interactions settle
      if (prefersReducedMotion) {
        const needsMore =
          screen.screenRenderEngine.isTransitioning() ||
          screen.gameEngine.isActive() ||
          browserActive ||
          Math.abs(targetCamX - camera.position.x) > 0.005 ||
          Math.abs(targetCamY - camera.position.y) > 0.005 ||
          reducedMotionDirtyFrames > 0;
        if (reducedMotionDirtyFrames > 0) reducedMotionDirtyFrames--;
        if (!needsMore) return;
      }

      if (canRender()) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const cleanup = () => {
      if (disposed) return;
      disposed = true;
      stopLoop();
      heroObserver.disconnect();
      heroSentinel.remove();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScrollWake);
      window.removeEventListener("keydown", onUserInteractionWake);
      canvas.removeEventListener("pointermove", onUserInteractionWake);
      canvas.removeEventListener("pointerup", onUserInteractionWake);
      unsubSceneTheme();
      unsubAudioHud();
      screen.dispose();
      renderer.dispose();
    };
    window.addEventListener("pagehide", cleanup);

    startLoop();
  });
}
