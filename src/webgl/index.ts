import * as THREE from "three";
import DeltaTime from "../DeltaTime";
import Screen from "./screen/";
import Stats from "stats.js";
import { loadAssists } from "./loader";
import { buildSupercomputer } from "./supercomputer";
import { createYouTubeScreen } from "./youtubeScreen";
import { Vector3 } from "three";
import { getTheme, onThemeChange, ThemeMode } from "../theme";
import {
  adjustBass,
  adjustTreble,
  adjustVolume,
  AudioChangeDetail,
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
    if (!canvas) console.error("no canvas");

    const sizes = {
      width: document.documentElement.clientWidth,
      height: window.innerHeight,
      portraitOffset: valMap(
        window.innerHeight / document.documentElement.clientWidth,
        [0.75, 1.75],
        [0, 2.2]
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

    // Raycaster for 3D Monitor Power Button interaction
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    function getPointerNdc(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      pointerNdc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }

    // Renderer (alpha: true lets #binary-bg animate behind the 3D supercomputer)
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;

    let youtubeScreen: ReturnType<typeof createYouTubeScreen> | undefined;

    function updateCanvasSize(width: number, height: number) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      youtubeScreen?.resize(width, height);
    }

    window.addEventListener(
      "resize",
      () => {
        viewHeight = document.documentElement.clientHeight;
        sizes.width = document.documentElement.clientWidth;
        sizes.height = window.innerHeight;
        updateCanvasSize(sizes.width, sizes.height);
        sizes.portraitOffset = valMap(
          sizes.height / sizes.width,
          [0.8, 1.8],
          [0, 2.5]
        );
      },
      { passive: true }
    );

    // Interactive CRT Screen Engine + Terminal
    const screen = Screen(assists, renderer);

    // Build Procedural 3D Supercomputer Mainframe Terminal
    const supercomputer = buildSupercomputer(
      screen.screenRenderEngine.material,
      assists.environmentMapTexture
    );
    scene.add(supercomputer.group);

    // 3D-synced YouTube CRT Overlay (launched via `youtube` / `yt` terminal command)
    youtubeScreen = createYouTubeScreen(sizes.width, sizes.height, () => {
      // Pause built-in synth music and close any running game so audio doesn't clash
      stopMusic();
      window.dispatchEvent(
        new CustomEvent("crt-game-command", { detail: { action: "stop" } })
      );
      if (!screen.screenRenderEngine.isPoweredOn()) {
        setMonitorPower(true);
      }
    });

    // Stop YouTube if a CRT arcade game launches
    window.addEventListener("crt-game-command", (ev: Event) => {
      const detail = (ev as CustomEvent<{ action: string }>).detail;
      if (detail?.action === "start") {
        if (youtubeScreen?.isActive()) youtubeScreen.stop();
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
    onThemeChange(applySceneTheme);

    // Sync Power + Stereo Speaker HUD controls
    const hardwareHud = document.getElementById("crt-hardware-hud");
    const termScrollHud = document.getElementById("crt-term-scroll-hud");
    const termScrollUpBtn = document.getElementById("term-scroll-up");
    const termScrollDownBtn = document.getElementById("term-scroll-down");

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
      const litCount = effectivelyMuted ? 0 : Math.ceil((detail.volume / 100) * 5);
      spkBarBtns.forEach((btn, idx) => {
        btn.classList.toggle("is-lit", idx < litCount);
      });

      const playGlyph = detail.musicPlaying ? "❚❚" : "▶";
      if (spkMusicIcon) spkMusicIcon.textContent = playGlyph;
      if (musicPlayIcon) musicPlayIcon.textContent = playGlyph;
      if (spkMusicBtn) {
        spkMusicBtn.setAttribute("aria-pressed", detail.musicPlaying ? "true" : "false");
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
    onAudioChange((detail) => syncSpeakerHud(detail));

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
      if (!on) {
        stopMusic();
        if (youtubeScreen?.isActive()) {
          window.setTimeout(() => {
            if (!screen.screenRenderEngine.isPoweredOn()) {
              youtubeScreen?.stop();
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

    // Animate
    const clock = new THREE.Clock();
    const tick = () => {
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

      // Smooth 3D showcase orbit & tilt on scroll
      supercomputer.group.position.x =
        controlProps.computerHorizontal * zoomFac;
      supercomputer.group.position.y = valMap(
        scroll,
        [0, 1],
        [0, controlProps.computerHeight]
      );
      supercomputer.group.rotation.y =
        controlProps.computerAngle * zoomFac +
        Math.sin(elapsedTime * 0.35) * 0.03 * zoomFac;
      supercomputer.group.rotation.x = valMap(scroll, [0, 1], [0, 0.14]);

      camera.position.x =
        computerParallax.x * valMap(scroll, [0, 1], [0.25, 3.2]) * 0.1 +
        camera.position.x * 0.9;
      camera.position.y =
        computerParallax.y * valMap(scroll, [0, 1], [0.25, 1.2]) * 0.1 +
        camera.position.y * 0.9;

      camera.lookAt(new Vector3(0, -0.1 * zoomFac, 0));

      const opacity = valMap(scroll, [1.2, 1.75], [1, 0]);
      canvas.style.opacity = `${opacity}`;
      canvas.style.pointerEvents = opacity <= 0.05 ? "none" : "auto";
      if (hardwareHud) {
        hardwareHud.style.opacity = `${opacity}`;
        hardwareHud.style.pointerEvents = opacity <= 0.05 ? "none" : "auto";
      }
      if (termScrollHud) {
        termScrollHud.style.opacity = `${opacity}`;
        termScrollHud.style.pointerEvents = opacity <= 0.05 ? "none" : "auto";
      }

      const powerLevel = screen.screenRenderEngine.getPowerLevel();
      const audioState = getAudioState();
      screen.tick(deltaTime, elapsedTime);
      supercomputer.tick(elapsedTime, powerLevel, {
        volume: audioState.volume,
        muted: audioState.muted,
        activity: audioState.activity,
        bassEnergy: audioState.bassEnergy,
        trebleEnergy: audioState.trebleEnergy,
        streaming: Boolean(youtubeScreen?.isActive()),
      });
      youtubeScreen?.tick(camera, supercomputer.group, opacity, powerLevel);

      renderer.setRenderTarget(null);
      renderer.render(scene, camera);

      stats.end();
      window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);
  });
}
