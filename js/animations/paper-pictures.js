// Paper pictures: one small moving drawing for every paper, about the subject of that paper
import { dice, ease, mix, noise } from '../core/maths.js';

const WIDTH = 320;
const HEIGHT = 180;
const TURN = Math.PI * 2;
const WHITE = '#eef3f8';
const YELLOW = '#ffd23f';
const BLUE = '#7fb0ff';
const RED = '#ff8172';
const GREEN = '#5bd69a';
const FAINT = 'rgba(238, 243, 248, 0.28)';

const GROUND = {
  'Machine learning': ['#14463d', '#0b2925'],
  'Medical imaging': ['#4a2138', '#261020'],
  'Internet of Things': ['#1b3f8f', '#0d2152'],
  'Materials and electronics': ['#3b2f6b', '#1c1638'],
};

export class PaperPicture {
  constructor(canvas) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    this.clock = 3.2;
    this.show(canvas.dataset);
    this.resize();
  }

  show({ picture, topic }) {
    this.picture = PICTURES[picture];
    this.ground = GROUND[topic];
  }

  resize() {
    const { clientWidth, clientHeight } = this.canvas;
    const sharpness = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = clientWidth * sharpness;
    this.canvas.height = clientHeight * sharpness;
  }

  step(seconds) {
    this.clock += seconds;
  }

  draw() {
    const { pen, canvas, ground } = this;
    if (!canvas.width || !this.picture) return;
    const scale = Math.max(canvas.width / WIDTH, canvas.height / HEIGHT);
    pen.setTransform(1, 0, 0, 1, 0, 0);
    const light = pen.createLinearGradient(0, 0, canvas.width, canvas.height);
    ground.forEach((colour, i) => light.addColorStop(i, colour));
    pen.globalAlpha = 1;
    pen.fillStyle = light;
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.setTransform(scale, 0, 0, scale, (canvas.width - WIDTH * scale) / 2, (canvas.height - HEIGHT * scale) / 2);
    Object.assign(pen, { lineCap: 'round', lineJoin: 'round', lineWidth: 2, strokeStyle: WHITE, fillStyle: WHITE });
    this.picture(pen, this.clock);
  }
}

const PICTURES = {
  leaf,
  tissue,
  lungs,
  crystal,
  brain,
  cycle,
  network,
  water,
  helmet,
  sensors,
  nuclei,
  twin,
  spectrum,
  generator,
  heart,
  roads,
  decoder,
};

function dot(pen, x, y, radius, colour) {
  if (colour) pen.fillStyle = colour;
  pen.beginPath();
  pen.arc(x, y, radius, 0, TURN);
  pen.fill();
}

function line(pen, points, colour, width = 2) {
  pen.strokeStyle = colour;
  pen.lineWidth = width;
  pen.beginPath();
  points.forEach(([x, y]) => pen.lineTo(x, y));
  pen.stroke();
}

function waves(pen, x, y, time, colour, from = 0, to = TURN) {
  for (let i = 0; i < 3; i += 1) {
    const share = (time * 0.5 + i / 3) % 1;
    pen.globalAlpha = 1 - share;
    pen.strokeStyle = colour;
    pen.lineWidth = 2.5;
    pen.beginPath();
    pen.arc(x, y, 8 + share * 44, from, to);
    pen.stroke();
  }
  pen.globalAlpha = 1;
}

function frame(pen, x, y, width, height, colour) {
  const corner = Math.min(width, height) * 0.28;
  [
    [x, y, 1, 1],
    [x + width, y, -1, 1],
    [x + width, y + height, -1, -1],
    [x, y + height, 1, -1],
  ].forEach(([left, top, right, down]) =>
    line(
      pen,
      [
        [left + corner * right, top],
        [left, top],
        [left, top + corner * down],
      ],
      colour,
      2.5,
    ),
  );
}

const ring = (count, radiusAt) =>
  Array.from({ length: count + 1 }, (_, i) => {
    const angle = (i / count) * TURN;
    const radius = radiusAt(angle, i % count);
    return [Math.cos(angle) * radius, Math.sin(angle) * radius];
  });

