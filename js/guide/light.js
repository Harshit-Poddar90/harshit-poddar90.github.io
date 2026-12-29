// Light: marks what the assistant reads, says or presses right now
import { mix } from '../core/maths.js';

const SPACE = { word: 3, item: 7, reading: 3 };
const GLIDE_MS = 170;

const slowDown = (share) => 1 - (1 - share) ** 3;

export class Light {
  constructor(element) {
    this.element = element;
    this.box = null;
    this.shown = null;
  }

  show(box, look, round = 0) {
    this.from = this.box ? this.shown : null;
    this.startedAt = performance.now();
    this.box = box;
    this.look = look;
    this.element.className = `guide-light ${look}`;
    this.element.style.borderRadius = look === 'item' ? `${round + SPACE.item}px` : '';
    this.follow();
  }

  hide() {
    this.box = null;
    this.element.className = 'guide-light';
  }

  follow() {
    if (!this.box) return;
    const space = SPACE[this.look];
    const { left, top, right, bottom } = this.box();
    const goal = { x: left - space, y: top - space, w: right - left + 2 * space, h: bottom - top + 2 * space };
    const share = this.from ? slowDown(Math.min(1, (performance.now() - this.startedAt) / GLIDE_MS)) : 1;
    const now = {};
    Object.keys(goal).forEach((key) => {
      now[key] = share < 1 ? mix(this.from[key], goal[key], share) : goal[key];
    });
    this.shown = now;
    const { style } = this.element;
    style.transform = `translate(${now.x.toFixed(1)}px, ${now.y.toFixed(1)}px)`;
    style.width = `${Math.max(0, now.w).toFixed(1)}px`;
    style.height = `${Math.max(0, now.h).toFixed(1)}px`;
  }
}
