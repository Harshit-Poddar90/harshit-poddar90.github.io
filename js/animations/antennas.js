// Antennas: calculates the beams of DRDO and ISRO, and draws them flat when there is no 3D
import { clamp, ease, mix, valueAt } from '../core/maths.js';

const TURN = Math.PI * 2;
export const YELLOW = '#ffd23f';
export const RED = '#ff5a4d';
const BLUE = '#7fb0ff';
const FONT = "'Familjen Grotesk', 'Helvetica Neue', Arial, sans-serif";

export const radians = (degrees) => (degrees * Math.PI) / 180;
const noise = (seed) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const times = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const plus = ([a, b], [c, d]) => [a + c, b + d];
const minus = ([a, b], [c, d]) => [a - c, b - d];
const mirrored = ([a, b]) => [a, -b];
const divided = (above, [c, d]) => {
  const size = c * c + d * d;
  return times(above, [c / size, -d / size]);
};

function solve(A, B) {
  const rows = A.map((row, i) => [...row, ...B[i]]);
  const size = A.length;
  for (let step = 0; step < size; step += 1) {
    let best = step;
    for (let row = step + 1; row < size; row += 1)
      if (Math.hypot(...rows[row][step]) > Math.hypot(...rows[best][step])) best = row;
    [rows[step], rows[best]] = [rows[best], rows[step]];
    const head = rows[step][step];
    rows[step] = rows[step].map((value) => divided(value, head));
    for (let row = 0; row < size; row += 1) {
      if (row === step) continue;
      const factor = rows[row][step];
      rows[row] = rows[row].map((value, i) => minus(value, times(factor, rows[step][i])));
    }
  }
  return rows.map((row) => row.slice(size));
}

const waveFrom = (angle, count, distance) =>
  Array.from({ length: count }, (_, i) => {
    const phase = TURN * distance * i * Math.sin(angle);
    return [Math.cos(phase), Math.sin(phase)];
  });

function strength(weights, angle, distance) {
  const phase = TURN * distance * Math.sin(angle);
  let real = 0;
  let imaginary = 0;
  for (let i = 0; i < weights.length; i += 1) {
    const [a, b] = weights[i];
    const [c, d] = [Math.cos(phase * i), Math.sin(phase * i)];
    real += a * c + b * d;
    imaginary += a * d - b * c;
  }
  return Math.hypot(real, imaginary);
}

const noiseMatrix = (count, disturbers, power) => {
  const waves = disturbers.map((angle) => waveFrom(angle, count, 0.5));
  return Array.from({ length: count }, (_, row) =>
    Array.from({ length: count }, (__, column) =>
      waves.reduce(
        (sum, wave) => plus(sum, times([power, 0], times(wave[row], mirrored(wave[column])))),
        [row === column ? 1 : 0, 0],
      ),
    ),
  );
};
const product = (left, right) => left.reduce((sum, value, i) => plus(sum, times(mirrored(value), right[i])), [0, 0]);

function mvdr(target, disturbers, count) {
  const wanted = waveFrom(target, count, 0.5);
  const answer = solve(
    noiseMatrix(count, disturbers, 30),
    wanted.map((value) => [value]),
  ).map(([value]) => value);
  const scale = product(wanted, answer);
  return answer.map((value) => divided(value, scale));
}

function lcmv(target, disturbers, count) {
  const rules = [target, ...disturbers].map((angle) => waveFrom(angle, count, 0.5));
  const columns = rules[0].map((_, row) => rules.map((wave) => wave[row]));
  const answers = solve(noiseMatrix(count, disturbers, 30), columns);
  const answerOf = (rule) => answers.map((row) => row[rule]);
  const small = rules.map((left) => rules.map((_, rule) => product(left, answerOf(rule))));
  const shares = solve(
    small,
    rules.map((_, rule) => [[rule ? 0 : 1, 0]]),
  );
  return answers.map((row) => row.reduce((sum, value, rule) => plus(sum, times(value, shares[rule][0])), [0, 0]));
}

