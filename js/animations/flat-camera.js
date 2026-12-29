// Flat camera: the view of the camera in the box, for devices without 3D graphics
import { BOX, FLOOR } from './net-rescue.js';

const UP = 0.36;
const OPEN = 1.85;
const BIRD_SECONDS = 2;

export function paintFlatCamera(rescue, floor, canvas) {
  const pen = canvas.getContext('2d');
  const { width, height } = canvas;
  const sky = pen.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#1d3a66');
  sky.addColorStop(0.7, '#d9a27c');
  sky.addColorStop(0.72, '#3a4356');
  sky.addColorStop(1, '#232c40');
  pen.fillStyle = sky;
  pen.fillRect(0, 0, width, height);

  const bird = paintBird(rescue, floor, canvas);
  const { pose, y, z } = rescue.worker();
  const [out, high] = [y - BOX.front - 0.06, z - floor * FLOOR - BOX.top + 0.05];
  const depth = out * Math.cos(UP) + high * Math.sin(UP);
  if (depth < 0.25) return { bird, person: null };
  const metre = height / 2 / Math.tan(OPEN / 2) / depth;
  const [x, middle] = [width / 2, height / 2 - (high * Math.cos(UP) - out * Math.sin(UP)) * metre];
  const size = 0.95 * metre;
  if (middle + size < 0 || middle - size > height) return { bird, person: null };
  pen.save();
  pen.translate(x, middle);
  pen.scale(metre / 60, metre / 60);
  const painter = Object.create(rescue, { ctx: { value: pen } });
  painter.drawPerson(rescue.constructor.WORKER, pose, 0, 0, 1, -1);
  pen.restore();
  const inside = (value, end) => Math.max(4, Math.min(end - 4, value));
  return {
    bird,
    person: {
      left: inside(x - size, width),
      right: inside(x + size, width),
      top: inside(middle - size, height),
      bottom: inside(middle + size, height),
    },
  };
}

function paintBird({ story, plan }, floor, canvas) {
  const share = (story - plan.begin) / BIRD_SECONDS;
  if (share > 1 || floor !== plan.seesFrom) return null;
  const pen = canvas.getContext('2d');
  const size = canvas.width * 0.035;
  const [x, y] = [canvas.width * (0.97 - 0.94 * share), canvas.height * (0.34 - 0.06 * share)];
  const wing = size * 0.7 * Math.sin(story * 17);
  pen.strokeStyle = '#ffffff';
  pen.lineWidth = size * 0.22;
  pen.lineJoin = 'round';
  pen.beginPath();
  pen.moveTo(x - size, y - wing);
  pen.lineTo(x, y);
  pen.lineTo(x + size, y - wing);
  pen.stroke();
  return { left: x - size * 1.3, right: x + size * 1.3, top: y - size, bottom: y + size };
}
