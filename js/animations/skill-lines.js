// Skill lines: the curves between the skills and the places where they were used
import { ease } from '../core/maths.js';

const TRAVEL = 0.55;
const REST = 2.2;
const LANE = 6;

export class SkillLines {
  constructor(canvas, links) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    this.links = links;
    this.clock = 0;
    this.shownAt = -9;
    this.name = '';
    this.resize();
  }

  show(name) {
    this.name = name;
    this.shownAt = this.clock;
    this.measure();
  }

  resize() {
    this.sharpness = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = this.canvas.clientWidth * this.sharpness;
    this.canvas.height = this.canvas.clientHeight * this.sharpness;
    this.measure();
  }

  measure() {
    const field = this.canvas.getBoundingClientRect();
    if (!field.width || !this.links.length) return;
    const groups = this.links[0].from.closest('.skill-groups').getBoundingClientRect().right - field.left;
    const boxes = new Map();
    const boxOf = (button) => {
      if (!boxes.has(button)) boxes.set(button, button.getBoundingClientRect());
      return boxes.get(button);
    };
    this.quiet = new Path2D();
    this.lit = [];
    this.links.forEach((link) => {
      const from = boxOf(link.from);
      const to = boxOf(link.to);
      const way = wayAbove(from, field);
      const start = way.at(-1);
      const edge = [Math.max(start[0], groups), start[1]];
      const end = [to.left - field.left, to.top + to.height / 2 - field.top];
      const bend = (end[0] - edge[0]) * 0.5;
      const curve = [edge, [edge[0] + bend, edge[1]], [end[0] - bend, end[1]], end];
      this.quiet.moveTo(...edge);
      this.quiet.bezierCurveTo(...curve[1], ...curve[2], ...end);
      if (link.skill !== this.name && link.place !== this.name) return;
      const straight = Array.from({ length: 12 }, (_, i) => mixed(start, edge, (i + 1) / 12));
      const points = [...way, ...straight, ...Array.from({ length: 33 }, (_, i) => pointOn(curve, i / 32))];
      this.lit.push(link.place === this.name ? points.reverse() : points);
    });
  }

  step(seconds) {
    this.clock += seconds;
  }

  draw() {
    const { pen, canvas, sharpness } = this;
    pen.setTransform(sharpness, 0, 0, sharpness, 0, 0);
    pen.clearRect(0, 0, canvas.width, canvas.height);
    if (!this.quiet) return;
    const style = getComputedStyle(canvas);
    const colour = (name) => style.getPropertyValue(name).trim();
    pen.lineCap = 'round';
    pen.lineWidth = 1.2;
    pen.strokeStyle = colour('--line-quiet');
    pen.stroke(this.quiet);

    const age = this.clock - this.shownAt;
    const grown = this.clock ? ease(age / TRAVEL) : 1;
    pen.lineWidth = 3;
    pen.strokeStyle = colour('--line-bright');
    this.lit.forEach((points) => strokeUpTo(pen, points, grown));
    const share = age < TRAVEL ? grown : ease((age % (TRAVEL + REST)) / TRAVEL);
    if (!this.clock || share >= 1) return;
    pen.fillStyle = colour('--dot');
    pen.lineWidth = 2.5;
    this.lit.forEach((points) => {
      pen.beginPath();
      pen.arc(...placeAt(points, share), 6, 0, Math.PI * 2);
      pen.fill();
      pen.stroke();
    });
  }
}

const mixed = (a, b, share) => a.map((value, axis) => value + (b[axis] - value) * share);

function wayAbove(box, field) {
  const x = box.right - field.left - 18;
  const y = box.top - field.top;
  return [
    [x, y],
    [x, y - LANE + 3],
    [x + 1, y - LANE + 1],
    [x + 3, y - LANE],
  ];
}

function placeAt(points, share) {
  const place = share * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(place));
  return mixed(points[i], points[i + 1], place - i);
}

function strokeUpTo(pen, points, share) {
  const last = Math.floor(share * (points.length - 1));
  pen.beginPath();
  points.slice(0, last + 1).forEach((point) => pen.lineTo(...point));
  pen.lineTo(...placeAt(points, share));
  pen.stroke();
}

function pointOn([a, b, c, d], share) {
  const rest = 1 - share;
  return [0, 1].map(
    (axis) =>
      rest ** 3 * a[axis] + 3 * rest ** 2 * share * b[axis] + 3 * rest * share ** 2 * c[axis] + share ** 3 * d[axis],
  );
}
