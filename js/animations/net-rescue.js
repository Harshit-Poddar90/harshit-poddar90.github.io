// Net rescue: the registered fall protection device at work
import { clamp, ease, mix, valueAt } from '../core/maths.js';
import { Eyes } from './eyes.js';
import { paintFlatCamera } from './flat-camera.js';
import { WorkSite } from './work-site.js';

export const FLOOR = 2.9;

const FROM_THE_ROOF = {
  begin: -1.7,
  slowFrom: 0.62,
  seen: 0.9,
  opens: 1.02,
  land: 1.42,
  rest: 3.4,
  end: 7,
  slow: 0.24,
  floors: [-1, 0, 1],
  seesFrom: 1,
  roof: 5.4,
  start: 5.4,
  edge: 0,
};
export const BEST_MOMENT = 1.28;
const DEVICE = [0, 1.7, 0];

export const HALF = 2;
export const BOX = { back: 0.1, front: 1.16, bottom: -0.27, top: 0.25 };
export const REACH = 2.5;
const LANDING = { x: 0.1, y: 2.5 };
const PERSON = 1 / 60;
const CABLE = -HALF - 0.18;

const GREY = { top: '#9aa2b1', front: '#747b8c', side: '#3a4256', under: '#262d3f' };
const EDGE = '#141b2c';
const YELLOW = '#ffd23f';
const SAFE = '#5bea93';

export class NetRescue extends WorkSite {
  constructor(canvas, plan = FROM_THE_ROOF) {
    super(canvas);
    this.plan = plan;
    this.drop = plan.start + 0.53;
    this.gravity = (2 * this.drop) / plan.land ** 2;
    this.story = plan.begin;
    this.playing = false;
    this.steppedAt = 0;
    this.look = { x: 0, y: 0 };
    this.goal = { x: 0, y: 0 };
    this.model = null;
    this.best = BEST_MOMENT;
    this.detail = DEVICE;
    this.eyes = new Eyes();
    this.onMoment = () => {};
  }

  play() {
    this.story = this.plan.begin;
    this.playing = true;
  }
  pause() {
    this.playing = false;
  }
  hold(story) {
    this.story = story;
    this.playing = false;
    this.draw();
  }

  floorOfCamera() {
    const { opens, land, seesFrom } = this.plan;
    return this.story < mix(opens, land, 0.25) ? seesFrom : 0;
  }

  lookThroughCamera(canvas) {
    const { seen, land } = this.plan;
    const floor = this.floorOfCamera();
    const { bird, person } = this.model ? this.model.lookFrom(floor, canvas) : paintFlatCamera(this, floor, canvas);
    const isSafe = this.story > land + 0.55;
    const name = this.story > seen && !isSafe ? 'fall' : 'person';
    return [bird && { ...bird, name: 'bird' }, person && { ...person, name, isSafe }].filter(Boolean);
  }

  step(dt) {
    this.steppedAt = performance.now();
    this.advance(dt);
  }

  stepUnseen(dt) {
    if (performance.now() - this.steppedAt < 100) return;
    this.advance(dt);
    this.model?.show(this);
    this.onMoment(this.story);
  }

  advance(dt) {
    const soft = 1 - Math.exp(-dt * 5);
    this.look.x += (this.goal.x - this.look.x) * soft;
    this.look.y += (this.goal.y - this.look.y) * soft;
    this.eyes.step(dt);
    if (!this.playing) return;
    const { seen, land, end, slow, slowFrom = seen } = this.plan;
    const isSlow = this.story > slowFrom && this.story < land - 0.03;
    this.story = Math.min(end, this.story + dt * (isSlow ? slow : 1));
    if (this.story === end) this.playing = false;
  }

  view() {
    const { width, height } = this.canvas;
    return { z: 2.35, wide: 6.9, high: 10, middle: [width > height * 0.72 ? 0.43 : 0.49, 0.535] };
  }

