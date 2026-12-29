// Helmet signals: a photo of a worker, and what the helmet and the wearable would send
import { showPhoto, whenNear } from '../core/helpers.js';

const NIGHT = '#0e1a2e';
const YELLOW = '#ffd23f';
const TURN = Math.PI * 2;
const HEART = new Path2D(
  'M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z',
);
const PIN = new Path2D(
  'M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z',
);
const GAS = new Path2D(
  'M0 224c0 53 43 96 96 96l336 0c44.2 0 80-35.8 80-80s-35.8-80-80-80c-2.7 0-5.300 .1-8 .4C408 96 354 48 288 48c-51 0-95 29-117 71C158 114 143 112 128 112C57 112 0 160 0 224zM64 368l384 0 0 48-384 0zM128 448l384 0 0 48-384 0z',
);

export class HelmetSignals {
  constructor(canvas) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    this.clock = 2.2;
    this.photo = new Image();
    whenNear(canvas, () => showPhoto(this.photo, 'images/patents/site.webp', () => this.draw()));
    this.resize();
  }

  resize() {
    const { clientWidth, clientHeight } = this.canvas;
    this.sharpness = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = clientWidth * this.sharpness;
    this.canvas.height = clientHeight * this.sharpness;
  }

  step(seconds) {
    this.clock += seconds;
  }

  draw() {
    const { pen, canvas, sharpness } = this;
    const [width, height] = [canvas.width / sharpness, canvas.height / sharpness];
    if (!width || !height) return;
    pen.setTransform(sharpness, 0, 0, sharpness, 0, 0);
    pen.fillStyle = NIGHT;
    pen.fillRect(0, 0, width, height);
    pen.lineCap = 'round';
    pen.lineJoin = 'round';
    const isWide = width > 700;
    const photo = isWide ? { width: Math.round(width * 0.5), height } : { width, height: height - 150 };
    const helmet = this.drawPhoto(photo, isWide);
    const lines = isWide
      ? { left: width * 0.54, right: width, top: height - 158, gap: 62 }
      : { left: 0, right: width, top: height - 124, gap: 50 };
    this.drawWaves(helmet, isWide ? width * 0.22 : width * 0.5);
    [this.gas, this.place, this.pulse].forEach((line, i) => this.drawLine(line, i, lines));
  }

  drawPhoto({ width, height }, isWide) {
    const { pen, photo } = this;
    const [ratio, focusX, focusY] = [960 / 639, 0.43, 0.56];
    const scale = Math.max(width / ratio, height) * (isWide ? 1.04 : 1);
    const [photoW, photoH] = [scale * ratio, scale];
    const left = Math.min(0, Math.max(width - photoW, width * (isWide ? 0.42 : 0.4) - photoW * focusX));
    const top = Math.min(0, Math.max(height - photoH, height * 0.5 - photoH * focusY));
    pen.save();
    pen.beginPath();
    pen.rect(0, 0, width, height);
    pen.clip();
    if (photo.naturalWidth) pen.drawImage(photo, left, top, photoW, photoH);
    pen.fillStyle = 'rgba(14, 26, 46, 0.28)';
    pen.fillRect(0, 0, width, height);
    const fade = isWide
      ? pen.createLinearGradient(width * 0.55, 0, width * 0.98, 0)
      : pen.createLinearGradient(0, height * 0.6, 0, height);
    fade.addColorStop(0, 'rgba(14, 26, 46, 0)');
    fade.addColorStop(1, NIGHT);
    pen.fillStyle = fade;
    pen.fillRect(0, 0, width, height);
    pen.restore();
    return [left + photoW * 0.452, top + photoH * 0.375];
  }

  drawWaves([x, y], reach) {
    const { pen, clock } = this;
    pen.strokeStyle = YELLOW;
    [0, 1, 2, 3].forEach((i) => {
      const share = (clock * 0.28 + i / 4) % 1;
      pen.globalAlpha = Math.min(1, share * 8) * (1 - share) ** 1.3;
      pen.lineWidth = 3.5;
      pen.beginPath();
      pen.arc(x, y, 14 + reach * share, -0.75, 0.6);
      pen.stroke();
    });
    pen.globalAlpha = 1;
    pen.fillStyle = NIGHT;
    pen.beginPath();
    pen.arc(x, y, 10, 0, TURN);
    pen.fill();
    pen.fillStyle = YELLOW;
    pen.beginPath();
    pen.arc(x, y, 6, 0, TURN);
    pen.fill();
  }

  drawLine(line, index, { left, right, top, gap }) {
    const { pen, clock } = this;
    const y = top + index * gap;
    const { icon, colour, height } = line;
    pen.save();
    pen.translate(left, y - 11);
    pen.scale(22 / 512, 22 / 512);
    pen.fillStyle = colour;
    pen.fill(icon, 'evenodd');
    pen.restore();
    const [from, to] = [left + 44, right - 12];
    const at = (x) => y - 30 * height(clock - (to - x) / 110);
    const fade = pen.createLinearGradient(from, 0, to, 0);
    fade.addColorStop(0, `${colour}30`);
    fade.addColorStop(0.5, colour);
    pen.strokeStyle = fade;
    pen.lineWidth = 2.5;
    pen.beginPath();
    for (let x = from; x <= to; x += 1.5) pen.lineTo(x, at(x));
    pen.stroke();
    pen.fillStyle = colour;
    pen.beginPath();
    pen.arc(to, at(to), 5.5, 0, TURN);
    pen.fill();
  }

  gas = {
    icon: GAS,
    colour: '#ffd23f',
    height: (time) => 0.18 * Math.sin(time * 1.1) + 0.16 * Math.sin(time * 2.3 + 1) + 0.07 * Math.sin(time * 6),
  };
  place = {
    icon: PIN,
    colour: '#9db8ff',
    height: (time) => {
      const step = Math.floor(time / 1.3);
      const level = (n) => 0.42 * Math.sin(n * 2.4);
      const share = Math.min(1, Math.max(0, ((time / 1.3 - step) * 1.3) / 0.35));
      return level(step - 1) + (level(step) - level(step - 1)) * share * share * (3 - 2 * share);
    },
  };
  pulse = {
    icon: HEART,
    colour: '#ff8172',
    height: (time) => {
      const beat = (((time * 1.15) % 1) + 1) % 1;
      const bump = (at, wide, high) => high * Math.exp(-(((beat - at) / wide) ** 2));
      return (
        bump(0.2, 0.045, 0.14) +
        bump(0.36, 0.014, -0.2) +
        bump(0.4, 0.018, 0.85) +
        bump(0.445, 0.017, -0.35) +
        bump(0.66, 0.06, 0.2)
      );
    },
  };
}