function kolakoski(length) {
  const list = [1, 2, 2];
  for (let i = 2; list.length < length; i += 1) {
    const next = 3 - list.at(-1);
    for (let k = 0; k < list[i]; k += 1) list.push(next);
  }
  return list.slice(0, length);
}

function leaf(pen, time) {
  const scan = (time * 0.22) % 1.25;
  pen.save();
  pen.translate(160, 92);
  pen.rotate(-0.22);
  const shape = new Path2D('M-128 6C-96-52 40-66 128-8 60 58-84 62-128 6Z');
  pen.fillStyle = '#3f9b5c';
  pen.fill(shape);
  pen.save();
  pen.clip(shape);
  for (let i = -9; i < 11; i += 1) {
    line(
      pen,
      [
        [i * 13, 2],
        [i * 13 + 26, -62],
      ],
      'rgba(255, 255, 255, 0.17)',
      1.5,
    );
    line(
      pen,
      [
        [i * 13, 2],
        [i * 13 + 26, 62],
      ],
      'rgba(255, 255, 255, 0.17)',
      1.5,
    );
  }
  const spots = [
    [-62, -14, 9],
    [-18, 24, 12],
    [34, -24, 10],
    [70, 12, 7],
  ];
  spots.forEach(([x, y, radius]) => {
    dot(pen, x, y, radius + 4, 'rgba(255, 210, 63, 0.55)');
    dot(pen, x, y, radius, '#7a4a21');
  });
  pen.restore();
  line(
    pen,
    [
      [-140, 9],
      [-40, 4],
      [128, -8],
    ],
    '#d5f0c8',
    3,
  );
  spots.forEach(([x, y, radius]) => {
    const seen = ease(scan - (x + 140) / 280, 0, 0.08);
    pen.globalAlpha = seen;
    if (seen) frame(pen, x - radius - 9, y - radius - 9, radius * 2 + 18, radius * 2 + 18, YELLOW);
  });
  pen.globalAlpha = scan < 1 ? 1 : 0;
  line(
    pen,
    [
      [scan * 280 - 140, -74],
      [scan * 280 - 140, 74],
    ],
    YELLOW,
    2,
  );
  pen.restore();
  pen.globalAlpha = 1;
}

function tissue(pen, time) {
  const share = ease((time * 0.28) % 1.5, 0.1, 0.85);
  const slice = ring(60, (angle) => 74 + 5 * Math.sin(angle * 3) + 3 * Math.cos(angle * 5));
  pen.save();
  pen.translate(160, 90);
  pen.scale(1.18, 0.98);
  pen.fillStyle = '#8a4a66';
  pen.beginPath();
  slice.forEach(([x, y]) => pen.lineTo(x, y));
  pen.fill();
  for (let i = 0; i < 46; i += 1) {
    const [angle, far] = [noise(i) * TURN, 66 * Math.sqrt(noise(i + 90))];
    dot(pen, Math.cos(angle) * far, Math.sin(angle) * far, 2 + noise(i + 40) * 3, 'rgba(255, 220, 232, 0.25)');
  }
  const lesion = (angle) => 21 + 4 * Math.sin(angle * 4 + 1) + 3 * Math.cos(angle * 3);
  const outline = (radiusAt) => ring(60, radiusAt).map(([x, y]) => [x + 22 * share, y - 12 * share]);
  pen.fillStyle = '#f3c0ce';
  pen.beginPath();
  ring(60, lesion).forEach(([x, y]) => pen.lineTo(x + 22, y - 12));
  pen.fill();
  const edge = outline((angle) => mix(66, lesion(angle) + 2, share));
  pen.globalAlpha = 0.45 * ease(share, 0.9, 1);
  pen.fillStyle = YELLOW;
  pen.beginPath();
  edge.forEach(([x, y]) => pen.lineTo(x, y));
  pen.fill();
  pen.globalAlpha = 1;
  line(pen, edge, YELLOW, 3);
  pen.restore();
}

