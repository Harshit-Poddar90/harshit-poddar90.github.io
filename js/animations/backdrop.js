// Backdrop: a quiet network of agents behind the whole page
const SPACE = 60000;
const MOST = 30;
const REACH = 165;
const REACH_MOUSE = 190;
const SPEED = 3;
const PARALLAX = 0.06;
const TASK_EVERY = 7;
const HOP = 1.1;
const HOPS = 5;
export const READING_WIDTH = 1240;
const EDGE = 90;
const COLOURS = {
  dark: { line: '190,212,246', message: '255,210,63' },
  light: { line: '27,69,215', message: '27,69,215' },
};

export class Backdrop {
  constructor(canvas) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    this.dots = [];
    this.tasks = [];
    this.mouse = null;
    this.untilTask = 1;
    this.sections = [...document.querySelectorAll('.hero, .section')];
    this.readColours();
    this.resize();
  }

  readColours() {
    const isDarkPage = document.documentElement.dataset.theme === 'dark';
    this.tones = this.sections.map((section) => {
      const colour = getComputedStyle(section).backgroundColor;
      const [red, green, blue] = colour.match(/[\d.]+/g).map(Number);
      const isClear = colour.endsWith(', 0)');
      const brightness = red * 0.3 + green * 0.59 + blue * 0.11;
      return (isClear ? isDarkPage : brightness < 130) ? COLOURS.dark : COLOURS.light;
    });
  }

  resize() {
    const { clientWidth: width, clientHeight: height } = this.canvas;
    Object.assign(this.canvas, { width, height });
    const count = width > READING_WIDTH ? Math.min(MOST, Math.round((width * height) / SPACE)) : 0;
    while (this.dots.length < count) {
      const turn = Math.random() * Math.PI * 2;
      this.dots.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(turn) * SPEED,
        vy: Math.sin(turn) * SPEED,
        size: 1.4 + Math.random() * 1.4,
        depth: 0.4 + Math.random() * 0.6,
        glow: 0,
      });
    }
    this.dots.length = count;
    this.tasks = [];
  }

  call(x, y) {
    const near = this.dots
      .map((dot) => ({ dot, distance: Math.hypot(dot.x - x, dot.y - y) }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);
    near.forEach(({ dot }) => this.tasks.push({ from: { x, y }, to: dot, share: 0, hops: 3, seen: new Set([dot]) }));
  }

  step(seconds) {
    const { width, height } = this.canvas;
    const scrolled = window.scrollY - (this.scrollY ?? window.scrollY);
    this.scrollY = window.scrollY;
    const wrap = (value, end) => ((value % end) + end) % end;
    this.dots.forEach((dot) => {
      dot.x = wrap(dot.x + dot.vx * seconds, width);
      dot.y = wrap(dot.y + dot.vy * seconds - scrolled * PARALLAX * dot.depth, height);
      dot.glow = Math.max(0, dot.glow - seconds * 1.4);
    });
    this.tasks = this.tasks.filter((task) => {
      task.share += seconds / HOP;
      if (task.share < 1) return true;
      task.to.glow = 1;
      const next = this.neighbours(task.to).find((dot) => !task.seen.has(dot));
      if (!next || task.hops <= 1) return false;
      task.seen.add(next);
      Object.assign(task, { from: task.to, to: next, share: 0, hops: task.hops - 1 });
      return true;
    });
    this.untilTask -= seconds;
    if (this.untilTask > 0 || !this.dots.length) return;
    this.untilTask = TASK_EVERY;
    const from = this.dots[Math.floor(Math.random() * this.dots.length)];
    const [to] = this.neighbours(from);
    if (to) this.tasks.push({ from, to, share: 0, hops: HOPS, seen: new Set([from, to]) });
  }

  neighbours(dot) {
    return this.dots.filter((other) => other !== dot && Math.hypot(other.x - dot.x, other.y - dot.y) < REACH);
  }

  draw() {
    const { pen, canvas, dots } = this;
    const { width, height } = canvas;
    pen.clearRect(0, 0, width, height);
    const tones = this.sections
      .map((section, i) => ({ box: section.getBoundingClientRect(), tone: this.tones[i] }))
      .filter(({ box }) => box.bottom > 0 && box.top < height);
    const toneAt = (y) => tones.find(({ box }) => y >= box.top && y < box.bottom)?.tone ?? COLOURS.dark;
    const strengthAt = (x) => Math.max(0, Math.min(1, (Math.abs(x - width / 2) - READING_WIDTH / 2) / EDGE));
    const join = (one, other, distance, reach, strength) => {
      const alpha = (1 - distance / reach) * strength * Math.min(strengthAt(one.x), strengthAt(other.x));
      if (alpha < 0.02) return;
      pen.strokeStyle = `rgba(${toneAt((one.y + other.y) / 2).line},${alpha})`;
      pen.beginPath();
      pen.moveTo(one.x, one.y);
      pen.lineTo(other.x, other.y);
      pen.stroke();
    };
    pen.lineWidth = 1;
    dots.forEach((dot, i) => {
      for (let k = i + 1; k < dots.length; k += 1) {
        const across = dot.x - dots[k].x;
        const down = dot.y - dots[k].y;
        const square = across * across + down * down;
        if (square < REACH * REACH) join(dot, dots[k], Math.sqrt(square), REACH, 0.17);
      }
      if (this.mouse) {
        const distance = Math.hypot(dot.x - this.mouse.x, dot.y - this.mouse.y);
        if (distance < REACH_MOUSE) join(dot, this.mouse, distance, REACH_MOUSE, 0.28);
      }
      const tone = toneAt(dot.y);
      circle(pen, `rgba(${tone.line},${0.26 * strengthAt(dot.x)})`, dot.x, dot.y, dot.size);
      if (dot.glow)
        circle(
          pen,
          `rgba(${tone.message},${dot.glow * 0.4 * strengthAt(dot.x)})`,
          dot.x,
          dot.y,
          dot.size + 2 * dot.glow,
        );
    });
    this.tasks.forEach(({ from, to, share }) => {
      if (Math.hypot(from.x - to.x, from.y - to.y) > REACH * 2) return;
      const x = from.x + (to.x - from.x) * share;
      const y = from.y + (to.y - from.y) * share;
      circle(pen, `rgba(${toneAt(y).message},${0.45 * strengthAt(x)})`, x, y, 2.8);
    });
  }
}

function circle(pen, colour, x, y, radius) {
  pen.fillStyle = colour;
  pen.beginPath();
  pen.arc(x, y, radius, 0, Math.PI * 2);
  pen.fill();
}
