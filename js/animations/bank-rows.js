// Ask the Bank: a table you can watch while it answers a question

function rowRandom(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let n = Math.imul(state ^ (state >>> 15), 1 | state);
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}

const rowPart = (clock, [start, length]) => Math.max(0, Math.min(1, (clock - start) / length));
const rowEase = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const rowLand = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

export class RowField {
  static COLORS = {
    light: {
      ground: '#EDF2F7',
      pale: '#B6C2D1',
      muted: '#8795A8',
      cobalt: '#1B45D7',
      red: '#C9281B',
      line: '#0E1A2E',
    },
    dark: {
      ground: '#0A1426',
      pale: '#3A4C6B',
      muted: '#64789B',
      cobalt: '#7F9FFF',
      red: '#FF6F5F',
      line: '#EEF3F8',
    },
    both: { yellow: '#FFD23F', ink: '#0E1A2E', white: '#FFFFFF' },
  };

  static STORIES = [
    { name: 'average', hits: 0, unread: 'muted', read: 'cobalt' },
    { name: 'unpaid', hits: 76, unread: 'muted', read: 'pale', hit: 'red' },
    { name: 'gold', hits: 5, unread: 'muted', read: 'pale', hit: 'yellow' },
    { name: 'delete', hits: 0, unread: 'cobalt', read: 'cobalt' },
  ];

  static ACCOUNTS = 4500;
  static LOANS = 682;
  static CARDS = 892;
  static TONES = ['pale', 'muted', 'cobalt', 'red', 'yellow'];

  static ARRIVE = [0, 0.5];
  static SCAN = [0.6, 0.8];
  static ANSWER = [1.5, 0.75];
  static LINE = [1.4, 0.5];
  static GATE = [0.15, 0.4];
  static ATTACK = [0.55, 0.6];
  static BREAK = [1.15, 1];
  static LEAVE = [0, 0.3];
  static STREAM = 0.25;
  static END = 10;
  static PIECES = 9;

  constructor(canvas) {
    this.canvas = canvas;
    this.colors = this.pageColors();
    this.now = new Float32Array(RowField.ACCOUNTS * 4);
    this.from = new Float32Array(this.now.length);
    this.tone = new Uint8Array(RowField.ACCOUNTS);
    this.fromTone = new Uint8Array(RowField.ACCOUNTS);
    this.story = 0;
    this.time = 0;
    this.finish();
    this.inventRows();
    this.resize();
  }

  pageColors() {
    const { light, dark, both } = RowField.COLORS;
    return { ...both, ...(document.documentElement.dataset.theme === 'dark' ? dark : light) };
  }

  changeColors() {
    this.colors = this.pageColors();
    this.scenes = this.buildScenes();
    this.draw();
  }

  buildScenes() {
    const loans = this.loans();
    return [this.accounts(), loans, this.cards(), { ...loans, answer: loans.table }];
  }

  inventRows() {
    const random = rowRandom(565),
      all = Array.from({ length: RowField.ACCOUNTS }, (_, i) => i);
    this.late = Float32Array.from(all, random);
    this.across = Float32Array.from(all, (i) => (i * 0.618034) % 1);
    this.balance = Float32Array.from(all, (i) => {
      const hill = 0.075 + 0.155 * Math.exp(-(((this.across[i] - 0.4) / 0.24) ** 2));
      return 1 - (random() * random() * random()) ** hill;
    });
    this.average = this.balance.reduce((sum, value) => sum + value, 0) / all.length;
  }

  resize() {
    const scale = Math.min(window.devicePixelRatio || 1, 2),
      w = this.canvas.clientWidth,
      h = this.canvas.clientHeight;
    if (w === this.w && h === this.h && scale === this.scale) return;
    Object.assign(this, { w, h, scale, edge: Math.min(w, h) * 0.06 });
    this.canvas.width = Math.round(w * scale);
    this.canvas.height = Math.round(h * scale);
    this.ctx = this.canvas.getContext('2d');
    this.scenes = this.buildScenes();
    this.from.set(this.scenes[this.story].table);
  }

