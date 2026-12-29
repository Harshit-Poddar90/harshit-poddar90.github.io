// PatchPilot: a small robot mechanic repairs a program that crashed

function patchBounce(time, drop, speed) {
  const gravity = 420;
  let left = time,
    height = drop,
    up = speed;
  for (let bounce = 0; bounce < 3; bounce += 1) {
    const impact = Math.sqrt(up * up + 2 * gravity * height),
      airtime = (up + impact) / gravity;
    if (left < airtime) return { y: drop - height - up * left + (gravity * left * left) / 2, moved: time };
    left -= airtime;
    height = 0;
    up = impact * 0.35;
  }
  return { y: drop, moved: time - left };
}

export class PatchScene {
  static COLOR = {
    sky: '#D5E3F0',
    pale: '#EDF2F7',
    white: '#FFFFFF',
    ink: '#0E1A2E',
    slate: '#33435A',
    muted: '#8795A8',
    cobalt: '#1B45D7',
    light: '#9AD0F5',
    yellow: '#FFD23F',
    red: '#C9281B',
    deep: '#113A34',
    leaf: '#A9D18E',
  };

  static SCENES = {
    crash: { script: 'crash', still: 0.78, repeat: [1.7, 2.4] },
    remember: { script: 'remember', still: 2.2, repeat: [3, 1] },
    'ask-ai': { script: 'askModel', still: 2.95, repeat: [4, 1] },
    wait: { script: 'wait', still: 2, repeat: [1, 5.2] },
    fix: { script: 'fix', still: 0.8, repeat: [2, 1] },
    works: { script: 'works', still: 2.2, repeat: [1.5, 4] },
    rejected: { script: 'reject', still: 2.2, repeat: [1.5, 5] },
  };

  static STAGE = { width: 300, widest: 400, height: 190, floor: 162 };
  static JAM = 0.45;
  static ROW = { first: 66, pitch: 15, thick: 9 };
  static GAP = { at: 14, width: 10 };
  static BUGS = [2, 1];
  static LINES = [
    {
      indent: 0,
      words: [
        ['light', 20],
        ['white', 28],
      ],
    },
    {
      indent: 7,
      words: [
        ['leaf', 28],
        ['white', 18],
      ],
    },
    {
      indent: 14,
      words: [
        ['white', 28],
        ['light', 16],
      ],
    },
    {
      indent: 0,
      words: [
        ['light', 14],
        ['leaf', 24],
      ],
    },
  ];
  static PIECES = [
    ['red', 10, -58, 150],
    ['muted', 7, -92, 190],
    ['light', 7, 40, 170],
    ['white', 6, -26, 215],
    ['spring', 9, 66, 200],
  ];
  static DRAWERS = { count: 3, top: 80, pitch: 23, memory: 1 };

  static REST = {
    x: 0,
    lean: 0,
    hop: 0,
    nod: 0,
    neck: 0,
    tap: 0,
    leftX: -21,
    leftY: 139,
    rightX: 21,
    rightY: 139,
    palm: 0,
    lookX: 0,
    lookY: 0,
    eyes: 1,
    joy: 0,
    smile: 0.5,
    gasp: 0,
    fixX: 0,
    fixY: 0,
    held: 0,
    fixSize: 0,
    card: 0,
    glow: 0,
    run: 0,
    shake: 0,
    whole: 1,
    debris: 0,
    smoke: 0,
    spanner: 0,
    spannerTurn: 0,
    drawer0: 0,
    drawer1: 0,
    drawer2: 0,
    moth: 0,
    cloud: 0,
    think: 0,
    note: 0,
    noteX: 0,
    noteY: 0,
    coin: 0,
    button: 0,
  };
  static USUAL = [14, 0.8];
  static SPRING = {
    x: [8.5, 1],
    neck: [19, 0.22],
    hop: [22, 0.6],
    held: [13, 1],
    run: [7, 1],
    button: [12, 0.5],
    whole: [12, 1],
    lookX: [22, 1],
    lookY: [22, 1],
    eyes: [24, 0.6],
    gasp: [24, 0.8],
    shake: [30, 1],
    tap: [40, 1],
    spannerTurn: [16, 0.9],
    noteX: [10, 1],
    noteY: [10, 1],
  };

  constructor(canvas) {
    this.canvas = canvas;
    this.clock = 0;
    this.cranked = 0;
    this.walked = 0;
    this.sinceJam = 99;
    this.sinceCoin = 99;
    this.bug = 0;
    this.patched = new Set();
    this.now = { ...PatchScene.REST };
    this.speed = {};
    this.play('crash');
    this.arrange(PatchScene.STAGE.width);
    this.resize();
  }

