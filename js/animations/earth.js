// Earth: a globe with agents in many cities that pass tasks to each other
import { calm } from '../core/helpers.js';
import { clamp } from '../core/maths.js';
import { EARTH_BORDERS, EARTH_COAST, landDots, mapLines } from '../data/earth-map.js';
import { between, dotProduct, onEarth } from './ball.js';

const CITIES = [
  [-0.1, 51.5],
  [-3.7, 40.4],
  [12.5, 41.9],
  [29, 41],
  [31.2, 30],
  [3.4, 6.5],
  [36.8, -1.3],
  [18.4, -33.9],
  [-17.4, 14.7],
  [15.3, -4.3],
  [46.7, 24.7],
  [51.4, 35.7],
  [72.9, 19.1],
  [77.2, 28.6],
  [90.4, 23.8],
  [76.9, 43.2],
  [37.6, 55.8],
  [82.9, 55],
  [129.7, 62],
  [116.4, 39.9],
  [114.2, 22.3],
  [139.7, 35.7],
  [100.5, 13.8],
  [103.8, 1.4],
  [121, 14.6],
  [115.9, -32],
  [151.2, -33.9],
  [130.8, -12.5],
  [174.8, -36.8],
  [-157.9, 21.3],
  [-149.9, 61.2],
  [-122.4, 37.8],
  [-99.1, 19.4],
  [-87.6, 41.9],
  [-74, 40.7],
  [-21.9, 64.1],
  [-51.7, 64.2],
  [-74.1, 4.7],
  [-77, -12],
  [-60, -3.1],
  [-46.6, -23.6],
  [-58.4, -34.6],
  [47.5, -18.9],
  [104.3, 52.3],
];
const HOMES = [
  { at: [79.1, 12.9], name: ['Vellore Institute', 'of Technology', 'India, 2021'], isBelow: true },
  { at: [18.1, 59.3], name: ['KTH Royal Institute', 'of Technology', 'Stockholm, 2025'], isBelow: false },
];
const turnTo = (longitude) => (-longitude * Math.PI) / 180;
const EUROPE = turnTo(17);
const INDIA = turnTo(76);
const SWING = { middle: (EUROPE + INDIA) / 2, half: (EUROPE - INDIA) / 2, seconds: 44 };
const STILL_MS = 90;
const REST_SECONDS = 5;
const SOFT_START_SECONDS = 3;
const NAME_DEPTH = 0.36;
const NAME_FADE_SECONDS = 0.25;

export class AgentGlobe {
  static MAX_TASKS = 26;
  static HOPS = 4;
  static REPAIR_SECONDS = 6;
  static WAVE_SECONDS = 2;
  static TILT = -0.62;
  static COLORS = {
    sea: '#12294F',
    rim: '#3E63AB',
    grid: '#2B4A86',
    dot: '#8FB2EE',
    coast: '#D9E6FC',
    border: '#A9C6F5',
    link: '#9FBEF0',
    agent: '#FFFFFF',
    task: '#FFD23F',
    broken: '#FF6B57',
    sign: '#0B1322',
  };

  constructor(canvas) {
    this.canvas = canvas;
    this.clock = 0;
    this.nextTask = 0;
    this.turn = INDIA;
    this.phase = -Math.PI / 2;
    this.restsUntil = 0;
    this.pull = 1;
    this.tilt = AgentGlobe.TILT;
    this.pointer = null;
    this.dragged = 0;
    this.view = AgentGlobe.TILT;
    this.spin = 0;
    this.tasks = [];
    this.waves = [];
    this.dots = landDots().map((dir) => ({ dir, scatter: Math.random() * 0.9 }));
    const agent = (place) => ({ dir: onEarth(...place), down: false, brokenAt: 0, glow: 0 });
    this.coast = mapLines(EARTH_COAST);
    this.borders = mapLines(EARTH_BORDERS);
    this.grid = AgentGlobe.gridLines();
    this.homes = HOMES.map(({ at, ...sign }) => ({ ...agent(at), ...sign, isNear: false, changedAt: -1 }));
    this.agents = [...this.homes, ...CITIES.map((c) => agent(c))];
    this.connect();
    this.updateAngles();
    this.resize();
    for (let i = 0; i < 150; i += 1) this.step(1 / 30);
    this.phase = -Math.PI / 2;
    this.turn = INDIA;
    this.bornAt = calm() ? -99 : this.clock;
  }