function lungs(pen, time) {
  const breath = 1 + 0.025 * Math.sin(time * 1.6);
  pen.save();
  pen.translate(160, 94);
  pen.scale(breath, breath);
  const side = new Path2D('M-10-34C-22-66-46-62-60-28-76 10-78 44-66 60-50 70-26 54-14 44-8 38-10 0-10-34Z');
  const airways = new Path2D('M0-78V-36L-22-14-40 14M-22-14-20 18M-31 0-52 4M-40 14-52 36M-40 14-32 40');
  [1, -1].forEach((way) => {
    pen.save();
    pen.scale(way, 1);
    pen.fillStyle = '#d98a9c';
    pen.fill(side);
    pen.strokeStyle = '#ffe3e8';
    pen.lineWidth = 3;
    pen.stroke(airways);
    pen.restore();
  });
  const pulse = (time * 0.6) % 1;
  dot(pen, 48, 22, 9, '#fff4d1');
  pen.globalAlpha = 1 - pulse;
  pen.strokeStyle = YELLOW;
  pen.lineWidth = 2;
  pen.beginPath();
  pen.arc(48, 22, 10 + pulse * 26, 0, TURN);
  pen.stroke();
  pen.globalAlpha = 1;
  frame(pen, 29, 3, 38, 38, YELLOW);
  pen.restore();
}

function layers(pen, top, height, colours) {
  let left = 22;
  kolakoski(23).forEach((width, i) => {
    pen.fillStyle = colours[i % 2];
    const thick = width === 1 ? 8 : 16;
    pen.fillRect(left, top, thick - 1, height);
    left += thick;
  });
}

function crystal(pen, time) {
  layers(pen, 34, 112, ['#6f5bd0', '#b7a8ff']);
  for (let k = 0; k < 2; k += 1) {
    const wave = Array.from({ length: 81 }, (_, i) => {
      const x = i * 4;
      const strength = mix(30, 7, ease(x, 40, 280));
      return [x, 90 + Math.sin(x * 0.1 - time * 4 + k * Math.PI) * strength];
    });
    line(pen, wave, k ? 'rgba(255, 210, 63, 0.35)' : YELLOW, 3);
  }
}

function brain(pen, time) {
  pen.save();
  pen.translate(160, 90);
  const half = new Path2D('M-3-66C-30-76-66-50-70-10-74 32-44 66-3 66Z');
  const folds = new Path2D(
    'M-14-52C-30-46-20-32-36-30M-54-36C-44-28-54-16-42-10M-64 0C-50-4-46 8-34 2M-14-22C-24-16-12-4-24 4M-58 26C-46 18-38 32-28 24M-14 18C-26 24-12 38-24 44M-42 50C-38 42-28 48-26 56',
  );
  [1, -1].forEach((way) => {
    pen.save();
    pen.scale(way, 1);
    pen.fillStyle = '#c98aa8';
    pen.fill(half);
    pen.strokeStyle = '#6d2f4e';
    pen.lineWidth = 3.5;
    pen.stroke(folds);
    pen.restore();
  });
  const glow = 0.5 + 0.5 * Math.sin(time * 2.4);
  pen.globalAlpha = 0.25 + 0.3 * glow;
  dot(pen, 34, -14, 20 + glow * 6, YELLOW);
  pen.globalAlpha = 1;
  dot(pen, 34, -14, 11, '#fff0b8');
  const chosen = 1;
  [-44, 0, 44].forEach((y, i) => {
    const isChosen = i === chosen;
    line(
      pen,
      [
        [46, -14],
        [84, y * 0.7],
        [104, y],
      ],
      isChosen ? YELLOW : FAINT,
      isChosen ? 3 : 2,
    );
    dot(pen, 110, y, isChosen ? 9 : 6, isChosen ? YELLOW : '#a9718c');
    if (isChosen)
      dot(
        pen,
        ...pointOn(
          [
            [46, -14],
            [84, 0],
            [104, 0],
          ],
          (time * 0.8) % 1,
        ),
        4,
        WHITE,
      );
  });
  pen.restore();
}

function pointOn(points, share) {
  const place = share * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(place));
  return mix(points[i], points[i + 1], place - i);
}

