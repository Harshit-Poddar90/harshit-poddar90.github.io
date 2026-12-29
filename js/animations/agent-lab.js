// Inside an agent: one question on its way through five steps
import { clamp, ease, mix } from '../core/maths.js';

const part = (t, from, to) => clamp((t - from) / (to - from));
const pop = (t) => {
  const x = clamp(t, 0, 1) - 1;
  return Math.max(0, 1 + x * x * (2.7 * x + 1.7));
};

const SPACING = 3;
function route(corners, radius = 14) {
  const toward = (p, q) => mix(p, q, Math.min(radius / (Math.hypot(q[0] - p[0], q[1] - p[1]) || 1), 0.5));
  const line = corners.flatMap((corner, i) => {
    if (i === 0 || i === corners.length - 1) return [corner];
    const a = toward(corner, corners[i - 1]),
      b = toward(corner, corners[i + 1]);
    return Array.from({ length: 9 }, (_, k) => mix(mix(a, corner, k / 8), mix(corner, b, k / 8), k / 8));
  });
  const points = [line[0]];
  let next = SPACING;
  line.slice(1).forEach((q, i) => {
    const p = line[i],
      length = Math.hypot(q[0] - p[0], q[1] - p[1]);
    for (; next <= length; next += SPACING) points.push(mix(p, q, next / length));
    next -= length;
  });
  return [...points, line.at(-1)];
}
const along = (points, t) => points[Math.round(clamp(t, 0, 1) * (points.length - 1))];

const SHAPES = ['round', 'square', 'corner'];
const TOOLS = ['search', 'code', 'data'];

const TEST = [
  { draft: true, lookUp: true },
  { lookUp: true },
  {},
  { draft: true, lookUp: true },
  { lookUp: true },
  {},
  { hard: true },
  { lookUp: true },
  { draft: true },
  {},
];

export class AgentLab {
  static COLOR = {
    ink: '#0E1A2E',
    panel: '#16305E',
    line: '#33528F',
    white: '#FFFFFF',
    pale: '#9FBEF0',
    yellow: '#FFD23F',
    cobalt: '#1B45D7',
    right: '#8FD3B6',
    wrong: '#FF6B57',
  };
  static FONT = "'Familjen Grotesk', 'Helvetica Neue', Arial, sans-serif";
  static LABELS = {
    question: 'Questions',
    plan: 'Plan',
    search: 'Search',
    code: 'Code',
    data: 'Data',
    model: 'Model',
    check: 'Check',
    answer: 'Answer',
    board: 'Simulated score',
    retry: 'Try again',
  };

  static STATIONS = {
    plan: { number: 1, icon: ['M-1-.75h.01M-1 0h.01M-1 .75h.01', 'M-.4-.75H1M-.4 0H1M-.4 .75H1'] },
    search: {
      number: 2,
      part: 'tools',
      icon: ['M.55-.2A.75.75 0 1 1-.95-.2A.75.75 0 1 1 .55-.2M.35 .35L1 1', 'M-.55-.2A.35.35 0 0 1-.2-.55'],
    },
    code: { part: 'tools', icon: ['M-.65-.65L-1.25 0L-.65 .65M.65-.65L1.25 0L.65 .65', 'M.2-.8L-.2 .8'] },
    data: {
      part: 'tools',
      icon: [
        'M-.85-.65A.85.32 0 1 1 .85-.65A.85.32 0 1 1-.85-.65V.65A.85.32 0 0 0 .85 .65V-.65',
        'M-.85 0A.85.32 0 0 0 .85 0',
      ],
    },
    model: { number: 3 },
    check: {
      number: 4,
      part: 'checker',
      icon: ['M0-1.1L.9-.75L.85 .2Q.7 .8 0 1.1Q-.7 .8-.85 .2L-.9-.75Z', 'M-.38 0L-.08 .32L.42-.32'],
    },
    answer: { number: 5, icon: ['M-.25 .6L-.65 1.1V.6H-1.15V-.85H1.15V.6Z', 'M-.65-.35H.65M-.65 .1H.2'] },
  };

  static SECONDS = {
    ask: 0.7,
    plan: 0.7,
    toTools: 0.6,
    work: 0.9,
    toModel: 0.7,
    write: 1.5,
    toCheck: 0.6,
    check: 1.2,
    pass: 0.5,
    back: 1,
    rewrite: 0.9,
    toAnswer: 0.6,
    grade: 0.6,
    rest: 3,
  };

