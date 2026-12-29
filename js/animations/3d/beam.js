// Beam in 3D: turns the calculated petals into glowing bodies
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  DynamicDrawUsage,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  ShaderMaterial,
  TorusGeometry,
  Vector3,
} from '../../vendor/three.min.js';
import { SAMPLES, angleOf, beamShape, healthyOutline, petalColour, radians, waveletShare } from '../antennas.js';

const AROUND = 12;
const STEPS = Array.from({ length: AROUND + 1 }, (_, i) => {
  const turn = (i / AROUND - 0.5) * Math.PI;
  return [Math.cos(turn), Math.sin(turn)];
});
const PIECES = SAMPLES - 1;
const UP = new Vector3(0, 1, 0);

const GLOW = {
  vertexShader: `
    attribute vec3 colour;
    attribute vec2 way; // how far from the antennas, and 1 in the main beam
    varying vec3 tint;
    varying vec2 place;
    varying vec3 side;
    varying vec3 look;
    void main() {
      vec4 seen = modelViewMatrix * vec4(position, 1.0);
      tint = colour;
      place = way;
      side = normalMatrix * normal;
      look = -seen.xyz;
      gl_Position = projectionMatrix * seen;
    }`,
  fragmentShader: `
    uniform float waves;
    uniform float strength;
    varying vec3 tint;
    varying vec2 place;
    varying vec3 side;
    varying vec3 look;
    void main() {
      float edge = pow(1.0 - abs(dot(normalize(side), normalize(look))), 1.8);
      float body = mix(0.4, 0.2, place.x);
      float ring = smoothstep(0.62, 0.95, fract(place.x * 6.0 - waves)) * (1.0 - place.x);
      vec3 light = tint * (body + 0.7 * edge) * mix(1.0, 1.45, place.y);
      light += vec3(1.0, 0.95, 0.8) * ring * 0.42 * place.y;
      gl_FragColor = vec4(light, 0.3) * strength;
    }`,
};

const helper = new Object3D();
const colour = new Color();
const [start, end, direction] = [new Vector3(), new Vector3(), new Vector3()];

export function layBar(mesh, index, a, b, radius) {
  start.set(...a);
  end.set(...b);
  direction.subVectors(end, start);
  const long = direction.length();
  helper.position.addVectors(start, end).multiplyScalar(0.5);
  helper.quaternion.setFromUnitVectors(UP, long ? direction.divideScalar(long) : UP);
  helper.scale.set(radius, long, radius);
  helper.updateMatrix();
  mesh.setMatrixAt(index, helper.matrix);
}

export const createBars = (count, material) => {
  const bars = new InstancedMesh(new CylinderGeometry(1, 1, 1, 6), material, count);
  bars.frustumCulled = false;
  return bars;
};

export class Beam {
  constructor({ reach, floor, wavelets = 0 }) {
    this.reach = reach;
    this.group = new Group();
    this.createPetals();
    this.createScale(floor);
    this.outline = createBars(22, new MeshBasicMaterial({ color: '#ffffff', toneMapped: false }));
    this.group.add(this.outline);
    if (wavelets) this.createWavelets(wavelets);
  }

  createPetals() {
    const corners = PIECES * 2 * (AROUND + 1);
    const shape = new BufferGeometry();
    const add = (name, size) =>
      shape.setAttribute(name, new BufferAttribute(new Float32Array(corners * size), size).setUsage(DynamicDrawUsage));
    add('position', 3);
    add('normal', 3);
    add('colour', 3);
    add('way', 2);
    const faces = [];
    for (let piece = 0; piece < PIECES; piece += 1)
      for (let i = 0; i < AROUND; i += 1) {
        const a = piece * 2 * (AROUND + 1) + i;
        const b = a + AROUND + 1;
        faces.push(a, b, a + 1, b, b + 1, a + 1);
      }
    shape.setIndex(faces);
    this.glow = new ShaderMaterial({
      ...GLOW,
      uniforms: { waves: { value: 0 }, strength: { value: 1 } },
      transparent: true,
      premultipliedAlpha: true,
      depthWrite: false,
      side: DoubleSide,
    });
    this.petals = new Mesh(shape, this.glow);
    this.petals.frustumCulled = false;
    this.group.add(this.petals);
  }