  resize() {
    const { width, height, widest } = PatchScene.STAGE,
      sharp = Math.min(window.devicePixelRatio || 1, 2);
    const wide = Math.round(this.canvas.clientWidth * sharp),
      high = Math.round(this.canvas.clientHeight * sharp);
    if (this.ctx && this.canvas.width === wide && this.canvas.height === high) return;
    this.canvas.width = wide;
    this.canvas.height = high;
    this.ctx = this.canvas.getContext('2d');
    this.unit = Math.min(wide / width, high / height);
    if (!this.unit) return;
    const room = Math.min(widest, wide / this.unit);
    this.corner = { x: (wide / this.unit - room) / 2, y: high / this.unit - height };
    if (room !== this.room) this.arrange(room);
  }

  arrange(room) {
    const spare = room - PatchScene.STAGE.width;
    this.room = room;
    this.cabinet = 10 + spare * 0.3;
    this.machine = 172 + spare * 0.75;
    this.atCabinet = this.cabinet + 73;
    this.atMachine = this.machine - 33;
    this.cloudAt = { x: this.atCabinet + 46, y: 33 };
    const { x, fixX, fixY } = this.goal();
    this.jump({ x, fixX, fixY });
  }

  play(scene) {
    this.sameProgram = this.scene === 'fix';
    this.scene = scene;
    this.time = 0;
    this.stepped = false;
  }

  step(dt) {
    const before = this.time,
      { now } = this,
      wasAt = now.x;
    this.stepped = true;
    this.time += dt;
    this.clock += dt;
    this.sinceJam += dt;
    this.sinceCoin += dt;
    this.script().forEach(([at, act]) => {
      if (typeof act === 'function' && at > before && at <= this.time) act();
    });
    const goal = this.goal();
    if (now.fixSize < 0.03) this.jump({ fixX: goal.fixX, fixY: goal.fixY, held: goal.held, card: goal.card });
    if (now.note < 0.03) this.jump({ noteX: goal.noteX, noteY: goal.noteY });
    for (const key in goal) {
      this.pull(key, goal[key], dt / 2);
      this.pull(key, goal[key], dt / 2);
    }
    this.walked += now.x - wasAt;
    this.cranked += Math.max(0, now.run) * dt;
  }

  pull(key, goal, dt) {
    const [strength, damping] = PatchScene.SPRING[key] || PatchScene.USUAL,
      speed = this.speed[key] || 0;
    this.speed[key] = speed + ((goal - this.now[key]) * strength - 2 * damping * speed) * strength * dt;
    this.now[key] += this.speed[key] * dt;
  }

  jump(values) {
    for (const key in values) {
      this.now[key] = values[key];
      this.speed[key] = 0;
    }
  }

  script() {
    return this[PatchScene.SCENES[this.scene].script]();
  }

  goal() {
    const [from, length] = PatchScene.SCENES[this.scene].repeat;
    const time = this.time < from ? this.time : from + ((this.time - from) % length);
    const passed = this.script()
      .filter(([at]) => at <= time)
      .map(([, change]) => change);
    return Object.assign({ x: 0 }, PatchScene.REST, { x: this.atMachine }, ...passed);
  }

  crash() {
    const { JAM } = PatchScene,
      near = this.gapAt();
    return [
      [0, { run: 1 }],
      [JAM, () => this.bang()],
      [
        JAM,
        {
          whole: 0,
          run: 0,
          debris: 1,
          smoke: 1,
          shake: 3,
          x: this.atMachine - 8,
          lean: -0.13,
          neck: 26,
          hop: 14,
          lookX: 1,
          eyes: 1.3,
          gasp: 1,
          smile: 0,
          leftX: -34,
          leftY: 88,
          rightX: 33,
          rightY: 90,
        },
      ],
      [JAM + 0.16, { hop: 0 }],
      [JAM + 0.25, { neck: 5 }],
      [JAM + 0.5, { shake: 0 }],
      [
        1.7,
        {
          x: this.atMachine,
          lean: 0.07,
          neck: 0,
          eyes: 1.05,
          gasp: 0.25,
          lookY: (near.y - 88) / 40,
          leftX: -21,
          leftY: 139,
          rightX: 22,
          rightY: 104,
        },
      ],
      [2.9, { shake: 1.6, eyes: 1.25, gasp: 0.8, neck: 7 }],
      [3.3, { shake: 0, eyes: 1.05, gasp: 0.25, neck: 0 }],
    ];
  }