function cycle(pen, time) {
  const turn = time * 0.5;
  pen.save();
  pen.translate(160, 90);
  for (let i = 0; i < 3; i += 1) {
    const from = turn + (i * TURN) / 3;
    const to = from + 1.7;
    pen.strokeStyle = [GREEN, YELLOW, BLUE][i];
    pen.lineWidth = 7;
    pen.beginPath();
    pen.arc(0, 0, 62, from, to);
    pen.stroke();
    pen.save();
    pen.rotate(to);
    pen.translate(62, 0);
    pen.fillStyle = pen.strokeStyle;
    pen.fill(new Path2D('M-12-2H12L0 17Z'));
    pen.restore();
  }
  for (let i = 0; i < 16; i += 1) {
    const angle = -turn * 1.6 + (i * TURN) / 16;
    const far = 84 + 6 * Math.sin(time * 2 + i * 1.7);
    dot(pen, Math.cos(angle) * far * 1.25, Math.sin(angle) * far * 0.93, 2.5 + noise(i) * 2.5, '#cfc4ff');
  }
  const swell = 1 + 0.05 * Math.sin(time * 2.4);
  pen.scale(swell, swell);
  pen.fillStyle = GREEN;
  pen.fill(new Path2D('M0-34C12-14 24-2 24 13A24 24 0 0 1-24 13C-24-2-12-14 0-34Z'));
  line(
    pen,
    [
      [-11, 13],
      [-9, 20],
      [-3, 25],
    ],
    'rgba(255, 255, 255, 0.8)',
    3.5,
  );
  pen.restore();
}

function network(pen, time) {
  const columns = [3, 5, 5, 2].map((count, i) =>
    Array.from({ length: count }, (_, k) => [62 + i * 65, 90 + (k - (count - 1) / 2) * 31]),
  );
  const at = (time * 0.7) % 4;
  columns.slice(1).forEach((column, i) => {
    columns[i].forEach((from, a) =>
      column.forEach((to, b) => {
        line(pen, [from, to], FAINT, 1 + noise(a * 7 + b * 3 + i) * 1.2);
        const share = at - i;
        if (share > 0 && share < 1 && noise(a + b * 5 + i * 11) > 0.45) dot(pen, ...mix(from, to, share), 3, YELLOW);
      }),
    );
  });
  columns.forEach((column, i) =>
    column.forEach(([x, y]) => {
      const lit = Math.max(0, 1 - Math.abs(at - i) * 1.6);
      dot(pen, x, y, 9 + lit * 2, '#0b2925');
      pen.strokeStyle = lit > 0.3 ? YELLOW : '#9fe0c4';
      pen.lineWidth = 3;
      pen.stroke();
      if (lit) dot(pen, x, y, 6 * lit, YELLOW);
    }),
  );
}

function water(pen, time) {
  const surface = (level, speed, height) =>
    Array.from({ length: 41 }, (_, i) => [i * 8, level + Math.sin(i * 0.42 + time * speed) * height]);
  const bob = Math.sin(time * 1.5) * 4;
  [
    [84, 1.5, 5, 'rgba(127, 176, 255, 0.35)'],
    [98, -1.1, 6, 'rgba(127, 176, 255, 0.4)'],
    [116, 0.8, 7, 'rgba(159, 200, 255, 0.45)'],
  ].forEach(([level, speed, height, colour], i) => {
    if (i === 1) buoy(pen, bob);
    pen.fillStyle = colour;
    pen.beginPath();
    surface(level, speed, height).forEach(([x, y]) => pen.lineTo(x, y));
    pen.lineTo(WIDTH, HEIGHT);
    pen.lineTo(0, HEIGHT);
    pen.fill();
  });
  for (let i = 0; i < 9; i += 1) {
    const share = (time * 0.16 + noise(i)) % 1;
    pen.globalAlpha = Math.sin(share * Math.PI);
    dot(pen, 100 + noise(i + 20) * 130, 176 - share * 58, 2.5, i % 3 ? WHITE : YELLOW);
  }
  pen.globalAlpha = 1;
  waves(pen, 160, 34 + bob, time, YELLOW, Math.PI * 1.15, Math.PI * 1.85);
}

function buoy(pen, bob) {
  pen.save();
  pen.translate(160, bob);
  line(
    pen,
    [
      [0, 40],
      [0, 150],
    ],
    WHITE,
    3,
  );
  pen.fillStyle = YELLOW;
  pen.fill(new Path2D('M-24 78H24L12 104H-12ZM-14 74 0 46 14 74Z'));
  dot(pen, 0, 38, 5, WHITE);
  pen.fillStyle = WHITE;
  pen.fill(new Path2D('M-7 132H7V152A7 7 0 0 1-7 152Z'));
  pen.restore();
}