function sky(pen, view, [top, bottom], stars) {
  const colour = pen.createLinearGradient(0, view.top, 0, view.bottom);
  colour.addColorStop(0, top);
  colour.addColorStop(1, bottom);
  pen.fillStyle = colour;
  pen.fillRect(view.left, view.top, view.width, view.height);
  pen.fillStyle = '#ffffff';
  const start = starlessHeight(widthOf(view)) / view.unit;
  const high = view.height * 0.75 - start;
  for (let i = 0; i < stars; i += 1) {
    pen.globalAlpha = 0.15 + 0.5 * noise(i + 90);
    const size = 0.3 + 0.4 * noise(i + 50);
    pen.fillRect(view.left + noise(i) * view.width, view.top + start + noise(i + 20) * high, size, size);
  }
  pen.globalAlpha = 1;
}

function shape(pen, colour, points) {
  pen.beginPath();
  points.forEach((point) => pen.lineTo(...point));
  pen.closePath();
  pen.fillStyle = colour;
  pen.fill();
}

function lines(pen, colour, width, points) {
  pen.beginPath();
  points.forEach((point) => pen.lineTo(...point));
  pen.strokeStyle = colour;
  pen.lineWidth = width;
  pen.stroke();
}

function disc(pen, colour, x, y, radius) {
  pen.beginPath();
  pen.arc(x, y, radius, 0, TURN);
  pen.fillStyle = colour;
  pen.fill();
}

const NARROW = 300;
export const wordsHeight = (width) => (width < NARROW ? 0 : 22);
export const starlessHeight = (width) => (width < NARROW ? 0 : 34);
const widthOf = (view) => view.width * view.unit;
const topLine = (view) => wordsHeight(widthOf(view)) / view.unit;

function words(pen, view, text, x, y, { size = 13, colour = '#ffffff', align = 'left' } = {}) {
  pen.font = `600 ${size / view.unit}px ${FONT}`;
  pen.fillStyle = colour;
  pen.textAlign = align;
  pen.textBaseline = 'middle';
  pen.fillText(text, x, y);
}

const onRay = ([x, y], angle, far) => [x + Math.sin(angle) * far, y - Math.cos(angle) * far];

export const SAMPLES = 221;
export const angleOf = (sample) => radians(-88 + sample * 0.8);

const lengthOf = (weights, angle, { distance, floor }) => {
  const heard = strength(weights, angle, distance) * Math.cos(angle) ** 0.35;
  return Math.max(0, 1 + (20 * Math.log10(heard + 1e-6)) / floor);
};

export function beamShape(state) {
  const lengths = Float32Array.from({ length: SAMPLES }, (_, i) => lengthOf(state.weights, angleOf(i), state));
  const petals = [{ from: 0, to: 0, peak: 0, at: -9 }];
  for (let i = 1; i < SAMPLES; i += 1) {
    const isValley = i > 1 && lengths[i - 1] <= lengths[i - 2] && lengths[i] > lengths[i - 1];
    if (isValley) petals.push({ from: i - 1, to: i, peak: 0, at: -9 });
    const petal = petals.at(-1);
    petal.to = i;
    if (lengths[i] > petal.peak) Object.assign(petal, { peak: lengths[i], at: angleOf(i) });
  }
  const main = petals.reduce((best, one) =>
    Math.abs(one.at - state.aim) < Math.abs(best.at - state.aim) ? one : best,
  );
  main.isMain = true;
  return { lengths, petals, main };
}

export function petalColour({ isMain, peak }) {
  if (isMain) return [255, 210, 63];
  const danger = clamp((peak - 0.56) / 0.2);
  return [mix(127, 255, danger), mix(176, 90, danger), mix(255, 77, danger)];
}

export function healthyOutline({ healthy, distance, aim, floor }) {
  const half = 1 / (healthy.length * distance);
  return Array.from({ length: 41 }, (_, i) => {
    const angle = Math.asin(Math.max(-1, Math.min(1, Math.sin(aim) + (i / 20 - 1) * half)));
    return [angle, lengthOf(healthy, angle, { distance, floor })];
  });
}

