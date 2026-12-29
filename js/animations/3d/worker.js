// Worker: a person with helmet and safety vest, who can take any pose
import {
  CapsuleGeometry,
  CylinderGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
  Vector2,
} from '../../vendor/three.min.js';
import { block } from './builder.js';
import { picture } from './materials.js';

const THIGH = 0.44;
const SHIN = 0.42;
const UPPER_ARM = 0.29;
const FOREARM = 0.26;
export const HIP = THIGH + SHIN + 0.09;

const cloth = (color, more) => new MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...more });

const vestPicture = () =>
  picture(512, 256, (c, width, height) => {
    c.fillStyle = '#ffd23f';
    c.fillRect(0, 0, width, height);
    const band = (x, y, w, h) => {
      c.fillStyle = '#f08a24';
      c.fillRect(x - 5, y - 5, w + 10, h + 10);
      c.fillStyle = '#eef2f5';
      c.fillRect(x, y, w, h);
    };
    band(-10, height * 0.7, width + 20, 20);
    band(-10, height * 0.48, width + 20, 20);
    [0.14, 0.36, 0.64, 0.86].forEach((x) => band(width * x - 9, -10, 18, height * 0.5));
    c.fillStyle = '#a87f10';
    [0.25, 0.75].forEach((x) => c.fillRect(width * x - 2, 0, 3, height));
  });

function limb(material, outline) {
  const points = outline.map(([radius, down]) => new Vector2(radius, down));
  return new Mesh(new LatheGeometry(points, 18).rotateX(-Math.PI / 2), material);
}