function helmet(pen, time) {
  const isAlarm = time % 2.4 > 1.2;
  waves(pen, 160, 44, time, isAlarm ? RED : BLUE, Math.PI, TURN);
  pen.save();
  pen.translate(160, 108);
  pen.fillStyle = YELLOW;
  pen.fill(new Path2D('M-68 20C-68-26-38-54 0-54S68-26 68 20Z'));
  pen.fillStyle = '#e0ae1c';
  pen.fill(new Path2D('M-13-60H13L17 20H-17Z'));
  pen.fillStyle = '#ffe27d';
  pen.fill(new Path2D('M-86 18H86A6 6 0 0 1 92 24V28A6 6 0 0 1 86 34H-86A6 6 0 0 1-92 28V24A6 6 0 0 1-86 18Z'));
  pen.fillStyle = '#0d2152';
  pen.fill(new Path2D('M-19-34H19A4 4 0 0 1 23-30V-6A4 4 0 0 1 19-2H-19A4 4 0 0 1-23-6V-30A4 4 0 0 1-19-34Z'));
  dot(pen, 0, -18, 7, isAlarm ? RED : GREEN);
  pen.restore();
}

const FIELD = [
  [44, 46],
  [92, 30],
  [146, 44],
  [206, 28],
  [268, 48],
  [60, 96],
  [112, 84],
  [212, 82],
  [274, 108],
  [48, 144],
  [104, 142],
  [160, 154],
  [222, 140],
  [282, 152],
];

function sensors(pen, time) {
  const middle = [160, 96];
  FIELD.forEach((place, i) => {
    const next = [...FIELD.filter((_, k) => k !== i), middle]
      .filter((other) => Math.hypot(other[0] - 160, other[1] - 96) < Math.hypot(place[0] - 160, place[1] - 96) - 4)
      .sort((a, b) => Math.hypot(a[0] - place[0], a[1] - place[1]) - Math.hypot(b[0] - place[0], b[1] - place[1]))[0];
    line(pen, [place, next], FAINT, 2);
    const share = (time * 0.6 + noise(i)) % 1.6;
    if (share < 1) dot(pen, ...mix(place, next, share), 3.5, YELLOW);
  });
  FIELD.forEach(([x, y], i) => {
    const lit = Math.max(0, 1 - ((time * 0.6 + noise(i)) % 1.6) * 3);
    dot(pen, x, y, 8, '#0d2152');
    pen.strokeStyle = BLUE;
    pen.stroke();
    dot(pen, x, y, 3.5 + lit * 2, lit ? YELLOW : BLUE);
  });
  waves(pen, ...middle, time, WHITE);
  dot(pen, ...middle, 12, WHITE);
  dot(pen, ...middle, 6, '#1b3f8f');
}

const CELLS = [
  [70, 44, 19],
  [118, 62, 23],
  [172, 36, 18],
  [222, 58, 22],
  [266, 98, 18],
  [62, 100, 17],
  [108, 124, 21],
  [162, 100, 24],
  [212, 132, 20],
  [258, 150, 15],
  [158, 156, 15],
  [274, 38, 13],
];

function nuclei(pen, time) {
  const done = (time * 0.2) % 1.3;
  CELLS.forEach(([x, y, size], i) => {
    const shape = ring(36, (angle) => size * (1 + 0.14 * Math.sin(angle * 2 + i) + 0.07 * Math.cos(angle * 3 + i * 2)));
    const placed = shape.map(([a, b]) => [x + a, y + b]);
    pen.fillStyle = '#7d4a86';
    pen.beginPath();
    placed.forEach((point) => pen.lineTo(...point));
    pen.fill();
    dot(pen, x - size * 0.2, y - size * 0.1, size * 0.28, 'rgba(38, 16, 32, 0.6)');
    const share = ease(done - i * 0.06, 0, 0.22);
    if (share) line(pen, placed.slice(0, Math.ceil(share * placed.length)), YELLOW, 3);
  });
}

