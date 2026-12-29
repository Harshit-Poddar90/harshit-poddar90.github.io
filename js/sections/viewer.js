// Viewer: turn, zoom and stop a 3D scene with mouse, fingers or buttons
import { calm } from '../core/helpers.js';

const STEP = 0.72;

export function startViewer(box, canvas, scene) {
  const { eyes } = scene;
  const find = (name) => box.querySelector(`[data-do="${name}"]`);
  const redraw = () => {
    if (!calm()) return;
    eyes.jump();
    scene.draw();
  };
  const changed = () => {
    box.classList.toggle('is-held', eyes.isHeld);
    redraw();
  };

  const fingers = new Map();
  let isActive = false;

  const share = ({ clientX, clientY }) => {
    const { left, top, width, height } = canvas.getBoundingClientRect();
    return [((clientX - left) / width) * 2 - 1, 1 - ((clientY - top) / height) * 2];
  };
  const under = (event) => {
    const [x, y] = share(event);
    const found = scene.model?.hit(x, y, scene);
    if (found && Math.hypot(...found) < 40) return found;
    const metres = eyes.now ? eyes.now.far / eyes.now.focus : 17 / scene.focus;
    const [right, up] = [(x * canvas.width * metres) / 2, (y * canvas.height * metres) / 2];
    return scene.target.map((value, i) => value + scene.right[i] * right + scene.up[i] * up);
  };
  const spread = () => {
    const [a, b] = [...fingers.values()];
    return { size: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  };

  canvas.addEventListener('pointerdown', (event) => {
    canvas.setPointerCapture(event.pointerId);
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    isActive = true;
  });
  canvas.addEventListener('pointermove', (event) => {
    const before = fingers.get(event.pointerId);
    if (!before) return;
    const place = { x: event.clientX, y: event.clientY };
    const [right, down] = [place.x - before.x, place.y - before.y];
    if (fingers.size === 2) {
      const old = spread();
      fingers.set(event.pointerId, place);
      const { size, x, y } = spread();
      eyes.zoomBy(old.size / Math.max(size, 1), under({ clientX: x, clientY: y }));
      slide(x - old.x, y - old.y);
    } else {
      fingers.set(event.pointerId, place);
      if (event.shiftKey || event.buttons === 4 || event.buttons === 2) slide(right, down);
      else eyes.turnBy(right * 0.0065, down * 0.005);
    }
    changed();
  });
  const slide = (right, down) => {
    const metres = (scene.eyes.goal?.far ?? 17) / scene.focus;
    const sharp = canvas.width / canvas.clientWidth;
    eyes.slideBy(-right * sharp * metres, down * sharp * metres);
  };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((name) =>
    canvas.addEventListener(name, ({ pointerId }) => fingers.delete(pointerId)),
  );
  box.addEventListener('pointerdown', () => box.classList.add('is-used'));
  canvas.addEventListener('contextmenu', (event) => event.preventDefault());
  box.addEventListener('pointerleave', ({ pointerType }) => {
    if (pointerType === 'mouse') isActive = false;
  });

  canvas.addEventListener(
    'wheel',
    (event) => {
      if (!isActive && !event.ctrlKey) return;
      const factor = Math.exp(Math.max(-60, Math.min(60, event.deltaY)) * (event.ctrlKey ? 0.012 : 0.0035));
      const didZoom = eyes.zoomBy(factor, factor < 1 ? under(event) : null);
      if (didZoom) event.preventDefault();
      changed();
    },
    { passive: false },
  );
  canvas.addEventListener('dblclick', (event) => {
    const place = under(event);
    eyes.zoomBy(0.45);
    eyes.moveTo(place);
    changed();
  });

  find('closer').addEventListener('click', () => {
    eyes.zoomBy(STEP, scene.detail);
    changed();
  });
  find('further').addEventListener('click', () => {
    eyes.zoomBy(1 / STEP);
    changed();
  });
  find('reset').addEventListener('click', () => {
    eyes.release();
    changed();
  });
  const play = find('play');
  play.addEventListener('click', () => {
    if (calm()) return scene.hold(scene.story < scene.plan.rest ? scene.plan.rest + 1 : scene.best);
    if (scene.playing) scene.pause();
    else if (scene.story >= scene.plan.end) scene.play();
    else scene.playing = true;
    return showTime(scene.story);
  });

  const slider = find('time');
  const { begin, end } = scene.plan;
  slider.min = begin;
  slider.max = end;
  slider.step = 0.01;
  slider.addEventListener('input', () => scene.hold(fromSlider(Number(slider.value), scene.plan)));
  const showTime = (story) => {
    slider.value = toSlider(story, scene.plan);
    slider.style.setProperty('--done', `${((slider.value - begin) / (end - begin)) * 100}%`);
    box.classList.toggle('is-playing', scene.playing);
  };
  showTime(scene.story);
  return showTime;
}

const PARTS = [
  [0, 0],
  [0.18, 'start'],
  [0.78, 'caught'],
  [1, 'end'],
];
const momentOf = (name, { begin, land, end }) => ({ 0: begin, start: 0, caught: land + 0.35, end })[name];

function stretch(value, from, to) {
  const next = from.findIndex((mark) => value <= mark);
  const i = next < 0 ? from.length - 1 : Math.max(1, next);
  const share = (value - from[i - 1]) / (from[i] - from[i - 1]);
  return to[i - 1] + share * (to[i] - to[i - 1]);
}
function marks(plan) {
  const { begin, end } = plan;
  return [PARTS.map(([part]) => begin + part * (end - begin)), PARTS.map(([, name]) => momentOf(name, plan))];
}
const fromSlider = (value, plan) => stretch(value, ...marks(plan));
const toSlider = (story, plan) => stretch(story, ...marks(plan).reverse());
