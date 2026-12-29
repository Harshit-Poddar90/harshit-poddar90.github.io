// Story pictures: the problem, the solution and the result of a project as one drawing
import { ease, mix, noise } from '../core/maths.js';

const SECONDS = 2.7;
const COLOURS = { line: '#e6edf7', quiet: '#7288a8', red: '#ff8172', yellow: '#ffd23f', blue: '#9db8ff' };
const TURN = Math.PI * 2;

export class StoryPicture {
  constructor(canvas, name, onReach) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    this.picture = PICTURES[name];
    this.onReach = onReach;
    this.place = 3;
    this.goal = 3;
    this.reached = 3;
    this.resize();
  }

  play() {
    this.place = 0;
    this.goal = 3;
    this.reached = -1;
  }

  scrub(share) {
    this.isHeld = share !== null;
    this.goal = this.isHeld ? share * 3 : 3;
  }

  resize() {
    const { clientWidth, clientHeight } = this.canvas;
    const sharpness = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = clientWidth * sharpness;
    this.canvas.height = clientHeight * sharpness;
    this.sharpness = sharpness;
    this.isDrawn = false;
  }

  step(seconds) {
    if (this.place === this.goal) return;
    this.isDrawn = false;
    if (this.isHeld) {
      this.place += (this.goal - this.place) * Math.min(1, seconds * 14);
      if (Math.abs(this.goal - this.place) < 0.004) this.place = this.goal;
      return;
    }
    this.place = Math.min(3, this.place + (seconds * 3) / SECONDS);
    while (this.reached < Math.floor(this.place)) {
      this.reached += 1;
      this.onReach(this.reached);
    }
  }

  draw() {
    if (this.isDrawn) return;
    this.isDrawn = true;
    const { pen, canvas, sharpness, place } = this;
    const width = canvas.width / sharpness;
    const height = canvas.height / sharpness;
    const head = (place / 3) * width;
    pen.setTransform(sharpness, 0, 0, sharpness, 0, 0);
    pen.clearRect(0, 0, width, height);
    pen.lineCap = 'round';
    pen.lineJoin = 'round';
    const sheet = { pen, unit: width / 3, height, middle: height / 2 };
    if (place < 3) {
      pen.globalAlpha = 0.2;
      this.picture(sheet);
      pen.globalAlpha = 1;
    }
    pen.save();
    pen.beginPath();
    pen.rect(0, 0, head, height);
    pen.clip();
    this.picture(sheet);
    pen.restore();
    if (place >= 3) return;
    pen.fillStyle = COLOURS.yellow;
    pen.fillRect(head - 1.5, 0, 3, height);
  }
}

function stroke(pen, colour, width, points) {
  pen.strokeStyle = colour;
  pen.lineWidth = width;
  pen.beginPath();
  points.forEach(([x, y]) => pen.lineTo(x, y));
  pen.stroke();
}
function ring(pen, colour, width, x, y, radius, from = 0, to = TURN) {
  pen.strokeStyle = colour;
  pen.lineWidth = width;
  pen.beginPath();
  pen.arc(x, y, radius, from, to);
  pen.stroke();
}
function dot(pen, colour, x, y, radius) {
  pen.fillStyle = colour;
  pen.beginPath();
  pen.arc(x, y, radius, 0, TURN);
  pen.fill();
}
const trace = (from, to, unit, yOf, steps = 60) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const x = mix(from, to, i / steps);
    return [x * unit, yOf(x)];
  });

