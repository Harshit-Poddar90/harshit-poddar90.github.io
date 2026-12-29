// Dance or tempo: what happens to each model when the music gets slower or faster
import { DanceFloor } from '../animations/dance-floor.js';
import { byId, calm, whenSeen } from '../core/helpers.js';

const TEMPOS = [
  { text: '10% slower', speed: 0.9, rhythm: 23.26, timbre: 46.5, tempo: 21.99 },
  { text: '5% slower', speed: 0.95, rhythm: 46.69, timbre: 46.47, tempo: 33.26 },
  { text: '2% slower', speed: 0.98, rhythm: 63.44, timbre: 45.8, tempo: 47.76 },
  { text: 'Original tempo', speed: 1, rhythm: 81.76, timbre: 48.05, tempo: 64.8 },
  { text: '2% faster', speed: 1.02, rhythm: 66.32, timbre: 46.4, tempo: 49.41 },
  { text: '5% faster', speed: 1.05, rhythm: 42.39, timbre: 47.0, tempo: 26.3 },
  { text: '10% faster', speed: 1.1, rhythm: 17.7, timbre: 45.9, tempo: 12.497 },
];
const ORIGINAL = 3;
const FASTEST = 6;
const MODELS = ['tempo', 'timbre', 'rhythm'];

const change = (row) => Math.round((row.speed - 1) * 100);
const xOfChange = (percent) => 8 + ((percent + 10) / 20) * 584;
const xOf = (index) => xOfChange(change(TEMPOS[index]));
const yOf = (percent) => 240 - percent * 2.4;
const PURE_GUESSING = 12.5;

export function startDance(stage) {
  const dancers = stage.add(byId('dancers'), (canvas) => new DanceFloor(canvas));
  const slider = byId('tempo');
  const moveMarkers = drawChart(byId('dance-chart'));

  let current = ORIGINAL;
  function show(index) {
    const row = TEMPOS[index];
    current = index;
    slider.value = change(row);
    slider.setAttribute('aria-valuetext', row.text);
    byId('tempo-text').textContent = row.text;
    MODELS.forEach((model) => {
      byId(`score-${model}`).textContent = `${Math.round(row[model])}%`;
    });
    moveMarkers(index);
    dancers?.setTempo(row.speed);
  }

  let hasDragged = false;
  slider.addEventListener('input', () => {
    hasDragged = true;
    const distance = (row) => Math.abs(change(row) - slider.value);
    show(TEMPOS.reduce((best, row, i) => (distance(row) < distance(TEMPOS[best]) ? i : best), 0));
  });
  slider.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    hasDragged = true;
    show(Math.max(0, Math.min(FASTEST, current + step)));
  });
  whenSeen(byId('dance-demo'), () => {
    if (calm()) return;
    [1200, 1800, 2400].forEach((ms, i) => setTimeout(() => !hasDragged && show(ORIGINAL + 1 + i), ms));
  });
  show(calm() ? FASTEST : ORIGINAL);
}

function drawChart(svg) {
  const add = (tag, attributes) => {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
    svg.append(element);
    return element;
  };
  const write = (text, attributes) => {
    add('text', attributes).textContent = text;
  };
  [100, 50].forEach((percent) => {
    add('line', { class: 'grid', x1: 0, y1: yOf(percent), x2: 600, y2: yOf(percent) });
    write(`${percent}%`, { x: 0, y: yOf(percent) + (percent === 100 ? 20 : -6) });
  });
  [-10, -5, 0, 5, 10].forEach((percent) => {
    const anchor = { '-10': 'start', 10: 'end' }[percent] ?? 'middle';
    write(`${percent > 0 ? '+' : ''}${percent}%`.replace('-', '\u2212'), {
      x: percent === -10 ? 0 : percent === 10 ? 600 : xOfChange(percent),
      y: 264,
      'text-anchor': anchor,
    });
  });
  add('line', { class: 'floor', x1: 0, y1: 240, x2: 600, y2: 240 });
  add('line', { class: 'guessing', x1: 0, y1: yOf(PURE_GUESSING), x2: 600, y2: yOf(PURE_GUESSING) });
  MODELS.forEach((model) => {
    const points = TEMPOS.map((row, i) => `${xOf(i)},${yOf(row[model])}`).join(' ');
    add('polyline', { class: model, points });
  });
  const line = add('line', { class: 'here', y1: 0, y2: 240 });
  const circles = MODELS.map((model) => add('circle', { class: model, r: 8 }));

  return (index) => {
    line.setAttribute('x1', xOf(index));
    line.setAttribute('x2', xOf(index));
    circles.forEach((circle, i) => {
      circle.setAttribute('cx', xOf(index));
      circle.setAttribute('cy', yOf(TEMPOS[index][MODELS[i]]));
    });
  };
}
