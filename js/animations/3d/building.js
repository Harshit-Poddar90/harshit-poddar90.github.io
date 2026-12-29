// Building: a tower that is still being built, with balconies, scaffold, street and city
import {
  BackSide,
  BoxGeometry,
  CylinderGeometry,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  SphereGeometry,
} from '../../vendor/three.min.js';
import { dice } from '../../core/maths.js';
import { Builder, bar, block } from './builder.js';
import { picture, roomPicture, skyPicture, stainedPicture } from './materials.js';

const CORNER = -2.35;
const END = 7.7;
const DEPTH = -8;
const BALCONY = { half: 2.06, deep: 1.24, bottom: 0.26, top: 0.38 };

export function createBuilding({ roof, start }, storey, material) {
  const group = new Group();
  const parts = new Builder();
  const street = -2 * storey;
  const lowest = -1;
  const highest = Math.round((roof - storey) / storey);

  parts.add(material.plaster, block([CORNER, END], [DEPTH, 0], [street, roof - 0.1]));
  for (let floor = lowest - 1; floor <= highest + 1; floor += 1) {
    const z = Math.min(roof, floor * storey + 0.32);
    parts.add(material.concrete, block([CORNER - 0.04, END + 0.04], [DEPTH - 0.04, 0.05], [z - 0.24, z]));
  }

  const rooms = new Map();
  const next = dice(3);
  const windowAt = (x0, x1, bottom, top) => {
    const seed = 1 + Math.floor(next() * 5);
    const isLit = next() > 0.42;
    const key = `${seed}${isLit}`;
    if (!rooms.has(key)) rooms.set(key, new MeshBasicMaterial({ map: roomPicture(seed * 17, isLit) }));
    const room = new PlaneGeometry(x1 - x0, top - bottom).rotateX(Math.PI / 2).rotateZ(Math.PI);
    parts.add(rooms.get(key), room.translate((x0 + x1) / 2, 0.012, (bottom + top) / 2));
    const middle = (x0 + x1) / 2;
    [
      [x0 - 0.06, x0],
      [x1, x1 + 0.06],
      [middle - 0.025, middle + 0.025],
    ].forEach((x) => parts.add(material.frame, block(x, [0, 0.07], [bottom - 0.05, top + 0.05])));
    [
      [bottom - 0.06, bottom],
      [top, top + 0.06],
    ].forEach((z) => parts.add(material.frame, block([x0 - 0.06, x1 + 0.06], [0, 0.07], z)));
    glass.add(material.glass, block([x0, x1], [0.035, 0.045], [bottom, top]));
  };
  const glass = new Builder();
  const sideRooms = [true, false].map((isLit) => new MeshBasicMaterial({ map: roomPicture(91, isLit) }));
  for (let floor = lowest; floor <= highest; floor += 1) {
    const z = floor * storey;
    windowAt(-1.75, -0.1, z + 0.42, z + 2.4);
    windowAt(0.1, 1.75, z + 0.42, z + 2.4);
    windowAt(3.1, 4.5, z + 0.95, z + 2.4);
    windowAt(5.4, 6.8, z + 0.95, z + 2.4);
    addBalcony(parts, glass, material, z, z + BALCONY.top < start - 0.05 || z > start);
  }
  for (let floor = lowest - 1; floor <= highest; floor += 1) {
    [-3.6, -6.2].forEach((y) => {
      const z = floor * storey + 1.05;
      parts.add(material.frame, block([CORNER - 0.05, CORNER], [y - 0.5, y + 0.5], [z - 0.06, z + 1.2]));
      const room = new PlaneGeometry(0.88, 1.06).rotateX(Math.PI / 2).rotateZ(-Math.PI / 2);
      parts.add(sideRooms[Math.floor(next() * 2)], room.translate(CORNER - 0.056, y, z + 0.57));
    });
  }
  parts.add(material.steel, bar([CORNER - 0.07, -7.6, street], [CORNER - 0.07, -7.6, roof], 0.05));
  parts.add(material.dark, block([-1.6, 1.6], [0, 0.03], [street, street + 2.3]));
  parts.add(material.lamp, block([-1.4, 1.4], [0.1, 0.16], [street + 2.36, street + 2.42]));

  if (roof < start + 0.01) addRoof(parts, material, roof);
  addScaffold(parts, material, street, Math.min(roof, start + 1.5));
  addStreet(parts, material, street);
  parts.into(group);
  glass.into(group, { castShadow: false });
  const ground = new MeshStandardMaterial({ color: '#4a5263', roughness: 0.95 });
  group.add(new Mesh(new PlaneGeometry(340, 340).translate(0, 0, street - 0.12), ground));
  group.add(createCity(street), createSky());
  return group;
}

