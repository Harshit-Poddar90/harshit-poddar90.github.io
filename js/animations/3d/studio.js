// 3D studio: takes the pictures of all 3D scenes
import {
  ACESFilmicToneMapping,
  BackSide,
  Mesh,
  MeshBasicMaterial,
  PCFShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  WebGLRenderer,
} from '../../vendor/three.min.js';
import { skyPicture } from './materials.js';

const SHARPNESS = [1, 0.75, 0.55];
const TOO_SLOW = 1 / 32;
const PATIENCE = 24;

class Studio {
  constructor() {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', {
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: true,
    });
    if (!context) throw new Error('this device has no 3D graphics');
    this.renderer = new WebGLRenderer({ canvas, context });
    this.renderer.setPixelRatio(1);
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.camera = new PerspectiveCamera();
    this.camera.up.set(0, 0, 1);
    this.size = { width: 0, height: 0 };
    this.level = 0;
    this.slow = 0;
    this.last = 0;
    this.reflections = this.photographSky();
  }

  photographSky() {
    const scene = new Scene();
    scene.add(new Mesh(new SphereGeometry(10, 32, 16), new MeshBasicMaterial({ map: skyPicture(), side: BackSide })));
    scene.children[0].rotation.x = Math.PI / 2;
    const maker = new PMREMGenerator(this.renderer);
    const { texture } = maker.fromScene(scene, 0.03);
    maker.dispose();
    return texture;
  }

  prepare(scene) {
    return this.renderer.compileAsync(scene, this.camera);
  }

  aim({ eye, target, focus, middle }, { width, height }) {
    const { camera } = this;
    camera.position.set(...eye);
    camera.lookAt(...target);
    camera.fov = (2 * Math.atan(height / 2 / focus) * 180) / Math.PI;
    camera.aspect = width / height;
    camera.near = 0.15;
    camera.far = 400;
    camera.setViewOffset(width, height, width / 2 - middle[0], height / 2 - middle[1], width, height);
    camera.updateMatrixWorld();
  }

  photograph(scene, view, canvas, { isSecond = false } = {}) {
    if (!isSecond) this.watchSpeed();
    const sharp = SHARPNESS[this.level];
    const [width, height] = [canvas.width, canvas.height].map((side) => Math.max(1, Math.round(side * sharp)));
    if (width > this.size.width || height > this.size.height) {
      this.size = { width: Math.max(width, this.size.width), height: Math.max(height, this.size.height) };
      this.renderer.setSize(this.size.width, this.size.height, false);
    }
    this.aim(view, canvas);
    this.renderer.setViewport(0, 0, width, height);
    this.renderer.setScissor(0, 0, width, height);
    this.renderer.setScissorTest(true);
    const { shadowMap } = this.renderer;
    const hasFreshShadows = shadowMap.autoUpdate;
    if (isSecond) shadowMap.autoUpdate = false;
    this.renderer.render(scene, this.camera);
    shadowMap.autoUpdate = hasFreshShadows;
    const from = [0, this.size.height - height, width, height];
    canvas.getContext('2d').drawImage(this.renderer.domElement, ...from, 0, 0, canvas.width, canvas.height);
  }

  watchSpeed() {
    const now = performance.now() / 1000;
    const pause = now - this.last;
    this.last = now;
    if (pause < 0.002 || pause > 0.4) return;
    this.slow = pause > TOO_SLOW ? this.slow + 1 : Math.max(0, this.slow - 2);
    if (this.slow < PATIENCE) return;
    this.slow = 0;
    if (this.level < SHARPNESS.length - 1) this.level += 1;
    else this.renderer.shadowMap.autoUpdate = false;
  }
}

let studio = null;
export function openStudio() {
  studio ??= new Studio();
  return studio;
}
