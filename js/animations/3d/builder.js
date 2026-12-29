// Builder: collects parts, and glues all parts of one material together
import {
  BoxGeometry,
  CylinderGeometry,
  Mesh,
  Quaternion,
  RoundedBoxGeometry,
  Vector3,
  mergeGeometries,
} from '../../vendor/three.min.js';

const UP = new Vector3(0, 1, 0);

export function bar(from, to, radius, sides = 10) {
  const [a, b] = [new Vector3(...from), new Vector3(...to)];
  const way = b.clone().sub(a);
  const shape = new CylinderGeometry(radius, radius, way.length(), sides);
  shape.applyQuaternion(new Quaternion().setFromUnitVectors(UP, way.normalize()));
  const middle = a.add(b).multiplyScalar(0.5);
  return shape.translate(middle.x, middle.y, middle.z);
}

export function block([x0, x1], [y0, y1], [z0, z1], round = 0) {
  const size = [x1 - x0, y1 - y0, z1 - z0];
  const shape = round ? new RoundedBoxGeometry(...size, 2, round) : new BoxGeometry(...size);
  return shape.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
}

export class Builder {
  constructor() {
    this.parts = new Map();
  }

  add(material, ...shapes) {
    const list = this.parts.get(material) ?? [];
    list.push(...shapes);
    this.parts.set(material, list);
  }

  into(group, { castShadow = true } = {}) {
    this.parts.forEach((shapes, material) => {
      const plain = shapes.map((shape) => (shape.index ? shape.toNonIndexed() : shape));
      const mesh = new Mesh(mergeGeometries(plain), material);
      mesh.castShadow = castShadow && !material.transparent;
      mesh.receiveShadow = true;
      group.add(mesh);
      shapes.forEach((shape) => shape.dispose());
    });
    this.parts.clear();
    return group;
  }
}