function addBalcony(parts, glass, material, z, hasRailing) {
  const { half, deep, bottom, top } = BALCONY;
  parts.add(material.concrete, block([-half, half], [0, deep], [z + bottom, z + top], 0.015));
  if (!hasRailing) {
    [-half + 0.06, half - 0.06].forEach((x) =>
      parts.add(material.yellow, bar([x, deep - 0.08, z + top], [x, deep - 0.08, z + top + 1], 0.022)),
    );
    return;
  }
  const rail = z + top + 1;
  const [left, right, front] = [-half + 0.05, half - 0.05, deep - 0.05];
  [left, -0.68, 0.68, right].forEach((x) =>
    parts.add(material.steel, bar([x, front, z + top], [x, front, rail], 0.018)),
  );
  parts.add(
    material.steel,
    bar([left, front, rail], [right, front, rail], 0.026),
    bar([left, 0, rail], [left, front, rail], 0.026),
    bar([right, 0, rail], [right, front, rail], 0.026),
  );
  const pane = [z + top + 0.08, rail - 0.08];
  [
    [left + 0.05, -0.73],
    [-0.63, 0.63],
    [0.73, right - 0.05],
  ].forEach((x) => glass.add(material.glass, block(x, [front - 0.006, front + 0.006], pane)));
  [left, right].forEach((x) => glass.add(material.glass, block([x - 0.006, x + 0.006], [0.06, front - 0.06], pane)));
}

function addRoof(parts, material, roof) {
  parts.add(material.concrete, block([CORNER, END], [DEPTH, 0.04], [roof - 0.1, roof]));
  parts.add(material.concrete, block([2.2, END], [-0.2, 0.04], [roof, roof + 0.45]));
  parts.add(material.concrete, block([CORNER, CORNER + 0.2], [DEPTH, -2.2], [roof, roof + 0.45]));
  for (let layer = 0; layer < 5; layer += 1) {
    for (let i = 0; i < 4; i += 1) {
      const x = -1.95 + i * 0.27;
      const shift = layer % 2 ? 0.03 : 0;
      parts.add(
        material.brick,
        block(
          [x + shift, x + shift + 0.25],
          [-2.1, -1.55],
          [roof + 0.13 + layer * 0.11, roof + 0.23 + layer * 0.11],
          0.008,
        ),
      );
    }
  }
  [-2, -1.5, -1.02].forEach((x) => parts.add(material.wood, block([x, x + 0.1], [-2.15, -1.5], [roof, roof + 0.1])));
  parts.add(material.wood, block([-2, -0.92], [-2.15, -1.5], [roof + 0.1, roof + 0.125]));
  for (let i = 0; i < 6; i += 1) {
    const x = 1.1 + (i % 3) * 0.28;
    const y = -1.7 - Math.floor(i / 3) * 0.3;
    parts.add(material.steel, bar([x, y, roof], [x, y, roof + 1.25 - 0.12 * (i % 2)], 0.014, 6));
  }
  parts.add(material.concrete, block([1, 1.76], [-2.1, -1.6], [roof, roof + 0.5]));
  [
    [1.75, -0.45],
    [-2.05, -0.5],
  ].forEach(([x, y]) => {
    parts.add(
      material.red,
      new CylinderGeometry(0.02, 0.12, 0.42, 16).rotateX(Math.PI / 2).translate(x, y, roof + 0.23),
    );
    parts.add(
      material.white,
      new CylinderGeometry(0.062, 0.084, 0.09, 16).rotateX(Math.PI / 2).translate(x, y, roof + 0.26),
    );
    parts.add(material.red, block([x - 0.16, x + 0.16], [y - 0.16, y + 0.16], [roof, roof + 0.025]));
  });
}