function crash({ pen, unit, height, middle }) {
  const at = (x, y) => [x * unit, middle + y * height];
  stroke(pen, COLOURS.line, 4, [at(-0.02, 0), at(0.42, 0)]);
  stroke(pen, COLOURS.red, 4, [at(0.42, 0), at(0.47, -0.26), at(0.53, 0.22), at(0.58, -0.14), at(0.62, 0.08)]);
  stroke(pen, COLOURS.red, 4, [at(0.71, -0.1), at(0.77, 0.12)]);
  stroke(pen, COLOURS.red, 4, [at(0.77, -0.1), at(0.71, 0.12)]);
  pen.setLineDash([2, 11]);
  stroke(pen, COLOURS.quiet, 4, [at(0.86, 0), at(1.2, 0)]);
  pen.setLineDash([]);
  const radius = height * 0.3;
  const x = 1.5 * unit;
  stroke(pen, COLOURS.line, 4, [at(1.24, 0), [x - radius, middle]]);
  ring(pen, COLOURS.line, 4, x, middle, radius);
  [0, 1, 2, 3].forEach((i) => {
    const turn = (i / 4) * TURN + TURN / 8;
    dot(pen, i === 3 ? COLOURS.yellow : COLOURS.blue, x + Math.cos(turn) * radius, middle + Math.sin(turn) * radius, 8);
  });
  const tick = Math.min(2.68 * unit, 3 * unit - height * 0.5);
  stroke(pen, COLOURS.line, 4, [
    [x + radius, middle],
    [tick - 0.06 * unit, middle],
  ]);
  stroke(pen, COLOURS.yellow, 7, [
    [tick, middle],
    [tick + height * 0.13, middle + height * 0.14],
    [tick + height * 0.42, middle - height * 0.2],
  ]);
}

function rows({ pen, unit, height, middle }) {
  const gap = Math.min(unit / 15, height / 7);
  for (let i = 0; i < 130; i += 1) {
    const x = 0.05 + (i / 130) * 1.95;
    const order = ease((x - 0.95) / 0.75);
    const wild = middle + (noise(i) - 0.5) * height * 0.86;
    const row = middle + ((i % 5) - 2) * gap;
    dot(pen, order > 0.98 ? COLOURS.line : COLOURS.quiet, x * unit, mix(wild, row, order), Math.min(3.4, gap * 0.36));
  }
  for (let i = 0; i < 65; i += 1) {
    const x = 2.5 * unit + (Math.floor(i / 5) - 6) * gap;
    const isRight = i < 56;
    dot(pen, isRight ? COLOURS.yellow : '#4a5d7b', x, middle + ((i % 5) - 2) * gap, gap * 0.34);
  }
}

function paths({ pen, unit, height, middle }) {
  const edge = height * 0.27;
  [-1, 1].forEach((side) =>
    stroke(pen, COLOURS.quiet, 3, [
      [0, middle + side * edge],
      [3 * unit, middle + side * edge],
    ]),
  );
  pen.setLineDash([12, 14]);
  stroke(pen, '#3d5070', 3, [
    [2 * unit, middle],
    [3 * unit, middle],
  ]);
  pen.setLineDash([]);
  for (let i = 0; i < 11; i += 1) {
    const lean = (i - 5) / 5;
    const offset = (x) =>
      x < 1
        ? lean * height * 0.47 * ease((x - 0.12) / 0.75)
        : lean * height * mix(0.47, 0.2, ease((x - 1.05) / 0.6)) + Math.sin(x * 5 + i) * height * 0.012 * ease(x - 1.6);
    const points = trace(0.14, 3, unit, (x) => middle + offset(x), 90);
    for (let k = 1; k < points.length; k += 1) {
      const isOff = Math.abs(points[k][1] - middle) > edge;
      stroke(pen, isOff ? COLOURS.red : COLOURS.line, 2, [points[k - 1], points[k]]);
    }
  }
  pen.fillStyle = COLOURS.yellow;
  pen.fillRect(0.14 * unit - 24, middle - 7, 28, 14);
}

function tempo({ pen, unit, height, middle }) {
  let beat = 0;
  for (let x = 0.06; x < 1.94; x += 0.026) {
    const speed = x < 1 ? 1 : 1.7;
    beat += speed;
    const strength = Math.exp(-(beat % 8) / 1.7);
    const size = height * (0.05 + strength * 0.34);
    stroke(pen, strength > 0.55 ? COLOURS.line : COLOURS.quiet, 3, [
      [x * unit, middle - size],
      [x * unit, middle + size],
    ]);
  }
  const yOf = (percent) => height * 0.88 - (percent / 100) * height * 0.76;
  stroke(pen, COLOURS.quiet, 2, [
    [2.14 * unit, yOf(0)],
    [2.86 * unit, yOf(0)],
  ]);
  stroke(
    pen,
    COLOURS.red,
    5,
    trace(2.2, 2.8, unit, (x) => yOf(mix(82, 18, ease((x - 2.2) / 0.6)))),
  );
  dot(pen, COLOURS.line, 2.2 * unit, yOf(82), 8);
  dot(pen, COLOURS.yellow, 2.8 * unit, yOf(18), 9);
}

