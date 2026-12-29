// Job pictures: a real photo for each job, with a small animation drawn on top
import { showPhoto, whenNear } from '../core/helpers.js';
import { clamp, ease, mix, noise } from '../core/maths.js';
import { NUCLEI } from '../data/nuclei.js';
import { radar, radarWords, satellite, satelliteWords } from './antennas.js';

const WIDTH = 260;
const HEIGHT = 150;
const COLOURS = {
  line: '#ffffff',
  yellow: '#ffd23f',
  green: '#4ade80',
  red: '#ff5a4d',
  blue: '#7fb0ff',
  ink: '#101b34',
};
const TURN = Math.PI * 2;

const PICTURES = {
  eye: [eye, 'retina'],
  policy: [policy, 'signing'],
  rocket: [rocket, 'sky-before-launch', 'sky-lit', 'sky-with-launch'],
  radar: [radar],
  cells: [cells, 'tissue'],
  satellite: [satellite, 'satellite'],
  adverts: [adverts, 'television'],
};

const WORDS = { radar: radarWords, satellite: satelliteWords };

export class JobPicture {
  constructor(canvas, name) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    const [drawing, ...photos] = PICTURES[name];
    this.drawing = drawing;
    this.words = WORDS[name];
    this.model = null;
    this.photos = photos.map(() => new Image());
    whenNear(canvas, () =>
      photos.forEach((photo, i) => showPhoto(this.photos[i], `images/jobs/${photo}.webp`, () => this.draw())),
    );
    this.clock = 4.6;
    this.resize();
  }

  resize() {
    const { clientWidth, clientHeight } = this.canvas;
    const sharpness = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = clientWidth * sharpness;
    this.canvas.height = clientHeight * sharpness;
    this.scale = Math.max(this.canvas.width / WIDTH, this.canvas.height / HEIGHT);
  }

  step(seconds) {
    this.clock += seconds;
  }

  draw() {
    const { pen, canvas, scale } = this;
    if (!canvas.width) return;
    const left = (canvas.width - WIDTH * scale) / 2;
    const top = (canvas.height - HEIGHT * scale) / 2;
    pen.globalAlpha = 1;
    pen.setTransform(1, 0, 0, 1, 0, 0);
    this.model?.draw(canvas, this.clock);
    pen.setTransform(scale, 0, 0, scale, left, top);
    if (!this.model) {
      pen.fillStyle = COLOURS.ink;
      pen.fillRect(0, 0, WIDTH, HEIGHT);
    }
    pen.lineCap = 'round';
    pen.lineJoin = 'round';
    const [width, height] = [canvas.width / scale, canvas.height / scale];
    const view = { left: -left / scale, top: -top / scale, width, height, unit: canvas.clientWidth / width };
    Object.assign(view, { right: view.left + width, bottom: view.top + height });
    const drawing = this.model ? this.words : this.drawing;
    drawing(pen, this.clock, this.photos, view);
  }
}

const photo = (pen, image) => image.naturalWidth && pen.drawImage(image, 0, 0, WIDTH, HEIGHT);
function dim(pen, strength) {
  pen.fillStyle = `rgba(10, 18, 36, ${strength})`;
  pen.fillRect(0, 0, WIDTH, HEIGHT);
}
function stroke(pen, colour, width, path) {
  pen.strokeStyle = colour;
  pen.lineWidth = width;
  pen.beginPath();
  path(pen);
  pen.stroke();
}
function dot(pen, colour, x, y, radius) {
  pen.fillStyle = colour;
  pen.beginPath();
  pen.arc(x, y, radius, 0, TURN);
  pen.fill();
}
const line = (pen, colour, width, points) =>
  stroke(pen, colour, width, () => points.forEach(([x, y]) => pen.lineTo(x, y)));
const fade = (from, to, value) => clamp((value - from) / (to - from));