function addScaffold(parts, material, street, top) {
  const [near, far] = [0.35, 1.5];
  const columns = [2.75, 4.4, 6.05, 7.7];
  columns.forEach((x) =>
    [near, far].forEach((y) => {
      parts.add(material.steel, bar([x, y, street], [x, y, top], 0.028, 8));
      parts.add(material.dark, block([x - 0.1, x + 0.1], [y - 0.1, y + 0.1], [street, street + 0.02]));
    }),
  );
  for (let z = street + 1.95; z < top; z += 1.95) {
    [near, far].forEach((y) => {
      parts.add(material.steel, bar([2.75, y, z], [7.7, y, z], 0.024, 8));
      parts.add(material.steel, bar([2.75, y, z + 1], [7.7, y, z + 1], 0.018, 8));
    });
    columns.forEach((x) => parts.add(material.steel, bar([x, near, z], [x, far, z], 0.022, 8)));
    [0, 1, 2].forEach((i) =>
      parts.add(
        material.wood,
        block([2.7, 7.75], [near + 0.06 + i * 0.35, near + 0.38 + i * 0.35], [z + 0.03, z + 0.075]),
      ),
    );
    parts.add(material.steel, bar([2.75, far, z - 1.95], [4.4, far, z], 0.018, 8));
  }
}

function addStreet(parts, material, street) {
  const pavement = new MeshStandardMaterial({
    map: picture(
      256,
      256,
      (c, width, height) => {
        stainedPicture('#8f98a6', 21, 0.06)(c, width, height);
        c.strokeStyle = 'rgba(30, 38, 54, 0.5)';
        c.lineWidth = 3;
        for (let i = 0; i <= width; i += 64) c.strokeRect(i, -4, 64, height + 8);
        for (let i = 0; i <= height; i += 64) c.strokeRect(-4, i, width + 8, 64);
      },
      { repeat: [14, 5] },
    ),
    roughness: 0.95,
  });
  parts.add(pavement, new BoxGeometry(44, 7, 0.14).translate(2, 3.4, street - 0.07));
  for (let x = -26; x < 32; x += 3.4)
    parts.add(material.white, block([x, x + 1.7], [11.4, 11.54], [street - 0.12, street - 0.113]));
  [-6.5, 5.5, 17].forEach((x) => {
    parts.add(
      material.frame,
      bar([x, 6.3, street], [x, 6.3, street + 4.2], 0.05),
      bar([x, 6.3, street + 4.2], [x, 5.4, street + 4.4], 0.035),
    );
    parts.add(material.lamp, block([x - 0.1, x + 0.1], [5.1, 5.5], [street + 4.33, street + 4.38]));
  });
  const next = dice(5);
  [-10, -3.6, 1.6, 9.6, 13.4].forEach((x) => {
    parts.add(material.wood, bar([x, 6, street], [x, 6, street + 1.7], 0.07));
    for (let i = 0; i < 6; i += 1) {
      const crown = new IcosahedronGeometry(0.5 + 0.35 * next(), 2);
      parts.add(
        material.leaf,
        crown.translate(x + (next() - 0.5) * 1.1, 6 + (next() - 0.5) * 1.1, street + 1.9 + next() * 1.1),
      );
    }
  });
}

function createCity(street) {
  const next = dice(9);
  const front = picture(256, 512, (c, width, height) => {
    c.fillStyle = '#36466a';
    c.fillRect(0, 0, width, height);
    for (let y = 10; y < height - 8; y += 15) {
      for (let x = 7; x < width - 6; x += 14) {
        c.fillStyle = next() > 0.74 ? '#e8bd84' : '#2b3a5a';
        c.fillRect(x, y, 7, 8);
      }
    }
  });
  const shape = new BoxGeometry(1, 1, 1);
  for (let corner = 8; corner < 12; corner += 1) shape.attributes.uv.setXY(corner, 0.002, 0.002);
  const houses = new InstancedMesh(shape.rotateX(Math.PI / 2), new MeshBasicMaterial({ map: front }), 170);
  const place = new Matrix4();
  const turned = new Matrix4();
  for (let i = 0; i < houses.count; i += 1) {
    const isNear = i < 20;
    const angle = isNear ? 3.4 + 2.6 * next() : (i / houses.count) * 2 * Math.PI + next() * 0.05;
    const far = isNear ? 30 + 26 * next() : 62 + 110 * next();
    const [wide, high] = isNear ? [7 + 5 * next(), 3 + 4 * next()] : [11 + 13 * next(), 8 + 26 * next() ** 2];
    place.makeScale(wide, wide, high);
    place.premultiply(turned.makeRotationZ(angle + next() * 0.5));
    place.setPosition(far * Math.cos(angle), far * Math.sin(angle), street + high / 2);
    houses.setMatrixAt(i, place);
  }
  return houses;
}

export function createSky() {
  const sky = new Mesh(
    new SphereGeometry(300, 40, 24).rotateX(Math.PI / 2),
    new MeshBasicMaterial({ map: skyPicture(), side: BackSide, fog: false, depthWrite: false }),
  );
  return sky;
}
