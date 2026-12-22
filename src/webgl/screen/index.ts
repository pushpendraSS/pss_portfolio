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
  renderer: THREE.WebGLRenderer
) {
  const sceneRTT = new THREE.Scene();

  // Geometry
  const backGround = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1, 1, 1),
    new THREE.MeshBasicMaterial({ color: "red" })
  );
  backGround.position.set(0.5, -0.5, -0.01);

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

  const screenRenderEngine = ScreenRenderEngine(assists, renderer, sceneRTT);

  Terminal(screenTextEngine);

  const setTheme = (theme: ThemeMode) => {
    screenTextEngine.setTheme(theme);
    coderScene?.setTheme(theme);
    gameEngine.setTheme(theme);
    screenRenderEngine.setTheme(theme);
  };

  const tick = (deltaTime: number, elapsedTime: number) => {
    if (gameEngine.isActive()) {
      gameEngine.tick(deltaTime, elapsedTime);
    } else {
      coderScene?.tick(deltaTime, elapsedTime);
      screenTextEngine.tick(deltaTime, elapsedTime);
    }
    screenRenderEngine.tick(deltaTime, elapsedTime);
  };

  return { tick, screenRenderEngine, screenTextEngine, gameEngine, setTheme };
}
