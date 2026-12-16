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

export default function ScreenRenderEngine(
  assists: Assists,
  renderer: THREE.WebGLRenderer,
  sceneRTT: THREE.Scene
) {
  const resolution = 512 + 64;

  const cameraRTT = new THREE.OrthographicCamera(-0.1, 1.496, 0.1, -1.1, 1, 3);
  sceneRTT.add(cameraRTT);
  cameraRTT.position.set(0, 0, 1);

  const rtTexture = new THREE.WebGLRenderTarget(resolution * 1.33, resolution, {
    format: THREE.RGBFormat,
  });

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
  const tick = (deltaTime: number, elapsedTime: number) => {
    // Animate CRT power level smoothly (snappy turn-off, authentic warm-up turn-on)
    if (powerLevel !== powerTarget) {
      const rate = powerTarget > powerLevel ? 1.35 : 2.1;
      const step = deltaTime * rate;
      if (powerLevel < powerTarget) {
        powerLevel = Math.min(powerTarget, powerLevel + step);
      } else {
        powerLevel = Math.max(powerTarget, powerLevel - step);
      }
    }

    shaderToScreen.shader.uniforms.uTime.value = elapsedTime;
    shaderToScreen.shader.uniforms.uProgress.value = uProgress;
    shaderToScreen.shader.uniforms.uPower.value = powerLevel;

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

  return {
    tick,
    material,
    setPower,
    togglePower,
    isPoweredOn,
    getPowerLevel,
  };
}
