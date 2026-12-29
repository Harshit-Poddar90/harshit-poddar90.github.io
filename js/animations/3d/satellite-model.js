// Satellite in 3D: a ground station at the coast, a boat in distress, and the stations that disturb
import {
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Fog,
  Group,
  HemisphereLight,
  InstancedMesh,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  PointLight,
  RoundedBoxGeometry,
  Scene,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
} from '../../vendor/three.min.js';
import { dice, ease } from '../../core/maths.js';
import { RED, SIDE, YELLOW, radians, satelliteLight, satelliteState } from '../antennas.js';
import { Beam, createBars, layBar } from './beam.js';
import { Builder, bar, block } from './builder.js';
import { makeMaterials, picture } from './materials.js';
import {
  blend,
  createGrass,
  createLand,
  createMoon,
  createSky,
  createStars,
  createTrees,
  hideStarsBehindWords,
  latticeMast,
  roughness,
  swingingView,
} from './outdoors.js';
import { openStudio } from './studio.js';

const ARRAY = { middle: [0, 0, 1.75], tilt: radians(44), pitch: 0.152 };
const LEAN = radians(-10);
const REACH = 3;
const ORBIT = 3.4;
const STATIONS = [radians(-73), radians(75)];
const AWAY = [6, 6.1];
const BOAT = [-3.15, 0.9, 0.02];
const MAST = 0.95;
const CAMERA = { middle: ARRAY.middle, wide: 13.4, high: 5.6, under: 1.62, far: 10, up: 0.85, turn: radians(8) };
const MOON = new Vector3(0.46, 1, 0.2).normalize();

const helper = new Object3D();
const colour = new Color();
const dark = new Color('#141c2c');

const placeAt = (angle, far) => {
  const up = Math.cos(angle) * far;
  const [x, y, z] = ARRAY.middle;
  return [x + Math.sin(angle) * far, y - up * Math.sin(LEAN), z + up * Math.cos(LEAN)];
};

