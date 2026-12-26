import * as THREE from "three";

class ShaderToScreen {
  sceneRTT: THREE.Scene;
  cameraRTT: THREE.Camera;
  outputTexture: THREE.WebGLRenderTarget;
  shader: THREE.ShaderMaterial;
  private quadGeometry: THREE.PlaneGeometry;

  constructor(
    shader: THREE.ShaderMaterialParameters,
    width: number,
    height: number
  ) {
    const aspect = width / height;
    this.sceneRTT = new THREE.Scene();
    this.cameraRTT = new THREE.OrthographicCamera(
      -0.5 * aspect,
      0.5 * aspect,
      0.5,
      -0.5,
      1,
      3
    );
    this.cameraRTT.position.set(0, 0, 1);
    this.sceneRTT.add(this.cameraRTT);

    // Full-screen 2D quad passes do not need depth or stencil buffers (saves GPU VRAM)
    this.outputTexture = new THREE.WebGLRenderTarget(
      Math.round(width),
      Math.round(height),
      {
        format: THREE.RGBFormat,
        depthBuffer: false,
        stencilBuffer: false,
      }
    );

    this.shader = new THREE.ShaderMaterial(shader);
    this.quadGeometry = new THREE.PlaneGeometry(1 * aspect, 1, 1, 1);

    const plane = new THREE.Mesh(this.quadGeometry, this.shader);
    this.sceneRTT.add(plane);
  }

  render(renderer: THREE.WebGLRenderer, _tex?: THREE.Texture) {
    renderer.setRenderTarget(this.outputTexture);
    renderer.clear();
    renderer.render(this.sceneRTT, this.cameraRTT);
  }

  dispose() {
    this.outputTexture.dispose();
    this.quadGeometry.dispose();
    this.shader.dispose();
  }
}

export { ShaderToScreen };
