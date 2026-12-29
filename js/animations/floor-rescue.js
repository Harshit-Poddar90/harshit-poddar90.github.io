// Floor rescue: the same device in a building with four floors
import { BOX, FLOOR, NetRescue } from './net-rescue.js';
import { ease, valueAt } from '../core/maths.js';

const FROM_THE_FOURTH = {
  begin: -1.7,
  seen: 0.62,
  opens: 0.9,
  land: 1.47,
  rest: 3.3,
  end: 7.4,
  slow: 0.2,
  floors: [-1, 0, 1, 2],
  seesFrom: 2,
  roof: 5 * FLOOR,
  start: 2 * FLOOR + BOX.top,
  edge: BOX.front,
};
export const STILL = 1.3;

const VIEWS = [
  [0.1, [6.7, 7.6, 5.4]],
  [0.86, [3, 7.6, 10.4]],
  [1.6, [2.7, 7.6, 10]],
  [2.7, [0.75, 7.6, 5.9]],
];
export const STEPS_FROM = [FROM_THE_FOURTH.seen, 0.7, FROM_THE_FOURTH.opens, FROM_THE_FOURTH.land];

const FONT = "'Familjen Grotesk', 'Helvetica Neue', Arial, sans-serif";

export class FloorRescue extends NetRescue {
  constructor(canvas) {
    super(canvas, FROM_THE_FOURTH);
    this.best = STILL;
    this.playing = true;
  }

  step(dt) {
    super.step(dt);
    if (this.story === this.plan.end) this.play();
  }

  view() {
    const [z, wide, high] = valueAt(VIEWS, this.story);
    return { z, wide, high, middle: [0.5, 0.52] };
  }

  draw() {
    super.draw();
    const { begin, end } = this.plan;
    const dark = 1 - ease(this.story, begin, begin + 0.35) * (1 - ease(this.story, end - 0.35, end));
    if (dark <= 0) return;
    this.ctx.globalAlpha = dark;
    this.ctx.fillStyle = '#0e1a2e';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.globalAlpha = 1;
  }

  drawTower() {
    super.drawTower();
    this.plan.floors.forEach((floor) => this.drawNumber(floor));
  }

  drawNumber(floor) {
    const { seen, opens, seesFrom } = this.plan;
    const c = this.ctx;
    const [side, height] = [-2.35, floor * FLOOR + 0.55];
    const [x, y] = this.see(side, -0.55, height);
    const [alongX, alongY] = this.see(side, -1.55, height);
    const [upX, upY] = this.see(side, -0.55, height + 1);
    c.save();
    c.transform((alongX - x) / 100, (alongY - y) / 100, (x - upX) / 100, (y - upY) / 100, x, y);
    const isSeeing = floor === seesFrom && this.story > seen;
    const isCatching = floor === 0 && this.story > opens;
    c.fillStyle = isSeeing ? '#ffd23f' : isCatching ? '#5bea93' : 'rgba(207, 224, 240, 0.4)';
    c.font = `700 190px ${FONT}`;
    c.textAlign = 'left';
    c.textBaseline = 'alphabetic';
    c.fillText(String(floor + 2), 0, 0);
    c.restore();
  }
}
