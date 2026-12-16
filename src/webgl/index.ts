import * as THREE from "three";
import DeltaTime from "../DeltaTime";
import Screen from "./screen/";
import Stats from "stats.js";
import { loadAssists } from "./loader";
import { buildSupercomputer } from "./supercomputer";
import { Vector3 } from "three";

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

    function updateCanvasSize(width: number, height: number) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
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

    // Sync Power HUD button state
    const powerHudBtn = document.getElementById("crt-power-btn");
    const powerHudLabel = document.getElementById("crt-power-label");
    let rebootTimer: number | undefined;

    function syncPowerHud(isOn: boolean) {
      if (powerHudBtn) {
        powerHudBtn.dataset.power = isOn ? "on" : "off";
        powerHudBtn.setAttribute("aria-pressed", isOn ? "true" : "false");
      }
      if (powerHudLabel) {
        powerHudLabel.textContent = isOn ? "CRT PWR: ON" : "CRT PWR: OFF";
      }
    }

    function setMonitorPower(on: boolean) {
      if (rebootTimer) {
        window.clearTimeout(rebootTimer);
        rebootTimer = undefined;
      }
      screen.screenRenderEngine.setPower(on);
      syncPowerHud(on);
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
          // Hover cue on 3D power button
          getPointerNdc(event);
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObject(
            supercomputer.powerBtnMesh,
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
        // Clean click (not drag) on 3D bezel power button toggles CRT power
        if (dist < 8) {
          getPointerNdc(event);
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObject(
            supercomputer.powerBtnMesh,
            false
          );
          if (hits.length > 0) {
            toggleMonitorPower();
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
      if (powerHudBtn) {
        powerHudBtn.style.opacity = `${opacity}`;
        powerHudBtn.style.pointerEvents = opacity <= 0.05 ? "none" : "auto";
      }

      screen.tick(deltaTime, elapsedTime);
      supercomputer.tick(
        elapsedTime,
        screen.screenRenderEngine.getPowerLevel()
      );

      renderer.setRenderTarget(null);
      renderer.render(scene, camera);

      stats.end();
      window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);
  });
}