function drawBeams(pen, state, { from, reach, waves }) {
  pen.globalAlpha = 0.16;
  [1, 1 - 10 / state.floor, 1 - 20 / state.floor].forEach((share) => {
    pen.beginPath();
    pen.arc(...from, reach * share, Math.PI, 0);
    pen.strokeStyle = '#ffffff';
    pen.lineWidth = 0.5;
    pen.stroke();
  });
  [-60, -30, 0, 30, 60].forEach((angle) => lines(pen, '#ffffff', 0.4, [from, onRay(from, radians(angle), reach)]));
  pen.globalAlpha = 1;

  const { lengths, petals, main } = beamShape(state);
  const outlineOf = (petal) =>
    Array.from(lengths.subarray(petal.from, petal.to + 1), (far, i) =>
      onRay(from, angleOf(petal.from + i), far * reach),
    );
  petals.forEach((petal) => {
    if (petal.peak < 0.01) return;
    const { isMain, peak } = petal;
    const points = outlineOf(petal);
    const colour = petalColour(petal).map(Math.round).join(', ');
    const glow = pen.createRadialGradient(...from, 0, ...from, Math.max(1, peak * reach));
    glow.addColorStop(0, `rgba(${colour}, ${isMain ? 0.95 : 0.6})`);
    glow.addColorStop(1, `rgba(${colour}, ${isMain ? 0.28 : 0.18})`);
    shape(pen, glow, [from, ...points]);
    lines(pen, `rgb(${colour})`, isMain ? 1.1 : 0.7, points);
  });
  if (state.healthy) {
    pen.setLineDash([1.8, 1.8]);
    const outline = healthyOutline(state).map(([angle, far]) => onRay(from, angle, far * reach));
    lines(pen, '#ffffff', 0.9, outline);
    pen.setLineDash([]);
  }
  pen.save();
  pen.beginPath();
  [from, ...outlineOf(main)].forEach((point) => pen.lineTo(...point));
  pen.clip();
  for (let i = 0; i < 6; i += 1) {
    const share = (((waves * 0.45 + i / 6) % 1) + 1) % 1;
    pen.globalAlpha = 0.85 * (1 - share);
    pen.beginPath();
    pen.arc(...from, share * reach, 0, TURN);
    pen.strokeStyle = '#ffffff';
    pen.lineWidth = 0.9;
    pen.stroke();
  }
  pen.restore();
}

function field(pen, { middle, top, columns, rows, across, down, spread }, lightOf) {
  const at = (column, row) => {
    const near = 1 + (spread * row) / (rows - 1);
    return [middle + (column - (columns - 1) / 2) * across * near, top + row * down * (0.75 + 0.25 * near)];
  };
  const edge = 1.6;
  const plate = [
    at(-edge, -0.8),
    at(columns - 1 + edge, -0.8),
    at(columns - 1 + edge, rows - 0.2),
    at(-edge, rows - 0.2),
  ];
  const front = plate.slice(2).reverse();
  shape(pen, '#0c1526', [...front, ...[...front].reverse().map(([x, y]) => [x, y + 3])]);
  const metal = pen.createLinearGradient(0, plate[0][1], 0, plate[2][1]);
  metal.addColorStop(0, '#2a3b5a');
  metal.addColorStop(1, '#3d5276');
  shape(pen, metal, plate);
  lines(pen, 'rgba(255, 255, 255, 0.35)', 0.5, [...plate, plate[0]]);
  for (let row = 0; row < rows; row += 1)
    for (let column = 0; column < columns; column += 1) {
      const [colour, light, size] = lightOf(column, row);
      const [x, y] = at(column, row);
      pen.globalAlpha = light;
      pen.fillStyle = colour;
      pen.fillRect(x - size, y - size * 0.8, size * 2, size * 1.6);
    }
  pen.globalAlpha = 1;
}