  static gridLines() {
    const lines = [];
    for (let lon = -180; lon < 180; lon += 20)
      lines.push(Array.from({ length: 41 }, (_, i) => onEarth(lon, -80 + i * 4)));
    for (let lat = -80; lat <= 80; lat += 20)
      lines.push(Array.from({ length: 91 }, (_, i) => onEarth(-180 + i * 4, lat)));
    return lines;
  }

  connect() {
    this.links = [];
    this.agents.forEach((a, i) => {
      const others = this.agents
        .filter((b) => b !== a)
        .sort((p, q) => dotProduct(q.dir, a.dir) - dotProduct(p.dir, a.dir));
      a.reach = others.slice(3, 16);
      others.slice(0, 3).forEach((b) => {
        if (this.agents.indexOf(b) > i || !others.includes(b)) this.links.push([a, b]);
      });
    });
  }

  resize() {
    const box = this.canvas.getBoundingClientRect(),
      scale = Math.min(window.devicePixelRatio || 1, 2);
    this.w = this.canvas.clientWidth || box.width;
    this.h = this.canvas.clientHeight || box.height;
    this.canvas.width = this.w * scale;
    this.canvas.height = this.h * scale;
    this.ctx = this.canvas.getContext('2d');
    this.ctx.setTransform(scale, 0, 0, scale, 0, 0);
    this.radius = Math.min(this.w, this.h) * 0.43;
    this.agentSize = Math.max(4.5, this.radius * 0.028);
  }

  updateAngles() {
    this.angles = {
      ct: Math.cos(this.turn),
      st: Math.sin(this.turn),
      cl: Math.cos(this.tilt),
      sl: Math.sin(this.tilt),
    };
  }

  project([x, y, z], height = 1) {
    const { ct, st, cl, sl } = this.angles;
    const x1 = x * ct + z * st,
      z1 = z * ct - x * st;
    const y2 = y * cl - z1 * sl,
      depth = z1 * cl + y * sl;
    const zoom = (3 / (3 - depth * height)) * this.radius * height;
    return { x: this.w / 2 + x1 * zoom, y: this.h / 2 + y2 * zoom, depth };
  }

  fade(depth) {
    return clamp((depth - 0.24) / 0.42);
  }

  break(agent) {
    if (!agent || agent.down) return;
    agent.down = true;
    agent.brokenAt = this.clock;
    this.waves.push({ dir: agent.dir, age: 0, color: AgentGlobe.COLORS.broken });
    this.tasks.forEach((t) => {
      if (t.to !== agent) return;
      t.start = between(t.start, agent.dir, t.t);
      t.to = this.pickNext(agent);
      t.t = 0;
    });
    this.tasks = this.tasks.filter((t) => t.to);
  }

  agentAt(x, y) {
    let best = null,
      bestDistance = Math.max(26, this.agentSize * 2.4);
    this.agents.forEach((a) => {
      const p = this.project(a.dir),
        distance = Math.hypot(p.x - x, p.y - y);
      if (p.depth > 0 && distance < bestDistance) {
        best = a;
        bestDistance = distance;
      }
    });
    return best;
  }

  breakAt(x, y) {
    if (this.dragged < 6) this.break(this.agentAt(x, y));
  }

  hold(x, y) {
    this.held = true;
    this.dragged = 0;
    this.last = [x, y];
    this.spin = 0;
  }
  drag(x, y) {
    if (!this.held) return;
    const dx = x - this.last[0],
      dy = y - this.last[1];
    this.turn += dx / this.radius;
    this.view = Math.max(-1.35, Math.min(1.1, this.view - dy / this.radius));
    this.spin = this.spin * 0.6 + (dx / this.radius) * 60 * 0.4;
    this.dragged += Math.hypot(dx, dy);
    this.last = [x, y];
    this.draggedAt = performance.now();
  }
  release() {
    if (!this.held) return;
    this.held = false;
    if (performance.now() - this.draggedAt > STILL_MS) this.spin = 0;
    this.restsUntil = this.clock + REST_SECONDS;
    this.pull = 0;
  }

