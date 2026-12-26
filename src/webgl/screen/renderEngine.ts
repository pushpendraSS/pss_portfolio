import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
// @ts-ignore
import vertexShader from "../shaders/vertex.vert?raw";
// @ts-ignore
import noiseFragmentShader from "../shaders/noise.frag?raw";
import { Lag } from "./lag";
import { ShaderToScreen } from "./shaderToScreen";
import { Assists } from "../loader";
import { getTheme, ThemeMode } from "../../theme";

export default function ScreenRenderEngine(
  assists: Assists,
  renderer: THREE.WebGLRenderer,
  sceneRTT: THREE.Scene,
  isMobile = false
) {
  // Adaptive offscreen CRT resolution cuts mobile GPU fill-rate by ~40% with crisp readability
  const resolution = isMobile ? 448 : 512 + 64;

  const cameraRTT = new THREE.OrthographicCamera(-0.1, 1.496, 0.1, -1.1, 1, 3);
  sceneRTT.add(cameraRTT);
  cameraRTT.position.set(0, 0, 1);

  const rtTexture = new THREE.WebGLRenderTarget(
    Math.round(resolution * 1.33),
    resolution,
    {
      format: THREE.RGBFormat,
      stencilBuffer: false,
    }
  );

  const composer = new EffectComposer(renderer, rtTexture);
  composer.renderToScreen = false;

  const renderPass = new RenderPass(sceneRTT, cameraRTT);
  composer.addPass(renderPass);

  // Subtle phosphor bloom so text stays calm and softly faded rather than glaring
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(128, 128),
    0.34,
    0.35,
    0.14
  );
  composer.addPass(bloomPass);

  const lag = new Lag(composer.readBuffer, resolution * 1.33, resolution);

  // CRT Power State (boots smoothly from 0 -> 1 on startup)
  let powerTarget = 1;
  let powerLevel = 0.001;

  // Theme State (0 = dark phosphor CRT, 1 = crisp white terminal CRT)
  const initialLight = getTheme() === "light" ? 1 : 0;
  let lightTarget = initialLight;
  let lightLevel = initialLight;

  const setPower = (on: boolean) => {
    powerTarget = on ? 1 : 0;
  };
  const togglePower = () => {
    powerTarget = powerTarget > 0.5 ? 0 : 1;
    return powerTarget > 0.5;
  };
  const isPoweredOn = () => powerTarget > 0.5;
  const getPowerLevel = () => powerLevel;

  let uProgress = 1.2;
  let offGlassSettled = false;

  const tick = (
    deltaTime: number,
    elapsedTime: number,
    occludedByOverlay = false
  ) => {
    // Animate CRT power level smoothly (snappy turn-off, authentic warm-up turn-on)
    if (powerLevel !== powerTarget) {
      offGlassSettled = false;
      const rate = powerTarget > powerLevel ? 1.35 : 2.1;
      const step = deltaTime * rate;
      if (powerLevel < powerTarget) {
        powerLevel = Math.min(powerTarget, powerLevel + step);
      } else {
        powerLevel = Math.max(powerTarget, powerLevel - step);
      }
    }

    if (lightLevel !== lightTarget) {
      offGlassSettled = false;
      const step = deltaTime * 4.5;
      if (lightLevel < lightTarget) {
        lightLevel = Math.min(lightTarget, lightLevel + step);
      } else {
        lightLevel = Math.max(lightTarget, lightLevel - step);
      }
    }

    // Skip expensive offscreen CRT passes when screen is completely powered off or occluded by the 3D CRT browser
    const isFullyOff = powerLevel <= 0.002 && powerTarget === 0;
    if (occludedByOverlay && powerLevel >= 0.995 && lightLevel === lightTarget) {
      return;
    }

    shaderToScreen.shader.uniforms.uTime.value = elapsedTime;
    shaderToScreen.shader.uniforms.uProgress.value = uProgress;
    shaderToScreen.shader.uniforms.uPower.value = powerLevel;
    shaderToScreen.shader.uniforms.uLightMode.value = lightLevel;

    if (isFullyOff) {
      if (!offGlassSettled) {
        shaderToScreen.render(renderer);
        offGlassSettled = true;
      }
      return;
    }

    shaderToScreen.render(renderer);

    uProgress -= deltaTime * 0.2;
    if (uProgress < 0) uProgress = 1.2;

    lag.render(renderer);
    composer.render();
  };

  const environmentMapTexture = assists.environmentMapTexture;
  environmentMapTexture.encoding = THREE.sRGBEncoding;

  const shaderToScreen = new ShaderToScreen(
    {
      uniforms: {
        uDiffuse: { value: lag.outputTexture.texture },
        uTime: { value: 1 },
        uProgress: { value: 1.2 },
        uPower: { value: powerLevel },
        uLightMode: { value: lightLevel },
      },
      vertexShader: vertexShader,
      fragmentShader: noiseFragmentShader,
    },
    resolution * 1.33,
    resolution
  );

  shaderToScreen.outputTexture.texture.encoding = THREE.sRGBEncoding;
  const material = new THREE.MeshStandardMaterial();
  material.metalness = 0.05;
  material.roughness = 0.18;
  material.envMap = environmentMapTexture;
  material.envMapIntensity = 0.55;
  material.map = shaderToScreen.outputTexture.texture;
  material.emissive = new THREE.Color(0xffffff);
  material.emissiveMap = shaderToScreen.outputTexture.texture;
  material.emissiveIntensity = 0;

  const setTheme = (theme: ThemeMode) => {
    const isLight = theme === "light";
    lightTarget = isLight ? 1 : 0;
    sceneRTT.background = new THREE.Color(isLight ? 0xfafcfb : 0x000000);
    // Disable UnrealBloomPass in light mode so white background never blooms over dark text
    bloomPass.enabled = !isLight;
    bloomPass.strength = isLight ? 0.0 : 0.34;
    if (isLight) {
      // Pure self-illuminated crisp white terminal screen free of ambient shadows or room reflections
      material.color.setHex(0x000000);
      material.emissiveIntensity = 1.0;
      material.metalness = 0.0;
      material.roughness = 0.45;
      material.envMap = null;
      material.envMapIntensity = 0;
    } else {
      material.color.setHex(0xffffff);
      material.emissiveIntensity = 0.0;
      material.metalness = 0.05;
      material.roughness = 0.18;
      material.envMap = environmentMapTexture;
      material.envMapIntensity = 0.55;
    }
    material.needsUpdate = true;
  };

  setTheme(getTheme());

  const dispose = () => {
    rtTexture.dispose();
    bloomPass.dispose();
    lag.dispose();
    shaderToScreen.dispose();
    material.dispose();
  };

  return {
    tick,
    material,
    setPower,
    togglePower,
    isPoweredOn,
    getPowerLevel,
    setTheme,
    isTransitioning: () =>
      powerLevel !== powerTarget || lightLevel !== lightTarget,
    dispose,
  };
}