  accounts() {
    const { w, h, edge } = this,
      size = Math.max(3, w / 150),
      high = h - 2 * edge;
    const level = edge + high * (1 - this.average),
      table = [],
      answer = [];
    this.balance.forEach((balance, i) => {
      const x = edge + this.across[i] * (w - 2 * edge),
        side = Math.sign(this.average - balance);
      table.push(x, edge + high * (1 - balance), size, size);
      answer.push(x, level + side * h * 0.075 * (1 - Math.sqrt(1 - this.late[i])), size, size);
    });
    const marks = this.marks(table, size);
    return { table, answer, level, marks, left: edge, right: w - edge, top: edge, bottom: h - edge };
  }

  marks(table, size) {
    const canvas = document.createElement('canvas'),
      c = canvas.getContext('2d');
    canvas.width = this.canvas.width;
    canvas.height = this.canvas.height;
    c.scale(this.scale, this.scale);
    c.fillStyle = this.colors.pale;
    for (let k = 0; k < table.length; k += 4) c.fillRect(table[k] - size / 2, table[k + 1] - size / 2, size, size);
    return canvas;
  }

  loans() {
    const { w, h, edge } = this,
      high = h - 2 * edge,
      wide = w * 0.56;
    const [columns, rows] = wide > high * 0.9 ? [31, 22] : [22, 31],
      cell = Math.min(wide / columns, high / rows);
    const grid = RowField.grid(edge, h / 2, columns, rows, cell, cell),
      shield = w * 0.066;
    const left = grid.right + w * 0.05,
      big = Math.min((w - edge - left) / 8, cell * 2.2);
    const pictures = this.pictures(grid, RowField.LOANS, 0.64, 0.64, RowField.STORIES[1].hits, (rank) => [
      left + (Math.floor(rank / 10) + 0.5) * big,
      h / 2 + ((rank % 10) - 4.5) * big,
      big * 0.74,
      big * 0.74,
    ]);
    return { ...grid, ...pictures, shield, gate: grid.right + shield * 1.55 };
  }

  cards() {
    const { w, h, edge } = this,
      columns = 36,
      rows = Math.ceil(RowField.CARDS / columns),
      step = (w - 2 * edge) / 5;
    const grid = RowField.grid(edge, h / 2, columns, rows, (w - 2 * edge) / columns, (h - 2 * edge) / rows);
    const wide = step * 0.86,
      high = step * 0.56,
      pictures = this.pictures(grid, RowField.CARDS, 0.74, 0.5, RowField.STORIES[2].hits, (rank) => [
        edge + (rank + 0.5) * step,
        h / 2,
        wide,
        high,
      ]);
    const clear = (Math.ceil((high / 2 + 2) / grid.high - 0.5) + 0.5) * grid.high;
    return { ...grid, ...pictures, rim: [0.09, clear / high - 0.5] };
  }

  static grid(left, middle, columns, rows, wide, high) {
    const top = middle - (rows * high) / 2;
    return {
      columns,
      wide,
      high,
      left,
      top,
      right: left + columns * wide,
      bottom: top + rows * high,
      place: (column, row) => [left + (column + 0.5) * wide, top + (row + 0.5) * high],
    };
  }

  pictures(grid, count, wide, high, hits, placeHit) {
    const { late } = this,
      table = [],
      leftOf = (i) => table[i * 4];
    const first = (n) => Array.from({ length: n }, (_, i) => i);
    const slots = first(count).sort((a, b) => late[a] - late[b]);
    for (let i = 0; i < RowField.ACCOUNTS; i += 1) {
      const slot = slots[i % count],
        size = i < count ? grid.wide : 0;
      table.push(...grid.place(slot % grid.columns, Math.floor(slot / grid.columns)), size * wide, size * high);
    }
    const answer = table.slice(),
      order = first(hits).sort((a, b) => leftOf(a) - leftOf(b));
    order.forEach((i, rank) => answer.splice(i * 4, 4, ...placeHit(rank)));
    return { table, answer };
  }

  show(i) {
    this.place();
    this.from.set(this.now);
    this.fromTone.set(this.tone);
    this.before = { story: this.story, clock: this.clock };
    this.story = i;
    this.clock = 0;
  }

  step(dt) {
    this.clock += dt;
    this.time += dt;
  }

  finish() {
    this.clock = RowField.END;
    this.before = null;
  }