  remember() {
    const drawer = this.drawerAt(PatchScene.DRAWERS.memory);
    return [
      [
        0,
        {
          whole: 0,
          debris: 1,
          smoke: 0.6,
          x: this.atCabinet,
          lookX: -1,
          lookY: 0.5,
          leftX: -34,
          leftY: drawer.y + 6,
          card: 1,
          fixX: drawer.x,
          fixY: drawer.y - 8,
        },
      ],
      [0.35, { drawer1: 1 }],
      [0.8, { fixSize: 1.15, glow: 1, smile: 1, lookX: -0.6, lookY: -0.3 }],
      [
        1.05,
        {
          held: 1,
          hop: 9,
          lookX: 0.6,
          lookY: -0.9,
          leftX: -27,
          leftY: 128,
          rightX: 38,
          rightY: 76 + 2 * Math.sin(this.clock * 3),
        },
      ],
      [1.2, { hop: 0 }],
      [1.7, { joy: 1 }],
      [1.9, { drawer1: 0 }],
    ];
  }

  askModel() {
    const cloud = this.cloudAt,
      top = this.drawerAt(0).y;
    return [
      [
        0,
        {
          whole: 0,
          debris: 1,
          smoke: 0.6,
          x: this.atCabinet,
          lookX: -1,
          lookY: -0.2,
          smile: 0,
          leftX: -34,
          leftY: top + 6,
          noteX: this.atCabinet,
          noteY: 60,
          fixX: cloud.x,
          fixY: cloud.y + 8,
        },
      ],
      [0.25, { drawer0: 1 }],
      [0.45, { drawer1: 1, leftY: top + 29, lookY: 0.4 }],
      [0.65, { drawer2: 1, leftY: top + 48, lookY: 1, moth: 1, smile: -0.6, gasp: 0.4, cloud: 1 }],
      [1.1, { note: 1, gasp: 0, smile: 0.2, lookX: 0.7, lookY: -1, leftX: -26, leftY: 132, rightX: 34, rightY: 104 }],
      [1.2, { noteX: cloud.x, noteY: cloud.y }],
      [1.5, () => this.dropCoin()],
      [1.5, { coin: 1, drawer0: 0, drawer1: 0, drawer2: 0 }],
      [1.7, { think: 1 }],
      [1.9, { note: 0, moth: 0 }],
      [2.3, { think: 0.2, fixSize: 1.3, smile: 1 }],
      [2.5, { held: 1, rightX: 36, rightY: 84 }],
      [3.2, { lookY: -0.4 }],
    ];
  }

  wait() {
    const gap = this.gapAt(),
      tap = [
        [1.9, 1],
        [2.05, 0],
        [2.25, 1],
        [2.4, 0],
        [2.6, 1],
        [2.75, 0],
      ];
    return [
      [
        0,
        {
          whole: 0,
          debris: 1,
          smoke: 0.6,
          fixX: gap.x,
          fixY: gap.y,
          held: 1,
          fixSize: 1.3,
          eyes: 1.08,
          smile: 0.4,
          leftX: -33,
          leftY: 90,
          palm: 1,
          rightX: 38,
          rightY: gap.y + 9,
        },
      ],
      [0.4, { button: 1 }],
      ...tap.map(([at, up]) => [at, { tap: up }]),
      [4.6, { lookX: 0.9, lookY: 0.2 }],
      [5.6, { lookX: 0, lookY: 0 }],
    ];
  }

  fix() {
    const gap = this.gapAt(),
      near = gap.x - this.atMachine - 20;
    return [
      [
        0,
        {
          whole: 0,
          debris: 1,
          smoke: 0.3,
          x: this.atMachine + 8,
          lean: 0.1,
          lookX: 1,
          lookY: 0.2,
          fixX: gap.x,
          fixY: gap.y,
          fixSize: 1.1,
          rightX: near,
          rightY: gap.y + 14,
          spannerTurn: -0.8,
        },
      ],
      [0.2, { spanner: 1 }],
      [
        0.34,
        () => {
          this.patched.add(this.bug);
          this.jump({ fixSize: 0, shake: 2 });
        },
      ],
      [0.34, { fixSize: 0, debris: 0 }],
      [0.4, { spannerTurn: 0.6 }],
      [0.65, { spannerTurn: -0.8 }],
      [0.8, { spannerTurn: 0.6 }],
      [0.95, { whole: 1, smoke: 0 }],
      [1.15, { spanner: 0, run: 0.6, lean: 0, joy: 1, smile: 1, rightX: 21, rightY: 139 }],
    ];
  }