  aim() {
    const { width, height } = this.canvas;
    const { z, wide, high, middle } = this.view();
    const far = 17;
    const own = {
      turn: 0.62 + this.look.x * 0.16,
      up: (this.model ? 0.19 : 0.3) + this.look.y * 0.09,
      far,
      focus: Math.min(width / wide, height / high) * far,
      target: [0, 1, z],
    };
    const { turn, up, focus, target, far: distance } = this.eyes.see(own);
    const back = [-Math.sin(turn) * Math.cos(up), Math.cos(turn) * Math.cos(up), Math.sin(up)];
    this.eye = target.map((value, i) => value + back[i] * distance);
    this.right = [-Math.cos(turn), -Math.sin(turn), 0];
    this.up = [Math.sin(turn) * Math.sin(up), -Math.cos(turn) * Math.sin(up), Math.cos(up)];
    this.back = back;
    this.target = target;
    this.focus = focus;
    this.middle = [width * middle[0], height * middle[1]];
  }

  metresPerPixel() {
    return Math.hypot(this.eye[0], this.eye[1] - 2, this.eye[2]) / this.focus;
  }

  see(x, y, z) {
    const from = [x - this.eye[0], y - this.eye[1], z - this.eye[2]];
    const along = (axis) => from[0] * axis[0] + from[1] * axis[1] + from[2] * axis[2];
    const zoom = this.focus / -along(this.back);
    return [this.middle[0] + along(this.right) * zoom, this.middle[1] - along(this.up) * zoom, zoom];
  }

  face(colour, corners, edge = EDGE) {
    const c = this.ctx;
    c.beginPath();
    corners.forEach((corner) => c.lineTo(...this.see(...corner).slice(0, 2)));
    c.closePath();
    c.fillStyle = colour;
    c.fill();
    if (!edge) return;
    c.strokeStyle = edge;
    c.lineWidth = this.thin;
    c.stroke();
  }

