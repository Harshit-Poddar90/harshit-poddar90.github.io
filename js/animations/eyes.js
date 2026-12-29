// Eyes: the camera of a scene, and what the visitor does with it
import { clamp, ease, mix } from '../core/maths.js';

const LIMIT = { turn: [-1.35, 1.35], up: [-0.42, 1.35], far: [2.2, 30], side: [-4, 6], out: [-1, 6], height: [-5, 15] };
const PARTS = ['turn', 'up', 'far', 'focus', 'target'];
const blend = (a, b, share) => Object.fromEntries(PARTS.map((name) => [name, mix(a[name], b[name], share)]));

export class Eyes {
  constructor() {
    this.goal = null;
    this.now = null;
    this.held = 0;
  }

  get isHeld() {
    return this.goal !== null;
  }

  see(own) {
    this.own = own;
    if (!this.now) return own;
    return blend(own, this.now, ease(this.held));
  }

  hold() {
    if (this.goal) return;
    this.now = this.see(this.own);
    this.goal = { ...this.now, target: [...this.now.target] };
    this.held = 1;
  }
  release() {
    this.goal = null;
  }

  step(dt) {
    if (this.goal) {
      const soft = 1 - Math.exp(-dt * 11);
      this.now = blend(this.now, this.goal, soft);
    } else if (this.now) {
      this.held = Math.max(0, this.held - dt / 0.8);
      if (!this.held) this.now = null;
    }
  }
  jump() {
    if (this.goal) this.now = { ...this.goal, target: [...this.goal.target] };
    else this.now = null;
  }

  turnBy(turn, up) {
    this.hold();
    this.goal.turn = clamp(this.goal.turn + turn, ...LIMIT.turn);
    this.goal.up = clamp(this.goal.up + up, ...LIMIT.up);
  }

  zoomBy(factor, around = null) {
    this.hold();
    const before = this.goal.far;
    this.goal.far = clamp(before * factor, ...LIMIT.far);
    const part = 1 - this.goal.far / before;
    if (around) this.moveTo(this.goal.target.map((value, i) => value + (around[i] - value) * part));
    return Math.abs(part) > 0.001;
  }

  slideBy(right, up) {
    this.hold();
    const { turn, up: tilt, target } = this.goal;
    this.moveTo([
      target[0] - Math.cos(turn) * right + Math.sin(turn) * Math.sin(tilt) * up,
      target[1] - Math.sin(turn) * right - Math.cos(turn) * Math.sin(tilt) * up,
      target[2] + Math.cos(tilt) * up,
    ]);
  }
  moveTo([x, y, z]) {
    this.goal.target = [clamp(x, ...LIMIT.side), clamp(y, ...LIMIT.out), clamp(z, ...LIMIT.height)];
  }
}
