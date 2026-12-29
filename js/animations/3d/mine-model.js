// Mine in 3D: the worker whose sensor warns the control room. The story is in js/animations/work-site.js
import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  Fog,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  PointLight,
  Points,
  PointsMaterial,
  SRGBColorSpace,
  Scene,
  SphereGeometry,
} from '../../vendor/three.min.js';
import { dice, mix } from '../../core/maths.js';
import { WorkSite } from '../work-site.js';
import { Builder, bar, block } from './builder.js';
import { createSky } from './building.js';
import { makeMaterials, picture, stainedPicture } from './materials.js';
import { openStudio } from './studio.js';
import { HIP, createWorker } from './worker.js';

const METRE = 60;
const TUNNEL = { left: -2.33, right: 7, deep: 2.7, high: 2.5 };
const SURFACE = 3.45;
const MAST = [-0.9, 1.1, SURFACE + 1.75];
const WALKING_ON = 1.1;

const ALERT = [
  [-0.12, 0.1, 0.5],
  [0.4, 0.5, 0.6],
  [0.75, 0.05, 2],
  [0.12, 0.08, 0.1],
  [-0.2, 0.08, 0.1],
];

export class MineModel {
  static async load(site) {
    const model = new MineModel();
    model.show(site);
    await model.studio.prepare(model.scene);
    return model;
  }

  constructor() {
    this.studio = openStudio();
    this.scene = new Scene();
    this.scene.environment = this.studio.reflections;
    this.scene.environmentIntensity = 0.42;
    this.scene.fog = new Fog('#a98a8c', 28, 200);
    this.material = makeMaterials();
    this.addLight();
    this.addHill();
    this.addTunnel();
    this.addMast();
    this.addControlRoom();
    this.createGas();
    this.addWorker();
    this.scene.add(createSky());
  }

