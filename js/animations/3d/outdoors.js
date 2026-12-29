// Outdoors: what stands around the antennas, and the camera that looks at them
import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Points,
  PointsMaterial,
  SphereGeometry,
  mergeGeometries,
} from '../../vendor/three.min.js';
import { dice, ease } from '../../core/maths.js';
import { starlessHeight, wordsHeight } from '../antennas.js';
import { bar } from './builder.js';
import { picture } from './materials.js';

const FAR = 300;

export function createSky(colours) {
  const paint = (c, width, height) => {
    const colour = c.createLinearGradient(0, 0, 0, height);
    colours.forEach(([degrees, name]) => colour.addColorStop(0.5 - degrees / 180, name));
    c.fillStyle = colour;
    c.fillRect(0, 0, width, height);
  };
  const air = new MeshBasicMaterial({ map: picture(4, 1024, paint), side: BackSide, fog: false, toneMapped: false });
  return new Mesh(new SphereGeometry(FAR, 32, 24).rotateX(Math.PI / 2), air);
}

export function createStars(count, seed) {
  const next = dice(seed);
  const places = new Float32Array(count * 3);
  const colours = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const turn = (next() - 0.5) * 2.4;
    const height = 0.05 + 0.75 * next();
    const flat = Math.cos(height) * FAR * 0.95;
    places.set([Math.sin(turn) * flat, Math.cos(turn) * flat, Math.sin(height) * FAR * 0.95], i * 3);
    const light = (0.1 + 0.65 * next() ** 3) * ease(height, 0.04, 0.3);
    colours.set([light, light, light], i * 3);
  }
  const shape = new BufferGeometry();
  shape.setAttribute('position', new BufferAttribute(places, 3));
  shape.setAttribute('color', new BufferAttribute(colours, 3));
  const look = { size: 1.7, sizeAttenuation: false, vertexColors: true, fog: false, toneMapped: false };
  const material = new PointsMaterial({ ...look, transparent: true, blending: AdditiveBlending, depthWrite: false });
  const highest = { value: 1 };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.highest = highest;
    shader.vertexShader = `uniform float highest;\n${shader.vertexShader}`.replace(
      '#include <fog_vertex>',
      '#include <fog_vertex>\nif (gl_Position.y > highest * gl_Position.w) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);',
    );
  };
  const stars = new Points(shape, material);
  stars.userData.highest = highest;
  return stars;
}

export function hideStarsBehindWords(stars, { clientWidth, clientHeight }) {
  stars.userData.highest.value = 1 - (2 * starlessHeight(clientWidth)) / clientHeight;
}

export function createMoon(direction) {
  const paint = (c, size) => {
    const half = size / 2;
    const ring = c.createRadialGradient(half, half, size * 0.12, half, half, half);
    ring.addColorStop(0, 'rgba(190, 215, 255, 0.55)');
    ring.addColorStop(0.35, 'rgba(150, 185, 240, 0.16)');
    ring.addColorStop(1, 'rgba(120, 160, 230, 0)');
    c.fillStyle = ring;
    c.fillRect(0, 0, size, size);
    c.beginPath();
    c.arc(half, half, size * 0.125, 0, 7);
    c.fillStyle = '#f6f4ea';
    c.fill();
    c.clip();
    c.fillStyle = 'rgba(120, 130, 155, 0.35)';
    [
      [-0.04, -0.04, 0.045],
      [0.03, -0.05, 0.03],
      [0.05, 0.03, 0.035],
      [-0.03, 0.05, 0.028],
      [-0.075, 0.02, 0.025],
    ].forEach(([x, y, radius]) => {
      c.beginPath();
      c.arc(half + x * size, half + y * size, radius * size, 0, 7);
      c.fill();
    });
  };
  const light = new MeshBasicMaterial({
    map: picture(256, 256, paint),
    transparent: true,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  });
  const moon = new Mesh(new PlaneGeometry(62, 62), light);
  moon.up.set(0, 0, 1);
  moon.position.copy(direction).multiplyScalar(FAR * 0.92);
  moon.lookAt(0, 0, 0);
  return moon;
}

