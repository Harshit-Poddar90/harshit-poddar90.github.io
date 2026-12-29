// Pointer: the visitor's own cursor, a point of light with a tail like a comet
import { calm } from '../core/helpers.js';

const NORMAL_CURSOR = 'input:not([type=range]), textarea, select, iframe';
const CLICKABLE = 'a, button, summary, label, [role=button]';
const DRAGGABLE = 'input[type=range], canvas.earth, .viewer canvas, .story-picture';
const TAIL = 18;
const RING = 40;
const LARGEST = { width: 460, height: 160 };
const LOOKS = {
  dark: { light: [255, 210, 63], edge: [10, 18, 36] },
  bright: { light: [27, 69, 215], edge: [255, 255, 255] },
  yellow: { light: [14, 26, 46], edge: [255, 255, 255] },
};
const RIPPLE = 0.45;

export function startPointer() {
  if (calm() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const canvas = Object.assign(document.createElement('canvas'), { className: 'pointer' });
  canvas.ariaHidden = 'true';
  document.body.append(canvas);
  const pen = canvas.getContext('2d');
  const mouse = { x: 0, y: 0 };
  const tail = Array.from({ length: TAIL }, () => ({ x: 0, y: 0 }));
  const ring = { x: 0, y: 0, width: RING, height: RING, round: RING / 2 };
  const colour = { light: [...LOOKS.dark.light], edge: [...LOOKS.dark.edge] };
  let look = LOOKS.dark;
  let target = null;
  let state = { isAway: true, isDrag: false, isPressed: false };
  let ripples = [];
  let frame = 0;
  let before = 0;

  const resize = () => {
    const sharpness = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = window.innerWidth * sharpness;
    canvas.height = window.innerHeight * sharpness;
    pen.setTransform(sharpness, 0, 0, sharpness, 0, 0);
  };

  function move(seconds) {
    const near = (speed) => 1 - Math.exp(-speed * seconds);
    let isMoving = false;
    const go = (thing, key, goal, share) => {
      const rest = goal - thing[key];
      if (Math.abs(rest) > 0.15) isMoving = true;
      thing[key] += rest * share;
    };
    tail.forEach((point, i) => {
      const goal = i ? tail[i - 1] : mouse;
      const share = near(i ? 52 : 90);
      go(point, 'x', goal.x, share);
      go(point, 'y', goal.y, share);
    });
    const size = RING * (state.isPressed ? 0.72 : 1);
    let goal = { ...mouse, width: size, height: size, round: size / 2 };
    if (target?.isConnected) {
      const { left, top, width, height } = target.getBoundingClientRect();
      const more = state.isPressed ? 2 : 10;
      goal = {
        x: left + width / 2,
        y: top + height / 2,
        width: width + more,
        height: height + more,
        round: 9,
      };
    }
    Object.keys(goal).forEach((key) => go(ring, key, goal[key], near(17)));
    ['light', 'edge'].forEach((part) => [0, 1, 2].forEach((i) => go(colour[part], i, look[part][i], near(14))));
    ripples = ripples.filter((ripple) => (ripple.age += seconds) < RIPPLE);
    return isMoving || ripples.length > 0;
  }

  function draw() {
    const paint = (part, alpha) => `rgba(${colour[part].map(Math.round)}, ${alpha})`;
    pen.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (state.isAway) return;
    pen.lineCap = 'round';
    pen.lineJoin = 'round';
    drawTail(paint);
    const { x, y, round } = ring;
    const [width, height] = [Math.max(0, ring.width), Math.max(0, ring.height)];
    pen.beginPath();
    pen.roundRect(x - width / 2, y - height / 2, width, height, Math.min(round, width / 2, height / 2));
    pen.shadowColor = paint('light', 0.8);
    pen.shadowBlur = target ? 14 : 5;
    pen.strokeStyle = paint('light', 0.95);
    pen.lineWidth = target ? 2.4 : 1.6;
    pen.stroke();
    pen.shadowBlur = 0;
    if (state.isDrag) {
      pen.lineWidth = 2.6;
      [-1, 1].forEach((side) => {
        pen.beginPath();
        pen.moveTo(mouse.x + side * 26, mouse.y - 6);
        pen.lineTo(mouse.x + side * 32, mouse.y);
        pen.lineTo(mouse.x + side * 26, mouse.y + 6);
        pen.stroke();
      });
    }
    ripples.forEach(({ x: left, y: top, age }) => {
      const share = age / RIPPLE;
      pen.strokeStyle = paint('light', 0.8 * (1 - share));
      pen.lineWidth = 3 * (1 - share);
      pen.beginPath();
      pen.arc(left, top, 10 + 46 * (1 - (1 - share) ** 3), 0, Math.PI * 2);
      pen.stroke();
    });
    const radius = state.isPressed || target ? 4 : 6.5;
    pen.beginPath();
    pen.arc(mouse.x, mouse.y, radius, 0, Math.PI * 2);
    pen.strokeStyle = paint('edge', 0.95);
    pen.lineWidth = 3;
    pen.stroke();
    pen.shadowColor = paint('light', 0.9);
    pen.shadowBlur = 16;
    pen.fillStyle = paint('light', 1);
    pen.fill();
    pen.shadowBlur = 0;
  }

  function drawTail(paint) {
    const end = tail.at(-1);
    if (Math.hypot(end.x - mouse.x, end.y - mouse.y) < 4) return;
    const sides = tail.map((point, i) => {
      const next = tail[i + 1] ?? point;
      const last = tail[i - 1] ?? mouse;
      const way = Math.hypot(last.x - next.x, last.y - next.y) || 1;
      const half = 6 * (1 - i / (TAIL - 1)) ** 1.3;
      return { x: (-(last.y - next.y) / way) * half, y: ((last.x - next.x) / way) * half };
    });
    const fade = pen.createLinearGradient(mouse.x, mouse.y, end.x, end.y);
    fade.addColorStop(0, paint('light', 0.85));
    fade.addColorStop(0.5, paint('light', 0.32));
    fade.addColorStop(1, paint('light', 0));
    pen.fillStyle = fade;
    pen.beginPath();
    tail.forEach((point, i) => pen.lineTo(point.x + sides[i].x, point.y + sides[i].y));
    [...tail].reverse().forEach((point, i) => {
      const side = sides[TAIL - 1 - i];
      pen.lineTo(point.x - side.x, point.y - side.y);
    });
    pen.fill();
  }

  const run = (now) => {
    const isMoving = move(Math.max(0, Math.min(0.05, (now - before) / 1000)));
    before = now;
    draw();
    frame = isMoving ? requestAnimationFrame(run) : 0;
  };
  const wake = () => {
    if (frame) return;
    before = performance.now();
    frame = requestAnimationFrame(run);
  };

  const lookAt = (element) => {
    const button = element?.closest?.(CLICKABLE);
    const size = button?.getBoundingClientRect();
    target = button && size.width < LARGEST.width && size.height < LARGEST.height ? button : null;
    state.isAway = Boolean(element?.closest?.(NORMAL_CURSOR));
    state.isDrag = Boolean(element?.closest?.(DRAGGABLE));
    look = LOOKS[toneBehind(button?.parentElement ?? element)];
    wake();
  };

  const isUsed = () => document.documentElement.classList.contains('own-pointer');
  window.addEventListener(
    'pointermove',
    ({ clientX: x, clientY: y, target: element, pointerType }) => {
      if (pointerType !== 'mouse') return;
      if (!isUsed()) [ring, ...tail].forEach((part) => Object.assign(part, { x, y }));
      Object.assign(mouse, { x, y });
      document.documentElement.classList.add('own-pointer');
      lookAt(element);
    },
    { passive: true },
  );
  window.addEventListener('scroll', () => isUsed() && lookAt(document.elementFromPoint(mouse.x, mouse.y)), {
    passive: true,
  });
  window.addEventListener('pointerdown', ({ clientX: x, clientY: y, pointerType }) => {
    if (pointerType !== 'mouse') return;
    state.isPressed = true;
    ripples.push({ x, y, age: 0 });
    wake();
  });
  window.addEventListener('pointerup', () => {
    state.isPressed = false;
    wake();
  });
  document.documentElement.addEventListener('pointerleave', () => {
    state.isAway = true;
    wake();
  });
  window.addEventListener('resize', resize);
  resize();
}

function toneBehind(element) {
  for (let part = element; part; part = part.parentElement) {
    if (part.matches('canvas, img, .scan')) return 'dark';
    const [red, green, blue, alpha = 1] = getComputedStyle(part)
      .backgroundColor.match(/[\d.]+/g)
      .map(Number);
    if (alpha < 0.5) continue;
    if (red * 0.3 + green * 0.59 + blue * 0.11 < 130) return 'dark';
    return red > 200 && blue < 120 ? 'yellow' : 'bright';
  }
  return 'bright';
}
