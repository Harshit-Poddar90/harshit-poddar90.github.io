// Rescue in 3D: the building, the device with its net, and the worker who falls
import {
  BufferAttribute,
  BufferGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Fog,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Raycaster,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
} from '../../vendor/three.min.js';
import { ease, valueAt } from '../../core/maths.js';
import { createBird } from './bird.js';
import { Builder, bar, block } from './builder.js';
import { createBuilding } from './building.js';
import { makeMaterials, picture } from './materials.js';
import { openStudio } from './studio.js';
import { HIP, createWorker } from './worker.js';

const YELLOW = '#ffd23f';
const SAFE = '#5bea93';
const BIRD_SECONDS = 2;
const CAMERA = { up: 0.36, open: 1.85 };
const POLE = 0.9;
const NET = { columns: 20, rows: 11, rope: 0.011 };

const POSES = {
  stand: [
    [0, 0.04, -0.1],
    [0.1, 0.14, 0.3],
    [0.1, 0.14, 0.3],
    [0, 0.05, 0.05],
    [0, 0.05, 0.05],
  ],
  point: [
    [0, -0.06, -0.35],
    [0.1, 0.14, 0.3],
    [2.1, 0.2, 0.2],
    [0, 0.05, 0.05],
    [0, 0.05, 0.05],
  ],
  stepLeft: [
    [0, 0.04, 0],
    [0.5, 0.14, 0.5],
    [-0.35, 0.14, 0.3],
    [-0.45, 0.05, 0.2],
    [0.3, 0.05, 0.1],
  ],
  stepRight: [
    [0, 0.04, 0],
    [-0.35, 0.14, 0.3],
    [0.5, 0.14, 0.5],
    [0.3, 0.05, 0.1],
    [-0.45, 0.05, 0.2],
  ],
  noFloor: [
    [-0.16, 0.12, 0.3],
    [0.7, 0.7, 0.4],
    [0.9, 0.9, 0.3],
    [0.55, 0.08, 0.5],
    [-0.4, 0.05, 0.1],
  ],
  slip: [
    [-0.42, 0.3, 0.4],
    [1.3, 1, 0.3],
    [1.7, 0.8, 0.4],
    [0.9, 0.12, 0.7],
    [0.25, 0.1, 0.5],
  ],
  tip: [
    [-0.95, 0.35, 0.35],
    [2.1, 0.8, 0.3],
    [1.5, 0.9, 0.5],
    [1.2, 0.2, 1.1],
    [0.7, 0.15, 0.6],
  ],
  drop: [
    [-1.42, 0.3, 0.3],
    [1.7, 0.6, 0.35],
    [2, 0.7, 0.3],
    [0.95, 0.25, 0.8],
    [1.25, 0.2, 1],
  ],
  land: [
    [-1.5, 0.35, 0.45],
    [1.3, 1, 0.3],
    [1.4, 1.1, 0.2],
    [0.8, 0.3, 0.5],
    [0.95, 0.25, 0.6],
  ],
  sunk: [
    [-1.5, 0.55, 0.3],
    [0.7, 1.35, 0.2],
    [0.8, 1.4, 0.15],
    [0.6, 0.35, 0.35],
    [0.7, 0.3, 0.5],
  ],
  rest: [
    [-1.5, 0.35, 0.15],
    [0.35, 0.8, 0.3],
    [0.4, 0.9, 0.3],
    [0.3, 0.25, 0.3],
    [0.5, 0.2, 0.7],
  ],
  sit: [
    [-0.22, 0.2, 0],
    [0.5, 0.35, 0.35],
    [0.3, 0.45, 0.2],
    [1.35, 0.22, 0.55],
    [1.4, 0.16, 0.75],
  ],
  wave: [
    [-0.22, 0.14, -0.08],
    [0.5, 0.35, 0.35],
    [2.75, 0.45, 0.35],
    [1.35, 0.22, 0.55],
    [1.4, 0.16, 0.75],
  ],
};

