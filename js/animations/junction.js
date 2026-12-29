// Car paths: a drawn road junction where a model guesses where the car goes next
import { dice } from '../core/maths.js';

function junctionBox(c, colour, x, y, width, height, radius) {
  c.fillStyle = colour;
  c.beginPath();
  c.roundRect(x, y, width, height, radius);
  c.fill();
}

export class Junction {
  static COLOR = {
    sky: '#D5E3F0',
    pale: '#EDF2F7',
    white: '#FFFFFF',
    ink: '#0E1A2E',
    road: '#33435A',
    muted: '#8795A8',
    cobalt: '#1B45D7',
    yellow: '#FFD23F',
    red: '#C9281B',
    deep: '#113A34',
    leaf: '#A9D18E',
  };

  static TIME = { arrive: 1.7, grow: 0.8, hold: 2, follow: 2.2, fade: 0.4, bend: 0.6 };
  static VIEW = 50;
  static TILT = -12;
  static HALF_ROAD = 4.2;
  static CORNER = 4.6;
  static LANE = 2.1;
  static STOP = 16.6;
  static CAR = [6.6, 3.1];

  static TOTAL = 20;
  static STEPS = 62;
  static STEP = 0.55;
  static NOISE = { heading: 0.023, turn: 0.165, before: 1.12, over: 0.06, step: 0.033 };
  static SEED = 1234;
  static OVERRUN = 5;
  static LOOK_AHEAD = 4;
  static SAFE = 2.8;

  static BUILDINGS = [
    [-22, -20, 13, 11, 5, 'white', 'pale'],
    [-39, -22, 13, 13, 9, 'leaf', 'deep'],
    [-20, -36, 11, 12, 9, 'pale', 'white'],
    [9.5, 25, 13, 12, 8, 'white', 'pale'],
    [28, 9, 14, 12, 7, 'leaf', 'deep'],
    [-22, 9, 12, 9, 7, 'white', 'leaf'],
    [-40, 9, 14, 14, 9, 'white', 'pale'],
    [-20, 23, 10, 14, 9, 'leaf', 'deep'],
  ];
  static TREES = [
    [11, -11, 2],
    [17, -13, 2.6],
    [10.5, -18, 2.4],
    [25, -9.5, 2],
    [13, -29, 2.6],
    [31, -12, 2.6],
    [33, -25, 2.6],
    [-7.8, -10, 1.3],
    [-7.8, -14.5, 1.3],
    [-7.8, -19, 1.3],
    [-8, 22, 1.4],
    [-8, 27, 1.4],
    [25, 23, 2.2],
    [30, 26, 1.8],
  ];

  constructor(canvas, onCount) {
    this.canvas = canvas;
    this.onCount = onCount;
    this.rules = false;
    this.bend = 0;
    this.loop = 0;
    this.resize();
    this.startLoop();
    this.time = Junction.TIME.arrive + Junction.TIME.grow;
    this.announce();
  }

  resize() {
    const { clientWidth: width, clientHeight: height } = this.canvas,
      sharp = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(width * sharp);
    this.canvas.height = Math.round(height * sharp);
    this.ctx = this.canvas.getContext('2d');
    this.metre = (sharp * Math.min(width, height)) / Junction.VIEW;
    if (!this.metre) return;
    this.view = new DOMMatrix()
      .translate(this.canvas.width / 2, this.canvas.height / 2)
      .rotate(Junction.TILT)
      .scale(this.metre);
    this.map = document.createElement('canvas');
    this.map.width = this.canvas.width;
    this.map.height = this.canvas.height;
    this.drawMap(this.map.getContext('2d'));
  }

  static roomAt(x, y) {
    const centre = Junction.HALF_ROAD + Junction.CORNER;
    const dx = centre - Math.abs(x),
      dy = centre - Math.abs(y);
    return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - Junction.CORNER;
  }

  static cutAtKerb(points) {
    const out = points.findIndex((p) => Junction.roomAt(p.x, p.y) < 0);
    return out < 0 ? { points, stays: true } : { points: points.slice(0, out + Junction.OVERRUN), stays: false };
  }

