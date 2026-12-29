// Radar in 3D: a phased array on its trailer at dusk, its beam, and the plane that it follows
import {
  AdditiveBlending,
  BoxGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DirectionalLight,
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
  PointLight,
  RoundedBoxGeometry,
  Scene,
  Shape,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from '../../vendor/three.min.js';
import { dice, ease } from '../../core/maths.js';
import { COLUMNS, ROWS, YELLOW, radarLight, radarState, radians, seenWith } from '../antennas.js';
import { Beam } from './beam.js';
import { Builder, bar, block } from './builder.js';
import { makeMaterials } from './materials.js';
import {
  blend,
  createGrass,
  createLand,
  createSky,
  createStars,
  createTrees,
  hideStarsBehindWords,
  roughness,
  swingingView,
} from './outdoors.js';
import { openStudio } from './studio.js';

const PANEL = { middle: [0, 0, 1.32], tilt: radians(47), high: 1.72, deep: 0.1 };
const WAVELENGTH = 0.23;
const ROW = 0.2;
const REACH = 2.9;
const PLANE = 0.86;
const LEAN = { middle: radians(9), sway: radians(10) };
const CAMERA = { middle: PANEL.middle, wide: 11.2, high: 5.4, under: 1.5, far: 9.5, up: 0.75, turn: radians(9) };

const helper = new Object3D();
const colour = new Color();
const dark = new Color('#141c2c');

export class RadarModel {
  static async load() {
    const model = new RadarModel();
    model.show(4.6);
    await model.studio.prepare(model.scene);
    return model;
  }

  constructor() {
    this.studio = openStudio();
    this.scene = new Scene();
    this.scene.environment = this.studio.reflections;
    this.scene.environmentIntensity = 0.5;
    this.scene.fog = new Fog('#5b5274', 18, 120);
    this.material = makeMaterials();
    this.addLight();
    this.addLand();
    this.addStation();
    this.addPanel();
    this.beam = new Beam({ reach: REACH, floor: 26, wavelets: 14 });
    const [x, y, z] = PANEL.middle;
    this.beam.group.position.set(x, y - 0.1 * Math.cos(PANEL.tilt), z + 0.1);
    this.scene.add(this.beam.group);
    this.addPlane();
  }

  addLight() {
    this.scene.add(new HemisphereLight('#7f9fdc', '#3a3140', 1.3));
    const lamp = new DirectionalLight('#ffd3a0', 2.6);
    lamp.position.set(-7, -8, 8);
    lamp.castShadow = true;
    lamp.shadow.mapSize.set(1024, 1024);
    Object.assign(lamp.shadow.camera, { left: -8, right: 8, top: 6, bottom: -5, near: 2, far: 26 });
    lamp.shadow.bias = -0.0005;
    lamp.shadow.normalBias = 0.03;
    const evening = new DirectionalLight('#ff9d6b', 1.5);
    evening.position.set(9, 14, 3);
    this.shine = new PointLight(YELLOW, 5, 7);
    this.shine.position.set(0, -1.6, 1.9);
    this.scene.add(lamp, evening, this.shine);
  }

  addLand() {
    this.stars = createStars(500, 5);
    this.scene.add(
      createSky([
        [90, '#050b1a'],
        [34, '#0b1836'],
        [17, '#23315f'],
        [9, '#5b4a78'],
        [4.5, '#b56a68'],
        [1.5, '#f0a062'],
        [-2, '#ffc77d'],
      ]),
      this.stars,
    );
    const heightAt = (x, y) =>
      ease(y, 12, 60) * (1 + 13 * roughness(x * 0.035 + 7, y * 0.03) ** 1.6) + 0.12 * roughness(x * 0.8, y * 0.8) - 0.1;
    const colourAt = (x, y) =>
      blend('#1c2819', '#48532e', roughness(x * 1.7, y * 1.7)).lerp(new Color('#1d2644'), ease(y, 12, 50));
    this.scene.add(createLand({ heightAt, colourAt, near: -7, far: 110 }));

    const next = dice(41);
    const trees = Array.from({ length: 150 }, () => {
      const y = 9 + 38 * next() ** 1.5;
      const x = (next() - 0.5) * 2 * (9 + y * 1.1);
      return [x, y, heightAt(x, y) - 0.05, 1.5 + 1.6 * next()];
    });
    this.scene.add(createTrees(trees, '#1d2b2a'));
    const grass = Array.from({ length: 420 }, () => {
      const [x, y] = [(next() - 0.5) * 18, -3.5 + 9 * next()];
      const isPad = Math.abs(x) < 6.6 && y > -2.4 && y < 3.2;
      return [x, isPad ? 3.3 + next() : y, 0, 0.16 + 0.14 * next()];
    });
    this.scene.add(createGrass(grass, '#4f5c34'));
  }

  addStation() {
    const { material } = this;
    const parts = new Builder();
    parts.add(material.concrete, block([-6.4, 6.4], [-2.1, 3], [-0.1, 0.06], 0.03));
    this.addTrailer(parts);
    this.addCabinets(parts);
    for (let x = -14; x <= 14; x += 1.4) parts.add(material.steel, bar([x, 5, 0], [x, 5, 1.35], 0.028, 6));
    [0.3, 0.65, 1, 1.3].forEach((z) => parts.add(material.steel, bar([-14, 5, z], [14, 5, z], 0.012, 4)));
    parts.into(this.scene);
  }

  addTrailer(parts) {
    const { frame, steel, dark: rubber, yellow, box } = this.material;
    parts.add(frame, block([-2.7, 2.7], [-0.75, 0.75], [0.34, 0.52], 0.03));
    parts.add(box, block([-1.15, 1.15], [-0.6, 0.6], [0.52, 0.74], 0.04));
    parts.add(yellow, block([-2.72, 2.72], [-0.77, -0.75], [0.4, 0.46]));
    [-1.9, -1.35, 1.35, 1.9].forEach((x) =>
      [-0.62, 0.62].forEach((y) => {
        const wheel = (radius, wide) => new CylinderGeometry(radius, radius, wide, 20).translate(x, y, 0.3);
        parts.add(rubber, wheel(0.24, 0.2));
        parts.add(steel, wheel(0.12, 0.23));
      }),
    );
    [-2.5, 2.5].forEach((x) =>
      [-1.15, 1.15].forEach((y) => {
        parts.add(
          steel,
          bar([x, y, 0.08], [x, y, 0.62], 0.055),
          block([x - 0.05, x + 0.05], [Math.min(0, y), Math.max(0, y)], [0.4, 0.5]),
        );
        parts.add(frame, block([x - 0.2, x + 0.2], [y - 0.2, y + 0.2], [0.06, 0.1], 0.01));
      }),
    );
    [-0.95, 0.95].forEach((x) => {
      parts.add(frame, bar([x, 0.1, 0.6], [x, 0.12, PANEL.middle[2] - 0.05], 0.09));
      parts.add(steel, bar([x * 1.5, 0.6, 0.5], [x * 1.5, 0.62, PANEL.middle[2] + 0.35], 0.05));
    });
  }

  addCabinets(parts) {
    const { box, frame, dark: rubber, white, yellow, steel } = this.material;
    const signal = new MeshBasicMaterial({ color: '#6dffa8' });
    [-5.5, -4.75].forEach((x) => {
      parts.add(white, block([x, x + 0.68], [1.3, 1.95], [0.1, 1.62], 0.03));
      parts.add(frame, block([x + 0.06, x + 0.62], [1.285, 1.31], [0.9, 1.5]));
      for (let i = 0; i < 5; i += 1)
        parts.add(rubber, block([x + 0.1, x + 0.58], [1.28, 1.31], [0.3 + i * 0.09, 0.34 + i * 0.09]));
      [0, 1, 2].forEach((i) =>
        parts.add(signal, block([x + 0.14 + i * 0.14, x + 0.2 + i * 0.14], [1.27, 1.29], [1.32, 1.38])),
      );
    });
    parts.add(yellow, block([4.3, 5.9], [1.1, 1.95], [0.16, 1.12], 0.04));
    parts.add(frame, block([4.2, 6], [1.05, 2], [0.06, 0.17]), block([4.45, 5.1], [1.08, 1.12], [0.4, 0.95]));
    for (let i = 0; i < 6; i += 1)
      parts.add(rubber, block([5.25, 5.75], [1.08, 1.12], [0.42 + i * 0.09, 0.46 + i * 0.09]));
    parts.add(steel, bar([5.6, 1.6, 1.1], [5.6, 1.6, 1.5], 0.05));
    parts.add(box, block([4.7, 5.3], [1.35, 1.7], [1.12, 1.2], 0.02));
    const cables = [
      [
        [-4.4, 1.25, 0.2],
        [-3.9, 0.4, 0.09],
        [-3.1, 0.5, 0.09],
        [-2.4, 0.2, 0.4],
      ],
      [
        [-4.8, 1.25, 0.2],
        [-4.4, 0, 0.09],
        [-3.2, 0.1, 0.09],
        [-2.4, 0, 0.4],
      ],
      [
        [4.4, 1.05, 0.25],
        [3.9, 0.2, 0.09],
        [3.1, 0.3, 0.09],
        [2.4, 0.1, 0.4],
      ],
    ];
    cables.forEach((places) => {
      const curve = new CatmullRomCurve3(places.map((place) => new Vector3(...place)));
      parts.add(rubber, new TubeGeometry(curve, 24, 0.035, 6));
    });
  }

  addPanel() {
    const { material } = this;
    this.panel = new Group();
    this.panel.position.set(...PANEL.middle);
    this.panel.rotation.x = Math.PI / 2 - PANEL.tilt;
    const { high, deep } = PANEL;
    const rails = new Builder();
    [-0.62, 0, 0.62].forEach((y) =>
      rails.add(material.steel, block([-0.5, 0.5], [y - 0.05, y + 0.05], [-0.19, -0.09])),
    );
    [-1, 1].forEach((side) =>
      rails.add(
        material.frame,
        block([-0.5, 0.5], [side * (high / 2 + 0.04) - 0.035, side * (high / 2 + 0.04) + 0.035], [-0.14, 0.03]),
      ),
    );
    this.rails = rails.into(new Group());
    this.ends = [-1, 1].map(() => {
      const end = new Builder();
      end.add(material.frame, block([-0.05, 0.05], [-high / 2 - 0.075, high / 2 + 0.075], [-0.2, 0.04], 0.015));
      end.add(material.yellow, block([-0.052, 0.052], [high / 2 - 0.02, high / 2 + 0.077], [-0.02, 0.043]));
      return end.into(new Group());
    });
    const metal = new MeshStandardMaterial({ color: '#33486e', roughness: 0.42, metalness: 0.55 });
    this.slats = new InstancedMesh(new BoxGeometry(0.108, high, deep).translate(0, 0, -deep / 2), metal, COLUMNS);
    this.slats.castShadow = true;
    this.slats.receiveShadow = true;
    const glowing = new MeshBasicMaterial({ toneMapped: false });
    this.antennas = new InstancedMesh(new RoundedBoxGeometry(0.076, 0.135, 0.03, 1, 0.012), glowing, COLUMNS * ROWS);
    [this.slats, this.antennas].forEach((mesh) => (mesh.frustumCulled = false));
    this.panel.add(this.rails, ...this.ends, this.slats, this.antennas);
    this.scene.add(this.panel);
  }

  setPanel(state, time) {
    const pitch = state.distance * WAVELENGTH;
    const wide = pitch * COLUMNS;
    this.rails.scale.x = wide;
    this.ends.forEach((end, i) => (end.position.x = (i - 0.5) * (wide + 0.1)));
    helper.quaternion.identity();
    for (let column = 0; column < COLUMNS; column += 1) {
      const x = (column - (COLUMNS - 1) / 2) * pitch;
      helper.scale.setScalar(1);
      helper.position.set(x, 0, 0);
      helper.updateMatrix();
      this.slats.setMatrixAt(column, helper.matrix);
      for (let row = 0; row < ROWS; row += 1) {
        const [name, light, size] = radarLight(state, time, column, row);
        const index = column * ROWS + row;
        helper.position.set(x, ((ROWS - 1) / 2 - row) * ROW, 0.012);
        helper.scale.setScalar(size);
        helper.updateMatrix();
        this.antennas.setMatrixAt(index, helper.matrix);
        this.antennas.setColorAt(index, colour.set(name).lerp(dark, 1 - light));
      }
    }
    [this.slats.instanceMatrix, this.antennas.instanceMatrix, this.antennas.instanceColor].forEach(
      (list) => (list.needsUpdate = true),
    );
    return wide;
  }

  addPlane() {
    this.plane = new Group();
    this.plane.rotation.order = 'ZYX';
    this.plane.scale.setScalar(PLANE);
    const paint = (name, more) =>
      new MeshStandardMaterial({
        color: name,
        roughness: 0.35,
        metalness: 0.2,
        emissive: YELLOW,
        emissiveIntensity: 0,
        transparent: true,
        ...more,
      });
    const [white, blue, metal] = [paint('#f2f5fa'), paint('#2f6fd6'), paint('#8f9bb0', { metalness: 0.8 })];
    const glass = paint('#0b1220', { roughness: 0.08 });
    this.paints = [white, blue, metal, glass];
    const parts = new Builder();
    const outline = [
      [0, -0.86],
      [0.035, -0.8],
      [0.085, -0.55],
      [0.11, -0.2],
      [0.11, 0.42],
      [0.095, 0.6],
      [0.06, 0.74],
      [0.02, 0.82],
      [0, 0.83],
    ];
    const alongX = (shape) => shape.rotateZ(-Math.PI / 2);
    parts.add(
      white,
      alongX(
        new LatheGeometry(
          outline.map((point) => new Vector2(...point)),
          20,
        ),
      ),
    );
    const wing = (points, thick) =>
      new ExtrudeGeometry(new Shape(points.map((point) => new Vector2(...point))), {
        depth: thick,
        bevelEnabled: false,
      });
    [-1, 1].forEach((side) => {
      const mirrored = (points) => points.map(([x, y]) => [x, y * side]);
      parts.add(
        white,
        wing(
          mirrored([
            [0.2, 0.06],
            [-0.16, 0.92],
            [-0.31, 0.92],
            [-0.2, 0.06],
          ]),
          0.025,
        )
          .rotateX(side * 0.07)
          .translate(0, 0, -0.06),
        wing(
          mirrored([
            [-0.6, 0.02],
            [-0.76, 0.34],
            [-0.86, 0.34],
            [-0.8, 0.02],
          ]),
          0.02,
        ).translate(0, 0, 0.03),
      );
      parts.add(blue, block([-0.31, -0.15], [side * 0.92 - 0.01, side * 0.92 + 0.01], [-0.02, 0.12]));
      parts.add(metal, alongX(new CylinderGeometry(0.052, 0.04, 0.24, 14)).translate(0.06, side * 0.36, -0.12));
      parts.add(glass, alongX(new CylinderGeometry(0.04, 0.04, 0.012, 14)).translate(0.182, side * 0.36, -0.12));
      for (let i = 0; i < 11; i += 1)
        parts.add(
          glass,
          block([0.4 - i * 0.08, 0.44 - i * 0.08], [side * 0.1 - 0.012, side * 0.1 + 0.012], [0.02, 0.06]),
        );
    });
    parts.add(
      blue,
      wing(
        [
          [-0.52, 0.08],
          [-0.76, 0.4],
          [-0.9, 0.4],
          [-0.8, 0.04],
        ],
        0.022,
      )
        .rotateX(Math.PI / 2)
        .translate(0, 0.011, 0),
    );
    parts.add(glass, block([0.6, 0.7], [-0.05, 0.05], [0.045, 0.085], 0.015));
    parts.into(this.plane, { castShadow: false });

    this.lamps = [
      ['#ff4538', [-0.23, 0.95, 0.02]],
      ['#45ff7a', [-0.23, -0.95, 0.02]],
      ['#ffffff', [-0.84, 0, 0.42]],
    ].map(([name, place]) => {
      const light = new MeshBasicMaterial({ color: name, toneMapped: false });
      const lamp = new Mesh(new SphereGeometry(0.03, 10, 8), light);
      lamp.position.set(...place);
      this.plane.add(lamp);
      return lamp;
    });
    const ringLight = new MeshBasicMaterial({
      color: YELLOW,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.echo = new Mesh(new TorusGeometry(1, 0.022, 6, 48), ringLight);
    this.scene.add(this.plane, this.echo);
  }

  placeAt(flight, lean, target) {
    const aim = radians(30 * Math.sin(flight));
    const far = REACH + 0.42;
    target.set(Math.sin(aim) * far, -Math.sin(lean) * Math.cos(aim) * far, Math.cos(lean) * Math.cos(aim) * far);
    return target.add(this.beam.group.position);
  }

  setPlane({ flight, visible }, time, peak) {
    const leanAt = (moment) => LEAN.middle + LEAN.sway * Math.cos(moment);
    this.beam.group.rotation.x = leanAt(flight);
    const { position, rotation } = this.plane;
    const next = this.placeAt(flight + 0.02, leanAt(flight + 0.02), helper.position);
    this.placeAt(flight, leanAt(flight), position);
    const turning = Math.sin(flight) ** 2;
    rotation.set(-0.1 - 0.36 * turning, 0, Math.atan2(next.y - position.y, next.x - position.x));

    const isSeen = seenWith(peak);
    this.paints.forEach((paint) => {
      paint.emissiveIntensity = 0.42 * isSeen;
      paint.opacity = visible;
    });
    const blink = time % 1.1;
    const isFlashing = blink < 0.09 || (blink > 0.2 && blink < 0.29);
    this.lamps.forEach((lamp, i) => lamp.scale.setScalar(visible * (i < 2 ? 1 : isFlashing ? 1.7 : 0.4)));
    const wave = (time * 1.1) % 1;
    this.echo.position.copy(position);
    this.echo.scale.setScalar(0.42 + 0.6 * wave);
    this.echo.material.opacity = visible * isSeen * (1 - wave);
  }

  show(time) {
    const state = radarState(time);
    const wide = this.setPanel(state, time);
    const peak = this.beam.show(state, time * 0.45, state.visible);
    this.beam.showWavelets(state, time, wide);
    this.setPlane(state, time, peak);
    this.shine.intensity = 5 * state.visible * peak;
  }

  draw(canvas, time) {
    this.show(time);
    const view = swingingView(canvas, time, CAMERA);
    this.echo.lookAt(...view.eye);
    hideStarsBehindWords(this.stars, canvas);
    this.studio.photograph(this.scene, view, canvas);
  }
}