  swing(dt) {
    if (this.clock < this.restsUntil) return;
    const { middle, half, seconds } = SWING;
    if (!this.pull) this.phase = Math.asin(Math.max(-1, Math.min(1, (this.turn - middle) / half)));
    this.pull = Math.min(1, this.pull + dt / SOFT_START_SECONDS);
    const isHovered = this.pointer && this.agentAt(...this.pointer);
    this.phase += ((dt * 2 * Math.PI) / seconds) * (isHovered ? 0.15 : 1);
    const away = middle + half * Math.sin(this.phase) - this.turn;
    const share = Math.min(1, dt * 2 * this.pull);
    this.turn += Math.atan2(Math.sin(away), Math.cos(away)) * share;
    this.view += (AgentGlobe.TILT - this.view) * share;
  }

  step(dt) {
    this.updateAngles();
    this.clock += dt;
    if (!this.held) {
      this.swing(dt);
      this.turn += this.spin * dt;
      this.spin *= Math.exp(-dt * 1.6);
    }
    this.tilt += (this.view - this.tilt) * Math.min(1, dt * 14);

    if (this.clock > this.nextTask) {
      this.addTask();
      this.nextTask = this.clock + 0.16;
    }
    this.tasks = this.tasks.filter((t) => this.moveTask(t, dt));
    this.waves = this.waves.filter((w) => {
      w.age += dt;
      return w.age < AgentGlobe.WAVE_SECONDS;
    });
    this.agents.forEach((a) => {
      a.glow = Math.max(0, a.glow - dt * 1.4);
      if (a.down && this.clock - a.brokenAt > AgentGlobe.REPAIR_SECONDS) {
        a.down = false;
        a.glow = 1;
        this.waves.push({ dir: a.dir, age: 0.9, color: AgentGlobe.COLORS.task });
      }
    });
  }

  pickNext(agent) {
    const free = agent.reach.filter((a) => !a.down);
    return free[Math.floor(Math.random() * free.length)] || null;
  }

  addTask() {
    const free = this.agents.filter((a) => !a.down);
    if (!free.length || this.tasks.length >= AgentGlobe.MAX_TASKS) return;
    const from = free[Math.floor(Math.random() * free.length)],
      to = this.pickNext(from);
    if (to) this.tasks.push({ start: from.dir, to, t: 0, hops: 0 });
  }

  moveTask(t, dt) {
    t.t += dt / 1.3;
    if (t.t < 1) return true;
    t.to.glow = 1;
    t.hops += 1;
    if (t.hops >= AgentGlobe.HOPS) return false;
    t.start = t.to.dir;
    t.to = this.pickNext(t.to);
    t.t = 0;
    return !!t.to;
  }

  draw() {
    this.updateAngles();
    this.ctx.clearRect(0, 0, this.w, this.h);
    this.drawBall();
    this.drawLinks();
    this.drawJourney();
    this.tasks.forEach((t) => this.drawTask(t));
    const hovered = this.pointer && this.agentAt(...this.pointer);
    this.agents
      .map((a) => [a, this.project(a.dir)])
      .sort((p, q) => p[1].depth - q[1].depth)
      .forEach(([a, p]) => p.depth > 0.2 && this.drawAgent(a, p, a === hovered));
    this.homes.forEach((home) => this.drawName(home));
    this.ctx.globalAlpha = 1;
  }

  drawBall() {
    this.drawSea();
    this.drawLines(this.grid, AgentGlobe.COLORS.grid, 1, 0.5);
    this.drawSurface();
    this.drawLines(this.borders, AgentGlobe.COLORS.sea, 3.5, 0.9);
    this.drawLines(this.borders, AgentGlobe.COLORS.border, 1.1, 0.95);
    this.drawLines(this.coast, AgentGlobe.COLORS.coast, this.radius > 200 ? 1.4 : 1, 0.95);
  }

  drawSea() {
    const c = this.ctx;
    c.globalAlpha = 1;
    c.fillStyle = AgentGlobe.COLORS.sea;
    c.strokeStyle = AgentGlobe.COLORS.rim;
    c.lineWidth = 2;
    c.beginPath();
    c.arc(this.w / 2, this.h / 2, this.radius * 1.061, 0, 2 * Math.PI);
    c.fill();
    c.stroke();
  }