export function createWorker() {
  const jeans = cloth('#2a4aa0');
  const shirt = cloth('#1f3478');
  const skin = cloth('#8d5b3c', { roughness: 0.6 });
  const leather = cloth('#5a3d28', { roughness: 0.7 });
  const rubber = cloth('#20242e');
  const shine = cloth('#e8edf2', { roughness: 0.35 });
  const plastic = cloth('#ffd23f', { roughness: 0.28 });
  const eye = cloth('#17120f', { roughness: 0.2 });

  const joint = (parent, x, y, z) => {
    const group = new Group();
    group.position.set(x, y, z);
    group.rotation.order = 'YXZ';
    parent.add(group);
    return group;
  };
  const put = (parent, ...meshes) => parent.add(...meshes);
  const ball = (material, radius, [x, y, z], [sx, sy, sz] = [1, 1, 1]) => {
    const mesh = new Mesh(new SphereGeometry(radius, 20, 14), material);
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    return mesh;
  };

  const place = new Group();
  const body = joint(place, 0, 0, 0);

  put(body, ball(jeans, 0.165, [0, 0, 0.01], [0.82, 1.08, 0.8]));
  const belt = new Mesh(new CylinderGeometry(0.163, 0.166, 0.055, 24).rotateX(Math.PI / 2), leather);
  belt.scale.set(0.8, 1.02, 1);
  belt.position.z = 0.1;
  put(body, belt);
  [-1, 1].forEach((side) => {
    const bag = new Mesh(block([-0.05, 0.05], [-0.035, 0.035], [-0.09, 0.05], 0.012), leather);
    bag.position.set(-0.02, side * 0.185, 0.06);
    put(body, bag);
  });

  const back = joint(body, 0, 0, 0.1);
  const outline = [
    [0.02, -0.02],
    [0.158, 0],
    [0.168, 0.1],
    [0.186, 0.22],
    [0.196, 0.32],
    [0.186, 0.4],
    [0.14, 0.455],
    [0.07, 0.48],
    [0.02, 0.482],
  ];
  const vest = new Mesh(
    new LatheGeometry(
      outline.map(([r, z]) => new Vector2(r, z)),
      32,
    ).rotateX(Math.PI / 2),
    cloth('#ffffff', { map: vestPicture(), roughness: 0.75 }),
  );
  vest.scale.set(0.72, 1.06, 1);
  put(back, vest);
  const neck = new Mesh(new CylinderGeometry(0.052, 0.06, 0.12, 14).rotateX(Math.PI / 2), skin);
  neck.position.z = 0.51;
  put(back, neck);

  const head = joint(back, 0.01, 0, 0.55);
  put(
    head,
    ball(skin, 0.1, [0.005, 0, 0.1], [0.98, 0.84, 1.16]),
    ball(skin, 0.07, [0.035, 0, 0.035], [0.95, 0.88, 0.8]),
    ball(skin, 0.017, [0.107, 0, 0.082], [1.1, 0.85, 1.25]),
    ball(skin, 0.024, [-0.005, 0.086, 0.085], [0.8, 0.45, 1.2]),
    ball(skin, 0.024, [-0.005, -0.086, 0.085], [0.8, 0.45, 1.2]),
    ball(eye, 0.0115, [0.0935, 0.034, 0.107], [0.6, 1, 1]),
    ball(eye, 0.0115, [0.0935, -0.034, 0.107], [0.6, 1, 1]),
    ball(eye, 0.014, [0.09, 0.036, 0.13], [0.5, 1.5, 0.32]),
    ball(eye, 0.014, [0.09, -0.036, 0.13], [0.5, 1.5, 0.32]),
  );
  const mouth = ball(cloth('#4d2219'), 0.02, [0.096, 0, 0.033], [0.4, 1.1, 0.4]);
  const shell = new Mesh(new SphereGeometry(0.122, 28, 12, 0, 7, 0, Math.PI / 2).rotateX(Math.PI / 2), plastic);
  shell.scale.set(1.08, 0.94, 0.92);
  shell.position.z = 0.142;
  const brim = new Mesh(new CylinderGeometry(0.132, 0.136, 0.012, 28).rotateX(Math.PI / 2), plastic);
  brim.scale.set(1.14, 0.94, 1);
  brim.position.set(0.02, 0, 0.142);
  const ridge = new Mesh(new TorusGeometry(0.12, 0.013, 8, 20, Math.PI).rotateX(Math.PI / 2), plastic);
  ridge.scale.set(1.08, 1, 0.94);
  ridge.position.z = 0.144;
  put(head, mouth, shell, brim, ridge);

  const arms = [1, -1].map((side) => {
    const shoulder = joint(back, 0, side * 0.2, 0.405);
    put(
      shoulder,
      ball(shirt, 0.066, [0, 0, 0]),
      limb(shirt, [
        [0.062, 0],
        [0.056, 0.1],
        [0.048, UPPER_ARM],
        [0.03, UPPER_ARM + 0.03],
      ]),
    );
    const elbow = joint(shoulder, 0, 0, -UPPER_ARM);
    put(
      elbow,
      ball(shirt, 0.048, [0, 0, 0]),
      limb(shirt, [
        [0.047, 0],
        [0.046, 0.08],
        [0.036, FOREARM - 0.03],
        [0.03, FOREARM - 0.02],
      ]),
      ball(rubber, 0.043, [0.008, 0, -FOREARM - 0.045], [0.85, 0.62, 1.3]),
      ball(rubber, 0.016, [0.036, side * -0.012, -FOREARM - 0.03], [1, 0.9, 1.9]),
    );
    return { shoulder, elbow, side };
  });

  const legs = [1, -1].map((side) => {
    const hip = joint(body, 0, side * 0.09, -0.03);
    put(
      hip,
      ball(jeans, 0.092, [0, 0, 0]),
      limb(jeans, [
        [0.09, 0],
        [0.088, 0.12],
        [0.066, THIGH],
        [0.03, THIGH + 0.04],
      ]),
    );
    const knee = joint(hip, 0, 0, -THIGH);
    put(
      knee,
      ball(jeans, 0.066, [0, 0, 0]),
      limb(jeans, [
        [0.065, 0],
        [0.064, 0.12],
        [0.056, SHIN - 0.04],
        [0.04, SHIN - 0.03],
      ]),
      limb(shine, [
        [0.063, 0.2],
        [0.0645, 0.205],
        [0.062, 0.25],
        [0.06, 0.255],
      ]),
    );
    const ankle = joint(knee, 0, 0, -SHIN + 0.02);
    const shoe = new Mesh(new CapsuleGeometry(0.052, 0.13, 6, 14).rotateZ(Math.PI / 2), leather);
    shoe.scale.set(1, 0.92, 0.86);
    shoe.position.set(0.055, 0, -0.03);
    const sole = new Mesh(block([-0.062, 0.182], [-0.05, 0.05], [-0.083, -0.058], 0.011), rubber);
    put(ankle, shoe, sole, ball(leather, 0.057, [-0.005, 0, 0.01], [1, 0.95, 1.1]));
    return { hip, knee, ankle, side };
  });

  place.traverse((part) => {
    part.castShadow = true;
    part.receiveShadow = true;
  });

  function takePose([[tilt, bend, nod], ...limbs]) {
    body.rotation.y = tilt;
    back.rotation.y = bend;
    head.rotation.y = nod;
    arms.forEach(({ shoulder, elbow, side }, i) => {
      const [raise, spread, fold] = limbs[i];
      shoulder.rotation.set(side * spread, -raise, 0);
      elbow.rotation.y = -fold;
    });
    legs.forEach(({ hip, knee, ankle, side }, i) => {
      const [raise, spread, fold] = limbs[i + 2];
      hip.rotation.set(side * spread, -raise, 0);
      knee.rotation.y = fold;
      ankle.rotation.y = 0.15 * Math.min(1, fold);
    });
  }
  const ends = [
    joint(head, 0, 0, 0.27),
    joint(head, 0.16, 0, 0.12),
    joint(back, -0.15, 0, 0.2),
    joint(body, -0.18, 0, -0.08),
    ...arms.map(({ elbow }) => joint(elbow, 0, 0, -FOREARM - 0.1)),
    ...arms.map(({ elbow }) => joint(elbow, 0, 0, 0)),
    ...legs.map(({ ankle }) => joint(ankle, 0.17, 0, -0.08)),
    ...legs.map(({ ankle }) => joint(ankle, -0.07, 0, -0.08)),
    ...legs.map(({ knee }) => joint(knee, 0, 0, 0)),
  ];
  return { place, back, takePose, ends };
}
