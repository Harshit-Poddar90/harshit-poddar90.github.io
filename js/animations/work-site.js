// Safety wearable: a small world with a mine and a control room above it
import { ease, mix, valueAt } from '../core/maths.js';

function siteLimb([x, y], [endX, endY], bone, bend) {
  const far = Math.hypot(endX - x, endY - y) || 1,
    half = Math.min(far, 2 * bone - 0.1) / 2;
  const ux = (endX - x) / far,
    uy = (endY - y) / far,
    out = bend * Math.sqrt(bone * bone - half * half);
  return [
    [x, y],
    [x + ux * half + uy * out, y + uy * half - ux * out],
    [x + ux * half * 2, y + uy * half * 2],
  ];
}

export class WorkSite {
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
    brown: '#8D5A3B',
    tan: '#E8B48C',
  };

  static LOOP = 8;
  static LAND = -165;
  static VIEW = [0, -128, 430, 305];
  static STILL = 2.7;

  constructor(canvas) {
    this.canvas = canvas;
    this.time = WorkSite.STILL;
    this.model = null;
    this.resize();
  }

  resize() {
    const { canvas } = this,
      sharp = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * sharp),
      height = Math.round(canvas.clientHeight * sharp);
    this.ctx = canvas.getContext('2d');
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  }

  step(dt) {
    this.time = (this.time + dt) % WorkSite.LOOP;
  }

  draw() {
    const { width, height } = this.canvas,
      c = this.ctx;
    if (!width || !height) return;
    if (this.model) {
      this.drawModel();
      return;
    }
    const [middleX, middleY, wide, high] = WorkSite.VIEW,
      zoom = Math.min(width / wide, height / high);
    c.setTransform(zoom, 0, 0, zoom, width / 2 - middleX * zoom, height / 2 - middleY * zoom);
    c.lineCap = 'round';
    c.lineJoin = 'round';
    this.box('sky', middleX - 1000, middleY - 1000, 2000, 2000);
    this.drawFarAway();
    this.drawLand();
    this.drawMine(this.time);
  }

  drawModel() {
    const { canvas, ctx: c, model } = this;
    c.setTransform(1, 0, 0, 1, 0, 0);
    model.show(this);
    model.photograph(this);
    const zoom = Math.min(canvas.width / WorkSite.VIEW[2], canvas.height / WorkSite.VIEW[3]);
    const [sensor, mast] = model.places(canvas).map((place) => place.map((value) => value / zoom));
    c.setTransform(zoom, 0, 0, zoom, 0, 0);
    c.lineCap = 'round';
    this.drawMessages(this.time, sensor, mast);
  }

  fill(colour) {
    this.ctx.fillStyle = WorkSite.COLOR[colour];
    this.ctx.fill();
  }
  stroke(colour, width) {
    this.ctx.strokeStyle = WorkSite.COLOR[colour];
    this.ctx.lineWidth = width;
    this.ctx.stroke();
  }
  box(colour, ...shape) {
    this.ctx.beginPath();
    this.ctx.roundRect(...shape);
    this.fill(colour);
  }
  disc(colour, x, y, radius) {
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, 7);
    this.fill(colour);
  }
  arc(colour, width, ...shape) {
    this.ctx.beginPath();
    this.ctx.arc(...shape);
    this.stroke(colour, width);
  }
  line(colour, width, points) {
    this.ctx.beginPath();
    points.forEach(([x, y]) => this.ctx.lineTo(x, y));
    this.stroke(colour, width);
  }

  drawFarAway() {
    const { LAND } = WorkSite;
    [
      [-190, 60, 150],
      [430, -120, 130],
      [120, -130, 110],
    ].forEach((hill) => this.disc('pale', ...hill));
    [
      [190, 90, 40],
      [236, 150, 34],
      [276, 110, 48],
      [420, 130, 40],
      [466, 80, 50],
      [520, 160, 36],
    ].forEach(([x, height, width]) => this.box('pale', x, LAND - height, width, height));
    [
      [-170, -238, 1],
      [250, -330, 0.9],
      [505, -420, 1.2],
      [455, -300, 0.8],
    ].forEach(([x, y, size]) => {
      this.box('white', x - 30 * size, y - 7 * size, 60 * size, 14 * size, 7 * size);
      this.disc('white', x - 6 * size, y - 8 * size, 12 * size);
      this.disc('white', x + 10 * size, y - 6 * size, 8 * size);
    });
  }

  drawLand() {
    const c = this.ctx,
      { LAND } = WorkSite;
    this.box('muted', -500, 0, 1800, 300);
    this.box('muted', -140, LAND, 1440, 200, [50, 0, 0, 0]);
    c.beginPath();
    c.moveTo(-500, 0);
    c.lineTo(-140, 0);
    c.arcTo(-140, LAND, -90, LAND, 50);
    c.lineTo(1300, LAND);
    this.stroke('leaf', 8);
    [
      [-196, 0, 1],
      [262, LAND, 0.9],
      [330, LAND, 1.2],
      [860, LAND, 1.1],
    ].forEach(([x, y, size]) => {
      this.line('slate', 5 * size, [
        [x, y],
        [x, y - 34 * size],
      ]);
      this.disc('deep', x, y - 52 * size, 21 * size);
      this.disc('deep', x + 13 * size, y - 38 * size, 13 * size);
    });
  }

  static BODY = { torso: 32, thigh: 23, arm: 17, ankle: 4 };
  static MINER = { suit: 'light', far: 'muted', vest: 'yellow', helmet: 'yellow', boots: 'white', skin: 'brown' };

  static POSE = {
    alert: [
      [0, -0.2, 0.5, -1, 41],
      [-22, 12],
      [23, -4],
      [24, 41, 0],
      [-14, 41, 0],
    ],
    stepBack: [
      [0, 0, -0.05, 1, 42],
      [25, 6],
      [-4, 30],
      [33, 42, 0],
      [-10, 42, 0],
    ],
    admire: [
      [0, -0.14, -0.1, 1.4, 44],
      [22, 18],
      [-9, 29],
      [10, 44, 0],
      [-12, 44, 0],
    ],
    noFloor: [
      [0, -0.05, 0, 0.6, 41],
      [23, 14],
      [-14, 26],
      [21, 41, 0],
      [-24, 40, 0.1],
    ],
    slip: [
      [0.2, 0.3, 0.2, -1, 34],
      [-27, -8],
      [30, -12],
      [33, 27, -0.5],
      [-10, 44, 0.3],
    ],
    tip: [
      [0.75, 0.15, 0.2, -1, 34],
      [-26, -20],
      [33, -6],
      [38, 22, -0.4],
      [10, 43, 0.3],
    ],
    drop: [
      [1.15, 0.3, 0.3, -1, 34],
      [-31, 2],
      [31, -14],
      [34, 28, 0.2],
      [30, 12, 0],
    ],
    land: [
      [1.3, 0.35, 0.35, 0, 34],
      [-20, -20],
      [32, 6],
      [37, 20, 0.1],
      [28, 33, 0.3],
    ],
    sunk: [
      [1.2, 0.6, 0.3, 0, 34],
      [-8, 24],
      [32, -6],
      [40, 4, 0],
      [36, 18, 0.2],
    ],
    rest: [
      [1.1, 0.35, 0.2, 1, 34],
      [10, 29],
      [24, 18],
      [36, 22, 0],
      [26, 32, 0.2],
    ],
    sit: [
      [0, 0, 0, 1.5, 34],
      [22, -24],
      [-17, 25],
      [33, -7, -0.5],
      [25, -5, -0.5],
    ],
  };

  drawPerson(look, [[turn, lean, nod, smile], nearHand, farHand, nearFoot, farFoot], x, y, facing, alarm) {
    const c = this.ctx,
      { torso, thigh, arm } = WorkSite.BODY,
      apart = 7 * Math.sqrt(1 - facing * facing);
    const shoulderX = Math.sin(lean) * torso,
      shoulderY = -Math.cos(lean) * torso;
    const back = (part) => [shoulderX * facing * part, shoulderY * part];
    const limb = (colour, width, from, to, bone, bend, side) => {
      const joints = siteLimb(from, to, bone, bend).map(([jointX, jointY]) => [jointX * facing + side * apart, jointY]);
      this.line(colour, width, joints);
      return joints[2];
    };
    const drawArm = (colour, [handX, handY], side) => {
      const from = [shoulderX - 2, shoulderY],
        to = [from[0] + handX, from[1] + handY];
      const hand = limb(colour, 8, from, to, arm, -1, side * 1.4);
      this.disc(look.skin, ...hand, 4.6);
      return hand;
    };
    const drawLeg = (colour, [footX, footY, tilt], side) => {
      const [ankleX, ankleY] = limb(colour, 11, [0, 0], [footX, footY], thigh, 1, side);
      this.line(look.boots, 8, [
        [ankleX, ankleY],
        [ankleX + 9 * Math.cos(tilt) * facing, ankleY + 9 * Math.sin(tilt)],
      ]);
    };
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    drawArm(look.far, farHand, 1);
    drawLeg(look.far, farFoot, 1);
    drawLeg(look.suit, nearFoot, -1);
    const [beltX, beltY] = back(0.3),
      [chestX, chestY] = back(0.7),
      [topX, topY] = back(1);
    this.line(look.vest, 21, [back(0.14), back(0.92)]);
    this.line('white', 4, [
      [beltX - 9, beltY],
      [beltX + 9, beltY],
    ]);
    this.drawHead(look, topX + 3 * facing, topY - 16, (lean / 2 + nod) * facing, smile, facing);
    this.drawSensor(chestX + 6 * facing, chestY, alarm);
    const hand = drawArm(look.suit, nearHand, -1);
    c.restore();
    return [x + hand[0], y + hand[1]];
  }

  drawHead(look, x, y, tilt, smile, facing) {
    const c = this.ctx,
      face = 4 * facing,
      lip = 5 + 1.4 * smile;
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    this.line(look.skin, 8, [
      [-2 * facing, 4],
      [-3 * facing, 12],
    ]);
    this.disc(look.skin, 0, 0, 10);
    this.disc('ink', face - 2.8, 1, 1.4);
    this.disc('ink', face + 2.8, 1, 1.4);
    if (smile < 0) this.disc('ink', face, 5.8, -1.9 * smile);
    else
      this.line('ink', 1.4, [
        [face - 2.8, 5],
        [face - 1, lip],
        [face + 1, lip],
        [face + 2.8, 5],
      ]);
    c.beginPath();
    c.arc(0, -3, 11.5, Math.PI, 0);
    this.fill(look.helmet);
    this.line(look.helmet, 3.6, [
      [-11.5 + 2 * facing, -3],
      [11.5 + 4 * facing, -3],
    ]);
    c.restore();
  }

  drawSensor(x, y, alarm) {
    this.box('ink', x - 6, y - 6, 12, 12, 3);
    this.disc(alarm < 0 ? 'light' : 'red', x, y, 3.8);
    if (alarm >= 0) this.arc('red', 5 * (1 - alarm), x, y, 8 + 22 * alarm, 0, 7);
  }

  drawWaves(colour, [x, y], [toX, toY], parts) {
    const distance = Math.hypot(toX - x, toY - y),
      angle = Math.atan2(toY - y, toX - x);
    parts
      .filter((part) => part > 0 && part < 1)
      .forEach((part) => {
        const radius = 16 + (distance - 16) * part,
          open = Math.min(0.9, 32 / radius);
        this.arc(colour, 5.5 * Math.min(1, 6 * part, 6 - 6 * part), x, y, radius, angle - open, angle + open);
      });
  }

  static MINE = {
    stopX: 38,
    stopAt: 3.9,
    goAt: 5,
    speedIn: 82,
    speedOut: 112,
    stride: 82,
    onGround: 0.6,
    limit: 0.7,
    warned: 3.6,
    beats: 1.5,
    level: [
      [0, 0.08],
      [1.8, 0.2],
      [3.6, 0.88],
      [5.5, 0.94],
      [7.2, 0.08],
      [8, 0.08],
    ],
    cloud: [
      [0, 0.3],
      [3.9, 1],
      [5.4, 1],
      [8, 0.3],
    ],
    puffs: [
      [250, -30, 44],
      [226, -84, 38],
      [200, -28, 38],
      [180, -68, 34],
      [158, -30, 32],
      [136, -62, 27],
      [116, -26, 25],
      [96, -46, 19],
    ],
    wisps: [
      [128, -16, 18],
      [92, -14, 14],
      [70, -12, 11],
      [50, -8, 8],
    ],
    mast: [-44, -262],
  };

  static walk(distance, lean) {
    const { stride, onGround } = WorkSite.MINE,
      turns = distance / stride,
      swing = 18 * Math.cos(2 * Math.PI * turns);
    const hip = 41.6 - 1.6 * Math.cos(4 * Math.PI * turns);
    const foot = (at) => {
      const part = ((at % 1) + 1) % 1,
        forward = ease(part, onGround, 1),
        inAir = part > onGround;
      const x = stride * onGround * (inAir ? forward - 0.5 : 0.5 - part / onGround);
      const landing = -0.35 * (1 - ease(part, 0, 0.1)),
        leaving = 0.8 * ease(part, 0.32, onGround);
      const tilt = inAir ? 0.8 - 1.15 * forward : landing + leaving,
        heel = 8 * Math.max(0, tilt);
      const lift = inAir ? 6 * Math.sin((Math.PI * (part - onGround)) / (1 - onGround)) : 0;
      return [x + heel / 3, hip - heel - lift, tilt];
    };
    return [[0, lean, 0, 1, hip], [-swing, 28], [swing, 28], foot(turns), foot(turns + 0.5)];
  }

  miner(time) {
    const { stopX, stopAt, goAt, speedIn, speedOut, warned } = WorkSite.MINE;
    const soft = (since) => (since > 0 ? (since * since) / (since + 0.3) : 0);
    const before = speedIn * soft(stopAt - time),
      after = speedOut * soft(time - goAt);
    const pause = ease(time, warned + 0.15, warned + 0.45) * (1 - ease(time, goAt - 0.1, goAt + 0.3));
    const pose = mix(WorkSite.walk(after - before, after ? 0.16 : 0.07), WorkSite.POSE.alert, pause);
    const facing = 1 - 2 * ease(time, goAt - 0.35, goAt + 0.05);
    const x = stopX - before - after;
    return { pose, facing, x, y: -WorkSite.BODY.ankle - pose[0][4], distance: after - before, pause };
  }

  news(time) {
    const { limit, warned, level, cloud } = WorkSite.MINE;
    const reading = valueAt(level, time);
    const danger = reading > limit;
    return { time, reading, danger, flash: danger && time > warned, gas: valueAt(cloud, time), x: this.miner(time).x };
  }

  drawMine(time) {
    const { mast, puffs, wisps } = WorkSite.MINE;
    const { x, y, pose, facing } = this.miner(time);
    const { gas, reading, danger, flash } = this.news(time);
    this.drawTunnel();
    this.drawGas(puffs, gas, time, 1.3, 0.35);
    this.drawGas(puffs, gas, time, 1, 0.6);
    this.drawPerson(WorkSite.MINER, pose, x, y, facing, flash ? (time * 2) % 1 : -1);
    this.drawGas(wisps, gas - 0.3, time, 1, 0.8);
    this.drawMessages(time, [x, y - 24], mast);
    this.drawControlRoom({ time, reading, danger, x });
  }

  drawMessages(time, sensor, mast) {
    const { danger, flash } = this.news(time);
    if (danger && !flash) {
      const parts = [1.3, 1.1, 0.9].map((early) => (time - WorkSite.MINE.warned) / 0.5 + early);
      this.drawWaves('red', mast, sensor, parts);
    } else {
      const parts = [0, 1, 2].map((i) => (time + i / 3) % 1);
      this.drawWaves(danger ? 'red' : 'yellow', sensor, mast, parts);
    }
  }

  drawTunnel() {
    this.box('slate', -140, -128, 420, 128, [0, 30, 30, 0]);
    this.box('ink', -140, -5, 420, 5);
    [-138, -48, 42, 132, 222].forEach((x) => {
      this.box('ink', x, -128, 7, 128);
      this.box('ink', x - 9, -128, 25, 6);
    });
    [2, 182].forEach((x) => {
      this.line('ink', 2, [
        [x, -128],
        [x, -118],
      ]);
      this.disc('yellow', x, -113, 5);
    });
  }

  drawGas(puffs, amount, time, size, strength) {
    const c = this.ctx;
    c.beginPath();
    puffs.forEach(([x, y, radius], i) => {
      const grown = ease(amount * 1.6 - i * 0.09, 0, 0.9),
        drift = ((time * Math.PI) / 4) * (1 + (i % 2)) + i;
      const puffX = x + 9 * Math.sin(drift),
        puffY = y + 4 * Math.cos(drift);
      c.moveTo(puffX, puffY);
      c.arc(puffX, puffY, grown * size * radius, 0, 7);
    });
    c.globalAlpha = strength;
    this.fill('leaf');
    c.globalAlpha = 1;
  }

  drawControlRoom(news) {
    const c = this.ctx,
      { LAND } = WorkSite,
      [mastX, mastY] = WorkSite.MINE.mast;
    this.line('slate', 3, [
      [mastX - 12, LAND],
      [mastX, mastY],
      [mastX + 12, LAND],
    ]);
    this.line('slate', 2, [
      [mastX - 9, LAND - 22],
      [mastX + 6, LAND - 46],
      [mastX - 4, LAND - 68],
    ]);
    this.disc(news.danger ? 'red' : 'cobalt', mastX, mastY, 6);
    this.box('white', 0, LAND - 94, 212, 94, 4);
    this.box('slate', -6, LAND - 98, 224, 8, 4);
    [this.drawGasLevel, this.drawMap, this.drawPulse].forEach((instrument, i) => {
      c.save();
      c.translate(9 + i * 66, LAND - 81);
      this.box(news.danger ? 'red' : 'ink', 0, 0, 62, 62, 6);
      c.clip();
      instrument.call(this, news);
      c.restore();
    });
  }

  drawGasLevel({ time, reading, danger }) {
    const c = this.ctx,
      colour = danger ? 'white' : 'leaf',
      height = (level) => 57 - 50 * level,
      top = height(reading) + 8;
    const limit = height(WorkSite.MINE.limit);
    c.beginPath();
    c.roundRect(6, 6, 50, 50, 4);
    c.clip();
    [8, 23, 38, 53].forEach((x) => this.disc(colour, x, top + 2 * Math.sin(time * Math.PI + x), 9));
    this.box(colour, 0, top, 62, 62);
    c.setLineDash([4, 5]);
    this.line(danger ? 'red' : 'white', 2.4, [
      [7, limit],
      [58, limit],
    ]);
    c.setLineDash([]);
  }

  drawMap({ time, x, danger }) {
    const road = danger ? 'ink' : 'slate',
      dotX = 14 + (x + 150) * 0.17;
    const dotY = 46 - 16 * Math.max(0, Math.min(1, (dotX - 18) / 12));
    this.line(road, 9, [
      [-4, 46],
      [18, 46],
      [30, 30],
      [66, 30],
    ]);
    this.line(road, 9, [
      [30, 30],
      [30, 10],
      [44, 10],
    ]);
    this.disc(danger ? 'white' : 'light', dotX, dotY, 5 + 4 * ((time * 1.5) % 1));
    this.disc('yellow', dotX, dotY, 4.5);
  }

  drawPulse({ time, danger }) {
    const heartBeat = [
      [0.3, 36],
      [0.36, 41],
      [0.42, 12],
      [0.5, 50],
      [0.56, 36],
    ];
    const heightAt = (x) => valueAt(heartBeat, ((time + x / 40) * WorkSite.MINE.beats) % 1);
    this.line(
      danger ? 'white' : 'yellow',
      2.6,
      Array.from({ length: 43 }, (_, i) => [i * 1.5, heightAt(i * 1.5)]),
    );
  }
}