  drawJourney() {
    const c = this.ctx,
      [from, to] = this.homes;
    c.strokeStyle = AgentGlobe.COLORS.task;
    c.lineWidth = 2.5;
    c.lineCap = 'round';
    for (let i = 0; i < 26; i += 1) {
      const at = (k) => this.project(between(from.dir, to.dir, k), 1 + 0.16 * Math.sin(Math.PI * k));
      const p = at(i / 26),
        q = at((i + 0.55) / 26);
      c.globalAlpha = this.fade(p.depth);
      c.beginPath();
      c.moveTo(p.x, p.y);
      c.lineTo(q.x, q.y);
      c.stroke();
    }
  }

  nameStrength(home, depth) {
    const isNear = depth > NAME_DEPTH;
    if (isNear !== home.isNear) Object.assign(home, { isNear, changedAt: calm() ? -1 : this.clock });
    const share = clamp((this.clock - home.changedAt) / NAME_FADE_SECONDS);
    return isNear ? share : 1 - share;
  }

  drawName(home) {
    const c = this.ctx,
      p = this.project(home.dir),
      size = Math.max(13, this.radius * 0.062),
      font = (line) => `${line === 2 ? 500 : 700} ${size}px 'Familjen Grotesk', 'Helvetica Neue', Arial, sans-serif`;
    c.globalAlpha = this.nameStrength(home, p.depth);
    if (!c.globalAlpha) return;
    const widths = home.name.map((text, line) => {
      c.font = font(line);
      return c.measureText(text).width;
    });
    const width = Math.max(...widths) + size * 1.2,
      height = size * 4.2,
      gap = size * 1.1;
    const within = (value, end) => Math.max(2, Math.min(end - 2, value));
    const left = within(p.x - width / 2, this.w - width),
      top = within(home.isBelow ? p.y + gap : p.y - gap - height, this.h - height),
      edge = home.isBelow ? top : top + height - 3;
    c.fillStyle = AgentGlobe.COLORS.task;
    c.fillRect(p.x - 1, Math.min(p.y, edge), 2, Math.abs(edge - p.y));
    c.fillStyle = AgentGlobe.COLORS.sign;
    c.fillRect(left, top, width, height);
    c.fillStyle = AgentGlobe.COLORS.task;
    c.fillRect(left, edge, width, 3);
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    home.name.forEach((text, line) => {
      c.font = font(line);
      c.fillStyle = line === 2 ? AgentGlobe.COLORS.agent : AgentGlobe.COLORS.task;
      c.fillText(text, left + size * 0.6, top + size * (0.92 + line * 1.18));
    });
  }

  drawLines(lines, color, width, strength) {
    const c = this.ctx;
    c.globalAlpha = strength * this.gathered() ** 4;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineJoin = 'round';
    c.beginPath();
    lines.forEach((line) => {
      let drawing = false;
      line.forEach((dir) => {
        const p = this.project(dir);
        if (p.depth < 0.335) {
          drawing = false;
          return;
        }
        if (drawing) c.lineTo(p.x, p.y);
        else c.moveTo(p.x, p.y);
        drawing = true;
      });
    });
    c.stroke();
  }

  gathered() {
    return 1 - (1 - clamp((this.clock - this.bornAt) / 2)) ** 3;
  }