  works() {
    const drawer = this.drawerAt(PatchScene.DRAWERS.memory),
      beat = this.cranked * 5,
      bounce = Math.abs(Math.sin(beat / 2));
    return [
      [
        0,
        {
          run: 1,
          smile: 1,
          x: this.atCabinet,
          lookX: -1,
          lookY: 0.4,
          card: 1,
          held: 1,
          rightX: 20,
          rightY: 122,
          fixX: drawer.x,
          fixY: drawer.y - 10,
        },
      ],
      [0.01, () => this.patched.add(this.bug)],
      [0.1, { fixSize: 1 }],
      [0.35, { drawer1: 1 }],
      [0.5, { rightX: drawer.x + 18 - this.atCabinet, rightY: drawer.y - 4 }],
      [0.75, { held: 0 }],
      [0.95, { fixY: drawer.y + 6, rightX: 21, rightY: 139 }],
      [1.15, { drawer1: 0, fixSize: 0 }],
      [
        1.3,
        {
          x: (this.atCabinet + this.atMachine) / 2 + 4,
          lookX: 0.8,
          lookY: 0,
          lean: 0.05 * Math.sin(beat / 2),
          nod: 1.5 * Math.sin(beat),
        },
      ],
      [1.9, { joy: 1, lookX: 0, hop: 8 * bounce, leftX: -34, leftY: 80, rightX: 34, rightY: 80 }],
      [3.4, { joy: 0, lookX: 0.8, hop: 0, leftX: -21, leftY: 139, rightX: 21, rightY: 139 }],
    ];
  }

  reject() {
    return [
      [
        0,
        {
          whole: 0,
          debris: 1,
          smoke: 0.6,
          x: this.atMachine - 8,
          held: 1,
          fixSize: 1.2,
          rightX: 10,
          rightY: 126,
          lookX: 0.2,
          lookY: 0.9,
          smile: 0.4,
        },
      ],
      [0.45, { held: 0, fixSize: 0.95 }],
      [0.8, { joy: 0.4, lookX: 0, lookY: 0, rightX: 21, rightY: 139, smile: 0.7 }],
      [0.9, { nod: 5 }],
      [1.05, { nod: 0 }],
      [1.2, { nod: 5 }],
      [1.35, { nod: 0 }],
      [4.4, { lookX: 0.8, lookY: 0.2 }],
    ].map(([at, change]) => [at, { ...change, fixX: this.now.x, fixY: 117 }]);
  }

  bang() {
    if (this.sameProgram) this.bug = 1 - this.bug;
    else {
      this.bug = 0;
      this.patched.clear();
    }
    this.sinceJam = 0;
    this.jump({ whole: 0, run: 0, debris: 1 });
  }
  dropCoin() {
    this.sinceCoin = 0;
    this.jump({ coin: 1 });
  }

  gapAt() {
    const { LINES, BUGS, GAP, ROW } = PatchScene,
      row = BUGS[this.bug];
    return { x: this.machine + 13 + LINES[row].indent + GAP.at, y: ROW.first + row * ROW.pitch };
  }
  drawerAt(i) {
    const { top, pitch } = PatchScene.DRAWERS;
    return { x: this.cabinet + 25, y: top + (i + 0.5) * pitch };
  }
  handAt(side) {
    return { x: this.now.x + this.now[side + 'X'], y: this.now[side + 'Y'] - this.now.hop };
  }