export class RescueModel {
  static async load(rescue, sizes) {
    const model = new RescueModel(rescue, sizes);
    model.show(rescue);
    await model.studio.prepare(model.scene);
    return model;
  }

  constructor(rescue, { storey, box, half, reach }) {
    this.studio = openStudio();
    this.sizes = { storey, box, half, reach };
    this.scene = new Scene();
    this.scene.environment = this.studio.reflections;
    this.scene.environmentIntensity = 0.75;
    this.scene.fog = new Fog('#a98a8c', 28, 200);
    this.material = makeMaterials();
    this.addLight(rescue.plan);
    this.building = createBuilding(rescue.plan, storey, this.material);
    this.scene.add(this.building);
    this.devices = rescue.plan.floors.map((floor) => this.createDevice(floor));
    this.createNet();
    this.createSignal(rescue.plan);
    this.createSight();
    this.worker = createWorker();
    this.bird = createBird();
    this.scene.add(this.worker.place, this.bird.place);
    if (rescue.plan.seesFrom > 1) this.createNumbers(rescue.plan);
    this.pointer = new Raycaster();
  }

  addLight({ start }) {
    this.scene.add(new HemisphereLight('#a9c8f2', '#4b4352', 1.5));
    const sun = new DirectionalLight('#ffd9a8', 3.4);
    sun.position.set(11, 15, start + 7);
    sun.target.position.set(0, 0, 2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 2, far: 45 });
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    this.scene.add(sun, sun.target);
  }

  createDevice(floor) {
    const { storey, box, half } = this.sizes;
    const { back, front, bottom, top } = box;
    const { material } = this;
    const group = new Group();
    group.position.z = floor * storey;
    const parts = new Builder();
    const wall = 0.03;
    parts.add(
      material.box,
      block([-half, half], [back, front], [top - wall, top]),
      block([-half, half], [back, front], [bottom, bottom + wall]),
      block([-half, -half + wall], [back, front], [bottom, top]),
      block([half - wall, half], [back, front], [bottom, top]),
      block([-half, half], [front - 0.02, front + 0.02], [top - 0.1, top], 0.01),
      block([-half, half], [front - 0.02, front + 0.02], [bottom, bottom + 0.1], 0.01),
      block([-half, -half + 0.14], [front - 0.02, front + 0.018], [bottom, top], 0.01),
      block([half - 0.14, half], [front - 0.02, front + 0.018], [bottom, top], 0.01),
    );
    parts.add(material.dark, block([-half + wall, half - wall], [back, back + 0.02], [bottom + wall, top - wall]));
    [-1.4, 1.4].forEach((x) => parts.add(material.steel, block([x - 0.06, x + 0.06], [0, back], [-0.18, 0.18])));
    if (floor) {
      for (let i = 0; i < 5; i += 1) {
        parts.add(
          this.material.white,
          bar([-1.55, 0.86 + i * 0.05, i % 2 ? 0.05 : -0.05], [1.55, 0.86 + i * 0.05, i % 2 ? 0.05 : -0.05], 0.012, 6),
        );
      }
    }
    [-half + 0.07, half - 0.07].forEach((x) =>
      [bottom + 0.05, 0, top - 0.05].forEach((z) =>
        parts.add(material.dark, new CylinderGeometry(0.018, 0.018, 0.012, 10).translate(x, front + 0.024, z)),
      ),
    );
    parts.into(group);

    const light = new MeshBasicMaterial({ color: '#26324a' });
    [top - 0.05, bottom + 0.05].forEach((z) => {
      const lens = new Mesh(
        new SphereGeometry(0.032, 20, 14),
        new MeshStandardMaterial({ color: '#05070d', roughness: 0.04, metalness: 0.3 }),
      );
      lens.position.set(0, front + 0.036, z);
      const ring = new Mesh(new TorusGeometry(0.042, 0.009, 10, 28).rotateX(Math.PI / 2), light);
      ring.position.set(0, front + 0.03, z);
      const house = new Mesh(new CylinderGeometry(0.05, 0.055, 0.03, 24), material.dark);
      house.position.set(0, front + 0.02, z);
      group.add(lens, ring, house);
    });

    const poles = [-1, 1].map((side) =>
      [0, 1, 2].map((i) => {
        const size = 0.13 - i * 0.022;
        const section = new Builder();
        section.add(i === 1 ? material.carbon : material.steel, block([-size, size], [0, POLE], [-size, size], 0.012));
        section.add(
          material.dark,
          block([-size - 0.006, size + 0.006], [POLE - 0.05, POLE - 0.02], [-size - 0.006, size + 0.006]),
        );
        if (i === 2) section.add(material.yellow, block([-size, size], [POLE, POLE + 0.03], [-size, size], 0.01));
        const mesh = section.into(new Group());
        mesh.position.x = side * (half - 0.31);
        group.add(mesh);
        return mesh;
      }),
    );
    this.scene.add(group);
    return { floor, group, light, poles };
  }

  setDevice({ floor, light, poles }, rescue, reach) {
    const { box, reach: length } = this.sizes;
    const { seen, opens, seesFrom } = rescue.plan;
    const isAwake = (floor === seesFrom && rescue.story > seen - 0.05) || (!floor && rescue.story > opens);
    light.color.set(isAwake ? YELLOW : '#3d5a8c');
    const part = (length / 3) * reach;
    poles.forEach((pole) =>
      pole.forEach((section, i) => {
        section.position.y = box.front - POLE + (i + 1) * part - 0.03 * (1 - Math.min(1, reach));
      }),
    );
  }

  createNet() {
    const { columns, rows } = NET;
    this.net = { across: columns * 2, out: rows * 2 };
    const pieces = (columns + 1) * this.net.out + (rows + 1) * this.net.across;
    const rope = new CylinderGeometry(1, 1, 1, 7, 1, true);
    const white = new MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.7,
      emissive: '#aebfd6',
      emissiveIntensity: 0.3,
    });
    this.ropes = new InstancedMesh(rope, white, pieces);
    this.ropes.castShadow = true;
    this.ropes.frustumCulled = false;
    this.scene.add(this.ropes);
  }

  setNet(rescue, reach) {
    const { across, out } = this.net;
    const { half, box, reach: length } = this.sizes;
    this.ropes.visible = reach > 0.004;
    if (!this.ropes.visible) return;
    const folded = 0.06 * Math.sqrt(1 - Math.min(1, reach) ** 2);
    const point = (i, k) => {
      const side = (i / across) * 2 - 1;
      const share = k / out;
      const fold = folded * (k % 4 < 2 ? 1 : -1) * (k % 2);
      return [
        side * (half - 0.44),
        box.front - 0.04 + share * (reach * length + 0.02),
        rescue.netHeight(side, share) * reach + fold,
      ];
    };
    const points = Array.from({ length: across + 1 }, (_, i) =>
      Array.from({ length: out + 1 }, (__, k) => point(i, k)),
    );
    const thin = Math.max(NET.rope, rescue.metresPerPixel() * 0.62);
    let piece = 0;
    const lay = (a, b, radius) => {
      layRope(this.ropes, piece, a, b, radius);
      piece += 1;
    };
    for (let i = 0; i <= across; i += 2) {
      const radius = thin * (i === 0 || i === across ? 1.9 : 1);
      for (let k = 0; k < out; k += 1) lay(points[i][k], points[i][k + 1], radius);
    }
    for (let k = 0; k <= out; k += 2) {
      const radius = thin * (k === 0 || k === out ? 1.9 : 1);
      for (let i = 0; i < across; i += 1) lay(points[i][k], points[i + 1][k], radius);
    }
    this.ropes.instanceMatrix.needsUpdate = true;
  }

  createSignal({ seesFrom }) {
    const { half, storey } = this.sizes;
    const x = -half - 0.18;
    const top = seesFrom * storey;
    const cable = new Builder();
    cable.add(
      this.material.dark,
      bar([x, 0.05, 0], [x, 0.05, top], 0.022),
      bar([x, 0.05, 0], [-half, 0.2, 0], 0.022),
      bar([x, 0.05, top], [-half, 0.2, top], 0.022),
    );
    cable.into(this.scene);
    const light = new MeshBasicMaterial({ color: YELLOW, transparent: true });
    this.signal = new Mesh(new CylinderGeometry(0.036, 0.036, 1, 12).rotateX(Math.PI / 2), light);
    this.signal.position.set(x, 0.05, 0);
    this.spark = new Mesh(new SphereGeometry(0.085, 16, 12), light);
    this.scene.add(this.signal, this.spark);
    this.cable = { x, top };
  }

  setSignal(rescue) {
    const { x, top } = this.cable;
    const { story } = rescue;
    const { land } = rescue.plan;
    const run = rescue.signalShare();
    const low = top * (1 - run);
    this.signal.visible = run > 0 && story < land + 1;
    this.spark.visible = run > 0 && run < 1;
    this.signal.material.opacity = 1 - ease(story, land + 0.3, land + 1);
    this.signal.scale.z = Math.max(0.01, top - low);
    this.signal.position.z = (top + low) / 2;
    this.spark.position.set(x, 0.07, low);
  }

  createSight() {
    const shape = new BufferGeometry();
    shape.setAttribute('position', new BufferAttribute(new Float32Array(15), 3));
    shape.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 1]);
    const light = new MeshBasicMaterial({
      color: YELLOW,
      transparent: true,
      side: DoubleSide,
      depthWrite: false,
      fog: false,
    });
    this.sight = new Mesh(shape, light);
    this.sight.frustumCulled = false;
    const dot = new MeshBasicMaterial({ color: YELLOW, transparent: true, fog: false });
    this.path = new InstancedMesh(new SphereGeometry(0.038, 10, 8), dot, 28);
    this.path.frustumCulled = false;
    this.scene.add(this.sight, this.path);
  }

  setSight(rescue, [x, y, z]) {
    const { seen, land, seesFrom } = rescue.plan;
    const { story } = rescue;
    const { box, storey } = this.sizes;
    const strength = story < seen ? 0 : 1 - ease(story, land, land + 0.4);
    this.sight.visible = strength > 0;
    if (strength > 0) {
      const eye = [0, box.front + 0.05, seesFrom * storey + box.top - 0.05];
      const way = [x - eye[0], y - eye[1], z - eye[2]];
      const long = Math.hypot(...way);
      const [a, b, c] = way.map((part) => part / long);
      const flat = Math.hypot(a, b) || 1;
      const side = [-b / flat, a / flat, 0];
      const up = [-c * side[1], c * side[0], a * side[1] - b * side[0]];
      const size = 0.95;
      const places = this.sight.geometry.attributes.position;
      places.setXYZ(0, ...eye);
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].forEach(([s, u], i) =>
        places.setXYZ(i + 1, ...[x, y, z].map((middle, axis) => middle + size * (s * side[axis] + u * up[axis]))),
      );
      places.needsUpdate = true;
      this.sight.material.opacity = 0.2 * strength;
    }
    const place = new Matrix4();
    const until = Math.min(story, land);
    this.path.visible = story > seen && story < land + 0.9;
    this.path.material.opacity = 1 - ease(story, land + 0.2, land + 0.9);
    for (let i = 0; i < this.path.count; i += 1) {
      const time = 0.12 + i * 0.055;
      const { y: out, z: high } = rescue.flight(time);
      const size = time < until ? 1 : 0;
      place.makeScale(size, size, size).setPosition(0.05, out, high);
      this.path.setMatrixAt(i, place);
    }
    this.path.instanceMatrix.needsUpdate = true;
  }

  setWorker(rescue) {
    const { story } = rescue;
    const { land, rest, start, edge } = rescue.plan;
    const {
      stand,
      point,
      stepLeft,
      stepRight,
      noFloor,
      slip,
      tip,
      drop,
      land: hit,
      sunk,
      rest: calm,
      sit,
      wave,
    } = POSES;
    const poses = [
      [-1.7, point],
      [-1.45, point],
      [-1.3, stepLeft],
      [-1.15, stand],
      [-1, stepRight],
      [-0.85, stand],
      [-0.62, stand],
      [-0.42, stepLeft],
      [-0.2, noFloor],
      [0.08, slip],
      [0.5, tip],
      [land - 0.08, drop],
      [land + 0.06, hit],
      [land + 0.3, sunk],
      [land + 1.1, calm],
      [rest, sit],
      [rest + 0.3, wave],
      [rest + 2.6, wave],
      [rest + 3, sit],
    ];
    const pose = valueAt(poses, story).map((limb) => [...limb]);
    const isFlying = story > 0 && story < land;
    if (isFlying) {
      const swing = Math.sin(story * 21);
      pose[1][0] += 0.32 * swing;
      pose[2][0] -= 0.32 * swing;
      pose[3][0] += 0.16 * swing;
      pose[4][0] -= 0.16 * swing;
    }
    const waves = ease(story, rest + 0.3, rest + 0.5) * (1 - ease(story, rest + 2.4, rest + 2.6));
    pose[2][1] += 0.28 * Math.sin((story - rest) * 9) * waves;
    this.worker.takePose(pose);

    const at = [0.05, 0, 0];
    if (story < 0) {
      at[1] =
        edge +
        valueAt(
          [
            [-1.45, -1.25],
            [-0.85, -0.55],
            [-0.62, -0.55],
            [-0.3, -0.12],
            [0, 0.1],
          ],
          story,
        );
      at[2] = start + HIP - 0.03 * ease(story, -0.4, 0);
    } else {
      const { y, z } = rescue.flight(Math.min(story, land));
      at[1] = y;
      at[2] = story < land ? z : rescue.caughtAt() + 0.02;
    }
    this.worker.place.position.set(...at);
    const lookAtWall = -Math.PI / 2;
    const alongNet = -Math.PI;
    this.worker.place.rotation.z =
      lookAtWall + (alongNet - lookAtWall) * ease(story, 0.05, land) - 0.6 * ease(story, rest - 0.9, rest);
    return at;
  }

  createNumbers({ floors }) {
    const { storey } = this.sizes;
    this.numbers = floors.map((floor) => {
      const digit = picture(256, 256, (c) => {
        c.fillStyle = '#ffffff';
        c.font = "700 250px 'Familjen Grotesk', 'Helvetica Neue', Arial, sans-serif";
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(String(floor + 2), 128, 142);
      });
      const paint = new MeshBasicMaterial({ map: digit, transparent: true, opacity: 0.5 });
      const mesh = new Mesh(new PlaneGeometry(1.5, 1.5).rotateX(Math.PI / 2).rotateZ(-Math.PI / 2), paint);
      mesh.position.set(-2.4, -1.15, floor * storey + 1.35);
      this.scene.add(mesh);
      return { floor, paint };
    });
  }

  setNumbers({ plan: { seen, opens, seesFrom }, story }) {
    this.numbers?.forEach(({ floor, paint }) => {
      const isSeeing = floor === seesFrom && story > seen;
      const isCatching = floor === 0 && story > opens;
      paint.color.set(isSeeing ? YELLOW : isCatching ? SAFE : '#ffffff');
      paint.opacity = isSeeing || isCatching ? 1 : 0.5;
    });
  }

  show(rescue) {
    const reach = rescue.reach();
    this.devices.forEach((device) => this.setDevice(device, rescue, device.floor ? 0 : reach));
    this.setNet(rescue, reach);
    this.setSignal(rescue);
    this.at = this.setWorker(rescue);
    this.setSight(rescue, this.at);
    this.setNumbers(rescue);
    this.setBird(rescue);
  }

  setBird({ story, plan }) {
    const share = (story - plan.begin) / BIRD_SECONDS;
    this.bird.place.visible = share < 1;
    const height = plan.seesFrom * this.sizes.storey + 1.15;
    if (share < 1) this.bird.fly([4.2 - 8.4 * share, 2.7, height + 0.5 * share], story);
  }

  lookFrom(floor, canvas) {
    const { box, storey } = this.sizes;
    const eye = [0, box.front + 0.06, floor * storey + box.top - 0.05];
    const target = [0, eye[1] + Math.cos(CAMERA.up), eye[2] + Math.sin(CAMERA.up)];
    const { width, height } = canvas;
    const view = { eye, target, focus: height / 2 / Math.tan(CAMERA.open / 2), middle: [width / 2, height / 2] };
    const hidden = [this.sight, this.path].filter((thing) => thing.visible);
    hidden.forEach((thing) => (thing.visible = false));
    this.studio.photograph(this.scene, view, canvas, { isSecond: true });
    hidden.forEach((thing) => (thing.visible = true));
    const bird = this.bird.place.visible
      ? this.frameAround(
          this.bird.reach.map((end) => this.bird.place.localToWorld(new Vector3(...end))),
          canvas,
        )
      : null;
    const person = this.frameAround(
      this.worker.ends.map((end) => end.getWorldPosition(new Vector3())),
      canvas,
    );
    return { bird, person };
  }

  frameAround(places, { width, height }) {
    const { camera } = this.studio;
    const seen = places
      .filter((place) => camera.worldToLocal(place.clone()).z < -0.05)
      .map((place) => place.project(camera));
    if (seen.length < places.length * 0.6) return null;
    const x = seen.map((place) => ((place.x + 1) / 2) * width);
    const y = seen.map((place) => ((1 - place.y) / 2) * height);
    const edge = width * 0.012;
    const [left, right] = [Math.max(edge, Math.min(...x) - edge), Math.min(width - edge, Math.max(...x) + edge)];
    const [top, bottom] = [Math.max(edge, Math.min(...y) - edge), Math.min(height - edge, Math.max(...y) + edge)];
    const isLarge = right - left > width * 0.04 && bottom - top > height * 0.04;
    return isLarge ? { left, right, top, bottom } : null;
  }

  photograph(view, canvas) {
    this.studio.photograph(this.scene, view, canvas);
  }

  hit(x, y, rescue) {
    this.studio.aim(rescue, rescue.canvas);
    this.pointer.setFromCamera(new Vector2(x, y), this.studio.camera);
    this.pointer.far = 60;
    this.ropes.computeBoundingSphere();
    const things = this.scene.children.filter((thing) => thing.visible);
    const [first] = this.pointer.intersectObjects(things, true);
    return first ? first.point.toArray() : null;
  }
}

const matrix = new Matrix4();
function layRope(ropes, index, [ax, ay, az], [bx, by, bz], radius) {
  const [dx, dy, dz] = [bx - ax, by - ay, bz - az];
  const long = Math.hypot(dx, dy, dz) || 1e-6;
  const [ux, uy, uz] = [dx / long, dy / long, dz / long];
  const flat = Math.hypot(ux, uy) || 1e-6;
  const [sx, sy] = [-uy / flat, ux / flat];
  const [tx, ty, tz] = [uz * sy, -uz * sx, sx * uy - sy * ux];
  matrix.set(
    sx * radius,
    dx,
    tx * radius,
    (ax + bx) / 2,
    sy * radius,
    dy,
    ty * radius,
    (ay + by) / 2,
    0,
    dz,
    tz * radius,
    (az + bz) / 2,
    0,
    0,
    0,
    1,
  );
  ropes.setMatrixAt(index, matrix);
}