const drift = (seed, time) => {
  const before = Math.floor(time);
  return mix(noise(seed + before), noise(seed + before + 1), ease(time - before)) - 0.5;
};

const FOVEA = [134, 77];
function gazeAt(time) {
  const jump = Math.floor(time / 1.3);
  return [
    FOVEA[0] + drift(3, time * 2.2) * 30 + (noise(jump) - 0.5) * 62,
    FOVEA[1] + drift(71, time * 2.6) * 22 + (noise(jump + 40) - 0.5) * 44,
  ];
}
function eye(pen, time, [retina]) {
  photo(pen, retina);
  dim(pen, 0.3);
  stroke(pen, 'rgba(255, 255, 255, 0.55)', 1, () => pen.arc(...FOVEA, 46, 0, TURN));
  for (let i = 60; i > 0; i -= 1) {
    pen.globalAlpha = 1 - i / 62;
    line(pen, COLOURS.yellow, 2, [gazeAt(time - i * 0.05), gazeAt(time - (i - 1) * 0.05)]);
  }
  pen.globalAlpha = 1;
  const now = gazeAt(time);
  stroke(pen, COLOURS.line, 1.4, () => pen.arc(...now, 8, 0, TURN));
  dot(pen, COLOURS.line, ...now, 2.6);
}

const POLICY = [
  [118, 104, 62],
  [122, 111, 74],
  [116, 118, 58],
  [108, 125, 80],
];
function policy(pen, time, [signing]) {
  const moment = time % 6.5;
  photo(pen, signing);
  dim(pen, 0.16);
  POLICY.forEach(([x, y, length], row) => {
    const done = fade(row * 0.7, row * 0.7 + 0.8, moment);
    if (!done) return;
    line(pen, '#2f6fd6', 2.8, [
      [x, y],
      [x + length * done, y + length * done * 0.035],
    ]);
    if (done < 1) dot(pen, COLOURS.yellow, x + length * done, y + length * done * 0.035, 3);
  });
  const size = fade(3.6, 3.85, moment);
  if (!size) return;
  pen.save();
  pen.translate(214, 38);
  pen.scale(size, size);
  dot(pen, '#1f9d57', 0, 0, 21);
  const tick = fade(3.8, 4.2, moment);
  if (tick)
    line(pen, COLOURS.line, 4.6, [
      [-9, 1],
      [-9 + 7 * Math.min(1, tick * 2), 1 + 7 * Math.min(1, tick * 2)],
      ...(tick > 0.5 ? [[-2 + 12 * (tick * 2 - 1), 8 - 15 * (tick * 2 - 1)]] : []),
    ]);
  pen.restore();
}