function slices({ pen, unit, height, middle }) {
  const oval = (x, wide, tall, colour, width) => {
    pen.strokeStyle = colour;
    pen.lineWidth = width;
    pen.beginPath();
    pen.ellipse(x, middle, wide, tall, 0, 0, TURN);
    pen.stroke();
  };
  for (let i = 0; i < 13; i += 1)
    oval((0.12 + i * 0.066) * unit, height * 0.09, height * 0.36, i === 8 ? COLOURS.line : COLOURS.quiet, 2);
  dot(pen, COLOURS.red, (0.12 + 8 * 0.066) * unit, middle + 9, 3);
  const x = 1.5 * unit;
  const wide = Math.min(unit * 0.17, height * 0.3);
  [-1, 1].forEach((side) => {
    pen.strokeStyle = COLOURS.line;
    pen.lineWidth = 3;
    pen.beginPath();
    pen.ellipse(x + side * wide * 1.12, middle, wide, height * 0.36, side * -0.16, 0, TURN);
    pen.stroke();
  });
  const spot = x + wide * 1.2;
  dot(pen, COLOURS.red, spot, middle + 10, 6);
  corners(pen, spot, middle + 10, 15, 3);
  const size = height * 0.27;
  const far = 2.5 * unit;
  pen.fillStyle = COLOURS.red;
  pen.beginPath();
  for (let i = 0; i < 26; i += 1) {
    const turn = (i / 26) * TURN;
    const radius = size * (0.62 + Math.sin(turn * 3 + 1) * 0.08 + Math.cos(turn * 5) * 0.05);
    pen.lineTo(far + Math.cos(turn) * radius, middle + Math.sin(turn) * radius);
  }
  pen.fill();
  corners(pen, far, middle, size * 1.25, 5);
  [-1, 1].forEach((side) =>
    stroke(pen, '#4a5d7b', 2, [
      [spot + 22, middle + 10 + side * 15],
      [far - size * 1.4, middle + side * size * 1.25],
    ]),
  );
}
function corners(pen, x, y, size, width) {
  [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].forEach(([a, b]) =>
    stroke(pen, COLOURS.yellow, width, [
      [x + a * size, y + b * size * 0.45],
      [x + a * size, y + b * size],
      [x + a * size * 0.45, y + b * size],
    ]),
  );
}

function pulse({ pen, unit, height, middle }) {
  const beatAt = (x, centre) => {
    const d = (x - centre) / 0.05;
    return (
      (Math.exp(-((d - 0.2) ** 2) * 3) * -0.36 +
        Math.exp(-((d - 1) ** 2) * 3) * 0.2 +
        Math.exp(-((d + 1.6) ** 2)) * -0.05) *
      height
    );
  };
  const beats = (list) => (x) => middle + list.reduce((sum, centre) => sum + beatAt(x, centre), 0);
  stroke(pen, COLOURS.line, 4, trace(0, 0.56, unit, beats([0.14, 0.4]), 90));
  stroke(pen, COLOURS.red, 4, [
    [0.56 * unit, middle],
    [1.32 * unit, middle],
  ]);
  const x = 1.5 * unit;
  const size = height * 0.13;
  pen.fillStyle = COLOURS.yellow;
  pen.fillRect(x - size, middle - size, size * 2, size * 2);
  [1.9, 2.7, 3.5].forEach((times) =>
    [0, Math.PI].forEach((turn) => ring(pen, COLOURS.yellow, 4, x, middle, size * times, turn - 0.6, turn + 0.6)),
  );
  stroke(pen, COLOURS.line, 4, trace(1.72, 3, unit, beats([2.12, 2.4, 2.68, 2.94]), 160));
}

const PICTURES = { crash, rows, paths, tempo, slices, pulse };