  static perfectPlan(side) {
    const over = side < 0 ? 18 : 11;
    const before = Junction.STOP - side * Junction.LANE - 0.6 * over;
    return { heading: 0, turn: (side * Math.PI) / 2, before, over, step: Junction.STEP };
  }

  static walk(plan, steps, rules) {
    let x = -Junction.STOP,
      y = Junction.LANE,
      heading = plan.heading,
      steer = 0;
    const points = [{ x, y, heading }];
    for (let i = 0; i < steps; i += 1) {
      const part = ((i + 0.5) * plan.step - plan.before) / plan.over;
      if (part > 0 && part < 1)
        heading += (plan.turn * (plan.step / plan.over) * Math.sin(Math.PI * part) * Math.PI) / 2;
      if (rules) steer += (Junction.correction(x, y, heading) - steer) / 3;
      heading += steer * plan.step;
      x += Math.cos(heading) * plan.step;
      y += Math.sin(heading) * plan.step;
      points.push({ x, y, heading });
    }
    return points;
  }

  static correction(x, y, heading) {
    const J = Junction,
      dx = Math.cos(heading),
      dy = Math.sin(heading);
    const aheadX = x + dx * J.LOOK_AHEAD,
      aheadY = y + dy * J.LOOK_AHEAD,
      room = J.roomAt(aheadX, aheadY);
    const growsX = J.roomAt(aheadX + 0.01, aheadY) - room,
      growsY = J.roomAt(aheadX, aheadY + 0.01) - room;
    const away = Math.sign(dx * growsY - dy * growsX) * Math.max(0, J.SAFE - room);
    const outside = Math.max(0, Math.min(1, (Math.max(Math.abs(x), Math.abs(y)) - 7) / 4));
    const along = Math.abs(x) > Math.abs(y) ? -dy * Math.sign(dx) : dx * Math.sign(dy);
    return 0.16 * away + 0.25 * outside * along;
  }

  startLoop() {
    const J = Junction,
      random = dice(J.SEED + this.loop * 7919);
    const noise = (size) => size * (random() + random() + random() - 1.5) * 2;
    this.time = 0;
    this.side = (this.loop % 3) - 1;
    this.arm = this.loop % 4;
    this.loop = (this.loop + 1) % 12;
    this.truth = J.walk(J.perfectPlan(this.side), 200, false);
    this.guesses = Array.from({ length: J.TOTAL }, (_, i) => {
      const plan = J.perfectPlan((i % 3) - 1),
        { heading, turn, before, over, step } = J.NOISE;
      plan.heading += noise(heading);
      plan.turn += noise(turn);
      plan.over *= 1 + noise(over);
      plan.step *= 1 + noise(step);
      plan.before = Math.max(J.CAR[0] / 2, plan.before + noise(before));
      return { free: J.walk(plan, J.STEPS, false), ruled: J.walk(plan, J.STEPS, true) };
    });
  }

