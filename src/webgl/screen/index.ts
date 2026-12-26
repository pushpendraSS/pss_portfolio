import * as THREE from "three";
import ScreenRenderEngine from "./renderEngine";
import ScreenTextEngine from "./textEngine";
import CoderScene, { CoderSceneHandle } from "./coderScene";
import GameEngine from "./gameEngine";
import { Assists } from "../loader";
import Terminal from "../../terminal";
import { ThemeMode } from "../../theme";

export default function Screen(
  assists: Assists,
  renderer: THREE.WebGLRenderer,
  isMobile = false
) {
  const sceneRTT = new THREE.Scene();

  let coderScene: CoderSceneHandle | undefined;
  const screenTextEngine = ScreenTextEngine(
    assists,
    sceneRTT,
    () => {
      coderScene?.triggerKeystroke();
    },
    () => {
      if (coderScene) coderScene.group.visible = false;
    }
  );

  coderScene = CoderScene(screenTextEngine.rootGroup);
  const gameEngine = GameEngine(sceneRTT, screenTextEngine.rootGroup);

  const screenRenderEngine = ScreenRenderEngine(
    assists,
    renderer,
    sceneRTT,
    isMobile
  );

  Terminal(screenTextEngine);

  const setTheme = (theme: ThemeMode) => {
    screenTextEngine.setTheme(theme);
    coderScene?.setTheme(theme);
    gameEngine.setTheme(theme);
    screenRenderEngine.setTheme(theme);
  };

  const tick = (
    deltaTime: number,
    elapsedTime: number,
    occludedByOverlay = false
  ) => {
    const isPoweredOff =
      !screenRenderEngine.isPoweredOn() &&
      screenRenderEngine.getPowerLevel() <= 0.002;

    if (!occludedByOverlay && !isPoweredOff) {
      if (gameEngine.isActive()) {
        gameEngine.tick(deltaTime, elapsedTime);
      } else {
        if (coderScene?.group.visible) {
          coderScene.tick(deltaTime, elapsedTime);
        }
        screenTextEngine.tick(deltaTime, elapsedTime);
      }
    }
    screenRenderEngine.tick(deltaTime, elapsedTime, occludedByOverlay);
  };

  const dispose = () => {
    coderScene?.dispose();
    screenRenderEngine.dispose();
  };

  return {
    tick,
    screenRenderEngine,
    screenTextEngine,
    gameEngine,
    setTheme,
    dispose,
  };
}
