// Patents: the net that catches a worker, and the helmet that sends what it measures
import { CameraView } from '../animations/camera-view.js';
import { HelmetSignals } from '../animations/helmet-signals.js';
import { BEST_MOMENT, BOX, FLOOR, HALF, NetRescue, REACH } from '../animations/net-rescue.js';
import { byId, calm } from '../core/helpers.js';
import { add3D } from '../core/three-d.js';
import { startViewer } from './viewer.js';

export function startPatents(stage) {
  startRescue(stage);
  stage.add(byId('helmet-signals'), (canvas) => new HelmetSignals(canvas));
}

export async function loadRescueModel(rescue) {
  const { RescueModel } = await import('../animations/3d/rescue-model.js');
  return RescueModel.load(rescue, { storey: FLOOR, box: BOX, half: HALF, reach: REACH });
}

function startRescue(stage) {
  const canvas = byId('rescue-scene');
  const box = byId('rescue');
  const scene = stage.add(canvas, (element) => new NetRescue(element));
  if (!scene) return;
  const camera = stage.add(byId('camera-view'), (element) => new CameraView(element, scene));
  const showTime = startViewer(box, canvas, scene);
  const showStep = startSteps(scene.plan);
  scene.onMoment = (story) => {
    showTime(story);
    showStep(story);
    if (calm()) camera?.draw();
  };
  const isLoaded = add3D(canvas, scene, loadRescueModel);

  if (calm()) {
    scene.hold(BEST_MOMENT);
    return;
  }
  let isReady = true;
  const watcher = new IntersectionObserver(
    ([{ isIntersecting, intersectionRatio }]) => {
      if (!isIntersecting) isReady = true;
      if (!isReady || intersectionRatio < 0.7 || scene.eyes.isHeld) return;
      isReady = false;
      scene.play();
    },
    { threshold: [0, 0.7] },
  );
  isLoaded.then(() => watcher.observe(canvas));
  letCameraFollow(byId('patents'), canvas, scene);
}

function startSteps({ begin, seen }) {
  const steps = [...byId('camera-steps').children];
  const from = [begin, begin + 0.5, seen];
  return (story) => {
    const now = from.findLastIndex((time) => story >= time);
    steps.forEach((step, i) => {
      step.classList.toggle('done', i < now);
      step.classList.toggle('now', i === now);
    });
  };
}

export function letCameraFollow(box, canvas, scene) {
  box.addEventListener('pointermove', ({ clientX, clientY, pointerType }) => {
    if (pointerType !== 'mouse') return;
    const { left, top, width, height } = canvas.getBoundingClientRect();
    const share = (value) => Math.max(-1, Math.min(1, value));
    scene.goal = { x: share(((clientX - left) / width) * 2 - 1), y: share(((clientY - top) / height) * 2 - 1) };
  });
  box.addEventListener('pointerleave', () => {
    scene.goal = { x: 0, y: 0 };
  });
}