  addLight() {
    this.scene.add(new HemisphereLight('#a9c8f2', '#4b4352', 1.05));
    const sun = new DirectionalLight('#ffd9a8', 3);
    sun.position.set(-8, -2.5, 13);
    sun.target.position.set(1, 1, 2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7, near: 2, far: 40 });
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.03;
    this.scene.add(sun, sun.target);
  }

  addHill() {
    const { left, right, deep, high } = TUNNEL;
    const rock = new MeshStandardMaterial({
      map: picture(512, 512, rockPicture, { repeat: [0.3, 0.3] }),
      roughness: 1,
    });
    const grass = new MeshStandardMaterial({
      map: picture(256, 256, stainedPicture('#6f9a5c', 4, 0.12), { repeat: [0.5, 0.5] }),
      roughness: 1,
    });
    const parts = new Builder();
    parts.add(
      rock,
      block([left, right], [0, 9], [high, SURFACE]),
      block([left, right], [deep, 9], [-0.4, high]),
      block([-12, right], [-0.02, 9], [-2.4, -0.02]),
    );
    parts.add(
      grass,
      block([left - 0.06, right], [-0.06, 9], [SURFACE, SURFACE + 0.09], 0.04),
      block([-14, left - 0.02], [-0.06, 12], [-0.1, 0.02]),
    );
    const next = dice(8);
    [
      [-4.6, 3.4, 0],
      [-6.4, 5, 0],
      [4.7, 3.6, SURFACE],
      [6.1, 2.6, SURFACE],
      [-1.9, 5, SURFACE],
    ].forEach(([x, y, z]) => {
      parts.add(this.material.wood, bar([x, y, z], [x, y, z + 1.1], 0.07));
      for (let i = 0; i < 6; i += 1) {
        const crown = new IcosahedronGeometry(0.42 + 0.3 * next(), 2);
        parts.add(this.material.leaf, crown.translate(x + next() - 0.5, y + next() - 0.5, z + 1.35 + next() * 0.95));
      }
    });
    parts.into(this.scene);
    const ground = new MeshStandardMaterial({ color: '#59724f', roughness: 1 });
    this.scene.add(new Mesh(new PlaneGeometry(400, 260).translate(0, 128, -0.12), ground));
    for (let i = 0; i < 14; i += 1) {
      const [wide, high] = [14 + 12 * next(), 7 + 11 * next()];
      const mountain = new Mesh(new IcosahedronGeometry(1, 2), ground);
      mountain.scale.set(wide, wide, high);
      mountain.position.set(-105 + i * 16 + 8 * next(), 70 + 35 * next(), -1);
      this.scene.add(mountain);
    }
  }

  addTunnel() {
    const { left, right, deep, high } = TUNNEL;
    const { wood, steel, dark, concrete, lamp, yellow } = this.material;
    const parts = new Builder();
    parts.add(concrete, block([left, right], [0, deep], [-0.02, 0.02]));
    for (let x = left + 0.12; x < right; x += 1.62) {
      parts.add(
        wood,
        block([x, x + 0.17], [deep - 0.25, deep - 0.08], [0, high - 0.17], 0.015),
        block([x - 0.03, x + 0.2], [0.02, deep], [high - 0.17, high], 0.015),
      );
    }
    [1.75, 2.3].forEach((y) => parts.add(steel, bar([left, y, 0.09], [right, y, 0.09], 0.03, 6)));
    for (let x = left + 0.2; x < right; x += 0.42) parts.add(wood, block([x, x + 0.13], [1.6, 2.45], [0.02, 0.065]));
    parts.add(steel, block([-1.75, -0.65], [1.68, 2.38], [0.28, 0.86], 0.03));
    parts.add(dark, block([-1.69, -0.71], [1.74, 2.32], [0.84, 0.87]));
    [-1.5, -0.9].forEach((x) =>
      [1.75, 2.3].forEach((y) => parts.add(dark, new CylinderGeometry(0.13, 0.13, 0.06, 18).translate(x, y, 0.22))),
    );
    const lamps = [-1.35, 1.9, 5.1];
    parts.add(dark, bar([left, 1.35, high - 0.24], [right, 1.35, high - 0.24], 0.012, 6));
    lamps.forEach((x) => {
      parts.add(yellow, new CylinderGeometry(0.03, 0.11, 0.1, 18).rotateX(Math.PI / 2).translate(x, 1.35, high - 0.3));
      parts.add(lamp, new SphereGeometry(0.055, 14, 10).translate(x, 1.35, high - 0.37));
      const light = new PointLight('#ffc873', 10, 7, 1.5);
      light.position.set(x, 1.1, high - 0.5);
      this.scene.add(light);
    });
    parts.into(this.scene);
  }

  addMast() {
    const { steel, concrete } = this.material;
    const [x, y, top] = MAST;
    const parts = new Builder();
    const foot = (angle, z) => {
      const wide = 0.34 * (1 - (z - SURFACE) / (top - SURFACE + 0.15));
      return [x + wide * Math.cos(angle), y + wide * Math.sin(angle), z];
    };
    const corners = [0.3, 2.4, 4.5];
    const steps = [0, 0.4, 0.8, 1.2, 1.6].map((height) => SURFACE + height);
    corners.forEach((angle, i) => {
      const beside = corners[(i + 1) % 3];
      parts.add(steel, bar(foot(angle, SURFACE), foot(angle, top), 0.018, 8));
      steps.forEach((z, level) => {
        parts.add(steel, bar(foot(angle, z), foot(beside, z), 0.01, 6));
        if (steps[level + 1]) parts.add(steel, bar(foot(angle, z), foot(beside, steps[level + 1]), 0.01, 6));
      });
    });
    parts.add(concrete, block([x - 0.45, x + 0.45], [y - 0.45, y + 0.45], [SURFACE, SURFACE + 0.14], 0.02));
    parts.into(this.scene);
    this.beacon = new Mesh(new SphereGeometry(0.085, 18, 14), new MeshBasicMaterial({ color: '#ff5a4d' }));
    this.beacon.position.set(...MAST);
    this.scene.add(this.beacon);
  }

  addControlRoom() {
    const { frame, dark, white, lamp } = this.material;
    const [x0, x1, y0, y1, low, high] = [0.15, 3.75, 0.55, 2.3, SURFACE + 0.09, SURFACE + 1.75];
    const parts = new Builder();
    parts.add(white, block([x0, x1], [y0, y1], [low, high], 0.03));
    parts.add(frame, block([x0 - 0.12, x1 + 0.12], [y0 - 0.25, y1 + 0.1], [high, high + 0.09], 0.02));
    parts.add(dark, block([x0 + 0.13, x1 - 0.13], [y0 - 0.03, y0], [low + 0.2, high - 0.16], 0.01));
    parts.add(lamp, block([x0 + 0.3, x1 - 0.3], [y0 - 0.16, y0 - 0.12], [high - 0.03, high]));
    parts.into(this.scene);
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [606, 192];
    this.board = { canvas, pen: canvas.getContext('2d'), texture: new CanvasTexture(canvas) };
    this.board.texture.colorSpace = SRGBColorSpace;
    const wide = x1 - x0 - 0.34;
    const screens = new Mesh(
      new PlaneGeometry(wide, (wide * 192) / 606).rotateX(Math.PI / 2),
      new MeshBasicMaterial({ map: this.board.texture }),
    );
    screens.position.set((x0 + x1) / 2, y0 - 0.036, (low + high) / 2 + 0.02);
    this.scene.add(screens);
  }

  showBoard(site, news) {
    const { canvas, pen, texture } = this.board;
    const painter = Object.create(site, { ctx: { value: pen } });
    pen.clearRect(0, 0, canvas.width, canvas.height);
    [site.drawGasLevel, site.drawMap, site.drawPulse].forEach((instrument, i) => {
      pen.save();
      pen.setTransform(3, 0, 0, 3, 3 + i * 201, 3);
      painter.box(news.danger ? 'red' : 'ink', 0, 0, 62, 62, 4);
      pen.clip();
      instrument.call(painter, news);
      pen.restore();
    });
    texture.needsUpdate = true;
  }

  createGas() {
    const soft = picture(64, 64, (c) => {
      const glow = c.createRadialGradient(32, 32, 0, 32, 32, 32);
      glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
      glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      c.fillStyle = glow;
      c.fillRect(0, 0, 64, 64);
    });
    const next = dice(12);
    this.gas = [0.8, 1.3].map((size) => {
      const dots = Array.from({ length: 80 }, () => ({
        x: 0.7 + 4.6 * next() ** 0.75,
        y: 0.25 + 2.2 * next(),
        z: 0.15 + 2.1 * next() ** 1.3,
        turn: next() * 6.3,
      }));
      const shape = new BufferGeometry();
      shape.setAttribute('position', new BufferAttribute(new Float32Array(dots.length * 3), 3));
      const look = { map: soft, color: '#8fe05a', size, transparent: true, depthWrite: false };
      const cloud = new Points(shape, new PointsMaterial(look));
      cloud.frustumCulled = false;
      this.scene.add(cloud);
      return { cloud, dots };
    });
  }

  showGas(amount, time) {
    const drift = (time / WorkSite.LOOP) * 2 * Math.PI;
    this.gas.forEach(({ cloud, dots }) => {
      const places = cloud.geometry.attributes.position;
      dots.forEach(({ x, y, z, turn }, i) => {
        const far = 5.4 - (5.4 - x) * (0.25 + 0.75 * amount);
        places.setXYZ(i, far + 0.16 * Math.sin(drift + turn), y, z + 0.09 * Math.cos(drift * 2 + turn));
      });
      places.needsUpdate = true;
      cloud.material.opacity = 0.1 + 0.34 * amount;
    });
  }

  addWorker() {
    this.worker = createWorker();
    this.scene.add(this.worker.place);
    const sensor = new Group();
    const box = new Mesh(block([-0.02, 0.035], [-0.06, 0.06], [-0.075, 0.075], 0.012), this.material.dark);
    this.lamp = new Mesh(new SphereGeometry(0.026, 16, 12), new MeshBasicMaterial({ color: '#9ad0f5' }));
    this.lamp.position.x = 0.04;
    sensor.add(box, this.lamp);
    sensor.position.set(0.135, 0, 0.27);
    this.worker.back.add(sensor);
    this.sensor = sensor;
  }

  showWorker(site, time) {
    const { x, facing, distance, pause } = site.miner(time);
    const step = (distance / WorkSite.MINE.stride) * 2 * Math.PI;
    const leg = (turn) => [0.42 * Math.cos(turn), 0.03, 0.1 + 0.85 * Math.max(0, -Math.sin(turn)) ** 1.4];
    const swing = 0.42 * Math.cos(step);
    const walk = [[0.05, 0.05, 0], [-swing, 0.12, 0.35], [swing, 0.12, 0.35], leg(step), leg(step + Math.PI)];
    const pose = mix(walk, ALERT, pause);
    this.worker.takePose(pose);
    const lowest = Math.max(
      ...[3, 4].map((i) => 0.44 * Math.cos(pose[i][0]) + 0.42 * Math.cos(pose[i][0] - pose[i][2])),
    );
    this.worker.place.position.set(x / METRE, WALKING_ON, HIP - 0.86 + lowest + 0.02);
    this.worker.place.rotation.z = -Math.PI * (0.5 - facing / 2);
  }

  show(site) {
    const { time } = site;
    const news = site.news(time);
    this.showWorker(site, time);
    this.showGas(news.gas, time);
    this.showBoard(site, news);
    this.lamp.material.color.set(news.flash ? '#ff2d1a' : '#9ad0f5');
    this.lamp.scale.setScalar(news.flash ? 1.2 + 0.6 * Math.sin(time * 4 * Math.PI) ** 2 : 1);
    this.beacon.material.color.set(news.danger ? '#ff2d1a' : '#7fb0ff');
  }

  photograph(site) {
    const { canvas, time } = site;
    const turn = 0.2 + 0.1 * Math.sin((time / WorkSite.LOOP) * 2 * Math.PI);
    const [target, far] = [[0.7, 0.8, 2.6], 14];
    const eye = [target[0] + far * Math.sin(turn), target[1] - far * Math.cos(turn), target[2] + 1.5];
    const focus = Math.min(canvas.width / 7.7, canvas.height / 5.7) * far;
    const middle = [canvas.width / 2, canvas.height / 2];
    this.studio.photograph(this.scene, { eye, target, focus, middle }, canvas);
    this.scene.updateMatrixWorld();
  }

  places({ width, height }) {
    const { camera } = this.studio;
    return [this.sensor, this.beacon].map((thing) => {
      const place = thing.getWorldPosition(this.beacon.position.clone()).project(camera);
      return [((place.x + 1) / 2) * width, ((1 - place.y) / 2) * height];
    });
  }
}

function rockPicture(c, width, height) {
  stainedPicture('#4e4a55', 31, 0.2)(c, width, height);
  const next = dice(17);
  for (let i = 0; i < 420; i += 1) {
    const [x, y, size] = [next() * width, next() * height, 10 + 34 * next()];
    const corners = Array.from({ length: 6 }, (_, k) => {
      const angle = (k / 6) * 2 * Math.PI + next() * 0.7;
      return [x + size * Math.cos(angle), y + size * 0.55 * Math.sin(angle)];
    });
    const light = 58 + 40 * next();
    c.fillStyle = `rgb(${light + 8}, ${light}, ${light + 6})`;
    c.strokeStyle = 'rgba(20, 16, 24, 0.55)';
    c.lineWidth = 2.5;
    c.beginPath();
    corners.forEach((corner) => c.lineTo(...corner));
    c.closePath();
    c.fill();
    c.stroke();
  }
}
