import * as THREE from "three";
import { Font, FontLoader } from "three/examples/jsm/loaders/FontLoader.js";

type Assists = {
  publicPixelFont: Font;
  chillFont: Font;
  environmentMapTexture: THREE.CubeTexture;
};

function loadAssists(callback: (assists: Assists) => any) {
  const assists: any = {};

  const loadingDOM = document.querySelector("#loading");
  const loadingItemsDOM = document.querySelector("#loading-items");
  const loadingBarDOM = document.querySelector("#loading-bar-progress");

  const manager = new THREE.LoadingManager();
  let settled = false;

  function dismissLoader(hideBackup: boolean) {
    if (hideBackup) {
      const heroBackup = document.getElementById("hero-backup");
      if (heroBackup) heroBackup.style.display = "none";
    }
    document.documentElement.classList.remove("is-loading");
    window.requestAnimationFrame(() => {
      if (loadingDOM) (loadingDOM as HTMLElement).style.opacity = "0";
    });
    window.setTimeout(() => {
      if (loadingDOM) (loadingDOM as HTMLElement).style.display = "none";
    }, 420);
  }

  function finishFallback(reason: string) {
    if (settled) return;
    settled = true;
    if (loadingItemsDOM) {
      loadingItemsDOM.textContent = reason;
    }
    dismissLoader(false);
  }

  // Safety timeout: never trap visitors on the boot loader if assets fail or stall
  const safetyTimer = window.setTimeout(() => {
    finishFallback("FALLBACK MODE // LOADING PORTFOLIO CONTENT");
  }, 8000);

  manager.onError = function () {
    window.clearTimeout(safetyTimer);
    finishFallback("ASSET LOAD INTERRUPTED // FALLBACK MODE");
  };

  manager.onLoad = function () {
    if (settled) return;
    settled = true;
    window.clearTimeout(safetyTimer);

    if (loadingItemsDOM) {
      loadingItemsDOM.textContent = `PS-LINUX MAINFRAME READY // LINK ESTABLISHED`;
    }

    window.setTimeout(() => {
      try {
        callback(assists as Assists);
        dismissLoader(true);
      } catch {
        dismissLoader(false);
      }
    }, 220);
  };

  manager.onProgress = function (url, itemsLoaded, itemsTotal) {
    if (!loadingItemsDOM || !loadingBarDOM) return;
    (loadingBarDOM as HTMLElement).style.transform = `scaleX(${
      itemsLoaded / itemsTotal
    })`;
    const shortName = url.split("/").pop() || url;
    loadingItemsDOM.textContent = `[${itemsLoaded}/${itemsTotal}] MOUNTING MODULE :: ${shortName}`;
  };

  const base = import.meta.env.BASE_URL;

  // Fonts for 3D CRT terminal
  const fontLoader = new FontLoader(manager);
  fontLoader.load(`${base}fonts/public-pixel.json`, (font) => {
    assists.publicPixelFont = font;
  });
  fontLoader.load(`${base}fonts/chill.json`, (font) => {
    assists.chillFont = font;
  });

  // Environment cubemap for metallic mainframe PBR reflections
  const cubeTextureLoader = new THREE.CubeTextureLoader(manager);
  cubeTextureLoader.load(
    [
      `${base}textures/environmentMap/px.jpg`,
      `${base}textures/environmentMap/nx.jpg`,
      `${base}textures/environmentMap/py.jpg`,
      `${base}textures/environmentMap/ny.jpg`,
      `${base}textures/environmentMap/pz.jpg`,
      `${base}textures/environmentMap/nz.jpg`,
    ],
    (tex) => {
      assists.environmentMapTexture = tex;
    }
  );
}

export { loadAssists };
export type { Assists };