const FLIGHT = [
  [47, 139],
  [60, 110],
  [75, 78],
  [91, 48],
  [107, 27],
  [125, 10],
];
function flightAt(share) {
  const place = Math.min(FLIGHT.length - 1.001, share * (FLIGHT.length - 1));
  const i = Math.floor(place);
  return [0, 1].map((axis) => FLIGHT[i][axis] + (FLIGHT[i + 1][axis] - FLIGHT[i][axis]) * (place - i));
}
function rocket(pen, time, [before, lit, during]) {
  const moment = time % 8;
  const flown = fade(1.6, 5, moment) ** 1.4;
  const light = fade(1.5, 2, moment) * (1 - fade(7.2, 8, moment));
  const isVisible = light > 0;
  const [x, y] = flightAt(flown);
  photo(pen, before);
  pen.globalAlpha = light;
  photo(pen, lit);
  pen.save();
  pen.beginPath();
  pen.rect(0, y, WIDTH, HEIGHT - y);
  pen.clip();
  photo(pen, during);
  pen.restore();
  pen.globalAlpha = 1;
  pen.setLineDash([4, 4]);
  stroke(pen, 'rgba(255, 255, 255, 0.75)', 1.3, () => FLIGHT.forEach((spot) => pen.lineTo(...spot)));
  pen.setLineDash([]);
  for (let i = 0; i <= 10; i += 1) if (i / 10 <= flown && isVisible) dot(pen, COLOURS.green, ...flightAt(i / 10), 2.4);
  if (isVisible && flown < 1) dot(pen, COLOURS.line, x, y, 3.4);
  pen.fillStyle = 'rgba(16, 27, 52, 0.85)';
  stroke(pen, COLOURS.line, 1.4, () => pen.roundRect(186, 92, 52, 36, 3));
  pen.fill();
  stroke(pen, 'rgba(255, 255, 255, 0.7)', 1.2, () => pen.roundRect(203, 101, 18, 18, 2));
  for (let pin = 0; pin < 5; pin += 1)
    [
      [92, 87],
      [128, 133],
    ].forEach(([from, to]) =>
      line(pen, 'rgba(255, 255, 255, 0.8)', 1.4, [
        [194 + pin * 9, from],
        [194 + pin * 9, to],
      ]),
    );
  const isBusy = isVisible && flown < 1;
  dot(pen, isBusy && Math.sin(time * 16) > 0 ? COLOURS.green : 'rgba(255, 255, 255, 0.5)', 212, 110, 3);
  if (isBusy) {
    const share = (time * 1.6) % 1;
    dot(pen, COLOURS.yellow, x + (186 - x) * share, y + (108 - y) * share, 2.2);
  }
}

function cells(pen, time, [tissue]) {
  const moment = time % 9;
  photo(pen, tissue);
  const reader = fade(0, 5, moment) * WIDTH;
  NUCLEI.forEach((outline) => {
    if (outline[0][0] > reader) return;
    const path = () => {
      outline.forEach((spot) => pen.lineTo(...spot));
      pen.closePath();
    };
    stroke(pen, 'rgba(16, 27, 52, 0.6)', 3.2, path);
    stroke(pen, COLOURS.yellow, 1.7, path);
  });
  if (reader < WIDTH)
    line(pen, 'rgba(47, 111, 214, 0.9)', 1.6, [
      [reader, 0],
      [reader, HEIGHT],
    ]);
}

const SCREEN = [38, 22, 72, 57];
const ADVERTS = ['#e8734a', '#3f7ac6', '#d9a520', '#3c8f6b', '#a8508f'];
const MOODS = [0.9, -0.7, 0.5, 1, -0.9];
function adverts(pen, time, [television]) {
  const advert = Math.floor(time / 2.4);
  const share = fade(0, 0.7, time % 2.4);
  const mood = MOODS[advert % MOODS.length];
  const [left, top, width, height] = SCREEN;
  photo(pen, television);
  pen.save();
  pen.beginPath();
  pen.roundRect(...SCREEN, 9);
  pen.clip();
  pen.globalAlpha = 0.82;
  pen.fillStyle = ADVERTS[advert % ADVERTS.length];
  pen.fillRect(left, top, width, height);
  pen.globalAlpha = 1;
  const middle = left + width / 2;
  [-9, 9].forEach((x) => dot(pen, COLOURS.line, middle + x, top + 22, 3));
  stroke(pen, COLOURS.line, 3, () => {
    pen.moveTo(middle - 13, top + 36 - mood * 3 * share);
    pen.quadraticCurveTo(middle, top + 36 + mood * 13 * share, middle + 13, top + 36 - mood * 3 * share);
  });
  pen.restore();
  for (let bar = 0; bar < 5; bar += 1) {
    const heightOf = (value) => 12 + noise(value * 7 + bar * 3) * 62;
    const now = heightOf(advert) * share + heightOf(advert - 1) * (1 - share);
    pen.fillStyle = 'rgba(16, 27, 52, 0.18)';
    pen.fillRect(152 + bar * 19, 36, 12, 78);
    pen.fillStyle = bar === 2 ? '#e8734a' : '#24427a';
    pen.fillRect(152 + bar * 19, 114 - now, 12, now);
  }
}