  box(colour, x, y, width, height, radius = 2) {
    this.ctx.fillStyle = PatchScene.COLOR[colour];
    this.ctx.beginPath();
    this.ctx.roundRect(x, y, width, height, radius);
    this.ctx.fill();
  }
  disc(colour, x, y, radius, high = radius) {
    this.ctx.fillStyle = PatchScene.COLOR[colour];
    this.ctx.beginPath();
    this.ctx.ellipse(x, y, Math.max(0, radius), Math.max(0, high), 0, 0, 7);
    this.ctx.fill();
  }
  line(colour, width, points) {
    this.ctx.strokeStyle = PatchScene.COLOR[colour];
    this.ctx.lineWidth = width;
    this.ctx.lineCap = this.ctx.lineJoin = 'round';
    this.ctx.beginPath();
    points.forEach(([x, y]) => this.ctx.lineTo(x, y));
    this.ctx.stroke();
  }
  ring(colour, width, x, y, radius, from = 0, to = 7) {
    this.ctx.strokeStyle = PatchScene.COLOR[colour];
    this.ctx.lineWidth = width;
    this.ctx.lineCap = 'butt';
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, from, to);
    this.ctx.stroke();
  }
  place(x, y, size, angle, drawing) {
    if (size < 0.02) return;
    this.ctx.save();
    this.ctx.translate(x, y);
    this.ctx.rotate(angle);
    this.ctx.scale(size, size);
    drawing();
    this.ctx.restore();
  }

  draw() {
    if (!this.unit) return;
    while (!this.stepped || (this.paused && this.time < PatchScene.SCENES[this.scene].still)) {
      this.paused = true;
      this.step(1 / 60);
    }
    this.paused = false;
    const { now } = this;
    this.ctx.setTransform(this.unit, 0, 0, this.unit, this.corner.x * this.unit, this.corner.y * this.unit);
    this.drawRoom();
    this.drawNote();
    this.drawCloud();
    this.drawCabinet();
    this.drawMachine();
    this.drawDebris();
    this.drawButton();
    const inDrawer = now.held < 0.5 && now.drawer1 > 0.1 && this.scene !== 'ask-ai';
    if (inDrawer) {
      this.drawFix();
      this.drawDrawer(1);
    }
    this.drawRobot();
    if (!inDrawer) this.drawFix();
    if (this.scene === 'rejected') this.drawPocket();
    this.drawSpanner();
    this.drawHand('left', now.palm);
    this.drawHand('right', 0);
    this.drawCoin();
    this.drawMoth();
  }

  drawRoom() {
    const { STAGE } = PatchScene,
      wide = this.room + 2 * this.corner.x,
      high = STAGE.floor + this.corner.y;
    this.box('sky', -this.corner.x, -this.corner.y, wide, high, 0);
    this.box('muted', -this.corner.x, STAGE.floor, wide, STAGE.height - STAGE.floor, 0);
    this.box('pale', -this.corner.x, STAGE.floor - 5, wide, 5, 0);
  }

  drawCabinet() {
    const { DRAWERS, STAGE } = PatchScene,
      x = this.cabinet;
    [x + 5, x + 39].forEach((leg) => this.box('ink', leg, 150, 6, STAGE.floor - 150, 0));
    this.box('deep', x, DRAWERS.top - 4, 50, DRAWERS.count * DRAWERS.pitch + 6, 4);
    this.box('deep', x - 3, DRAWERS.top - 8, 56, 6);
    for (let i = DRAWERS.count - 1; i >= 0; i -= 1) {
      const y = DRAWERS.top + i * DRAWERS.pitch;
      this.box('ink', x + 4, y, 42, DRAWERS.pitch - 3);
      if (this.scene !== 'ask-ai')
        [7, 16, 25, 34].forEach((at, k) => this.box(k % 2 ? 'pale' : 'white', x + at, y + 2 + (k % 3), 9, 12, 1));
      this.drawDrawer(i);
    }
  }

  drawDrawer(i) {
    const open = this.now['drawer' + i],
      { top, pitch } = PatchScene.DRAWERS;
    this.ctx.save();
    this.ctx.translate(this.cabinet + 25, top + i * pitch + open * 9);
    this.ctx.scale(1 + open * 0.14, 1 - open * 0.22);
    this.box('leaf', -21, 0, 42, pitch - 3);
    this.box('white', -9, 4, 18, 6, 1);
    this.box('deep', -5, 13, 10, 3, 1.5);
    this.ctx.restore();
  }

  drawMoth() {
    const age = Math.max(0, this.time - 0.65),
      from = this.drawerAt(1),
      flap = 0.4 + 0.6 * Math.abs(Math.sin(this.clock * 20));
    this.place(
      from.x + 9 * Math.sin(age * 6),
      from.y - 6 - age * 62,
      this.now.moth * 1.3,
      0.4 * Math.sin(age * 5),
      () => {
        [-1, 1].forEach((side) => {
          this.disc('white', side * 4.5 * flap, -1.5, 4.5 * flap, 4);
          this.disc('white', side * 3 * flap, 3, 3 * flap, 2.6);
        });
        this.line('ink', 2, [
          [0, -4],
          [0, 4],
        ]);
      },
    );
  }

  drawMachine() {
    const { now, clock, cranked, machine: x } = this,
      { floor } = PatchScene.STAGE,
      well = now.whole > 0.5;
    [x, x + 104].forEach((leg) => this.box('slate', leg, 137, 6, floor - 137, 0));
    this.box('slate', x + 3, 148, 104, 4, 0);
    this.box('white', x - 8, 131, 126, 7);
    this.ctx.save();
    this.ctx.translate(now.shake * Math.sin(clock * 70), -0.8 * now.run * Math.abs(Math.sin(cranked * 5)));
    this.drawSmoke(x + 92, 32);
    this.box('ink', x + 86, 32, 12, 18);
    this.box('ink', x + 83, 32, 18, 5);
    if (!well && this.scene === 'crash' && clock % 0.6 < 0.3)
      [-2.4, -1.57, -0.74].forEach((at) =>
        this.line(
          'red',
          2.4,
          [13, 18].map((far) => [x + 22 + Math.cos(at) * far, 46 + Math.sin(at) * far]),
        ),
      );
    this.box(well ? 'leaf' : 'red', x + 14, 38, 16, 20, 8);
    this.box('ink', x + 11, 47, 22, 5);
    [x + 6, x + 88].forEach((foot) => this.box('ink', foot, 126, 18, 6));
    this.box('slate', x, 50, 112, 78, 7);
    this.box('ink', x + 6, 56, 72, 65, 4);
    PatchScene.LINES.forEach((line, row) => this.drawLine(line, row));
    this.drawGear('light', x + 95, 76, 13, 11, cranked * 2.4);
    this.drawGear('white', x + 95, 101, 8.4, 7, (-cranked * 2.4 * 11) / 7);
    this.ctx.restore();
  }

  drawGear(colour, x, y, radius, teeth, angle) {
    const corners = Array.from({ length: teeth * 4 }, (_, i) => [
      angle + (((i - 0.5) / teeth) * Math.PI) / 2,
      i % 4 < 2 ? radius + 2 : radius - 1.6,
    ]);
    this.ctx.fillStyle = PatchScene.COLOR[colour];
    this.ctx.beginPath();
    corners.forEach(([at, far]) => this.ctx.lineTo(x + Math.cos(at) * far, y + Math.sin(at) * far));
    this.ctx.fill();
    this.disc('slate', x, y, radius * 0.36);
  }

  drawLine({ indent, words }, row) {
    const { ROW, BUGS, GAP } = PatchScene,
      bug = BUGS.indexOf(row),
      whole = bug === this.bug ? this.now.whole : 1;
    const x = this.machine + 13 + indent,
      y = ROW.first + row * ROW.pitch,
      length = words[0][1] + 3 + words[1][1];
    const patched = this.patched.has(bug),
      left = GAP.at - GAP.width / 2,
      right = length - left - GAP.width;
    if (whole < 0.98) {
      this.place(x, y, 1, patched ? 0 : 0.16, () => this.box('red', 0, -ROW.thick / 2, left, ROW.thick));
      this.place(x + length, y, 1, patched ? 0 : -0.08, () =>
        this.box('red', -right, -ROW.thick / 2, right, ROW.thick),
      );
    }
    this.ctx.save();
    if (whole < 0.98) {
      this.ctx.beginPath();
      this.ctx.rect(x + GAP.at - whole * length, y - 9, whole * length * 2, 18);
      this.ctx.clip();
    }
    const thick = ROW.thick + (this.now.run > 0.3 && Math.floor(this.cranked * 6) % 4 === row ? 3 : 0);
    this.box(words[0][0], x, y - thick / 2, words[0][1], thick);
    this.box(words[1][0], x + words[0][1] + 3, y - thick / 2, words[1][1], thick);
    this.ctx.restore();
    if (patched) this.place(x + GAP.at, y, 1, 0, () => this.drawPatch(0));
  }

  drawSmoke(x, y) {
    const { run, smoke } = this.now;
    for (let i = 0; i < 3; i += 1) {
      const age = (this.clock * 0.7 + i / 3) % 1;
      this.disc(
        run > 0.3 ? 'white' : 'slate',
        x + 5 * Math.sin(age * 5 + i),
        y - age * 26,
        Math.max(run, smoke) * 6 * Math.sin(age * Math.PI),
      );
    }
  }

  drawDebris() {
    const gap = this.gapAt(),
      jolt = this.sinceJam > 1.2 ? Math.abs(Math.sin(this.clock * 23)) * this.now.shake : 0;
    PatchScene.PIECES.forEach(([kind, size, aside, up], i) => {
      const { y, moved } = patchBounce(this.sinceJam, PatchScene.STAGE.floor + 7 + ((i * 4) % 9) - gap.y, up);
      this.place(gap.x + aside * moved, gap.y + y - jolt, this.now.debris, moved * Math.sign(aside) * 7, () => {
        if (kind === 'spring')
          this.line(
            'ink',
            1.8,
            [0, 1, 2, 3, 4, 5].map((k) => [k * 3 - 8, k % 2 ? 4 : -4]),
          );
        else this.box(kind, -size / 2, -size / 2, size, size);
      });
    });
  }

  drawFix() {
    const { now, clock } = this,
      hand = this.handAt('right');
    const x = now.fixX + (hand.x + 3 - now.fixX) * now.held,
      y = now.fixY + (hand.y - 9 - now.fixY) * now.held;
    this.place(x, y, now.fixSize, 0, () => {
      if (now.glow > 0.05)
        for (let at = 0; at < 6; at += Math.PI / 5) {
          const ray = (far) => [Math.cos(at + clock * 0.7) * far, Math.sin(at + clock * 0.7) * far];
          this.line('yellow', 2.6, [ray(19), ray(19 + 7 * now.glow)]);
        }
      this.drawPatch(now.card);
    });
  }

  drawPatch(card) {
    const wide = 14 + 11 * card,
      high = 13 + 5 * card;
    this.box('yellow', -wide / 2, -high / 2, wide, high, 2.5);
    if (card > 0.5) {
      this.box('ink', -9, -5, 12, 2.4, 1);
      this.box('ink', -9, 0, 17, 2.4, 1);
      return;
    }
    [
      [-4.5, -4],
      [4.5, -4],
      [-4.5, 4],
      [4.5, 4],
    ].forEach(([x, y]) => this.disc('ink', x, y, 1.1));
  }

  drawCloud() {
    const { now, clock } = this,
      nodes = [
        [-17, 3],
        [-6, -7],
        [-3, 7],
        [9, -3],
        [18, 6],
      ];
    this.place(
      this.cloudAt.x,
      this.cloudAt.y + 1.5 * Math.sin(clock * 1.6) - (1 - now.cloud) * 30,
      now.cloud,
      0,
      () => {
        this.box('white', -33, -5, 66, 20, 10);
        this.disc('white', -13, -5, 13);
        this.disc('white', 8, -7, 16);
        this.line(
          'light',
          1.6,
          [0, 1, 3, 4, 2, 0].map((i) => nodes[i]),
        );
        this.line('light', 1.6, [nodes[2], nodes[3]]);
        nodes.forEach(([x, y], i) =>
          this.disc('cobalt', x, y, 2.6 + 2.2 * now.think * Math.max(0, Math.sin(clock * 11 - i * 1.3))),
        );
      },
    );
  }

  drawNote() {
    this.place(this.now.noteX, this.now.noteY, this.now.note * 1.2, 0.1, () => {
      this.box('ink', -10, -7, 20, 14, 3);
      this.box('red', -7, -2, 5, 4, 1);
      this.box('red', 1, -2, 6, 4, 1);
    });
  }

  drawCoin() {
    const { y, moved } = patchBounce(this.sinceCoin, PatchScene.STAGE.floor + 9 - 122, 60);
    const turn = moved < this.sinceCoin ? 1 : 0.25 + 0.75 * Math.abs(Math.cos(this.sinceCoin * 9));
    this.place(this.atCabinet + 8 + moved * 26, 122 + y, this.now.coin, 0, () => {
      this.disc('ink', 0, 0, 7.5 * turn, 7.5);
      this.disc('yellow', 0, 0, 6 * turn, 6);
      this.box('ink', -turn, -3, 2 * turn, 6, 0);
    });
  }

  drawButton() {
    const wave = (this.clock * 0.9) % 1;
    this.place(this.atMachine - 58, 60, this.now.button, 0, () => {
      this.ring('cobalt', 4 * (1 - wave), 0, 0, 15 + 11 * wave);
      this.disc('cobalt', 0, 0, 16);
      this.drawMitten('white', 1, 1);
    });
  }

  drawRobot() {
    const { now, ctx } = this,
      neck = 3 + Math.max(-2, now.neck) + 0.6 * Math.sin(this.clock * 2.4);
    this.drawLegs();
    ctx.save();
    ctx.translate(now.x, PatchScene.STAGE.floor - 18 - now.hop);
    ctx.rotate(now.lean);
    this.line(
      'slate',
      2.4,
      [0, 1, 2, 3, 4, 5].map((k) => [k % 2 ? 5 : -5, -30 - (k * neck) / 5]),
    );
    this.box('white', -15, -32, 30, 33, 9);
    this.box('cobalt', -15, -16, 30, 18, 7);
    this.box('cobalt', -10, -24, 20, 16, 3);
    [-9, 6].forEach((strap) => this.box('cobalt', strap, -31, 3, 10));
    ctx.translate(0, -47 - neck + now.nod);
    ctx.rotate(now.lean * 0.6);
    this.drawHead();
    ctx.restore();
    this.drawPocket();
    this.drawArm('left', -1);
    this.drawArm('right', 1);
  }

  drawPocket() {
    this.box('light', this.now.x - 6.5 + this.now.lean * 28, PatchScene.STAGE.floor - 39 - this.now.hop, 13, 10);
  }

  drawLegs() {
    const { now } = this,
      { floor } = PatchScene.STAGE,
      pace = Math.min(1, Math.abs(this.speed.x || 0) / 70);
    [-1, 1].forEach((side) => {
      const swing = this.walked / 13 + (side * Math.PI) / 2,
        x = now.x + side * 8 + Math.sin(swing) * 7 * pace;
      const sole = floor - now.hop - Math.max(0, Math.cos(swing)) * 6 * pace;
      this.line('slate', 5, [
        [now.x + side * 7, floor - 20 - now.hop],
        [x, sole - 5],
      ]);
      this.place(x - side * 5, sole, 1, side < 0 ? now.tap * 0.35 : 0, () =>
        this.box('ink', side < 0 ? -9 : -5, -8, 14, 8, [6, 6, 2, 2]),
      );
    });
  }

  drawHead() {
    const { now, ctx } = this,
      turn = now.lookX * 3.5,
      down = now.lookY * 1.5,
      [a, ...corners] = [
        [-22, 0],
        [-13, -14],
        [13, -14],
        [22, 0],
        [13, 14],
        [-13, 14],
      ];
    this.box('slate', -2.5, -25, 5, 10, 0);
    this.ring('slate', 4.5, 0, -29, 5.5, -0.9, Math.PI + 0.9);
    this.line('cobalt', 8, [a, ...corners, a]);
    ctx.fillStyle = PatchScene.COLOR.cobalt;
    ctx.fill();
    [-9.5, 9.5].forEach((x) => this.drawEye(turn + x, down - 3));
    if (now.gasp > 0.15) {
      this.disc('ink', turn, down + 10, 3 + now.gasp, 4 * now.gasp);
      return;
    }
    const corner = down + 10 - now.smile * 1.5;
    this.line(
      'white',
      2,
      [-6, -4, -2, 0, 2, 4, 6].map((x) => [turn + x, corner + now.smile * 3.5 * (1 - (x * x) / 36)]),
    );
  }

  drawEye(x, y) {
    const { now, ctx } = this,
      size = 8 * now.eyes,
      blink = this.clock % 3.3 < 0.13 ? 0.12 : 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, blink);
    this.disc('white', 0, 0, size);
    ctx.clip();
    this.disc('ink', now.lookX * 3.6, now.lookY * 3.4, 3.8);
    this.disc('cobalt', 0, size * (2.2 - 1.75 * now.joy), size * 1.12);
    ctx.restore();
  }

  drawArm(name, side) {
    const { now, ctx } = this,
      hand = this.handAt(name),
      x = now.x + side * 14 + now.lean * 26,
      y = PatchScene.STAGE.floor - 43 - now.hop;
    const bend = 0.45 * Math.sqrt(Math.max(0, 42 ** 2 - (hand.x - x) ** 2 - (hand.y - y) ** 2));
    ctx.strokeStyle = PatchScene.COLOR.muted;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo((x + hand.x) / 2 + side * bend, (y + hand.y) / 2 + bend, hand.x, hand.y);
    ctx.stroke();
  }

  drawHand(name, palm) {
    const { x, y } = this.handAt(name);
    this.place(x, y, 1, 0, () => this.drawMitten('ink', palm, name === 'left' ? 1 : -1));
  }

  drawMitten(colour, palm, thumb) {
    this.disc(colour, 0, 2 * palm, 5.4);
    this.line(colour, 3, [
      [thumb * 3, 2],
      [thumb * (6 + palm * 2), -1],
    ]);
    if (palm > 0.05)
      [-3.8, 0, 3.8].forEach((x) =>
        this.line(colour, 3, [
          [x, 0],
          [x * 1.15, (x ? -7 : -8.5) * palm],
        ]),
      );
  }

  drawSpanner() {
    const { x, y } = this.handAt('right');
    this.place(x, y, this.now.spanner, this.now.spannerTurn, () => {
      this.line('white', 4, [
        [-5, 5],
        [9, -9],
      ]);
      this.ring('white', 4, 12.5, -12.5, 5, 0.1, 4.6);
    });
  }
}