const wild = (x, y) => {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return value - Math.floor(value);
};
function waves(x, y) {
  const [left, front] = [Math.floor(x), Math.floor(y)];
  const [a, b] = [ease(x - left), ease(y - front)];
  const near = wild(left, front) * (1 - a) + wild(left + 1, front) * a;
  const far = wild(left, front + 1) * (1 - a) + wild(left + 1, front + 1) * a;
  return near * (1 - b) + far * b;
}
export const roughness = (x, y) =>
  0.53 * waves(x, y) + 0.27 * waves(x * 2.1, y * 2.1) + 0.13 * waves(x * 4.3, y * 4.3) + 0.07 * waves(x * 9, y * 9);

export function createLand({ heightAt, colourAt, near, far, columns = 150, rows = 90 }) {
  const shape = new PlaneGeometry(1, 1, columns, rows);
  const places = shape.attributes.position;
  const colours = new Float32Array(places.count * 3);
  for (let i = 0; i < places.count; i += 1) {
    const y = near + (far - near) * (places.getY(i) + 0.5) ** 2;
    const x = places.getX(i) * 2 * (10 + (y - near) * 1.1);
    const z = heightAt(x, y);
    places.setXYZ(i, x, y, z);
    colourAt(x, y, z).toArray(colours, i * 3);
  }
  shape.setAttribute('color', new BufferAttribute(colours, 3));
  shape.computeVertexNormals();
  const land = new Mesh(shape, new MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
  land.receiveShadow = true;
  return land;
}

function scattered(shape, colour, places) {
  const things = new InstancedMesh(shape, new MeshStandardMaterial({ color: colour, roughness: 1 }), places.length);
  const matrix = new Matrix4();
  places.forEach(([x, y, z, height], i) =>
    things.setMatrixAt(i, matrix.makeScale(height, height, height).setPosition(x, y, z)),
  );
  return things;
}

export function createTrees(places, colour) {
  const tree = mergeGeometries([
    new CylinderGeometry(0.03, 0.045, 0.3, 5).translate(0, 0.15, 0),
    new ConeGeometry(0.24, 0.55, 7).translate(0, 0.45, 0),
    new ConeGeometry(0.17, 0.45, 7).translate(0, 0.77, 0),
  ]).rotateX(Math.PI / 2);
  return scattered(tree, colour, places);
}

export function createGrass(places, colour) {
  const blade = (turn, lean) => new ConeGeometry(0.05, 1, 3).translate(0, 0.5, 0).rotateX(lean).rotateY(turn);
  const tuft = mergeGeometries([blade(0, 0.1), blade(1.3, 0.5), blade(2.9, 0.4), blade(4.4, 0.55)]).rotateX(
    Math.PI / 2,
  );
  return scattered(tuft, colour, places);
}

export function latticeMast([x, y, z], height, wide) {
  const corner = (side, level) => {
    const half = wide * (1 - 0.75 * level);
    const [a, b] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ][side % 4];
    return [x + a * half, y + b * half, z + level * height];
  };
  const bars = [];
  const LEVELS = 5;
  for (let side = 0; side < 4; side += 1) {
    bars.push(bar(corner(side, 0), corner(side, 1), 0.016, 5));
    for (let i = 0; i < LEVELS; i += 1) {
      bars.push(bar(corner(side + (i % 2), i / LEVELS), corner(side + 1 - (i % 2), (i + 1) / LEVELS), 0.009, 4));
      bars.push(bar(corner(side, (i + 1) / LEVELS), corner(side + 1, (i + 1) / LEVELS), 0.009, 4));
    }
  }
  return bars;
}

const [first, second] = [new Color(), new Color()];
export const blend = (a, b, share) => first.set(a).lerp(second.set(b), share);

export function swingingView(canvas, time, { middle, wide, high, under, far, up, turn }) {
  const free = canvas.height * (1 - wordsHeight(canvas.clientWidth) / canvas.clientHeight);
  const scale = Math.min(canvas.width / wide, free / high);
  const angle = turn * Math.sin(time * 0.17);
  const [x, y, z] = middle;
  return {
    eye: [x - far * Math.sin(angle), y - far * Math.cos(angle), z + up],
    target: middle,
    focus: scale * far,
    middle: [canvas.width / 2, canvas.height - scale * under - (free - scale * high) * 0.4],
  };
}