const SEA = {
  vertexShader: `
    varying vec3 place;
    void main() {
      vec4 world = modelMatrix * vec4(position, 1.0);
      place = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: `
    uniform float time;
    uniform vec3 moon;
    uniform vec3 high;
    uniform vec3 low;
    varying vec3 place;
    vec2 wave(vec2 way, float size, float speed) {
      return way * cos(dot(place.xy, way) * size + time * speed);
    }
    void main() {
      vec3 look = normalize(place - cameraPosition);
      float calm = 1.0 / (1.0 + distance(place, cameraPosition) * 0.03);
      vec2 slope = wave(vec2(0.8, 0.6), 2.3, 0.9) + wave(vec2(-0.5, 0.86), 3.7, 1.2) + wave(vec2(0.97, -0.2), 6.1, 1.7);
      slope += 0.7 * (wave(vec2(-0.8, -0.6), 11.0, 2.1) + wave(vec2(0.2, 0.98), 17.0, 2.9) + wave(vec2(0.6, -0.8), 27.0, 3.7));
      vec3 up = normalize(vec3(slope * 0.055 * calm, 1.0));
      vec3 away = reflect(look, up);
      float mirror = 0.05 + 0.95 * pow(1.0 - max(dot(-look, up), 0.0), 4.0);
      vec3 light = mix(vec3(0.010, 0.035, 0.065), mix(low, high, smoothstep(0.0, 0.45, away.z)), mirror);
      light += vec3(0.85, 0.92, 1.0) * pow(max(dot(away, moon), 0.0), 420.0) * 1.6;
      gl_FragColor = vec4(light, 1.0);
      #include <colorspace_fragment>
    }`,
};

function mountainHeight(x, y, [topX, topY, topZ]) {
  const isOutside = Math.abs(x) > Math.abs(topX) && x * topX > 0;
  const away = Math.hypot((x - topX) * (isOutside ? 0.55 : 1), (y - topY - 0.1) * 0.62);
  const ridge = 0.28 - Math.abs(2 * roughness(x * 0.9 + 9, y * 0.9) - 1);
  const rocks = 0.95 * ridge * ease(away, 0.1, 0.9) * Math.max(0, 1 - away / 2.9);
  return (topZ - MAST) * (Math.max(0, 1 - away / 2.7) ** 1.3 + rocks);
}

function landHeight(x, y, masts) {
  const away = Math.hypot(x - 0.35, (y - 0.2) * 1.1) + roughness(x + 3, y) - 0.5;
  const coast = 0.55 * (1 - ease(away, 2.1, 3.2));
  const islands = 9 * ease(y, 30, 60) * Math.max(0, roughness(x * 0.03 + 2, y * 0.012) - 0.52);
  return Math.max(coast, ...masts.map((mast) => mountainHeight(x, y, mast))) + islands - 0.12;
}

export class SatelliteModel {
  static async load() {
    const model = new SatelliteModel();
    model.show(4.6, [0, -CAMERA.far, 2]);
    await model.studio.prepare(model.scene);
    return model;
  }

  constructor() {
    this.studio = openStudio();
    this.scene = new Scene();
    this.scene.environment = this.studio.reflections;
    this.scene.environmentIntensity = 0.35;
    this.scene.fog = new Fog('#1c3354', 16, 110);
    this.material = makeMaterials();
    this.shell = new MeshStandardMaterial({ color: '#eef1f6', roughness: 0.6, side: DoubleSide });
    this.addLight();
    this.addSkyAndSea();
    this.masts = STATIONS.map((angle, i) => placeAt(angle, AWAY[i]));
    this.addLand();
    this.addStation();
    this.addArray();
    this.beam = new Beam({ reach: REACH, floor: 32 });
    this.beam.group.position.set(...ARRAY.middle);
    this.beam.group.rotation.x = LEAN;
    this.scene.add(this.beam.group);
    this.addDisturbers();
    this.addBoat();
    this.addSatellite();
    this.addCall();
  }

  addLight() {
    this.scene.add(new HemisphereLight('#6f97d6', '#1b2233', 1.1));
    const moon = new DirectionalLight('#c9dcff', 2);
    moon.position.set(6, 9, 9);
    const lamp = new DirectionalLight('#ffe0b8', 1.7);
    lamp.position.set(-6, -9, 7);
    lamp.castShadow = true;
    lamp.shadow.mapSize.set(1024, 1024);
    Object.assign(lamp.shadow.camera, { left: -7, right: 7, top: 6, bottom: -5, near: 2, far: 26 });
    lamp.shadow.bias = -0.0005;
    lamp.shadow.normalBias = 0.03;
    this.alarm = new PointLight(RED, 0, 5);
    this.alarm.position.set(BOAT[0], BOAT[1], 1.1);
    this.scene.add(moon, lamp, this.alarm);
  }

  addSkyAndSea() {
    this.stars = createStars(460, 12);
    this.scene.add(
      createSky([
        [90, '#030816'],
        [36, '#071127'],
        [18, '#10274a'],
        [7, '#1f4470'],
        [1, '#4d7899'],
        [-2, '#5d88a3'],
      ]),
      this.stars,
      createMoon(MOON),
    );

    this.sea = new ShaderMaterial({
      ...SEA,
      uniforms: {
        time: { value: 0 },
        moon: { value: MOON },
        high: { value: new Color('#0a1a36') },
        low: { value: new Color('#4d7899') },
      },
    });
    this.scene.add(new Mesh(new PlaneGeometry(560, 330).translate(0, 150, 0), this.sea));
  }

  addLand() {
    const heightAt = (x, y) => landHeight(x, y, this.masts);
    const colourAt = (x, y, z) =>
      blend('#8c7f66', '#3a4a35', ease(z + 0.2 * roughness(x * 4, y * 4), 0.06, 0.34))
        .lerp(new Color('#59616e'), ease(z + roughness(x * 3, y * 3) - 0.5, 0.5, 1.6))
        .lerp(new Color('#1d3352'), ease(y, 12, 45));
    this.scene.add(createLand({ heightAt, colourAt, near: -4.5, far: 100, columns: 220, rows: 110 }));

    const next = dice(23);
    const spots = (count, low, high, size) => {
      const found = [];
      while (found.length < count) {
        const [x, y] = [(next() - 0.5) * 18, -3 + 8 * next()];
        const z = heightAt(x, y);
        const isPad = Math.abs(x) < 1.9 && Math.abs(y) < 1.7;
        if (z > low && z < high && !isPad) found.push([x, y, z - 0.02, size * (0.7 + 0.6 * next())]);
      }
      return found;
    };
    this.scene.add(createTrees(spots(190, 0.3, 1.7, 0.3), '#22382f'));
    this.scene.add(createGrass(spots(240, 0.2, 0.6, 0.13), '#4b6040'));
  }

  addStation() {
    const { concrete, frame, steel, white, box, dark: rubber, lamp } = this.material;
    const parts = new Builder();
    parts.add(concrete, block([-1.75, 2.25], [-1.35, 1.35], [0.2, 0.5], 0.04));
    parts.add(frame, new CylinderGeometry(0.42, 0.5, 0.12, 28).rotateX(Math.PI / 2).translate(0, 0.1, 0.55));
    parts.add(white, new CylinderGeometry(0.2, 0.3, 0.85, 24).rotateX(Math.PI / 2).translate(0, 0.25, 1));
    parts.add(box, block([-0.45, 0.45], [0.02, 0.4], [1.3, 1.62], 0.05));
    [-0.7, 0.7].forEach((x) => parts.add(steel, bar([x * 0.35, 0.3, 0.8], [x, 0.35, 1.9], 0.035)));
    parts.add(white, block([1.35, 2.15], [0.25, 1.15], [0.5, 1.12], 0.02));
    parts.add(frame, block([1.3, 2.2], [0.2, 1.2], [1.12, 1.18], 0.01));
    parts.add(lamp, block([1.45, 1.72], [0.235, 0.255], [0.72, 0.98]));
    parts.add(rubber, block([1.83, 2.05], [0.235, 0.255], [0.5, 0.98]));
    parts.add(rubber, bar([0.3, -0.2, 0.53], [1.4, 0.1, 0.53], 0.025), bar([0.3, -0.1, 0.53], [1.4, 0.3, 0.53], 0.025));
    parts.add(steel, bar([1.75, 0.8, 1.18], [1.75, 0.8, 1.4], 0.03));
    parts.add(this.shell, dish(0.27).rotateX(0.6).rotateZ(-0.5).translate(1.75, 0.75, 1.5));
    this.masts.forEach(([x, y, z]) => {
      parts.add(steel, ...latticeMast([x, y, z - MAST - 0.25], MAST + 0.2, 0.15));
      parts.add(white, new CylinderGeometry(0.07, 0.07, 0.05, 14).translate(x + 0.02, y - 0.09, z - 0.3));
      parts.add(box, block([x + 0.17, x + 0.33], [y - 0.08, y + 0.1], [z - MAST - 0.6, z - MAST - 0.04]));
    });
    parts.into(this.scene);
  }

  addArray() {
    const group = new Group();
    group.position.set(...ARRAY.middle);
    group.rotation.x = Math.PI / 2 - ARRAY.tilt;
    const half = (SIDE / 2) * ARRAY.pitch + 0.05;
    const parts = new Builder();
    const metal = new MeshStandardMaterial({ color: '#2f4570', roughness: 0.4, metalness: 0.55 });
    parts.add(metal, block([-half, half], [-half, half], [-0.08, 0], 0.02));
    parts.add(
      this.material.steel,
      block([-half - 0.03, half + 0.03], [-half - 0.03, half + 0.03], [-0.13, -0.07], 0.02),
    );
    parts.into(group);
    const glowing = new MeshBasicMaterial({ toneMapped: false });
    this.antennas = new InstancedMesh(new RoundedBoxGeometry(0.104, 0.104, 0.03, 1, 0.014), glowing, SIDE * SIDE);
    this.antennas.frustumCulled = false;
    helper.quaternion.identity();
    helper.scale.setScalar(1);
    for (let i = 0; i < SIDE * SIDE; i += 1) {
      const [column, row] = [i % SIDE, Math.floor(i / SIDE)];
      helper.position.set((column - (SIDE - 1) / 2) * ARRAY.pitch, (row - (SIDE - 1) / 2) * ARRAY.pitch, 0.014);
      helper.updateMatrix();
      this.antennas.setMatrixAt(i, helper.matrix);
    }
    group.add(this.antennas);
    this.scene.add(group);
  }

  setArray(state, time) {
    for (let i = 0; i < SIDE * SIDE; i += 1) {
      const light = 0.22 + 0.78 * satelliteLight(state, time, i % SIDE);
      this.antennas.setColorAt(i, colour.set(YELLOW).lerp(dark, 1 - light));
    }
    this.antennas.instanceColor.needsUpdate = true;
  }

  addDisturbers() {
    const glow = () => new MeshBasicMaterial({ color: RED, transparent: true, depthWrite: false, toneMapped: false });
    this.rings = [0, 1, 2].map(() => new InstancedMesh(new TorusGeometry(1, 0.03, 6, 40), glow(), STATIONS.length));
    this.rings.forEach((ring) => (ring.frustumCulled = false));
    this.scene.add(...this.rings);
    this.disturbers = this.masts.map((place, i) => {
      const lamp = new Mesh(new SphereGeometry(0.075, 14, 10), new MeshBasicMaterial({ toneMapped: false }));
      lamp.position.set(...place);
      const dashes = createBars(19, glow());
      const stop = new Group();
      stop.up.set(0, 0, 1);
      stop.position.set(...placeAt(STATIONS[i], REACH * 0.56));
      const plate = new Mesh(
        new CylinderGeometry(0.2, 0.2, 0.01, 28).rotateX(Math.PI / 2),
        new MeshBasicMaterial({ color: '#0d1c31', toneMapped: false }),
      );
      const sign = new MeshBasicMaterial({ color: RED, toneMapped: false });
      const cross = new Mesh(new RoundedBoxGeometry(0.34, 0.05, 0.03, 1, 0.01).rotateZ(-Math.PI / 4), sign);
      stop.add(plate, new Mesh(new TorusGeometry(0.18, 0.028, 8, 32), sign), cross);
      this.scene.add(lamp, dashes, stop);
      return { place, lamp, dashes, stop };
    });
  }

  setDisturbers({ isLcmv, tuned }, time, eye) {
    const target = ARRAY.middle;
    this.rings.forEach((ring, k) => {
      const share = (time * 0.7 + k / 3) % 1;
      ring.material.opacity = 1 - share;
      ring.instanceMatrix.needsUpdate = true;
      this.disturbers.forEach(({ place, stop }, i) => {
        stop.lookAt(...eye);
        helper.position.set(...place);
        helper.quaternion.copy(stop.quaternion);
        helper.scale.setScalar(i === 1 || isLcmv ? 0.1 + share * 0.75 : 0);
        helper.updateMatrix();
        ring.setMatrixAt(i, helper.matrix);
      });
    });
    this.disturbers.forEach(({ place, lamp, dashes, stop }, i) => {
      const isOn = i === 1 || isLcmv;
      lamp.material.color.set(isOn ? RED : '#9db4d0');
      stop.visible = isOn && tuned > 0;
      stop.scale.setScalar(Math.max(0.01, tuned));
      dashes.visible = isOn;
      dashes.material.opacity = 0.95 * tuned;
      const between = (share) => place.map((value, axis) => value + (target[axis] - value) * share);
      const step = 1 / dashes.count;
      for (let k = 0; k < dashes.count; k += 1) {
        const from = (k + ((time * 0.8) % 1)) * step;
        layBar(dashes, k, between(Math.min(1, from)), between(Math.min(1, from + step * 0.5)), 0.018);
      }
      dashes.instanceMatrix.needsUpdate = true;
    });
  }

  addBoat() {
    const { white, frame, steel, red, lamp, glass } = this.material;
    this.boat = new Group();
    const parts = new Builder();
    const deck = new Shape(
      [
        [-0.5, -0.17],
        [0.2, -0.17],
        [0.44, -0.09],
        [0.58, 0],
        [0.44, 0.09],
        [0.2, 0.17],
        [-0.5, 0.17],
      ].map((point) => new Vector2(...point)),
    );
    const layer = (deep, scale, z) =>
      new ExtrudeGeometry(deck, { depth: deep, bevelEnabled: false }).scale(scale, scale, 1).translate(0, 0, z);
    parts.add(red, layer(0.1, 0.86, -0.06));
    parts.add(white, layer(0.12, 1, 0.04));
    parts.add(frame, layer(0.02, 0.92, 0.155));
    parts.add(
      white,
      block([-0.22, 0.12], [-0.11, 0.11], [0.17, 0.36], 0.02),
      block([-0.26, 0.17], [-0.13, 0.13], [0.36, 0.385], 0.01),
    );
    parts.add(
      lamp,
      block([-0.17, 0.06], [-0.115, 0.115], [0.25, 0.32]),
      block([0.11, 0.125], [-0.08, 0.08], [0.25, 0.32]),
    );
    parts.add(steel, bar([-0.1, 0, 0.38], [-0.1, 0, 0.74], 0.012, 6), bar([-0.22, 0, 0.6], [0.02, 0, 0.6], 0.008, 5));
    parts.add(
      steel,
      bar([-0.48, -0.14, 0.28], [-0.48, 0.14, 0.28], 0.008, 5),
      bar([0.5, 0, 0.16], [0.5, 0, 0.32], 0.008, 5),
    );
    parts.into(this.boat, { castShadow: false });
    glass.opacity = 0.3;
    this.signal = new Mesh(new SphereGeometry(0.05, 12, 10), new MeshBasicMaterial({ color: RED, toneMapped: false }));
    this.signal.position.set(-0.1, 0, 0.77);
    this.boat.add(this.signal);
    this.boat.scale.setScalar(1.45);
    this.boat.position.set(...BOAT);
    this.scene.add(this.boat);
  }

  setBoat(time) {
    this.boat.position.z = BOAT[2] + 0.03 * Math.sin(time * 1.6);
    this.boat.rotation.set(0.09 * Math.sin(time * 1.3), 0.05 * Math.sin(time * 1.6 + 1), 0.35);
    const blink = 0.5 + 0.5 * Math.sin(time * 6);
    this.signal.scale.setScalar(0.7 + 1.1 * blink);
    this.alarm.intensity = 5 * blink;
  }

  addSatellite() {
    this.craft = new Group();
    const parts = new Builder();
    const foil = picture(128, 128, crumpledFoil, { repeat: [1, 1] });
    const solid = (more) => new MeshStandardMaterial(more);
    const gold = solid({
      color: '#ffc24a',
      roughness: 0.34,
      metalness: 0.9,
      bumpMap: foil,
      bumpScale: 2.4,
      emissive: '#7a4c08',
      emissiveIntensity: 0.5,
    });
    const cells = solid({
      map: picture(256, 128, solarCells),
      roughness: 0.25,
      metalness: 0.5,
      emissive: '#16357e',
      emissiveIntensity: 0.55,
    });
    const { white, steel, dark: black, frame } = this.material;
    parts.add(gold, block([-0.2, 0.2], [-0.19, 0.19], [-0.26, 0.26], 0.015));
    parts.add(
      white,
      block([-0.13, 0.13], [-0.2, 0.2], [-0.08, 0.17]),
      block([-0.21, 0.21], [-0.11, 0.11], [-0.18, 0.08]),
    );
    parts.add(black, block([-0.08, 0.08], [-0.205, 0.205], [0.02, 0.12]));
    [-1, 1].forEach((side) => {
      parts.add(steel, bar([side * 0.2, 0, 0], [side * 0.42, 0, 0], 0.018));
      for (let i = 0; i < 3; i += 1) {
        const x = [0.42 + i * 0.36, 0.42 + i * 0.36 + 0.34].map((value) => value * side);
        parts.add(cells, block([Math.min(...x), Math.max(...x)], [-0.012, 0.012], [-0.21, 0.21]));
      }
      parts.add(steel, block([side > 0 ? 0.4 : -1.5, side > 0 ? 1.5 : -0.4], [-0.018, 0.018], [0.205, 0.225]));
      parts.add(steel, block([side > 0 ? 0.4 : -1.5, side > 0 ? 1.5 : -0.4], [-0.018, 0.018], [-0.225, -0.205]));
      parts.add(steel, bar([side * 0.14, 0.1, -0.26], [side * 0.14, 0.1, -0.42], 0.012, 6));
      parts.add(gold, new ConeGeometry(0.035, 0.09, 12, 1, true).rotateX(-Math.PI / 2).translate(side * 0.12, 0, 0.3));
    });
    parts.add(frame, bar([0, 0, -0.26], [0, 0, -0.34], 0.04));
    parts.add(this.shell, dish(0.21).rotateX(Math.PI).translate(0, 0, -0.36));
    parts.add(steel, bar([0, 0, -0.36], [0, 0, -0.53], 0.01, 6));
    parts.into(this.craft, { castShadow: false });
    this.scene.add(this.craft);
  }

  setSatellite({ place, visible }, time) {
    const far = ORBIT * (1 + 0.35 * (1 / Math.cos(place) - 1));
    this.craft.position.set(...placeAt(place, far));
    this.craft.rotation.set(LEAN - 0.12, place * 0.8, 0.32 + 0.08 * Math.sin(time * 0.6), 'YXZ');
    this.craft.scale.setScalar(Math.max(0.01, visible));
  }

  addCall() {
    const light = new MeshBasicMaterial({ toneMapped: false });
    this.call = new InstancedMesh(new SphereGeometry(1, 10, 8), light, 14);
    this.call.frustumCulled = false;
    for (let i = 0; i < this.call.count; i += 1) this.call.setColorAt(i, colour.set(i % 2 ? '#ffffff' : RED));
    this.scene.add(this.call);
  }

  setCall({ visible }, time) {
    const { x, y, z } = this.craft.position;
    const boat = [BOAT[0], BOAT[1], 1.15];
    helper.quaternion.identity();
    for (let i = 0; i < this.call.count; i += 1) {
      const isDown = i % 2 === 1;
      const share = (time * 0.35 + Math.floor(i / 2) / (this.call.count / 2)) % 1;
      const [from, to] = isDown ? [[x, y, z], ARRAY.middle] : [boat, [x, y, z]];
      helper.position.set(...from.map((value, axis) => value + (to[axis] - value) * share));
      helper.scale.setScalar((isDown ? 0.058 : 0.062) * visible);
      helper.updateMatrix();
      this.call.setMatrixAt(i, helper.matrix);
    }
    this.call.instanceMatrix.needsUpdate = true;
  }

  show(time, eye) {
    const state = satelliteState(time, STATIONS);
    this.setArray(state, time);
    this.beam.show(state, -time * 0.45, state.visible);
    this.setDisturbers(state, time, eye);
    this.setBoat(time);
    this.setSatellite(state, time);
    this.setCall(state, time);
    this.sea.uniforms.time.value = time;
  }

  draw(canvas, time) {
    const view = swingingView(canvas, time, CAMERA);
    this.show(time, view.eye);
    hideStarsBehindWords(this.stars, canvas);
    this.studio.photograph(this.scene, view, canvas);
  }
}

const dish = (radius) =>
  new LatheGeometry(
    Array.from({ length: 9 }, (_, i) => new Vector2((radius * i) / 8, radius * 0.34 * (i / 8) ** 2)),
    24,
  ).rotateX(Math.PI / 2);

function crumpledFoil(c, width, height) {
  const next = dice(9);
  c.fillStyle = '#808080';
  c.fillRect(0, 0, width, height);
  for (let i = 0; i < 260; i += 1) {
    const [x, y] = [next() * width, next() * height];
    c.fillStyle = `rgba(${next() > 0.5 ? '255, 255, 255' : '0, 0, 0'}, 0.28)`;
    c.beginPath();
    for (let corner = 0; corner < 3; corner += 1) c.lineTo(x + (next() - 0.5) * 34, y + (next() - 0.5) * 34);
    c.fill();
  }
}

function solarCells(c, width, height) {
  c.fillStyle = '#b9c8e6';
  c.fillRect(0, 0, width, height);
  const [columns, rows] = [6, 4];
  for (let column = 0; column < columns; column += 1)
    for (let row = 0; row < rows; row += 1) {
      c.fillStyle = (column + row) % 2 ? '#1d3f96' : '#234aa9';
      c.fillRect((column * width) / columns + 2, (row * height) / rows + 2, width / columns - 4, height / rows - 4);
    }
}