const LOOP = 25;
const LINE = 14;
export const COLUMNS = 60;
export const ROWS = 8;
const middleOf = (from, to) => (column) => Math.abs(column - (from + to) / 2) / ((to - from) / 2 + 0.01);
const FAULTS = [
  { from: 3.4, to: 8, failsAt: (column, row) => 2.6 * noise(column * 7 + row * 31) },
  { from: 9, to: 13.6, failsAt: (column, row) => middleOf(20, 39)(column) * 0.9 + 0.1 * noise(column + row * 9) },
  { from: 14.6, to: 19.2, failsAt: (column, row) => (column / 27) * 0.9 + 0.1 * noise(column * 3 + row * 9) },
];
const partOf = (column) => Math.floor((column * LINE) / COLUMNS);
const PART_SIZES = Array.from({ length: LINE }, (_, part) => {
  const columns = Array.from({ length: COLUMNS }, (__, column) => partOf(column));
  return columns.filter((one) => one === part).length * ROWS;
});
const SPREADING = 1.8;
const DISTANCES = [
  [19.8, 0.5],
  [21.4, 0.74],
  [23.2, 0.74],
  [24.4, 0.5],
];

export function radarState(time) {
  const moment = time % LOOP;
  const distance = valueAt(DISTANCES, moment);
  const fault = FAULTS.find(({ from, to }) => moment > from && moment < to);
  const repaired = fault ? ease(moment, fault.to - 0.5, fault.to) : 0;
  const switchedOn = clamp((moment - 0.2) / 1.8) * COLUMNS;
  const flight = (TURN * (moment - 1)) / 12;
  const aim = radians(30 * Math.sin(flight));

  const brokenFor = (column, row) => {
    const turn = fault?.failsAt(column, row) ?? 2;
    return turn > 1 || repaired > 0.5 ? 0 : Math.max(0, moment - fault.from - turn * SPREADING);
  };
  const working = new Array(LINE).fill(0);
  let broken = 0;
  for (let column = 0; column < COLUMNS; column += 1)
    for (let row = 0; row < ROWS; row += 1) {
      const isBroken = brokenFor(column, row) > 0;
      if (isBroken) broken += 1;
      if (column <= switchedOn) working[partOf(column)] += isBroken ? 2 * repaired : 1;
    }
  const shares = working.map((count, part) => count / PART_SIZES[part]);
  const full = waveFrom(aim, LINE, distance).map((wave) => wave.map((value) => value / LINE));
  const weights = full.map((wave, i) => wave.map((value) => value * shares[i]));
  const loss = 20 * Math.log10(shares.reduce((sum, share) => sum + share, 0) / LINE + 1e-3);
  const visible = Math.min(ease(moment, 0, 0.6), 1 - ease(moment, LOOP - 0.6, LOOP));
  return {
    distance,
    switchedOn,
    flight,
    aim,
    brokenFor,
    broken,
    shares,
    weights,
    healthy: broken ? full : null,
    loss,
    visible,
    floor: 26,
  };
}

export const seenWith = (peak) => clamp((peak - 0.86) / 0.12);

export function radarLight(state, time, column, row) {
  const since = state.brokenFor(column, row);
  if (since > 0) return since < 0.2 ? ['#ffffff', 1, 1.3] : [RED, 0.85, 1];
  if (column > state.switchedOn) return ['#8fa6c6', 0.4, 0.95];
  const wave = 0.5 + 0.5 * Math.cos(TURN * state.distance * 0.4 * column * Math.sin(state.aim) - time * 6);
  return [YELLOW, 0.4 + 0.6 * wave, 1.05];
}