  block([x0, x1], [y0, y1], [z0, z1], shade = GREY) {
    if (this.eye[2] < z0)
      this.face(shade.under, [
        [x0, y0, z0],
        [x1, y0, z0],
        [x1, y1, z0],
        [x0, y1, z0],
      ]);
    if (this.eye[2] > z1)
      this.face(shade.top, [
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1],
      ]);
    if (this.eye[0] < x0)
      this.face(shade.side, [
        [x0, y0, z0],
        [x0, y1, z0],
        [x0, y1, z1],
        [x0, y0, z1],
      ]);
    if (this.eye[0] > x1)
      this.face(shade.side, [
        [x1, y0, z0],
        [x1, y1, z0],
        [x1, y1, z1],
        [x1, y0, z1],
      ]);
    this.face(shade.front, [
      [x0, y1, z0],
      [x1, y1, z0],
      [x1, y1, z1],
      [x0, y1, z1],
    ]);
  }

  draw() {
    const { width, height } = this.canvas;
    const c = this.ctx;
    if (!width || !height) return;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, width, height);
    c.lineCap = 'round';
    c.lineJoin = 'round';
    this.aim();
    if (this.model) this.drawModel();
    else this.drawFlat();
    this.drawFrame();
    this.onMoment(this.story);
  }

  drawModel() {
    this.model.show(this);
    this.model.photograph(this, this.canvas);
    this.at = this.see(...this.model.at);
  }

  drawFlat() {
    this.thin = Math.max(1, this.focus / 17 / 80);
    this.drawTower();
    this.drawSignal();
    this.plan.floors.forEach((floor) => this.drawBalcony(floor, floor ? 0 : this.reach()));
    this.drawPath();
    this.drawWorker();
    if (this.story > this.plan.land) this.drawNet(0, 1, 7);
    this.drawSight();
  }

  reach() {
    const { opens, land } = this.plan;
    const time = (this.story - opens) / (land - opens);
    return valueAt(
      [
        [0, 0],
        [0.55, 1.05],
        [0.75, 0.98],
        [0.9, 1],
      ],
      time,
    );
  }

  drawTower() {
    const { roof, floors } = this.plan;
    const [x0, x1, y0, low] = [-2.35, 2.35, -3.2, -9];
    const c = this.ctx;
    this.face(
      '#1f2d49',
      [
        [x0, y0, low],
        [x0, 0, low],
        [x0, 0, roof],
        [x0, y0, roof],
      ],
      null,
    );
    this.face(
      '#8fa9c4',
      [
        [x0, y0, roof],
        [x1, y0, roof],
        [x1, 0, roof],
        [x0, 0, roof],
      ],
      null,
    );
    const wall = c.createLinearGradient(0, this.see(0, 0, roof)[1], 0, this.see(0, 0, -3)[1]);
    wall.addColorStop(0, '#5b7da0');
    wall.addColorStop(1, '#324b6a');
    this.face(
      wall,
      [
        [x0, 0, low],
        [x1, 0, low],
        [x1, 0, roof],
        [x0, 0, roof],
      ],
      null,
    );
    floors.forEach((floor) => {
      const [bottom, top] = [floor * FLOOR + 0.4, floor * FLOOR + 2.12];
      [
        [-1.75, -0.1],
        [0.1, 1.75],
      ].forEach(([a, b]) =>
        this.face(
          '#cfe0f0',
          [
            [a, 0, bottom],
            [b, 0, bottom],
            [b, 0, top],
            [a, 0, top],
          ],
          '#27405f',
        ),
      );
    });
  }

  signalShare() {
    const { seen, opens } = this.plan;
    return clamp((this.story - seen - 0.02) / (opens - seen - 0.02));
  }

  drawSignal() {
    const { land, seesFrom } = this.plan;
    const from = seesFrom * FLOOR;
    const c = this.ctx;
    const run = this.signalShare();
    const line = (colour, width, to) => {
      c.beginPath();
      [[-HALF, 0.3, from], [CABLE, 0, from], [CABLE, 0, to], ...(to ? [] : [[-HALF, 0.3, 0]])].forEach((point) =>
        c.lineTo(...this.see(...point).slice(0, 2)),
      );
      c.strokeStyle = colour;
      c.lineWidth = this.see(CABLE, 0, from)[2] * width;
      c.stroke();
    };
    line(EDGE, 0.07, 0);
    if (!run) return;
    c.globalAlpha = 1 - ease(this.story, land + 0.3, land + 1);
    line(YELLOW, 0.1, from * (1 - run));
    c.globalAlpha = 1;
  }

  drawBalcony(floor, reach) {
    const { back, front, bottom, top } = BOX;
    const { seen, opens, seesFrom, start } = this.plan;
    const z = floor * FLOOR;
    this.drawShadow(z, reach);
    this.block([-HALF, HALF], [back, front], [z + bottom, z + top]);
    const open = [
      [-HALF + 0.16, z + bottom + 0.1],
      [HALF - 0.16, z + bottom + 0.1],
      [HALF - 0.16, z + top - 0.1],
      [-HALF + 0.16, z + top - 0.1],
    ];
    this.face(
      '#1a2133',
      open.map(([x, height]) => [x, front, height]),
    );
    this.drawPole(z, 1, reach);
    if (reach > 0.02) this.drawNet(z, reach);
    this.drawPole(z, -1, reach);
    const isAwake = (floor === seesFrom && this.story > seen - 0.05) || (!floor && this.story > opens);
    [top - 0.05, bottom + 0.05].forEach((height) => this.drawCamera(z + height, isAwake));
    if (z + top < start) this.block([-HALF, HALF], [0, front], [z + top, z + top + 1.05]);
  }

  drawCamera(z, isAwake) {
    const c = this.ctx;
    const [x, y, zoom] = this.see(0, BOX.front, z);
    c.beginPath();
    c.arc(x, y, zoom * (isAwake ? 0.085 : 0.05), 0, 7);
    c.fillStyle = isAwake ? YELLOW : '#0b1120';
    c.fill();
  }

  drawPole(z, side, reach) {
    if (reach < 0.02) return;
    const part = (REACH / 3) * reach;
    const centre = side * (HALF - 0.31);
    const sections = [0, 1, 2].map((i) => {
      const half = 0.14 - i * 0.02;
      return [
        [centre - half, centre + half],
        [BOX.front + i * part, BOX.front + (i + 1) * part],
        [z - half, z + half],
      ];
    });
    sections.forEach((section) => this.block(...section, { ...GREY, top: '#c3cad6', front: '#8f97a8' }));
  }

  netHeight(across, out) {
    const hangs = (1 - across ** 2) * Math.sin(Math.PI * (0.15 + 0.7 * out));
    const x = across * (HALF - 0.45);
    const y = BOX.front + out * REACH;
    const near = Math.exp(-((x - LANDING.x) ** 2 / 0.75 + (y - LANDING.y) ** 2 / 0.6));
    return -0.1 * hangs - this.push() * (0.25 * hangs + 0.75 * near) * (1 - across ** 4);
  }

  push() {
    const since = this.story - this.plan.land;
    if (since <= 0) return 0;
    const fade = Math.exp(-2.6 * since);
    return 0.3 * (1 - fade * Math.cos(7.5 * since)) + 0.42 * fade * Math.sin(7.5 * since);
  }

  drawNet(z, reach, firstRow = 0) {
    const c = this.ctx;
    const [columns, rows, fine] = [20, 11, 24];
    const isCalm = z !== 0;
    const place = (across, out) => [
      across * (HALF - 0.45),
      BOX.front + out * reach * REACH,
      z + (isCalm ? 0 : this.netHeight(across, out)),
    ];
    const thread = (point) => {
      for (let i = 0; i <= fine; i += 1) {
        const [x, y] = this.see(...point(i / fine));
        if (i) c.lineTo(x, y);
        else c.moveTo(x, y);
      }
    };
    c.beginPath();
    for (let i = 0; i <= columns; i += 1) thread((t) => place((i / columns) * 2 - 1, mix(firstRow / rows, 1, t)));
    for (let i = firstRow; i <= rows; i += 1) thread((t) => place(t * 2 - 1, i / rows));
    const zoom = this.see(0, 2, z)[2];
    c.strokeStyle = 'rgba(14, 22, 40, 0.55)';
    c.lineWidth = zoom * 0.055;
    c.stroke();
    c.strokeStyle = '#ffffff';
    c.lineWidth = zoom * 0.026;
    c.stroke();
  }

  drawShadow(z, reach) {
    if (reach < 0.02) return;
    const low = z - 0.3 - 1.1 * reach;
    this.face(
      'rgba(12, 20, 38, 0.3)',
      [
        [-HALF, 0, z - 0.2],
        [HALF, 0, z - 0.2],
        [HALF, 0, low],
        [-HALF, 0, low],
      ],
      null,
    );
  }

  worker() {
    const { story } = this;
    const { land, rest, start, edge } = this.plan;
    const { POSE } = WorkSite;
    const poses = [
      [-1.45, POSE.admire],
      [-1.15, POSE.stepBack],
      [-0.85, POSE.admire],
      [-0.6, POSE.admire],
      [-0.3, POSE.noFloor],
      [0, POSE.slip],
      [0.45, POSE.tip],
      [land - 0.05, POSE.drop],
      [land + 0.08, POSE.land],
      [land + 0.3, POSE.sunk],
      [land + 1.1, POSE.rest],
      [rest, POSE.sit],
    ];
    const [body, [handX, handY], ...others] = valueAt(poses, story);
    const waves = ease(story, rest, rest + 0.2) * (1 - ease(story, rest + 3, rest + 3.4));
    const wave = 8 * Math.sin((story - rest) * 9) * waves;
    const pose = [body, [handX + wave, handY], ...others];
    if (story < 0) {
      const y = valueAt(
        [
          [-1.45, -1.05],
          [-1.15, -0.4],
          [-0.6, -0.4],
          [-0.3, -0.05],
          [0, 0.1],
        ],
        story,
      );
      return { pose, y: edge + y, z: start + (body[4] + WorkSite.BODY.ankle) * PERSON };
    }
    pose[1][1] += story < land ? 7 * Math.sin(story * 26) : 0;
    return { pose, ...this.flight(Math.min(story, land)), ...(story < land ? {} : { z: this.caughtAt() }) };
  }

  caughtAt() {
    return 0.2 + this.netHeight(LANDING.x / (HALF - 0.45), (LANDING.y - BOX.front) / REACH);
  }

  flight(time) {
    const { edge, land } = this.plan;
    const share = 1 - Math.max(0, 1 - time / land) ** 1.6;
    return { y: mix(edge + 0.1, LANDING.y, share), z: 0.2 + this.drop - (this.gravity * time ** 2) / 2 };
  }

  drawWorker() {
    const c = this.ctx;
    const { pose, y: out, z } = this.worker();
    const [x, y, zoom] = this.see(LANDING.x, out, z);
    this.at = [x, y, zoom];
    c.save();
    c.translate(x, y);
    c.scale(zoom * PERSON, zoom * PERSON);
    const { rest } = this.plan;
    const facing = mix(1, -0.85, ease(this.story, rest - 0.9, rest));
    this.drawPerson(NetRescue.WORKER, pose, 0, 0, facing, -1);
    c.restore();
  }
  static WORKER = { suit: 'cobalt', far: 'slate', vest: 'yellow', helmet: 'yellow', boots: 'white', skin: 'brown' };
  drawSensor() {}

  drawPath() {
    const { seen, land } = this.plan;
    const c = this.ctx;
    const until = Math.min(this.story, land);
    c.globalAlpha = 1 - ease(this.story, land + 0.2, land + 0.9);
    c.fillStyle = YELLOW;
    for (let time = 0.12; time < until && this.story > seen; time += 0.058) {
      const { y: out, z } = this.flight(time);
      const [x, y, zoom] = this.see(LANDING.x, out, z);
      c.beginPath();
      c.arc(x, y, zoom * 0.05, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
  }

  drawSight() {
    const { seen, land, seesFrom } = this.plan;
    const { story, ctx: c } = this;
    const sight = story < seen ? 0 : 1 - ease(story, land, land + 0.4);
    if (sight <= 0) return;
    const { x, middle, halfW, halfH } = this.frameAround();
    const [cameraX, cameraY] = this.see(0, BOX.front, seesFrom * FLOOR + BOX.top - 0.05);
    const corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([a, b]) => [x + a * halfW, middle + b * halfH]);
    const straight = Math.atan2(middle - cameraY, x - cameraX);
    const turned = corners.map(([cornerX, cornerY]) => {
      const angle = Math.atan2(cornerY - cameraY, cornerX - cameraX) - straight;
      return [Math.atan2(Math.sin(angle), Math.cos(angle)), cornerX, cornerY];
    });
    turned.sort(([a], [b]) => a - b);
    c.beginPath();
    c.moveTo(cameraX, cameraY);
    c.lineTo(turned[0][1], turned[0][2]);
    c.lineTo(turned[3][1], turned[3][2]);
    c.closePath();
    c.globalAlpha = 0.24 * sight;
    c.fillStyle = YELLOW;
    c.fill();
    c.globalAlpha = 1;
  }

  frameAround() {
    const { seen, land } = this.plan;
    const [hipX, y, zoom] = this.at;
    const snap = mix(1.7, 1, ease(this.story, seen, seen + 0.035));
    if (this.model) return { x: hipX, middle: y, halfW: 0.98 * zoom * snap, halfH: 0.8 * zoom * snap };
    const x = hipX + (this.story < land ? 0.14 * zoom : 0);
    return { x, middle: y - 0.1 * zoom, halfW: 0.82 * zoom * snap, halfH: 0.86 * zoom * snap };
  }

  drawFrame() {
    const { seen, land, rest } = this.plan;
    const { story, ctx: c } = this;
    if (story < seen) return;
    const zoom = this.at[2];
    const { x, middle, halfW, halfH } = this.frameAround();
    const isSafe = story > land + 0.55;
    c.globalAlpha = 1 - ease(story, rest + 0.6, rest + 1.2);
    c.strokeStyle = isSafe ? SAFE : YELLOW;
    c.lineWidth = Math.min(6 * (window.devicePixelRatio || 1), zoom * 0.055);
    const arm = 0.36 * zoom;
    [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].forEach(([a, b]) => {
      const [cornerX, cornerY] = [x + a * halfW, middle + b * halfH];
      c.beginPath();
      c.moveTo(cornerX - a * arm, cornerY);
      c.lineTo(cornerX, cornerY);
      c.lineTo(cornerX, cornerY - b * arm);
      c.stroke();
    });
    c.globalAlpha = 1;
  }
}
