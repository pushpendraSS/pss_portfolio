import * as THREE from "three";
import {
  CSS3DObject,
  CSS3DRenderer,
} from "three/examples/jsm/renderers/CSS3DRenderer.js";
import {
  extractYouTubeTarget,
  YOUTUBE_PRESETS,
  YouTubeCommandDetail,
} from "../terminal/applications/youtube";
import {
  adjustVolume,
  getAudioState,
  onAudioChange,
  toggleMute,
} from "../audio";

const CSS_SCALE = 400;
const SCREEN_W_PX = Math.round(2.08 * CSS_SCALE); // 832px — tucked cleanly inside 2.12 bezel
const SCREEN_H_PX = Math.round(1.56 * CSS_SCALE); // 624px — tucked cleanly inside 1.60 bezel

export type YouTubeScreenHandle = {
  play: (videoId: string, startSeconds?: number, label?: string) => void;
  stop: () => void;
  isActive: () => boolean;
  resize: (width: number, height: number) => void;
  tick: (
    camera: THREE.PerspectiveCamera,
    computerGroup: THREE.Group,
    scrollOpacity: number,
    powerLevel: number
  ) => void;
};

export function createYouTubeScreen(
  width: number,
  height: number,
  onOpen?: () => void,
  onClose?: () => void
): YouTubeScreenHandle {
  const cssScene = new THREE.Scene();
  const cssCamera = new THREE.PerspectiveCamera(
    48,
    width / height,
    0.1 * CSS_SCALE,
    100 * CSS_SCALE
  );

  const cssRenderer = new CSS3DRenderer();
  cssRenderer.setSize(width, height);
  cssRenderer.domElement.className = "crt-youtube-layer";
  cssRenderer.domElement.style.display = "none";
  document.body.appendChild(cssRenderer.domElement);

  const cssAnchor = new THREE.Group();
  cssScene.add(cssAnchor);

  // Build CRT-styled YouTube container element
  const shell = document.createElement("div");
  shell.className = "crt-yt-shell";
  shell.style.width = `${SCREEN_W_PX}px`;
  shell.style.height = `${SCREEN_H_PX}px`;

  // Top CRT Chrome Bar
  const header = document.createElement("div");
  header.className = "crt-yt-header";

  const statusWrap = document.createElement("div");
  statusWrap.className = "crt-yt-status";
  const led = document.createElement("span");
  led.className = "crt-yt-led";
  const titleSpan = document.createElement("span");
  titleSpan.className = "crt-yt-title";
  titleSpan.textContent = "YT_CRT // READY";
  statusWrap.append(led, titleSpan);

  // Quick preset buttons + inline URL/ID form
  const controls = document.createElement("div");
  controls.className = "crt-yt-controls";

  const presetWrap = document.createElement("div");
  presetWrap.className = "crt-yt-presets";
  for (const preset of YOUTUBE_PRESETS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "crt-yt-chip";
    btn.textContent = preset.label;
    btn.title = preset.title;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      play(preset.videoId, undefined, preset.title);
    });
    presetWrap.appendChild(btn);
  }

  const quickForm = document.createElement("form");
  quickForm.className = "crt-yt-form";
  const quickInput = document.createElement("input");
  quickInput.type = "text";
  quickInput.className = "crt-yt-input";
  quickInput.placeholder = "Paste YouTube URL / ID...";
  quickInput.setAttribute("aria-label", "YouTube URL or video ID");
  quickInput.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Escape") {
      stop();
    }
  });
  quickForm.addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const parsed = extractYouTubeTarget(quickInput.value);
    if (parsed) {
      play(parsed.videoId, parsed.startSeconds, parsed.label);
      quickInput.value = "";
      quickInput.blur();
    } else {
      quickInput.classList.add("is-invalid");
      window.setTimeout(() => quickInput.classList.remove("is-invalid"), 700);
    }
  });
  quickForm.appendChild(quickInput);

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "crt-yt-close";
  closeBtn.textContent = "× EXIT";
  closeBtn.title = "Close YouTube and return to terminal (Esc)";
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stop();
  });

  // Compact on-screen speaker volume controls inside the CRT YouTube header
  const volWrap = document.createElement("div");
  volWrap.className = "crt-yt-vol";

  const volMuteBtn = document.createElement("button");
  volMuteBtn.type = "button";
  volMuteBtn.className = "crt-yt-chip";
  volMuteBtn.title = "Mute / Unmute speakers";
  volMuteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMute(false);
  });

  const volDownBtn = document.createElement("button");
  volDownBtn.type = "button";
  volDownBtn.className = "crt-yt-chip";
  volDownBtn.textContent = "−";
  volDownBtn.title = "Volume Down";
  volDownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    adjustVolume(-10, false);
  });

  const volReadout = document.createElement("span");
  volReadout.className = "crt-yt-vol-readout";

  const volUpBtn = document.createElement("button");
  volUpBtn.type = "button";
  volUpBtn.className = "crt-yt-chip";
  volUpBtn.textContent = "+";
  volUpBtn.title = "Volume Up";
  volUpBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    adjustVolume(10, false);
  });

  volWrap.append(volMuteBtn, volDownBtn, volReadout, volUpBtn);

  controls.append(presetWrap, volWrap, quickForm, closeBtn);
  header.append(statusWrap, controls);

  // Viewport + iframe + subtle CRT glass overlay
  const viewport = document.createElement("div");
  viewport.className = "crt-yt-viewport";

  const iframe = document.createElement("iframe");
  iframe.className = "crt-yt-iframe";
  iframe.title = "YouTube player on supercomputer CRT screen";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";

  const scanlines = document.createElement("div");
  scanlines.className = "crt-yt-scanlines";
  scanlines.setAttribute("aria-hidden", "true");

  viewport.append(iframe, scanlines);
  shell.append(header, viewport);

  // Mount into 3D scene matching supercomputer.screenMesh orientation
  const cssObject = new CSS3DObject(shell);
  cssObject.rotation.y = Math.PI;
  cssObject.position.set(0, 0, -0.05 * CSS_SCALE);
  cssObject.visible = false;
  cssAnchor.add(cssObject);

  let active = false;

  function sendYouTubePlayerCommand(func: string, args: unknown[] = []) {
    if (!active || !iframe.contentWindow) return;
    try {
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: "command", func, args }),
        "*"
      );
    } catch {
      // Ignore cross-origin frame readiness races
    }
  }

  function syncYouTubeAudio(vol: number, isMuted: boolean) {
    volMuteBtn.textContent = isMuted || vol === 0 ? "MUTE" : "SPK";
    volMuteBtn.classList.toggle("is-muted", isMuted || vol === 0);
    volReadout.textContent = `${isMuted ? 0 : vol}%`;

    if (!active) return;
    if (isMuted || vol === 0) {
      sendYouTubePlayerCommand("mute");
    } else {
      sendYouTubePlayerCommand("unMute");
      sendYouTubePlayerCommand("setVolume", [vol]);
    }
  }

  const initialAudio = getAudioState();
  syncYouTubeAudio(initialAudio.volume, initialAudio.muted);
  onAudioChange(({ volume, muted }) => syncYouTubeAudio(volume, muted));

  iframe.addEventListener("load", () => {
    if (!active) return;
    const state = getAudioState();
    // Apply current supercomputer speaker level once YouTube player initializes
    window.setTimeout(() => {
      syncYouTubeAudio(state.volume, state.muted);
    }, 650);
    window.setTimeout(() => {
      syncYouTubeAudio(state.volume, state.muted);
    }, 1500);
  });

  function play(videoId: string, startSeconds?: number, label?: string) {
    const state = getAudioState();
    const params = new URLSearchParams({
      autoplay: "1",
      rel: "0",
      modestbranding: "1",
      playsinline: "1",
      enablejsapi: "1",
      origin: window.location.origin,
    });
    if (state.muted || state.volume === 0) {
      params.set("mute", "1");
    }
    if (startSeconds && startSeconds > 0) {
      params.set("start", String(startSeconds));
    }

    iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(
      videoId
    )}?${params.toString()}`;
    titleSpan.textContent = label
      ? `YT_CRT // ${label.toUpperCase()}`
      : `YT_CRT // ${videoId}`;

    active = true;
    cssObject.visible = true;
    cssRenderer.domElement.style.display = "block";
    document.documentElement.dataset.youtubeOpen = "true";

    // Blur hidden terminal input so keys don't type behind the video
    const textarea = document.getElementById("textarea");
    if (textarea instanceof HTMLInputElement || textarea instanceof HTMLTextAreaElement) {
      textarea.blur();
    }

    onOpen?.();
  }

  function stop() {
    if (!active) return;
    active = false;
    iframe.src = "about:blank";
    cssObject.visible = false;
    cssRenderer.domElement.style.display = "none";
    document.documentElement.dataset.youtubeOpen = "false";
    onClose?.();
  }

  // Listen for terminal `youtube` / `yt` commands
  window.addEventListener("crt-youtube-command", (ev: Event) => {
    const detail = (ev as CustomEvent<YouTubeCommandDetail>).detail;
    if (!detail) return;
    if (detail.action === "play") {
      play(detail.videoId, detail.startSeconds, detail.label);
    } else if (detail.action === "stop") {
      stop();
    }
  });

  // Escape key returns cleanly to the terminal
  window.addEventListener("keydown", (e) => {
    if (active && e.key === "Escape") {
      e.preventDefault();
      stop();
    }
  });

  function resize(w: number, h: number) {
    cssCamera.aspect = w / h;
    cssCamera.updateProjectionMatrix();
    cssRenderer.setSize(w, h);
  }

  function tick(
    camera: THREE.PerspectiveCamera,
    computerGroup: THREE.Group,
    scrollOpacity: number,
    powerLevel: number
  ) {
    if (!active) return;

    const pwr = Math.max(0, Math.min(1, powerLevel));
    const isVisible = scrollOpacity > 0.05 && pwr > 0.04;

    cssRenderer.domElement.style.opacity = `${scrollOpacity}`;
    cssRenderer.domElement.style.visibility = isVisible ? "visible" : "hidden";
    shell.style.pointerEvents = isVisible ? "auto" : "none";

    if (!isVisible) return;

    // Two-stage CRT power-collapse animation matching noise.frag
    if (pwr < 0.995) {
      const vPhase = Math.max(0, Math.min(1, (pwr - 0.42) / 0.58));
      const hPhase = Math.max(0, Math.min(1, pwr / 0.42));
      const vScale = 0.02 + 0.98 * (vPhase * vPhase * (3 - 2 * vPhase));
      const hScale = 0.02 + 0.98 * (hPhase * hPhase);
      viewport.style.transform = `scale(${hScale.toFixed(3)}, ${vScale.toFixed(
        3
      )})`;
      header.style.opacity = `${Math.min(1, vPhase * 1.4)}`;
    } else {
      viewport.style.transform = "";
      header.style.opacity = "1";
    }

    // Mirror WebGL camera & supercomputer transforms in 1:1 CSS pixel space
    cssCamera.fov = camera.fov;
    cssCamera.aspect = camera.aspect;
    cssCamera.position.copy(camera.position).multiplyScalar(CSS_SCALE);
    cssCamera.quaternion.copy(camera.quaternion);
    cssCamera.updateProjectionMatrix();

    cssAnchor.position.copy(computerGroup.position).multiplyScalar(CSS_SCALE);
    cssAnchor.quaternion.copy(computerGroup.quaternion);

    cssRenderer.render(cssScene, cssCamera);
  }

  return {
    play,
    stop,
    isActive: () => active,
    resize,
    tick,
  };
}