function twin(pen, time) {
  const turbine = (x, colour, isSolid) => {
    pen.save();
    pen.translate(x, 74);
    pen.setLineDash(isSolid ? [] : [4, 5]);
    pen.lineWidth = isSolid ? 1 : 2;
    pen.fillStyle = colour;
    pen.strokeStyle = colour;
    const paint = (shape) => (isSolid ? pen.fill(new Path2D(shape)) : pen.stroke(new Path2D(shape)));
    paint('M-3 6H3L6 92H-6Z');
    for (let i = 0; i < 3; i += 1) {
      pen.save();
      pen.rotate(time * 1.3 + (i * TURN) / 3);
      paint('M0-6C9-20 6-44 0-62-5-44-5-20 0-6Z');
      pen.restore();
    }
    pen.setLineDash([]);
    dot(pen, 0, 0, 6, colour);
    pen.restore();
  };
  line(
    pen,
    [
      [20, 167],
      [300, 167],
    ],
    FAINT,
    2,
  );
  turbine(96, WHITE, true);
  turbine(224, YELLOW, false);
  for (let i = 0; i < 4; i += 1) {
    const share = (time * 0.35 + i / 4) % 1;
    pen.globalAlpha = Math.sin(share * Math.PI);
    dot(pen, mix(112, 208, share), 122 + Math.sin(share * TURN) * 5, 3.5, YELLOW);
  }
  pen.globalAlpha = 1;
}

function spectrum(pen, time) {
  layers(pen, 22, 44, ['#5bd6c8', '#4a3f8f']);
  const passes = (x) => {
    const gaps = [
      [82, 118],
      [176, 226],
    ];
    const closed = gaps.map(([from, to]) => ease(x, from - 9, from + 5) * (1 - ease(x, to - 5, to + 9)));
    return (1 - Math.max(...closed)) * (0.86 + 0.14 * Math.sin(x * 0.33));
  };
  const curve = Array.from({ length: 93 }, (_, i) => [22 + i * 3, 156 - passes(22 + i * 3) * 62]);
  line(
    pen,
    [
      [22, 158],
      [298, 158],
    ],
    FAINT,
    2,
  );
  line(pen, curve, YELLOW, 3);
  const at = 0.5 - 0.5 * Math.cos(time * 0.7);
  const [x, y] = pointOn(curve, at);
  line(
    pen,
    [
      [x, 72],
      [x, 156],
    ],
    'rgba(255, 255, 255, 0.35)',
    1.5,
  );
  dot(pen, x, y, 6, WHITE);
}

function generator(pen, time) {
  const share = ease(Math.abs(((time * 0.18) % 2) - 1), 0.15, 0.85);
  const [size, cells] = [10.5, 14];
  const beat = Math.floor(time * 7);
  for (let i = 0; i < cells * cells; i += 1) {
    const [column, row] = [i % cells, Math.floor(i / cells)];
    const [x, y] = [column - (cells - 1) / 2, row - (cells - 1) / 2];
    const body = Math.hypot(x, y * 0.92) < 6.4;
    const inside = Math.hypot(Math.abs(x) - 2.9, y * 0.62) < 2.3;
    const spot = Math.hypot(x - 3, y - 1.4) < 1.1;
    const goal = spot ? 1 : inside ? 0.12 : body ? 0.62 : 0.04;
    const light = mix(noise(i + beat * 200), goal, share);
    pen.fillStyle = `rgb(${mix([38, 16, 32], [255, 214, 226], light).map(Math.round).join()})`;
    pen.fillRect(160 + (x - 0.5) * size, 90 + (y - 0.5) * size, size - 0.8, size - 0.8);
  }
  pen.strokeStyle = share > 0.9 ? GREEN : RED;
  pen.lineWidth = 3;
  pen.strokeRect(160 - 7 * size - 5, 90 - 7 * size - 5, 14 * size + 9, 14 * size + 9);
}