  createScale(floor) {
    const points = [];
    const at = (angle, far) => [Math.sin(angle) * far * this.reach, 0, Math.cos(angle) * far * this.reach];
    [1, 1 - 10 / floor, 1 - 20 / floor].forEach((far) => {
      for (let degrees = -90; degrees < 90; degrees += 3)
        points.push(...at(radians(degrees), far), ...at(radians(degrees + 3), far));
    });
    [-60, -30, 0, 30, 60].forEach((degrees) => points.push(0, 0, 0, ...at(radians(degrees), 1)));
    const shape = new BufferGeometry();
    shape.setAttribute('position', new BufferAttribute(new Float32Array(points), 3));
    const thin = new LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.2, depthWrite: false });
    this.group.add(new LineSegments(shape, thin));
  }

  createWavelets(parts) {
    const ring = new TorusGeometry(1, 0.018, 4, 24, Math.PI * 0.76).rotateZ(Math.PI * 0.12).rotateX(Math.PI / 2);
    const light = new MeshBasicMaterial({
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.wavelets = new InstancedMesh(ring, light, parts * 3);
    this.wavelets.frustumCulled = false;
    this.group.add(this.wavelets);
  }

  show(state, waves, strength = 1) {
    const { lengths, petals, main } = beamShape(state);
    petals.forEach((petal) => this.setPetal(petal, lengths));
    Object.values(this.petals.geometry.attributes).forEach((attribute) => (attribute.needsUpdate = true));
    this.glow.uniforms.waves.value = waves * 2.7;
    this.glow.uniforms.strength.value = strength;
    this.setOutline(state);
    return main.peak;
  }

  setPetal(petal, lengths) {
    const [red, green, blue] = petalColour(petal);
    colour.setRGB(red / 255, green / 255, blue / 255);
    for (let piece = petal.from; piece < petal.to; piece += 1)
      [0, 1].forEach((row) => this.setRow(piece * 2 + row, piece + row, petal, lengths));
  }

  setRow(row, sample, petal, lengths) {
    const { position, normal, colour: tint, way } = this.petals.geometry.attributes;
    const far = lengths[sample];
    const before = lengths[Math.max(petal.from, sample - 1)];
    const after = lengths[Math.min(petal.to, sample + 1)];
    const slope = (after - before) / (2 * (angleOf(1) - angleOf(0)));
    const turn = angleOf(sample) - petal.at;
    const [sin, cos] = [Math.sin(turn), Math.cos(turn)];
    const [sinAt, cosAt] = [Math.sin(petal.at), Math.cos(petal.at)];
    const along = far * cos * this.reach;
    const out = far * sin * this.reach;
    const [normalAlong, normalOut] = [far * cos + slope * sin, far * sin - slope * cos];
    STEPS.forEach(([flat, across], i) => {
      const corner = row * (AROUND + 1) + i;
      position.setXYZ(corner, along * sinAt + out * flat * cosAt, out * across, along * cosAt - out * flat * sinAt);
      normal.setXYZ(
        corner,
        normalAlong * sinAt + normalOut * flat * cosAt,
        normalOut * across,
        normalAlong * cosAt - normalOut * flat * sinAt,
      );
      tint.setXYZ(corner, colour.r, colour.g, colour.b);
      way.setXY(corner, far, petal.isMain ? 1 : 0);
    });
  }

  setOutline(state) {
    this.outline.visible = Boolean(state.healthy);
    if (!state.healthy) return;
    const points = evenly(healthyOutline(state), this.outline.count * 2).map(([x, z]) => [
      x * this.reach,
      0,
      z * this.reach,
    ]);
    for (let i = 0; i < this.outline.count; i += 1)
      layBar(this.outline, i, points[i * 2], points[i * 2 + 1], this.reach * 0.0075);
    this.outline.instanceMatrix.needsUpdate = true;
  }

  showWavelets(state, time, wide) {
    const parts = state.shares.length;
    for (let i = 0; i < this.wavelets.count; i += 1) {
      const part = i % parts;
      const share = waveletShare(state, time, part, Math.floor(i / parts));
      const size = 0.05 + share * 0.85;
      helper.position.set(((part + 0.5) / parts - 0.5) * wide, 0, 0);
      helper.quaternion.identity();
      helper.scale.set(size, 1, size);
      helper.updateMatrix();
      this.wavelets.setMatrixAt(i, helper.matrix);
      this.wavelets.setColorAt(i, colour.set('#7fb0ff').multiplyScalar(state.shares[part] * (1 - share)));
    }
    this.wavelets.instanceMatrix.needsUpdate = true;
    this.wavelets.instanceColor.needsUpdate = true;
  }
}

function evenly(curve, count) {
  const points = curve.map(([angle, far]) => [Math.sin(angle) * far, Math.cos(angle) * far]);
  const lengths = [0];
  for (let i = 1; i < points.length; i += 1)
    lengths.push(lengths[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return Array.from({ length: count }, (_, i) => {
    const place = (i / (count - 1)) * lengths.at(-1);
    const after = Math.max(
      1,
      lengths.findIndex((length) => length >= place),
    );
    const share = (place - lengths[after - 1]) / (lengths[after] - lengths[after - 1] || 1);
    return points[after].map((value, axis) => points[after - 1][axis] + (value - points[after - 1][axis]) * share);
  });
}