  place() {
    const R = RowField,
      { now, from, clock, h } = this,
      { name, hits, unread, read, hit } = R.STORIES[this.story];
    const [before, after, chosen] = [unread, read, hit].map((colour) => R.TONES.indexOf(colour));
    const scene = this.scenes[this.story],
      { table, answer, left, right } = scene,
      land = hits ? rowEase : rowLand;
    for (let i = 0, k = 0; i < R.ACCOUNTS; i += 1, k += 4) {
      const own = clock - this.late[i] * R.STREAM;
      const arrive = rowEase(rowPart(own, R.ARRIVE)),
        go = land(rowPart(own, R.ANSWER));
      for (let n = k; n < k + 4; n += 1) now[n] = from[n] + (table[n] - from[n]) * arrive + (answer[n] - table[n]) * go;
      const across = (table[k] - left) / (right - left || 1),
        age = clock - R.SCAN[0] - R.SCAN[1] * across,
        isHit = i < hits;
      if (arrive < 0.5) this.tone[i] = this.fromTone[i];
      else if (age < 0) this.tone[i] = before;
      else this.tone[i] = isHit ? chosen : after;
      if (name === 'delete') {
        now[k] -= this.shake(across);
        continue;
      }
      const swell = 1 + 0.35 * Math.max(0, 1 - Math.abs(age) / 0.1, isHit && age > 0 ? 1 - go : 0);
      now[k + 2] *= swell;
      now[k + 3] *= swell;
      if (!hits) now[k + 1] += arrive * h * 0.005 * Math.sin(this.time * 1.6 + across * 9);
      else if (isHit) now[k + 1] += go * h * 0.005 * Math.sin(this.time * 1.6);
    }
  }

  shake(across) {
    const since = this.clock - RowField.BREAK[0] - (1 - across) * 0.2;
    return since > 0 ? this.w * 0.014 * across * Math.sin(since * 16) * Math.exp(-since * 6) : 0;
  }

  draw() {
    if (!this.w || !this.h) return;
    this.ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    this.box('ground', 0, 0, this.w, this.h);
    this.place();
    const leaving = this.before ? 1 - rowEase(rowPart(this.clock, RowField.LEAVE)) : 0;
    const scenery = [
      [this.before, leaving],
      [this, 1],
    ].filter(([, size]) => size > 0);
    scenery.forEach(([moment, size]) => this.paintBehind(moment, size));
    this.paintDots();
    scenery.forEach(([moment, size]) => this.paintInFront(moment, size));
  }

  paintBehind({ story, clock }, size) {
    const { marks } = this.scenes[story];
    if (!marks || clock < RowField.ANSWER[0]) return;
    this.ctx.globalAlpha = size;
    this.ctx.drawImage(marks, 0, 0, this.w, this.h);
    this.ctx.globalAlpha = 1;
  }

  paintInFront({ story, clock }, size) {
    const scene = this.scenes[story],
      { name } = RowField.STORIES[story],
      line = rowEase(rowPart(clock, RowField.LINE));
    if (name === 'delete') {
      this.paintGate(scene, clock, size);
      this.paintAttack(scene, clock, size);
      return;
    }
    this.paintScan(scene, clock, size);
    if (name === 'average') this.box('yellow', 0, scene.level - 2, this.w * line * size, 4);
    if (name === 'gold') this.paintCards(scene.rim);
  }

  box(colour, x, y, w, h) {
    this.ctx.fillStyle = this.colors[colour];
    this.ctx.fillRect(x, y, w, h);
  }

  paintDots() {
    const { now, tone, ctx: c } = this;
    RowField.TONES.forEach((name, t) => {
      c.fillStyle = this.colors[name];
      c.beginPath();
      for (let i = 0, k = 0; i < RowField.ACCOUNTS; i += 1, k += 4) {
        const w = now[k + 2],
          h = now[k + 3],
          x = now[k] - w / 2,
          y = now[k + 1] - h / 2;
        if (tone[i] !== t || w < 0.3) continue;
        if (h < 4) c.fillRect(x, y, w, h);
        else c.roundRect(x, y, w, h, w > h * 1.1 ? h * 0.16 : h / 2);
      }
      c.fill();
    });
  }