function heart(pen, time) {
  const beat = (time * 1.1) % 1;
  const swell = 1 + 0.08 * Math.exp(-(((beat - 0.15) / 0.07) ** 2)) + 0.04 * Math.exp(-(((beat - 0.36) / 0.07) ** 2));
  pen.save();
  pen.translate(160, 84);
  pen.scale(swell, swell);
  const shape = new Path2D('M0 62C-70 16-72-20-56-40-40-58-12-54 0-28 12-54 40-58 56-40 72-20 70 16 0 62Z');
  pen.fillStyle = '#e2566d';
  pen.fill(shape);
  pen.save();
  pen.clip(shape);
  const roll = dice(5);
  for (let i = 0; i < 17; i += 1) {
    const [angle, far] = [roll() * TURN, 27 * Math.sqrt(roll())];
    dot(pen, 32 + Math.cos(angle) * far, 4 + Math.sin(angle) * far, 4 + roll() * 3, i % 3 ? '#5b1c33' : '#8c2f49');
  }
  pen.restore();
  pen.restore();
  const pulse = (x) => {
    const share = (((x / 150 - time * 1.1) % 1) + 1) % 1;
    return -34 * Math.exp(-(((share - 0.5) / 0.022) ** 2)) + 13 * Math.exp(-(((share - 0.56) / 0.025) ** 2));
  };
  line(
    pen,
    Array.from({ length: 161 }, (_, i) => [i * 2, 148 + pulse(i * 2)]),
    YELLOW,
    3,
  );
}

const CROSSINGS = [
  [40, 40],
  [130, 26],
  [222, 44],
  [292, 30],
  [70, 104],
  [156, 92],
  [250, 104],
  [36, 156],
  [126, 158],
  [208, 152],
  [290, 160],
];
const ROADS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [1, 5],
  [2, 5],
  [2, 6],
  [3, 6],
  [4, 5],
  [5, 6],
  [4, 7],
  [4, 8],
  [5, 8],
  [5, 9],
  [6, 9],
  [6, 10],
  [7, 8],
  [8, 9],
  [9, 10],
];

function roads(pen, time) {
  const speedOf = (i) => 0.5 + 0.5 * Math.sin(time * 0.6 + noise(i) * 9);
  const colourOf = (speed) => (speed > 0.6 ? GREEN : speed > 0.3 ? YELLOW : RED);
  ROADS.forEach(([a, b]) => line(pen, [CROSSINGS[a], CROSSINGS[b]], 'rgba(238, 243, 248, 0.2)', 7));
  ROADS.forEach(([a, b], i) => {
    const speed = speedOf(i);
    for (let k = 0; k < 2; k += 1) {
      const share = (time * 0.24 + noise(i) + k / 2) % 1;
      dot(pen, ...mix(CROSSINGS[a], CROSSINGS[b], share), 3, colourOf(speed));
    }
  });
  CROSSINGS.forEach(([x, y], i) => {
    dot(pen, x, y, 11, '#0b2925');
    dot(pen, x, y, 7, colourOf(speedOf(i * 2)));
  });
}

function decoder(pen, time) {
  const value = Math.floor(time * 0.8) % 4;
  const bits = [value >> 1, value % 2];
  pen.fillStyle = '#120d28';
  pen.strokeStyle = '#b7a8ff';
  pen.lineWidth = 3;
  const chip = new Path2D(
    'M116 26H204A8 8 0 0 1 212 34V146A8 8 0 0 1 204 154H116A8 8 0 0 1 108 146V34A8 8 0 0 1 116 26Z',
  );
  pen.fill(chip);
  pen.stroke(chip);
  pen.textAlign = 'center';
  pen.font = "600 22px 'IBM Plex Mono', monospace";
  bits.forEach((bit, i) => {
    const y = 66 + i * 48;
    line(
      pen,
      [
        [62, y],
        [108, y],
      ],
      bit ? YELLOW : FAINT,
      4,
    );
    pen.fillStyle = bit ? YELLOW : '#a99fd6';
    pen.fillText(bit, 48, y + 7);
  });
  [44, 74, 104, 134].forEach((y, i) => {
    const isOn = i === value;
    line(
      pen,
      [
        [212, y],
        [256, y],
      ],
      isOn ? YELLOW : FAINT,
      4,
    );
    dot(pen, 266, y, isOn ? 9 : 6, isOn ? YELLOW : '#6a5da8');
    bits.forEach((bit, k) =>
      line(
        pen,
        [
          [116, 66 + k * 48],
          [142, 66 + k * 48],
          [176, y],
          [204, y],
        ],
        isOn ? YELLOW : 'rgba(183, 168, 255, 0.2)',
        isOn ? 2.5 : 1.5,
      ),
    );
  });
}