export function radar(pen, time, photos, view) {
  const state = radarState(time);
  const { distance, aim, shares, visible } = state;
  sky(pen, view, ['#0b1730', '#1f3f66'], 40);
  const middle = view.left + view.width / 2;
  const from = [middle, view.bottom - 31];
  const reach = Math.min(view.height - 41 - topLine(view), view.width * 0.45);
  const across = 5.8 * distance * Math.min(1, view.width / 250);

  shares.forEach((share, i) => {
    const x = middle + (((i + 0.5) / LINE) * COLUMNS - COLUMNS / 2) * across;
    for (let ring = 0; ring < 3; ring += 1) {
      const part = waveletShare(state, time, i, ring);
      pen.globalAlpha = 0.6 * share * (1 - part);
      pen.beginPath();
      pen.arc(x, from[1] + 3, 1 + part * 17, Math.PI * 1.12, Math.PI * 1.88);
      pen.strokeStyle = '#9dc1ff';
      pen.lineWidth = 0.8;
      pen.stroke();
    }
  });
  pen.globalAlpha = 1;
  drawBeams(pen, state, { from, reach, waves: time });

  const isSeen = seenWith(beamShape(state).main.peak);
  const plane = onRay(from, aim, reach + 5);
  const echo = (time * 1.1) % 1;
  pen.globalAlpha = visible * isSeen * (1 - echo);
  pen.beginPath();
  pen.arc(...plane, 4 + 9 * echo, 0, TURN);
  pen.strokeStyle = YELLOW;
  pen.lineWidth = 1;
  pen.stroke();
  pen.globalAlpha = visible * mix(0.4, 1, isSeen);
  drawPlane(pen, ...plane, Math.cos(state.flight) < 0);
  pen.globalAlpha = 1;

  field(
    pen,
    { middle, top: view.bottom - 26, columns: COLUMNS, rows: ROWS, across, down: 2.75, spread: 0.14 },
    (column, row) => radarLight(state, time, column, row),
  );
  radarWords(pen, time, photos, view);
}

export function waveletShare({ distance, aim }, time, part, ring) {
  const late = distance * part * Math.sin(aim);
  return ((((time * 0.9 - late + ring) / 3) % 1) + 1) % 1;
}

export function radarWords(pen, time, _photos, view) {
  if (widthOf(view) < NARROW) return;
  const { distance, broken, loss } = radarState(time);
  const pixel = 1 / view.unit;
  const y = view.top + 15 * pixel;
  const x = view.left + 16 * pixel;
  const far = 46 * distance * pixel;
  disc(pen, YELLOW, x, y, 4 * pixel);
  disc(pen, YELLOW, x + far, y, 4 * pixel);
  arrow(pen, x + 7 * pixel, x + far - 7 * pixel, y, pixel);
  words(pen, view, `${distance.toFixed(2)} λ`, x + far + 12 * pixel, y);
  const right = view.right - 14 * pixel;
  const colour = broken ? '#ff8a80' : '#ffffff';
  const text = `${broken} / ${COLUMNS * ROWS}${broken ? `   \u2212${Math.abs(loss).toFixed(1)} dB` : ''}`;
  words(pen, view, text, right, y, { align: 'right', colour });
  const crossX = right - pen.measureText(text).width - 12 * pixel;
  [-1, 1].forEach((side) =>
    lines(pen, colour, 2.2 * pixel, [
      [crossX - 4 * pixel, y - 4 * side * pixel],
      [crossX + 4 * pixel, y + 4 * side * pixel],
    ]),
  );
}

function arrow(pen, left, right, y, pixel) {
  const head = 3.5 * pixel;
  lines(pen, '#ffffff', 1.4 * pixel, [
    [left, y],
    [right, y],
  ]);
  [
    [left, 1],
    [right, -1],
  ].forEach(([x, side]) =>
    lines(pen, '#ffffff', 1.4 * pixel, [
      [x + side * head, y - head],
      [x, y],
      [x + side * head, y + head],
    ]),
  );
}

function drawPlane(pen, x, y, isGoingLeft) {
  pen.save();
  pen.translate(x, y);
  if (isGoingLeft) pen.scale(-1, 1);
  pen.fillStyle = '#ffffff';
  pen.beginPath();
  pen.ellipse(0, 0, 8.5, 1.35, 0, 0, TURN);
  pen.fill();
  shape(pen, '#ffffff', [
    [2, 0],
    [-2.4, 5.6],
    [-4, 5.6],
    [-1.6, 0],
  ]);
  shape(pen, '#d5e0f0', [
    [1.4, -0.4],
    [-1.4, -3.8],
    [-2.6, -3.8],
    [-1.4, -0.4],
  ]);
  shape(pen, '#ffffff', [
    [-5.6, -0.4],
    [-8.4, -4.2],
    [-9.6, -4.2],
    [-8.4, 0],
  ]);
  pen.restore();
}

