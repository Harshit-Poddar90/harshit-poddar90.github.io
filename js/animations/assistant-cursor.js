// Assistant cursor: the second mouse pointer on the page. Harshit's assistant moves it
import { calm } from '../core/helpers.js';
import { clamp, mix } from '../core/maths.js';

const SIZE = 112;
const TIP = 48;
const ARROW = [
  [0, 0],
  [25.5, 9.5],
  [14.2, 14.2],
  [9.5, 25.5],
];
const PULL = { x: 270, y: 205 };
const READING = 4;
const CLICK = 0.45;
const TRAIL = { pieces: 14, life: 0.3, width: 7 };

export class AssistantCursor {
  constructor(canvas, trail) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.trail = Array.from({ length: TRAIL.pieces }, () => {
      const piece = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      trail.append(piece);
      return piece;
    });
    this.way = [];
    this.clock = 0;
    this.pressedAt = -9;
    this.isWorking = false;
    this.isPointing = false;
    this.isReading = false;
    this.glow = 0;
    this.lean = 0;
    this.size = { w: 28, h: 28 };
    this.position = null;
    this.target = { x: 0, y: 0 };
    this.speed = { x: 0, y: 0 };
    this.onMove = () => {};
    this.resize();
  }

  resize() {
    this.scale = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = SIZE * this.scale;
    this.canvas.height = SIZE * this.scale;
  }

  startAt(x, y) {
    this.position = { x, y };
    this.speed = { x: 0, y: 0 };
    this.way = [];
  }
  flyTo(x, y) {
    this.target = { x, y };
    if (this.position && !calm()) return;
    if (this.position?.x === x && this.position?.y === y) return;
    this.startAt(x, y);
    this.onMove(this.position);
  }
  press() {
    if (!calm()) this.pressedAt = this.clock;
  }
  isThere() {
    return Math.hypot(this.target.x - this.position.x, this.target.y - this.position.y) < 6;
  }

  step(seconds) {
    this.clock += seconds;
    if (!this.position) return;
    const drift = this.isPointing ? 0 : 2.5;
    const rest = { x: Math.sin(this.clock * 0.9) * drift, y: Math.sin(this.clock * 1.4) * drift };
    ['x', 'y'].forEach((axis) => {
      const strength = PULL[axis] * (this.isReading ? READING : 1);
      for (let half = 0; half < 2; half += 1) {
        const pull = (this.target[axis] + rest[axis] - this.position[axis]) * strength;
        const brake = this.speed[axis] * 1.9 * Math.sqrt(strength);
        this.speed[axis] += ((pull - brake) * seconds) / 2;
        this.position[axis] += (this.speed[axis] * seconds) / 2;
      }
    });
    const ease = Math.min(1, seconds * 12);
    this.lean = mix(this.lean, clamp(this.speed.x / 5200, -0.3, 0.3), ease);
    this.glow = mix(this.glow, this.isWorking ? 1 : 0, ease / 2);
    this.leaveTrail();
    this.onMove(this.position);
  }

  leaveTrail() {
    this.way.push({ ...this.position, at: this.clock });
    while (this.way.length > 1 && this.clock - this.way[0].at > TRAIL.life) this.way.shift();
    const point = (share) => this.way[Math.round(share * (this.way.length - 1))];
    this.trail.forEach((piece, i) => {
      const from = point(i / TRAIL.pieces);
      const to = point((i + 1) / TRAIL.pieces);
      const share = (i + 1) / TRAIL.pieces;
      const isMoving = Math.hypot(from.x - to.x, from.y - to.y) > 1.5;
      Object.entries({ x1: from.x, y1: from.y, x2: to.x, y2: to.y }).forEach(([name, value]) =>
        piece.setAttribute(name, value.toFixed(1)),
      );
      piece.setAttribute('stroke-width', (share * TRAIL.width).toFixed(1));
      piece.setAttribute('opacity', isMoving ? (share * share * 0.75).toFixed(2) : 0);
    });
  }

  draw() {
    const { ctx, clock, scale } = this;
    const sincePress = (clock - this.pressedAt) / CLICK;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.translate(TIP, TIP);
    this.drawGlow();
    if (sincePress < 1) this.drawClick(sincePress);

    const press = sincePress < 0.5 ? Math.sin(Math.PI * 2 * sincePress) * 0.18 : 0;
    ctx.scale(1 - press, 1 - press);
    ctx.rotate(this.lean);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ARROW.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.lineWidth = 6.6;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    const paint = ctx.createLinearGradient(0, 0, 18, 22);
    paint.addColorStop(0, '#2C57EA');
    paint.addColorStop(0.55, '#142450');
    paint.addColorStop(1, '#0B1428');
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = paint;
    ctx.stroke();
    ctx.fillStyle = paint;
    ctx.fill();
  }

  drawGlow() {
    if (this.glow < 0.02) return;
    const { ctx } = this;
    const radius = 36 + 6 * Math.sin(this.clock * 5);
    const light = ctx.createRadialGradient(9, 9, 2, 9, 9, radius);
    light.addColorStop(0, `rgba(92, 146, 255, ${0.6 * this.glow})`);
    light.addColorStop(1, 'rgba(92, 146, 255, 0)');
    ctx.fillStyle = light;
    ctx.fillRect(-TIP, -TIP, SIZE, SIZE);
  }

  drawClick(share) {
    const { ctx } = this;
    ctx.globalAlpha = 1 - share;
    ctx.beginPath();
    ctx.arc(0, 0, 6 + 28 * Math.sqrt(share), 0, Math.PI * 2);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#5C92FF';
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}