  setRules(on) {
    this.rules = on;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) this.bend = on ? 1 : 0;
    this.announce();
  }

  announce() {
    const stay = this.guesses.filter((g) => Junction.cutAtKerb(this.rules ? g.ruled : g.free).stays).length;
    this.onCount({ stay, total: Junction.TOTAL });
  }

  step(dt) {
    const { arrive, grow, hold, follow, fade, bend } = Junction.TIME,
      arriving = this.time < arrive;
    this.time += dt;
    this.bend = Math.max(0, Math.min(1, this.bend + (this.rules ? dt : -dt) / bend));
    if (arriving && this.time >= arrive) this.announce();
    if (this.time >= arrive + grow + hold + follow + fade) this.startLoop();
  }

  draw() {
    if (!this.metre) return;
    const J = Junction,
      T = J.TIME,
      c = this.ctx,
      leaveAt = T.arrive + T.grow + T.hold;
    const progress = (start, length) => Math.max(0, Math.min(1, (this.time - start) / length));
    const arrive = progress(0, T.arrive),
      grow = progress(T.arrive, T.grow),
      leave = progress(leaveAt, T.follow);
    const visible = 1 - progress(leaveAt + T.follow, T.fade);
    c.resetTransform();
    c.drawImage(this.map, 0, 0);
    c.setTransform(this.view);
    c.rotate((this.arm * Math.PI) / 2);

    const from = J.STOP - this.edge(this.arm),
      to = J.STOP + this.edge(this.arm + this.side);
    const driven = from * (1 - arrive) ** 2 + to * leave ** 1.7;
    c.globalAlpha = visible;
    this.line([this.spot(from), this.spot(Math.min(0, driven))], J.COLOR.cobalt, 0.75, J.COLOR.white);
    c.globalAlpha = visible * (1 - 0.6 * Math.min(1, leave * 4));
    if (grow) this.drawGuesses(1 - (1 - grow) ** 2);
    c.globalAlpha = visible;
    if (leave) this.line(this.truth.slice(0, Math.ceil(driven / J.STEP)), J.COLOR.yellow, 0.8, J.COLOR.ink, [1.8, 1.5]);
    c.globalAlpha = 1;
    this.drawCar(c, this.spot(driven), J.COLOR.yellow);
  }

  edge(arm) {
    return (1.03 * (arm % 2 ? this.canvas.height : this.canvas.width)) / 2 / this.metre + Junction.CAR[0];
  }

  spot(metres) {
    if (metres <= 0) return { x: metres - Junction.STOP, y: Junction.LANE, heading: 0 };
    const at = metres / Junction.STEP,
      i = Math.min(Math.floor(at), this.truth.length - 2);
    return Junction.between(this.truth[i], this.truth[i + 1], at - i);
  }

  static between(a, b, t) {
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, heading: a.heading + (b.heading - a.heading) * t };
  }

  drawGuesses(grown) {
    const J = Junction,
      bend = this.bend * this.bend * (3 - 2 * this.bend),
      at = grown * J.STEPS,
      last = Math.ceil(at);
    const shown = this.guesses.map(({ free, ruled }) => {
      const points = free.slice(0, last + 1).map((p, i) => J.between(p, ruled[i], bend));
      points[last] = J.between(points[last - 1], points[last], at - last + 1);
      return J.cutAtKerb(points);
    });
    shown.sort((a, b) => a.stays - b.stays).forEach((g) => this.drawGuess(g));
  }

  drawGuess({ points, stays }) {
    const { white, ink, red } = Junction.COLOR,
      [colour, edge] = stays ? [white, ink] : [red, white];
    const { x, y, heading } = points[points.length - 1],
      half = stays ? 0.01 : 0.6;
    const dx = -Math.sin(heading) * half,
      dy = Math.cos(heading) * half;
    this.line(points, colour, 0.38, edge);
    this.line(
      [
        { x: x - dx, y: y - dy },
        { x: x + dx, y: y + dy },
      ],
      colour,
      stays ? 0.85 : 0.38,
      edge,
    );
  }

  line(points, colour, width, edge, dash = []) {
    const c = this.ctx;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.setLineDash(dash);
    c.beginPath();
    points.forEach((p) => c.lineTo(p.x, p.y));
    c.strokeStyle = edge;
    c.lineWidth = width + 0.28;
    c.stroke();
    c.strokeStyle = colour;
    c.lineWidth = width;
    c.stroke();
  }

  drawCar(c, { x, y, heading }, colour) {
    const [long, wide] = Junction.CAR,
      { ink, white, red } = Junction.COLOR,
      box = junctionBox.bind(null, c);
    c.save();
    c.translate(x, y);
    c.rotate(heading);
    [-2, 1.3].forEach((at) => box(ink, at, -wide / 2 - 0.2, 1.2, wide + 0.4, 0.3));
    box(colour, -long / 2, -wide / 2, long, wide, 0.95);
    [-wide / 2 + 0.35, wide / 2 - 1.05].forEach((top) => {
      box(red, -long / 2, top, 0.35, 0.7, 0.15);
      box(white, long / 2 - 0.45, top, 0.4, 0.7, 0.2);
    });
    box(ink, -2.2, -wide / 2 + 0.32, 4, wide - 0.64, 0.7);
    box(colour, -1.45, -wide / 2 + 0.6, 2.2, wide - 1.2, 0.35);
    c.restore();
  }

  drawMap(c) {
    const J = Junction,
      { sky, pale, leaf, road, white } = J.COLOR;
    c.fillStyle = road;
    c.fillRect(0, 0, this.map.width, this.map.height);
    c.setTransform(this.view);
    [sky, sky, sky, leaf].forEach((ground) => {
      junctionBox(c, pale, J.HALF_ROAD, J.HALF_ROAD, 90, 90, J.CORNER);
      junctionBox(c, ground, J.HALF_ROAD + 1.8, J.HALF_ROAD + 1.8, 90, 90, J.CORNER - 1.8);
      c.fillStyle = white;
      for (let y = 0.76; y < 8; y += 1.53) c.fillRect(9.4, y - J.HALF_ROAD, 2.4, 0.76);
      c.fillRect(12.4, 0.3 - J.HALF_ROAD, 0.5, J.HALF_ROAD - 0.45);
      for (let x = 14; x < 90; x += 3.4) c.fillRect(x, -0.13, 1.9, 0.26);
      c.rotate(Math.PI / 2);
    });
    this.drawParkAndParking(c);
    J.BUILDINGS.forEach((building) => this.drawBuilding(c, ...building));
    J.TREES.forEach((tree) => this.drawTree(c, ...tree));
  }

  drawParkAndParking(c) {
    const { pale, sky, muted, white, cobalt } = Junction.COLOR;
    c.strokeStyle = pale;
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(5, -23);
    c.quadraticCurveTo(19, -23, 21, -5);
    c.stroke();
    c.fillStyle = sky;
    c.beginPath();
    c.ellipse(25, -18, 5, 3.2, -0.4, 0, 7);
    c.fill();
    c.fillStyle = muted;
    c.fillRect(9, 9, 14, 9.5);
    c.fillStyle = white;
    [9, 13.5, 18, 22.7].forEach((x) => c.fillRect(x, 9, 0.3, 8));
    this.drawCar(c, { x: 11.4, y: 13.2, heading: Math.PI / 2 }, cobalt);
    this.drawCar(c, { x: 20.5, y: 13.2, heading: -Math.PI / 2 }, white);
  }

  drawTree(c, x, y, radius) {
    c.fillStyle = Junction.COLOR.deep;
    c.beginPath();
    c.arc(x, y, radius, 0, 7);
    c.fill();
    c.strokeStyle = Junction.COLOR.leaf;
    c.lineWidth = radius * 0.2;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(x, y, radius * 0.62, 3.4, 5);
    c.stroke();
  }

  drawBuilding(c, x, y, w, d, height, roof, middle) {
    const { COLOR } = Junction,
      lean = 1 + height * 0.014;
    const [nearX, farX] = x > 0 ? [x, x + w] : [x + w, x],
      [nearY, farY] = y > 0 ? [y, y + d] : [y + d, y];
    c.fillStyle = COLOR.muted;
    c.beginPath();
    c.moveTo(farX, nearY);
    c.lineTo(nearX, nearY);
    c.lineTo(nearX, farY);
    c.lineTo(nearX * lean, farY * lean);
    c.lineTo(farX * lean, nearY * lean);
    c.fill();
    c.save();
    c.scale(lean, lean);
    c.fillStyle = COLOR[roof];
    c.fillRect(x, y, w, d);
    c.fillStyle = COLOR[middle];
    c.fillRect(x + 1, y + 1, w - 2, d - 2);
    c.fillStyle = COLOR.muted;
    c.fillRect(x + 2.5, y + 2.5, 2.5, 2);
    c.restore();
  }
}