  constructor(canvas) {
    this.canvas = canvas;
    this.labels = { ...AgentLab.LABELS };
    this.parts = { tools: true, checker: true, retry: true };
    this.shown = { tools: 1, checker: 1, retry: 1 };
    this.round = 0;
    this.clock = 0;
    this.graded = null;
    canvas.partAt = (name) => this.partAt(name);
    this.start();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) this.showStill();
    this.resize();
  }

  start() {
    const { tools, checker, retry } = this.parts;
    const again = tools && checker && retry;
    const scenes = [
      ['ask'],
      ['plan'],
      ['toTools'],
      [tools ? 'work' : 'pass', 'tools'],
      ['toModel'],
      ['write'],
      ['toCheck'],
      [checker ? 'check' : 'pass', 'check'],
      ...(again ? [['back'], ['rewrite'], ['toCheck'], ['check']] : []),
      ['toAnswer'],
      ['grade'],
      ['rest'],
    ];
    let at = 0;
    this.scenes = scenes.map(([name, place], i) => {
      const seconds = AgentLab.SECONDS[name],
        scene = { name, place, from: at, seconds, isSecond: again && i > 8 };
      at += seconds;
      return scene;
    });
    this.time = 0;
    const turn = this.round % 3;
    this.truth = SHAPES.map((_, i) => SHAPES[(i + turn) % 3]);
    this.draft = tools ? [this.truth[0], this.truth[1], this.truth[0]] : [this.truth[1], this.truth[1], this.truth[0]];
  }

  showStill() {
    const check = this.scenes.find((scene) => scene.name === 'check') ?? this.scenes.at(-1);
    this.time = check.from + check.seconds * 0.99;
    Object.keys(this.shown).forEach((name) => {
      this.shown[name] = Number(this.parts[name]);
    });
    this.graded = 9;
  }

  isRight({ draft, lookUp, hard }) {
    const { tools, checker, retry } = this.parts;
    if (hard || (lookUp && !tools)) return false;
    return !draft || (tools && checker && retry);
  }

  score() {
    return { passed: TEST.filter((question) => this.isRight(question)).length, total: TEST.length };
  }

  setPart(name, on) {
    if (!(name in this.parts)) return;
    this.parts[name] = Boolean(on);
    this.start();
    this.graded = 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) this.showStill();
  }

  setLabels(labels) {
    Object.assign(this.labels, labels);
    this.layout();
  }

  step(dt) {
    this.clock += dt;
    this.time += dt;
    if (this.graded !== null) this.graded += dt;
    Object.keys(this.shown).forEach((name) => {
      this.shown[name] += (this.parts[name] - this.shown[name]) * Math.min(1, dt * 7);
    });
    const { scene } = this.now();
    if (scene.name === 'rest' && this.graded === null) this.graded = 0;
    if (this.time < this.scenes.at(-1).from + this.scenes.at(-1).seconds) return;
    this.round += 1;
    this.start();
  }

  now() {
    const scene = this.scenes.findLast(({ from }) => this.time >= from);
    return { scene, t: clamp((this.time - scene.from) / scene.seconds, 0, 1) };
  }

  static WORKING = {
    plan: ['plan'],
    work: TOOLS,
    write: ['model'],
    rewrite: ['model'],
    check: ['check'],
    grade: ['answer'],
    rest: ['answer'],
  };

  partAt(name) {
    if (name === 'score') {
      const { x, y, w } = this.boardAt;
      return { x, y: y - 12, w, h: 26 };
    }
    const { x, y, w, h } = this.tiles[name];
    return { x: x - w / 2, y: y - h / 2, w, h };
  }

  switchAt(name) {
    if (!this.isWide) return null;
    return { tools: this.tiles.data.x, checker: this.tiles.check.x, retry: this.tiles.model.x }[name];
  }

  resize() {
    const { canvas } = this;
    this.w = canvas.clientWidth;
    this.h = canvas.clientHeight;
    this.scale = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(this.w * this.scale),
      height = Math.round(this.h * this.scale);
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    this.ctx = canvas.getContext('2d');
    this.layout();
  }

  layout() {
    this.ready = this.w >= 240 && this.h >= 240;
    if (!this.ready) return;
    this.isWide = this.w >= 760;
    if (this.isWide) this.layoutWide();
    else this.layoutTall();
    this.onLayout?.();
  }

  layoutWide() {
    const { w, h } = this,
      isRoomy = w > 1000;
    this.font = isRoomy ? 18 : 16;
    this.card = isRoomy ? 52 : 42;
    const gap = clamp(w * 0.042, 26, 50),
      tileW = this.tileWidth(isRoomy ? 104 : 84, isRoomy ? 136 : 104),
      tileH = clamp(h * 0.21, 76, 92);
    const middle = h * 0.44,
      panelH = h * 0.66,
      top = tileH / 2 + 13,
      low = 2 * middle - top;
    const planX = this.card + gap * 0.8 + tileW / 2,
      toolX = planX + tileW + gap,
      answerW = Math.max(tileW, isRoomy ? 158 : 120),
      answerX = w - answerW / 2 - 1;
    const left = toolX + tileW / 2 + gap,
      room = answerX - answerW / 2 - gap - left - gap,
      modelW = room * 0.6,
      checkW = room - modelW;
    const modelX = left + modelW / 2,
      checkX = left + modelW + gap + checkW / 2;
    this.tiles = {
      plan: { x: planX, y: middle, w: tileW, h: tileH },
      search: { x: toolX, y: top, w: tileW, h: tileH },
      code: { x: toolX, y: middle, w: tileW, h: tileH },
      data: { x: toolX, y: low, w: tileW, h: tileH },
      model: { x: modelX, y: middle, w: modelW, h: panelH },
      check: { x: checkX, y: middle, w: checkW, h: panelH },
      answer: { x: answerX, y: middle - panelH / 2 + tileH / 2 + 4, w: answerW, h: tileH + 8 },
    };
    this.askAt = [this.card / 2 + 1, middle];
    const { plan, answer } = this.tiles,
      fork = planX + tileW / 2 + gap / 2,
      join = left - gap / 2,
      loopY = middle + panelH / 2 + (h - middle - panelH / 2) * 0.52,
      edge = checkX + checkW / 2;
    this.routes = {
      ask: route([this.askAt, [planX - tileW / 2, middle]]),
      toTool: TOOLS.map((name) =>
        route([
          [planX + plan.w / 2, middle],
          [fork, middle],
          [fork, this.tiles[name].y],
          [toolX - tileW / 2, this.tiles[name].y],
        ]),
      ),
      toModel: TOOLS.map((name) =>
        route([
          [toolX + tileW / 2, this.tiles[name].y],
          [join, this.tiles[name].y],
          [join, middle],
          [left, middle],
        ]),
      ),
      toCheck: route([
        [modelX + modelW / 2, middle],
        [checkX - checkW / 2, middle],
      ]),
      back: route([
        [checkX, middle + panelH / 2],
        [checkX, loopY],
        [modelX, loopY],
        [modelX, middle + panelH / 2],
      ]),
      toAnswer: route([
        [edge, answer.y],
        [answerX - answerW / 2, answer.y],
      ]),
    };
    this.stubs = [
      [
        'tools',
        [
          [toolX, low + tileH / 2],
          [toolX, h],
        ],
      ],
      [
        'checker',
        [
          [checkX, loopY],
          [checkX, h],
        ],
      ],
      [
        'retry',
        [
          [modelX, loopY],
          [modelX, h],
        ],
      ],
    ];
    this.retryAt = { x: (modelX + checkX) / 2, y: loopY - 12, room: checkX - modelX - 40 };
    this.questionAt = [0, middle - this.card * 0.38 - 14];
    this.placeBoard(answerX - answerW / 2, answer.y + answer.h / 2 + 44, answerW);
  }

  layoutTall() {
    const { w, h } = this;
    this.font = 16;
    this.card = 44;
    const gap = 26,
      rail = 34,
      edge = 10,
      tileW = this.tileWidth(86, (w - 2 * edge - 20) / 3),
      tileH = clamp(h * 0.1, 56, 64),
      scoreH = 90,
      panelH = (h - 13 - 2 * tileH - 4 * gap - 6 - scoreH) / 2;
    const middle = w / 2,
      planY = tileH / 2 + 13,
      toolY = planY + tileH + gap,
      modelY = toolY + tileH / 2 + gap + panelH / 2 + 6,
      checkY = modelY + panelH + gap,
      answerY = checkY + panelH / 2 + gap + tileH / 2;
    const panelW = w - rail - edge,
      panelX = rail + panelW / 2,
      answerX = w - edge - tileW / 2;
    this.tiles = {
      plan: { x: middle, y: planY, w: tileW, h: tileH },
      search: { x: edge + tileW / 2, y: toolY, w: tileW, h: tileH },
      code: { x: middle, y: toolY, w: tileW, h: tileH },
      data: { x: w - edge - tileW / 2, y: toolY, w: tileW, h: tileH },
      model: { x: panelX, y: modelY, w: panelW, h: panelH },
      check: { x: panelX, y: checkY, w: panelW, h: panelH },
      answer: { x: answerX, y: answerY, w: tileW, h: tileH },
    };
    this.askAt = [this.card / 2 + 1, planY + 12];
    const fork = planY + tileH / 2 + gap / 2,
      join = toolY + tileH / 2 + gap / 2,
      modelTop = modelY - panelH / 2;
    this.routes = {
      ask: route([this.askAt, [middle - tileW / 2, planY + 12]]),
      toTool: TOOLS.map((name) =>
        route([
          [middle, planY + tileH / 2],
          [middle, fork],
          [this.tiles[name].x, fork],
          [this.tiles[name].x, toolY - tileH / 2],
        ]),
      ),
      toModel: TOOLS.map((name) =>
        route([
          [this.tiles[name].x, toolY + tileH / 2],
          [this.tiles[name].x, join],
          [panelX, join],
          [panelX, modelTop],
        ]),
      ),
      toCheck: route([
        [panelX, modelY + panelH / 2],
        [panelX, checkY - panelH / 2],
      ]),
      back: route([
        [panelX - panelW / 2, checkY],
        [15, checkY],
        [15, modelY],
        [panelX - panelW / 2, modelY],
      ]),
      toAnswer: route([
        [answerX, checkY + panelH / 2],
        [answerX, answerY - tileH / 2],
      ]),
    };
    this.stubs = [];
    this.retryAt = null;
    this.questionAt = [0, planY - 20];
    this.placeBoard(0, answerY - tileH / 2 + 8, w - tileW - edge - 24);
  }

  tileWidth(least, most) {
    this.ctx.font = `600 ${this.font}px ${AgentLab.FONT}`;
    const words = ['plan', ...TOOLS, 'answer'].map((name) => this.ctx.measureText(this.labels[name]).width);
    return clamp(Math.max(...words) + 24, least, most);
  }

  placeBoard(x, y, w) {
    const cell = Math.min(w / 5, 34);
    this.boardAt = { x, y, w, cell, size: cell - 5 };
  }

  inside(name) {
    const { x, y, w, h } = this.tiles[name],
      size = this.isWide ? clamp(w * 0.12, 18, 26) : 19,
      cardW = this.isWide ? w - 28 : Math.min(w * 0.54, 230),
      cardX = this.isWide ? x : x + w / 2 - cardW / 2 - 12;
    return {
      size,
      cardW,
      cardX,
      cardH: size * 2.1,
      facts: y - h / 2 + h * (this.isWide ? 0.4 : 0.22),
      card: y - h / 2 + h * (this.isWide ? 0.76 : 0.75),
      spot: (i) => cardX + ((i - 1) * cardW) / 3.2,
    };
  }

  draw() {
    if (!this.ready) return;
    const { ctx: c } = this,
      { scene, t } = this.now();
    c.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    c.clearRect(0, 0, this.w, this.h);
    c.lineCap = 'round';
    c.lineJoin = 'round';
    this.working = scene.place === 'tools' ? [] : (AgentLab.WORKING[scene.name] ?? []);
    this.drawTracks(c);
    ['plan', ...TOOLS, 'answer'].forEach((name) => this.drawTile(c, name));
    ['model', 'check'].forEach((name) => this.drawPanel(c, name));
    this.drawNumbers(c);
    this.drawBoard(c);
    this.drawWords(c);
    this.drawScene(c, scene, t);
  }

  power(name) {
    return name === 'retry' ? Math.min(this.shown.retry, this.shown.checker) : (this.shown[name] ?? 1);
  }

  solidOrDashed(c, on, draw) {
    if (on > 0.02) {
      c.globalAlpha = on;
      draw();
    }
    if (on < 0.98) {
      c.globalAlpha = 1 - on;
      c.setLineDash([1, 8]);
      draw();
      c.setLineDash([]);
    }
    c.globalAlpha = 1;
  }

  text(c, words, x, y, { size = this.font, color = 'white', align = 'left', room } = {}) {
    c.font = `600 ${size}px ${AgentLab.FONT}`;
    c.fillStyle = AgentLab.COLOR[color];
    c.textAlign = align;
    c.fillText(words, x, y, room);
  }

  box(c, color, x, y, w, h, radius) {
    c.beginPath();
    c.roundRect(x - w / 2, y - h / 2, w, h, Math.max(0, radius));
    if (!color) return;
    c.fillStyle = AgentLab.COLOR[color];
    c.fill();
  }

  line(c, color, width, points) {
    c.strokeStyle = AgentLab.COLOR[color];
    c.lineWidth = width;
    if (points) {
      c.beginPath();
      points.forEach(([x, y]) => c.lineTo(x, y));
    }
    c.stroke();
  }

  trail(c, color, points, t, length = 70) {
    const end = Math.round(t * (points.length - 1)),
      start = Math.max(0, end - Math.round(length / SPACING));
    if (end > start) this.line(c, color, 4, points.slice(start, end + 1));
  }

  drawTracks(c) {
    const { ask, toTool, toModel, toCheck, back, toAnswer } = this.routes;
    const tracks = [
      ['', [ask, toCheck, toAnswer]],
      ['tools', [...toTool, ...toModel]],
      ['retry', [back]],
      ...this.stubs.map(([name, line]) => [name, [line]]),
    ];
    tracks.forEach(([name, lines]) =>
      this.solidOrDashed(c, this.power(name), () => lines.forEach((line) => this.line(c, 'line', 3, line))),
    );
  }

  drawWords(c) {
    const { retryAt } = this;
    this.text(c, this.labels.question, ...this.questionAt, {
      color: 'pale',
      room: this.tiles.plan.x - this.tiles.plan.w / 2 - 14,
    });
    if (!retryAt) return;
    c.globalAlpha = mix(0.6, 1, this.power('retry'));
    this.text(c, this.labels.retry, retryAt.x, retryAt.y, { color: 'pale', align: 'center', room: retryAt.room });
    c.globalAlpha = 1;
  }

  drawTile(c, name) {
    const { x, y, w, h } = this.tiles[name],
      { part: switchName, icon } = AgentLab.STATIONS[name],
      on = this.power(switchName),
      isWorking = this.working.includes(name) && on > 0.5;
    if (on < 1)
      this.solidOrDashed(c, 0, () => {
        this.box(c, '', x, y, w - 3, h - 3, 12);
        this.line(c, 'line', 3);
      });
    c.globalAlpha = on;
    this.box(c, isWorking ? 'white' : 'cobalt', x, y, w, h, 12);
    c.globalAlpha = mix(0.6, 1, on);
    const ink = isWorking ? 'ink' : 'white';
    this.text(c, this.labels[name], x, y + h * 0.36, { align: 'center', room: w - 10, color: ink });
    this.drawIcon(c, icon, x, y - h * 0.15, h * 0.2, ink, isWorking ? 'cobalt' : ink);
    c.globalAlpha = 1;
  }

  drawIcon(c, icon, x, y, size, color, second) {
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    c.lineWidth = 0.24;
    c.strokeStyle = AgentLab.COLOR[color];
    c.stroke(new Path2D(icon[0]));
    c.strokeStyle = AgentLab.COLOR[second];
    c.stroke(new Path2D(icon[1]));
    c.restore();
  }

  drawPanel(c, name) {
    const { x, y, w, h } = this.tiles[name],
      { part: switchName, icon } = AgentLab.STATIONS[name],
      on = this.power(switchName),
      isWorking = this.working.includes(name),
      left = x - w / 2 + 24,
      top = y - h / 2 + this.font + 12;
    this.solidOrDashed(c, on, () => {
      this.box(c, on > 0.5 ? 'panel' : '', x, y, w - 3, h - 3, 14);
      this.line(c, isWorking && on > 0.5 ? 'white' : 'line', 3);
    });
    c.globalAlpha = mix(0.6, 1, on);
    if (icon) this.drawIcon(c, icon, left + 10, top - 6, 12, 'white', isWorking ? 'yellow' : 'white');
    else
      [0, 1, 2].forEach((i) =>
        this.box(
          c,
          isWorking && Math.floor(this.clock * 6) % 3 === i ? 'yellow' : 'white',
          left + 4 + i * 11,
          top - 6,
          8,
          8,
          2,
        ),
      );
    this.text(c, this.labels[name], left + (icon ? 28 : 40), top, { room: w - 64 });
    c.globalAlpha = 1;
  }

  drawNumbers(c) {
    const { scene } = this.now(),
      order = {
        ask: 0,
        plan: 1,
        toTools: 1,
        work: 2,
        toModel: 2,
        write: 3,
        toCheck: 3,
        check: 4,
        back: 4,
        rewrite: 4,
        toAnswer: 4,
      };
    const reached = scene.name === 'pass' ? (scene.place === 'tools' ? 2 : 4) : (order[scene.name] ?? 5),
      least = scene.isSecond ? 4 : 0;
    Object.entries(AgentLab.STATIONS).forEach(([name, { number, part: switchName }]) => {
      if (!number) return;
      const { x, y, w, h } = this.tiles[name],
        isOn = this.power(switchName) > 0.5,
        isReached = number <= Math.max(reached, least) && isOn;
      const at = [x - w / 2 + 6, y - h / 2 + 2];
      this.box(c, isReached ? 'yellow' : 'ink', ...at, 26, 26, 13);
      if (!isReached) this.line(c, isOn ? 'pale' : 'line', 2);
      this.text(c, String(number), at[0], at[1] + 5.5, {
        size: 16,
        align: 'center',
        color: isReached ? 'ink' : 'pale',
      });
    });
  }

  drawScene(c, { name, place, isSecond }, t) {
    const { routes } = this,
      go = ease(t),
      draft = isSecond ? this.truth : this.draft;
    const isKept = !['ask', 'plan', 'toTools', 'work'].includes(name) && place !== 'tools';
    if (!isKept) this.drawEarly(c, name, t, go);
    if (name === 'toModel') TOOLS.forEach((_, i) => this.drawFlyingFact(c, i, go));
    if (isKept && name !== 'toModel') this.drawFacts(c, 'model', 1);
    switch (name) {
      case 'write':
        this.drawWriting(c, t);
        break;
      case 'rewrite':
        this.drawRewriting(c, t);
        break;
      case 'toCheck':
        this.drawCardBetween(c, 'model', 'check', routes.toCheck, go, draft);
        break;
      case 'pass':
        if (place === 'check') this.drawAnswer(c, 'check', draft);
        break;
      case 'check':
        this.drawChecking(c, draft, t);
        break;
      case 'back':
        this.drawFacts(c, 'check', 1 - t);
        this.trail(c, 'wrong', routes.back, go, 160);
        if (this.isWide) this.drawCard(c, ...along(routes.back, go), 84, 34, this.draft, { mark: 2 });
        else {
          this.box(c, 'white', ...along(routes.back, go), 28, 28, 6);
          this.drawShape(c, this.draft[2], ...along(routes.back, go), 17, 'wrong');
        }
        break;
      case 'toAnswer':
        this.drawCardBetween(c, 'check', 'answer', routes.toAnswer, go, draft);
        break;
      case 'grade':
      case 'rest':
        this.drawVerdict(c, draft, name === 'grade' ? t : 1);
        break;
    }
  }

  drawEarly(c, name, t, go) {
    const { routes, askAt } = this;
    if (name === 'ask') {
      this.trail(c, 'white', routes.ask, part(go, 0.5, 1));
      this.drawQuestion(c, along(routes.ask, part(go, 0.5, 1)), pop(t * 3) * (1 - part(t, 0.85, 1)));
    } else this.drawQuestion(c, askAt, 1, 0.35);
    if (name === 'toTools')
      TOOLS.forEach((_, i) => {
        this.trail(c, 'yellow', routes.toTool[i], go);
        this.drawSlot(c, ...along(routes.toTool[i], go), 20);
      });
    if (name === 'work')
      TOOLS.forEach((tool, i) => {
        const { x, y, w, h } = this.tiles[tool],
          done = part(t, 0.05 + i * 0.08, 0.7 + i * 0.12);
        c.save();
        c.setLineDash([(w + h) * 2 * done, 9999]);
        this.box(c, '', x, y, w + 9, h + 9, 16);
        this.line(c, 'yellow', 4);
        c.restore();
        const at = routes.toModel[i][0];
        if (done >= 1) this.drawShape(c, this.truth[i], ...at, 20, 'yellow');
        else this.drawSlot(c, ...at, 20);
      });
    if (name === 'pass')
      TOOLS.forEach((_, i) => this.drawSlot(c, ...along([routes.toTool[i].at(-1), routes.toModel[i][0]], go), 20));
  }

  drawFlyingFact(c, i, go) {
    const { spot, facts, size } = this.inside('model'),
      line = this.routes.toModel[i],
      onLine = part(go, 0, 0.75),
      into = ease(part(go, 0.7, 1)),
      [x, y] = along(line, onLine);
    if (into < 1) this.trail(c, 'yellow', line, onLine);
    this.drawFact(c, i, mix(x, spot(i), into), mix(y, facts, into), size);
  }

  drawFact(c, i, x, y, size) {
    if (this.parts.tools) this.drawShape(c, this.truth[i], x, y, size, 'yellow');
    else this.drawSlot(c, x, y, size);
  }

  drawFacts(c, name, strength) {
    const { spot, facts, size } = this.inside(name);
    c.globalAlpha = strength;
    TOOLS.forEach((_, i) => this.drawFact(c, i, spot(i), facts, size));
    c.globalAlpha = 1;
  }

  drawWriting(c, t) {
    const at = this.inside('model'),
      { spot, facts, card, size, cardW, cardH, cardX } = at;
    const shown = this.draft.map((_, i) => part(t, 0.1 + i * 0.27, 0.22 + i * 0.27));
    this.drawCard(c, cardX, card, cardW * pop(t * 8), cardH, this.draft, { shown });
    shown.forEach((_, i) => {
      const look = part(t, 0.04 + i * 0.27, 0.16 + i * 0.27) * (1 - part(t, 0.24 + i * 0.27, 0.36 + i * 0.27));
      if (!look || !this.parts.tools) return;
      c.globalAlpha = look;
      this.line(c, 'yellow', 3, [
        [spot(i), facts + size * 0.8],
        [spot(i), card - cardH / 2 - 5],
      ]);
      c.globalAlpha = 1;
    });
  }

  drawRewriting(c, t) {
    const { spot, facts, card, size, cardW, cardH, cardX } = this.inside('model'),
      isNew = t > 0.55;
    const shown = [1, 1, isNew ? part(t, 0.55, 0.75) : 1 - part(t, 0.25, 0.4)];
    this.drawCard(c, cardX, card, cardW, cardH, isNew ? this.truth : this.draft, { shown, mark: isNew ? -1 : 2 });
    if (t < 0.35 || t > 0.9) return;
    this.line(c, 'yellow', 3, [
      [spot(2), facts + size * 0.8],
      [spot(2), card - cardH / 2 - 5],
    ]);
  }

  drawAnswer(c, name, shapes, more) {
    const { card, cardW, cardH, cardX } = this.inside(name);
    this.drawCard(c, cardX, card, cardW, cardH, shapes, more);
  }

  drawChecking(c, shapes, t) {
    const { spot, facts, card, size, cardH } = this.inside('check'),
      hasFacts = this.parts.tools;
    this.drawFacts(c, 'check', part(t, 0, 0.15));
    const looked = shapes.map((_, i) => part(t, 0.18 + i * 0.2, 0.34 + i * 0.2)),
      wrong = shapes.findIndex((shape, i) => shape !== this.truth[i]);
    this.drawAnswer(c, 'check', shapes, { mark: hasFacts && looked[wrong] >= 1 ? wrong : -1 });
    looked.forEach((done, i) => {
      if (!done) return;
      const isSame = shapes[i] === this.truth[i],
        from = facts + size * 0.75,
        to = card - cardH / 2 - 4;
      if (!hasFacts) {
        c.setLineDash([1, 8]);
        this.line(c, 'pale', 3, [
          [spot(i), from],
          [spot(i), mix(from, to, done)],
        ]);
        c.setLineDash([]);
        return;
      }
      this.line(c, isSame ? 'right' : 'wrong', 4, [
        [spot(i), from],
        [spot(i), mix(from, to, done)],
      ]);
      if (done >= 1) this.drawBadge(c, spot(i), (from + to) / 2, 11, isSame);
    });
  }

  drawCardBetween(c, from, to, line, go, shapes) {
    const a = this.inside(from),
      isLast = to === 'answer',
      b = isLast ? { cardX: this.tiles.answer.x, card: this.tiles.answer.y, cardW: 92, cardH: 38 } : this.inside(to);
    const [x, y] = along(line, part(go, 0.3, 0.7)),
      leave = ease(part(go, 0, 0.3)),
      arrive = ease(part(go, 0.7, 1));
    const place = (key, own) => mix(mix(a[key], own, leave), b[key], arrive);
    if (isLast && arrive) c.globalAlpha = 1;
    this.drawCard(c, place('cardX', x), place('card', y), place('cardW', 84), place('cardH', 34), shapes);
  }

  drawVerdict(c, shapes, t) {
    const { x, y } = this.tiles.answer,
      isRight = shapes.every((shape, i) => shape === this.truth[i]);
    if (t < 0.5) this.drawCard(c, x, y, 92 * (1 - t), 38 * (1 - t), shapes);
    if (t < 0.3) return;
    this.drawBadge(c, x, y - this.tiles.answer.h * 0.14, 21 * pop(part(t, 0.3, 1)), isRight);
  }

  drawQuestion(c, [x, y], size, strength = 1) {
    if (size <= 0.02) return;
    c.save();
    c.globalAlpha = strength;
    c.translate(x, y);
    c.scale(size, size);
    this.box(c, 'white', 0, 0, this.card, this.card * 0.76, 7);
    this.text(c, '?', 0, 8, { size: 24, color: 'cobalt', align: 'center' });
    c.restore();
  }

  drawCard(c, x, y, w, h, shapes, { mark = -1, shown = [1, 1, 1] } = {}) {
    this.box(c, 'white', x, y, w, h, Math.min(8, h / 5));
    const size = h / 2.1;
    shapes.forEach((shape, i) => {
      if (shown[i])
        this.drawShape(c, shape, x + ((i - 1) * w) / 3.2, y, size * pop(shown[i]), i === mark ? 'wrong' : 'cobalt');
    });
  }

  drawShape(c, shape, x, y, size, color) {
    const r = size / 2;
    c.fillStyle = AgentLab.COLOR[color];
    c.beginPath();
    if (shape === 'round') c.arc(x, y, r, 0, 7);
    else if (shape === 'square') c.roundRect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8, r * 0.2);
    else
      [
        [0, -1.05],
        [1.1, 0.85],
        [-1.1, 0.85],
      ].forEach(([dx, dy]) => c.lineTo(x + dx * r, y + dy * r));
    c.closePath();
    c.fill();
  }

  drawSlot(c, x, y, size) {
    this.box(c, 'ink', x, y, size, size, size / 2);
    c.setLineDash([3, 5]);
    this.line(c, 'yellow', 2.5);
    c.setLineDash([]);
  }

  drawBadge(c, x, y, size, isRight) {
    this.box(c, isRight ? 'right' : 'wrong', x, y, size * 2, size * 2, size);
    this.drawMark(c, x, y, size * 0.42, isRight);
  }

  drawMark(c, x, y, size, isRight) {
    const lines = isRight
      ? [
          [
            [-1.1, 0],
            [-0.3, 0.8],
            [1.2, -0.9],
          ],
        ]
      : [
          [
            [-1, -1],
            [1, 1],
          ],
          [
            [1, -1],
            [-1, 1],
          ],
        ];
    lines.forEach((line) =>
      this.line(
        c,
        'ink',
        Math.max(2.5, size * 0.42),
        line.map(([dx, dy]) => [x + dx * size, y + dy * size]),
      ),
    );
  }

  drawBoard(c) {
    const { x, y, w, cell, size } = this.boardAt,
      { passed, total } = this.score(),
      hasScore = this.graded !== null;
    this.text(c, this.labels.board, x, y, { color: 'pale', size: this.font - 1, room: w });
    const percent = hasScore ? `${(passed / total) * 100}%` : '';
    if (this.isWide) this.text(c, percent, x, y + 2 * cell + 34);
    else this.text(c, percent, x + 5 * cell + 6, y + cell + 17);
    TEST.forEach((question, i) => {
      const at = [x + (i % 5) * cell + size / 2, y + 14 + Math.floor(i / 5) * cell + size / 2];
      this.box(c, '', ...at, size - 2, size - 2, 5);
      this.line(c, 'line', 2);
      const grown = hasScore ? pop(this.graded * 4 - i * 0.35) : 0;
      if (!hasScore || this.graded * 4 - i * 0.35 <= 0) return;
      const isRight = this.isRight(question);
      this.box(c, isRight ? 'right' : 'wrong', ...at, size * grown, size * grown, 5);
      if (!isRight) this.drawMark(c, ...at, size * 0.2, false);
    });
  }
}
