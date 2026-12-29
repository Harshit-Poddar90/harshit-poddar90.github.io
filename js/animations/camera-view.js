// Camera view: what the camera in the box sees, and the frames that the model draws around it
import { ease, mix } from '../core/maths.js';

const YELLOW = '#ffd23f';
const WHITE = '#ffffff';
const SAFE = '#5bea93';
const COLUMNS = 14;
const PICTURES_PER_SECOND = 30;
const LOOKS_PER_SECOND = 2.5;
const SMALL_TEXT = 13;
const SIGN = [100, 34];
const FONT = "600 1px 'IBM Plex Mono', monospace";

export class CameraView {
  constructor(canvas, rescue) {
    this.canvas = canvas;
    this.rescue = rescue;
    this.resize();
  }

  resize() {
    const { canvas } = this;
    this.sharp = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * this.sharp);
    canvas.height = Math.round(canvas.clientHeight * this.sharp);
    this.pen = canvas.getContext('2d');
    this.drawnAt = 0;
  }

  step(seconds) {
    this.rescue.stepUnseen(seconds);
  }

  draw() {
    const { canvas, pen, rescue } = this;
    if (!canvas.width || !canvas.height) return;
    if (rescue.isLoading) {
      pen.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    const now = performance.now();
    if (rescue.playing && now - this.drawnAt < 900 / PICTURES_PER_SECOND) return;
    this.drawnAt = now;
    pen.setTransform(1, 0, 0, 1, 0, 0);
    const found = rescue.lookThroughCamera(canvas);
    this.drawGrid(found);
    found.forEach((thing) => this.drawFrame(thing));
    this.drawSign();
  }

  colourOf({ name, isSafe }) {
    if (name === 'bird') return WHITE;
    if (isSafe) return SAFE;
    return name === 'fall' ? YELLOW : '#8fb6ff';
  }

  drawGrid(found) {
    const { canvas, pen, rescue } = this;
    const cell = canvas.width / COLUMNS;
    const rows = Math.ceil(canvas.height / cell);
    const look = 1 - ((((rescue.story * LOOKS_PER_SECOND) % 1) + 1) % 1);
    pen.lineWidth = this.sharp;
    pen.strokeStyle = `rgba(255, 255, 255, ${0.1 + 0.22 * look ** 3})`;
    pen.beginPath();
    for (let column = 1; column < COLUMNS; column += 1) {
      pen.moveTo(column * cell, 0);
      pen.lineTo(column * cell, canvas.height);
    }
    for (let row = 1; row < rows; row += 1) {
      pen.moveTo(0, row * cell);
      pen.lineTo(canvas.width, row * cell);
    }
    pen.stroke();
    found.forEach((thing) => {
      const { left, top, right, bottom } = thing;
      pen.globalAlpha = thing.name === 'bird' ? 0.08 : 0.12;
      pen.fillStyle = this.colourOf(thing);
      for (let x = Math.floor(left / cell); x * cell < right; x += 1)
        for (let y = Math.floor(top / cell); y * cell < bottom; y += 1) pen.fillRect(x * cell, y * cell, cell, cell);
    });
    pen.globalAlpha = 1;
  }

  drawFrame(thing) {
    const { pen, sharp, canvas } = this;
    const { left, top, right, bottom, name } = thing;
    const isBird = name === 'bird';
    const colour = this.colourOf(thing);
    pen.strokeStyle = colour;
    pen.lineWidth = (isBird ? 1.5 : 3) * sharp;
    pen.setLineDash(isBird ? [5 * sharp, 4 * sharp] : []);
    pen.strokeRect(left, top, right - left, bottom - top);
    pen.setLineDash([]);

    const size = SMALL_TEXT * sharp;
    pen.font = FONT.replace('1px', `${size}px`);
    pen.textBaseline = 'middle';
    pen.textAlign = 'left';
    const wide = pen.measureText(name).width + 12 * sharp;
    const x = Math.max(0, Math.min(canvas.width - wide, left - pen.lineWidth / 2));
    const isUnderSign = left < SIGN[0] * sharp && top - size * 1.55 < SIGN[1] * sharp;
    const y = top > size * 1.6 && !isUnderSign ? top - size * 1.55 : Math.min(bottom, canvas.height - size * 1.6);
    pen.fillStyle = isBird ? 'rgba(14, 26, 46, 0.8)' : colour;
    pen.fillRect(x, y, wide, size * 1.55);
    pen.fillStyle = isBird ? WHITE : '#0e1a2e';
    pen.fillText(name, x + 6 * sharp, y + size * 0.8);
  }

  drawSign() {
    const { pen, sharp, rescue } = this;
    const size = SMALL_TEXT * sharp;
    const text = `CAM ${rescue.floorOfCamera() + 2}`;
    pen.font = FONT.replace('1px', `${size}px`);
    const wide = pen.measureText(text).width;
    pen.fillStyle = 'rgba(14, 26, 46, 0.72)';
    pen.fillRect(8 * sharp, 8 * sharp, wide + 30 * sharp, size * 1.7);
    pen.fillStyle = '#ff5a4d';
    pen.globalAlpha = mix(0.35, 1, ease(Math.sin(rescue.story * 6), -0.3, 0.3));
    pen.beginPath();
    pen.arc(19 * sharp, 8 * sharp + size * 0.85, 4.5 * sharp, 0, 7);
    pen.fill();
    pen.globalAlpha = 1;
    pen.fillStyle = WHITE;
    pen.textAlign = 'left';
    pen.textBaseline = 'middle';
    pen.fillText(text, 29 * sharp, 8 * sharp + size * 0.9);
  }
}