  paintScan({ left, right, top, bottom }, clock, size) {
    const part = rowPart(clock, RowField.SCAN),
      grown = Math.min(1, part * 8, (1 - part) * 8) * size;
    const high = (bottom - top + this.edge) * grown;
    this.box('line', left + (right - left) * part - 1.5, (top + bottom - high) / 2, 3, high);
  }

  paintCards([rimX, rimY]) {
    const c = this.ctx;
    for (let k = 0; k < RowField.STORIES[2].hits * 4; k += 4) {
      const [x, y, w, h] = this.now.subarray(k, k + 4);
      if (h < 12) continue;
      this.box('ground', x - w * (0.5 + rimX), y - h * (0.5 + rimY), w * (1 + 2 * rimX), h * (1 + 2 * rimY));
      c.fillStyle = this.colors.yellow;
      c.beginPath();
      c.roundRect(x - w / 2, y - h / 2, w, h, h * 0.16);
      c.fill();
      this.box('ink', x - w / 2, y - h * 0.3, w, h * 0.18);
      this.box('white', x - w * 0.38, y + h * 0.12, w * 0.22, h * 0.2);
    }
  }

  paintGate({ gate, top, bottom, shield }, clock, size) {
    const c = this.ctx,
      shut = rowEase(rowPart(clock, RowField.GATE)) * size,
      high = (bottom - top + this.edge) * shut;
    const since = clock - RowField.BREAK[0],
      blow = since > 0 ? Math.exp(-since * 7) : 0;
    const s = shield * shut * (1 + 0.15 * blow);
    this.box('line', gate - shield * (0.12 + 0.2 * blow), (top + bottom - high) / 2, shield * 0.24, high);
    c.save();
    c.translate(gate - shield * 0.2 * blow, (top + bottom) / 2);
    c.scale(s, s);
    c.fillStyle = this.colors.yellow;
    c.strokeStyle = this.colors.ink;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    const outline = new Path2D(
      'M0 -1.25Q.5 -.92 1 -.92V0C1 .75 .45 1.1 0 1.35C-.45 1.1 -1 .75 -1 0V-.92Q-.5 -.92 0 -1.25Z',
    );
    c.fill(outline);
    c.lineWidth = 0.16;
    c.stroke(outline);
    c.lineWidth = 0.24;
    c.stroke(new Path2D('M-.42 .02L-.1 .36L.46 -.32'));
    c.restore();
  }

  paintAttack({ gate, top, bottom, shield }, clock, size) {
    const c = this.ctx,
      { w, h, late } = this,
      rush = rowPart(clock, RowField.ATTACK) ** 2,
      wide = w * 0.034;
    if (!rush) return;
    const count = RowField.PIECES,
      long = (bottom - top) / count;
    const wall = gate + shield * 1.1 + wide / 2,
      room = w - wall - this.edge;
    c.fillStyle = this.colors.red;
    c.strokeStyle = this.colors.ground;
    for (let i = 0; i < count; i += 1) {
      const fall = rowPart(clock, [RowField.BREAK[0], RowField.BREAK[1] * (0.6 + 0.4 * late[i])]);
      const turn = (i % 2 ? 1 : -1) * (0.9 + 1.3 * late[i + 20]),
        small = (1 - 0.25 * fall) * size;
      const tall = 0.75 * (long * Math.abs(Math.cos(turn)) + wide * Math.abs(Math.sin(turn)));
      const floor = bottom - tall / 2 - (i % 3 === 1 ? wide * 0.6 : 0);
      const start = top + (i + 0.5) * long,
        away = (room * (((i * 4) % count) + 0.5)) / count;
      c.save();
      c.translate(
        w + wide + (wall - w - wide) * rush + away * (1 - (1 - fall) ** 2),
        start + (floor - start) * fall ** 2 - h * 0.5 * fall * (1 - fall),
      );
      c.rotate(turn * fall);
      c.scale(small, small);
      c.fillRect(-wide / 2, -long / 2 - 0.3, wide, long + 0.6);
      if (fall > 0) {
        c.lineWidth = 1.5;
        c.strokeRect(-wide / 2, -long / 2, wide, long);
      }
      c.restore();
    }
  }
}