  drawSurface() {
    const c = this.ctx,
      gathered = this.gathered(),
      base = this.radius * 0.0082,
      looks = new Map();
    this.waves.forEach((w) => {
      w.inner = Math.cos(Math.max(0, w.age * 1.3 - 0.4));
      w.outer = Math.cos(Math.min(Math.PI, w.age * 1.3 + 0.4));
    });
    this.dots.forEach(({ dir, scatter }) => {
      const depth = this.project(dir).depth;
      if (depth < 0.3) return;
      let lift = 0,
        color = AgentGlobe.COLORS.dot;
      this.waves.forEach((w) => {
        const near = dotProduct(dir, w.dir);
        if (near > w.inner || near < w.outer) return;
        const distance = Math.acos(Math.max(-1, Math.min(1, near)));
        const push = Math.exp(-(((distance - w.age * 1.3) / 0.17) ** 2)) * (1 - w.age / AgentGlobe.WAVE_SECONDS);
        if (push > lift) {
          lift = push;
          if (push > 0.3) color = w.color;
        }
      });
      const p = this.project(dir, 1 + lift * 0.06 + (1 - gathered) * scatter);
      const alpha = Math.round((0.35 + this.fade(depth) * 0.6) * 8) / 8,
        size = Math.max(1.2, base * (0.75 + 0.25 * alpha + lift * 0.8));
      const look = color + alpha;
      if (!looks.has(look)) looks.set(look, { color, alpha, path: new Path2D() });
      looks.get(look).path.rect(p.x - size / 2, p.y - size / 2, size, size);
    });
    looks.forEach(({ color, alpha, path }) => {
      c.globalAlpha = alpha;
      c.fillStyle = color;
      c.fill(path);
    });
  }

  drawLinks() {
    const c = this.ctx;
    c.lineWidth = 1;
    this.links.forEach(([a, b]) => {
      const cut = a.down || b.down,
        middle = this.project(between(a.dir, b.dir, 0.5));
      if (!this.fade(middle.depth)) return;
      c.globalAlpha = this.fade(middle.depth) * (cut ? 0.6 : 0.3);
      c.strokeStyle = cut ? AgentGlobe.COLORS.broken : AgentGlobe.COLORS.link;
      c.setLineDash(cut ? [3, 5] : []);
      c.beginPath();
      for (let k = 0; k <= 6; k += 1) {
        const p = this.project(between(a.dir, b.dir, k / 6));
        c.lineTo(p.x, p.y);
      }
      c.stroke();
    });
    c.setLineDash([]);
  }

  drawTask({ start, to, t }) {
    const c = this.ctx,
      pieces = 12,
      tail = 0.5;
    const at = (k) => this.project(between(start, to.dir, k), 1 + 0.15 * Math.sin(Math.PI * k));
    c.strokeStyle = c.fillStyle = AgentGlobe.COLORS.task;
    c.lineCap = 'round';
    let last = at(Math.max(0, t - tail));
    for (let i = 1; i <= pieces; i += 1) {
      const next = at(Math.max(0, t - tail + (tail * i) / pieces));
      c.globalAlpha = this.fade(next.depth) * (i / pieces);
      c.lineWidth = 0.6 + (2 * i) / pieces;
      c.beginPath();
      c.moveTo(last.x, last.y);
      c.lineTo(next.x, next.y);
      c.stroke();
      last = next;
    }
    c.globalAlpha = this.fade(last.depth);
    c.beginPath();
    c.arc(last.x, last.y, this.agentSize * 0.42, 0, 2 * Math.PI);
    c.fill();
  }

  drawAgent(a, p, hovered) {
    const c = this.ctx,
      { agent, task, broken } = AgentGlobe.COLORS;
    const alpha = this.fade(p.depth),
      size = this.agentSize * (0.6 + 0.4 * alpha) * (hovered ? 1.35 : 1);
    const circle = (radius, part = 1) => {
      c.beginPath();
      c.arc(p.x, p.y, radius, -Math.PI / 2, -Math.PI / 2 + part * 2 * Math.PI);
    };
    c.globalAlpha = alpha;
    c.lineWidth = 2;
    if (a.down) {
      const d = size * 0.6;
      c.strokeStyle = broken;
      c.beginPath();
      c.moveTo(p.x - d, p.y - d);
      c.lineTo(p.x + d, p.y + d);
      c.moveTo(p.x + d, p.y - d);
      c.lineTo(p.x - d, p.y + d);
      c.stroke();
      circle(size * 1.7, (this.clock - a.brokenAt) / AgentGlobe.REPAIR_SECONDS);
      c.stroke();
      return;
    }
    c.fillStyle = a.glow > 0.25 ? task : agent;
    circle(size);
    c.fill();
    if (hovered) {
      c.strokeStyle = agent;
      circle(size * 1.8);
      c.stroke();
    }
    if (a.glow) {
      c.globalAlpha = alpha * a.glow;
      c.strokeStyle = task;
      circle(size * (1 + (1 - a.glow) * 2.2));
      c.stroke();
    }
  }
}