const ORBIT = 16;
export const SIDE = 16;
const FORMULAS = {
  MVDR: 'w = R⁻¹a / (aᴴR⁻¹a)',
  LCMV: 'w = R⁻¹C (CᴴR⁻¹C)⁻¹ f',
};

function orbitState(time) {
  const moment = time % ORBIT;
  const isLcmv = moment > ORBIT / 2;
  const visible = Math.min(ease(moment, 0, 0.7), 1 - ease(moment, ORBIT - 0.7, ORBIT));
  return { isLcmv, tuned: ease(moment, 1, 2.6), place: radians(mix(-40, 40, moment / ORBIT)), visible };
}

export function satelliteState(time, [left, right]) {
  const orbit = orbitState(time);
  const { isLcmv, tuned, place } = orbit;
  const aim = place * tuned;
  const disturbers = isLcmv ? [right, left] : [right];
  const plain = waveFrom(aim, SIDE, 0.5).map((wave) => wave.map((value) => value / SIDE));
  const clever = (isLcmv ? lcmv : mvdr)(aim, disturbers, SIDE);
  const weights = plain.map((value, i) => [mix(value[0], clever[i][0], tuned), mix(value[1], clever[i][1], tuned)]);
  return { ...orbit, aim, weights, distance: 0.5, floor: 32 };
}

export const satelliteLight = ({ aim }, time, column) =>
  0.5 + 0.5 * Math.cos(Math.PI * column * Math.sin(aim) + time * 7);

export function satellite(pen, time, photos, view) {
  const [spacecraft] = photos;
  sky(pen, view, ['#070f22', '#24476b'], 60);
  const middle = view.left + view.width / 2;
  const from = [middle, view.bottom - 27];
  const reach = Math.min(view.height - 34 - topLine(view), view.width * 0.42);

  const ground = view.bottom - 18;
  const peaks = [-1, 1].map((sign) => [middle + sign * (view.width / 2 - 24), ground - 26]);
  peaks.forEach(([x, y], i) => {
    const sign = i ? 1 : -1;
    shape(pen, '#12253f', [
      [x - sign * 52, ground + 6],
      [x - sign * 16, y + 13],
      [x, y],
      [x + sign * 30, y + 12],
      [x + sign * 30, ground + 6],
    ]);
  });
  shape(pen, '#0d1c31', [
    [view.left, ground + 1],
    [middle, ground - 3],
    [view.right, ground + 1],
    [view.right, view.bottom],
    [view.left, view.bottom],
  ]);
  const masts = peaks.map(([x, y]) => [x, y - 9]);
  const angleTo = ([x, y]) => Math.atan2(x - from[0], from[1] - y);
  const state = satelliteState(time, masts.map(angleTo));
  const { isLcmv, tuned, place: angle, visible } = state;

  const far = Math.min(
    (view.width / 2 - 26) / Math.abs(Math.sin(angle)),
    (view.height - 40 - topLine(view)) / Math.cos(angle),
  );
  const place = onRay(from, angle, far);
  drawBeams(pen, state, { from, reach, waves: -time });

  masts.forEach((mast, i) => {
    const isOn = i === 1 || isLcmv;
    drawMast(pen, mast, isOn, time + i * 0.4);
    if (!isOn) return;
    pen.globalAlpha = 0.9 * tuned;
    pen.setLineDash([2, 3]);
    lines(pen, RED, 0.9, [mast, from]);
    pen.setLineDash([]);
    const stop = onRay(from, angleTo(mast), reach * 0.52);
    disc(pen, '#0d1c31', ...stop, 4);
    pen.beginPath();
    pen.arc(...stop, 3.4, 0, TURN);
    pen.moveTo(stop[0] - 2.4, stop[1] - 2.4);
    pen.lineTo(stop[0] + 2.4, stop[1] + 2.4);
    pen.strokeStyle = RED;
    pen.lineWidth = 1.2;
    pen.stroke();
    pen.globalAlpha = 1;
  });

  const boat = [middle - view.width * 0.3, view.bottom - 8];
  drawBoat(pen, ...boat, time);
  pen.globalAlpha = visible;
  const along = (a, b, share) => a.map((value, axis) => mix(value, b[axis], share));
  for (let i = 0; i < 5; i += 1) {
    const share = (time * 0.35 + i / 5) % 1;
    disc(pen, RED, ...along([boat[0], boat[1] - 6], place, share), 1.1);
    disc(pen, '#ffffff', ...along(place, from, share), 1.3);
  }
  if (spacecraft.naturalWidth) {
    const wide = Math.min(46, view.width * 0.2);
    const high = (wide * spacecraft.naturalHeight) / spacecraft.naturalWidth;
    pen.save();
    pen.translate(...place);
    pen.rotate(angle * 0.35);
    pen.drawImage(spacecraft, -wide / 2, -high / 2, wide, high);
    pen.restore();
  }
  pen.globalAlpha = 1;

  field(
    pen,
    { middle, top: view.bottom - 23, columns: SIDE, rows: SIDE, across: 4.4, down: 1.18, spread: 0.5 },
    (column, row) => {
      const light = satelliteLight(state, time, column);
      return [YELLOW, 0.3 + 0.7 * light, 0.5 + 0.3 * light + row * 0.012];
    },
  );
  satelliteWords(pen, time, photos, view);
}

