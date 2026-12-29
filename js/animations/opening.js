// Opening: random dots become the page and its Earth, while the page starts
import { ease } from '../core/maths.js';

const OPENING_NIGHT = '#0B1322';
const WIDE = 1100;

class Opening {
  constructor(canvas, globe) {
    const box = canvas.getBoundingClientRect(),
      earth = globe.canvas.getBoundingClientRect(),
      scale = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas = canvas;
    this.globe = globe;
    this.age = 0;
    this.scale = scale;
    this.w = box.width;
    this.h = box.height;
    canvas.width = this.w * scale;
    canvas.height = this.h * scale;
    this.ctx = canvas.getContext('2d');
    this.corner = [earth.left - box.left, earth.top - box.top];
  }

  get done() {
    return this.age >= this.constructor.SECONDS;
  }
  step(dt) {
    this.age += dt;
  }

  cover() {
    const c = this.ctx;
    c.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    c.globalCompositeOperation = 'source-over';
    c.globalAlpha = 1;
    c.clearRect(0, 0, this.w, this.h);
    c.fillStyle = OPENING_NIGHT;
    c.fillRect(0, 0, this.w, this.h);
  }
}

class NoiseToPage extends Opening {
  static SECONDS = 0.95;
  static FLOW = [0, 0.7];
  static FADE = [0.62, 0.95];
  static EARTH_DOTS = 2600;
  static WORD_DOTS = 2400;
  static COLORS = ['#FFD23F', '#FFFFFF', '#8FB2EE', '#FF6B57'];

  constructor(canvas, globe) {
    super(canvas, globe);
    globe.bornAt = -99;
    globe.updateAngles();
    const share = Math.min(1, this.w / WIDE);
    const land = globe.dots.filter((dot) => globe.project(dot.dir).depth > 0.3);
    const goals = [
      ...this.some(land, NoiseToPage.EARTH_DOTS * share).map(({ dir }) => ({ dir, final: '#8FB2EE' })),
      ...this.some(this.headline(), NoiseToPage.WORD_DOTS * share).map((at) => ({ at, final: '#FFFFFF' })),
    ];
    this.dots = goals.map((goal, i) => ({
      ...goal,
      start: [Math.random() * this.w, Math.random() * this.h],
      late: Math.random() * 0.25,
      bend: (Math.random() - 0.3) * 0.5,
      color: NoiseToPage.COLORS[i % 7 === 0 ? 3 : i % 3],
      trail: i % 3 === 0,
    }));
  }

  some(list, count) {
    if (list.length <= count) return list;
    return Array.from(
      { length: Math.floor(count) },
      (_, i) => list[Math.floor(((i + Math.random()) * list.length) / count)],
    );
  }

  headline() {
    const title = this.canvas.parentElement.querySelector('h1'),
      hidden = document.createElement('canvas');
    if (!title) return [];
    hidden.width = this.w;
    hidden.height = this.h;
    const c = hidden.getContext('2d', { willReadFrequently: true }),
      cover = this.canvas.getBoundingClientRect(),
      style = getComputedStyle(title);
    c.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    c.textBaseline = 'alphabetic';
    const letters = document.createTreeWalker(title, NodeFilter.SHOW_TEXT),
      range = document.createRange();
    while (letters.nextNode()) {
      const node = letters.currentNode;
      for (let i = 0; i < node.length; i += 1) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const box = range.getBoundingClientRect(),
          { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = c.measureText(node.data[i]);
        c.fillText(node.data[i], box.left - cover.left, box.top - cover.top + (box.height - up - down) / 2 + up);
      }
    }
    const { data } = c.getImageData(0, 0, hidden.width, hidden.height),
      points = [],
      gap = 3;
    for (let y = 0; y < hidden.height; y += gap)
      for (let x = 0; x < hidden.width; x += gap) if (data[(y * hidden.width + x) * 4 + 3] > 128) points.push([x, y]);
    return points;
  }

  goalOf(dot) {
    if (dot.at) return dot.at;
    const p = this.globe.project(dot.dir);
    return [this.corner[0] + p.x, this.corner[1] + p.y];
  }

  placeOf({ start, bend }, [gx, gy], share) {
    const dx = gx - start[0],
      dy = gy - start[1],
      aside = bend * Math.sin(Math.PI * share),
      tremble = 7 * (1 - share) ** 2;
    return [
      start[0] + dx * share - dy * aside + (Math.random() - 0.5) * tremble,
      start[1] + dy * share + dx * aside + (Math.random() - 0.5) * tremble,
    ];
  }

  draw() {
    const c = this.ctx,
      [from, to] = NoiseToPage.FLOW,
      looks = new Map();
    this.cover();
    const look = (color) => {
      if (!looks.has(color)) looks.set(color, { dots: new Path2D(), trails: new Path2D() });
      return looks.get(color);
    };
    this.dots.forEach((dot) => {
      const goal = this.goalOf(dot),
        begin = from + dot.late,
        end = to - 0.25 + dot.late,
        share = ease(this.age, begin, end);
      const [x, y] = this.placeOf(dot, goal, share),
        size = 2.6 - 0.7 * share,
        { dots, trails } = look(share > 0.7 ? dot.final : dot.color);
      dots.rect(x - size / 2, y - size / 2, size, size);
      if (!dot.trail || share <= 0 || share >= 1) return;
      const [px, py] = this.placeOf(dot, goal, ease(this.age - 0.05, begin, end));
      trails.moveTo(px, py);
      trails.lineTo(x, y);
    });
    c.lineWidth = 1.2;
    looks.forEach(({ dots, trails }, color) => {
      c.globalAlpha = Math.min(1, this.age * 5);
      c.fillStyle = color;
      c.fill(dots);
      c.globalAlpha = 0.45;
      c.strokeStyle = color;
      c.stroke(trails);
    });
    this.canvas.style.opacity = 1 - ease(this.age, ...NoiseToPage.FADE);
  }
}

export function playOpening(canvas, globe, whenDone) {
  const opening = new NoiseToPage(canvas, globe);
  let last = performance.now(),
    frame = 0;
  const tick = (now) => {
    opening.step(Math.max(0, now - last) / 1000);
    last = now;
    if (opening.done) return whenDone();
    opening.draw();
    frame = requestAnimationFrame(tick);
    return undefined;
  };
  canvas.style.opacity = 1;
  opening.draw();
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