export function satelliteWords(pen, time, _photos, view) {
  if (widthOf(view) < NARROW) return;
  const { isLcmv, tuned } = orbitState(time);
  const pixel = 1 / view.unit;
  const y = view.top + 16 * pixel;
  const name = { size: 14, colour: YELLOW };
  pen.globalAlpha = tuned;
  if (isLcmv) {
    words(pen, view, 'LCMV', view.left + 14 * pixel, y, name);
    words(pen, view, FORMULAS.LCMV, view.left + 62 * pixel, y);
  } else {
    const right = view.right - 14 * pixel;
    words(pen, view, FORMULAS.MVDR, right, y, { align: 'right' });
    const wide = pen.measureText(FORMULAS.MVDR).width + 10 * pixel;
    words(pen, view, 'MVDR', right - wide, y, { ...name, align: 'right' });
  }
  pen.globalAlpha = 1;
}

function drawMast(pen, [x, y], isOn, time) {
  lines(pen, '#9db4d0', 0.8, [
    [x - 2.4, y + 10],
    [x, y],
    [x + 2.4, y + 10],
  ]);
  lines(pen, '#9db4d0', 0.6, [
    [x - 1.6, y + 6.6],
    [x + 1.6, y + 6.6],
  ]);
  disc(pen, isOn ? RED : '#9db4d0', x, y, 1.5);
  if (!isOn) return;
  for (let i = 0; i < 3; i += 1) {
    const share = (time * 0.7 + i / 3) % 1;
    pen.globalAlpha = 1 - share;
    pen.beginPath();
    pen.arc(x, y, 2 + share * 11, 0, TURN);
    pen.strokeStyle = RED;
    pen.lineWidth = 0.9;
    pen.stroke();
  }
  pen.globalAlpha = 1;
}

function drawBoat(pen, x, y, time) {
  pen.save();
  pen.translate(x, y + Math.sin(time * 1.6) * 0.5);
  pen.rotate(Math.sin(time * 1.3) * 0.08);
  shape(pen, '#ffffff', [
    [-8, -1],
    [8, -1],
    [5.4, 3],
    [-5.8, 3],
  ]);
  shape(pen, BLUE, [
    [-3.4, -4.6],
    [1.8, -4.6],
    [3, -1],
    [-3.4, -1],
  ]);
  lines(pen, '#ffffff', 0.7, [
    [-1, -4.6],
    [-1, -8],
  ]);
  const blink = 0.5 + 0.5 * Math.sin(time * 6);
  pen.globalAlpha = 0.35 + 0.65 * blink;
  disc(pen, RED, -1, -8.4, 1.2 + blink * 0.8);
  pen.restore();
}
