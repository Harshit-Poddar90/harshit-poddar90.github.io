// Safety devices: two drawings, one of them shown at a time
import { FloorRescue, STEPS_FROM, STILL } from '../animations/floor-rescue.js';
import { WorkSite } from '../animations/work-site.js';
import { bringIntoView, byId, calm, press } from '../core/helpers.js';
import { add3D } from '../core/three-d.js';
import { letCameraFollow, loadRescueModel } from './patents.js';

const DEVICES = {
  fall: {
    canvas: 'floor-rescue',
    text: 'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.',
  },
  wearable: {
    canvas: 'work-site',
    text: 'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.',
  },
};

export function startSafetyDevices(stage) {
  const rescue = startRescue(stage);
  const site = stage.add(byId('work-site'), (canvas) => new WorkSite(canvas));
  add3D(byId('work-site'), site, async (drawing) => {
    const { MineModel } = await import('../animations/3d/mine-model.js');
    return MineModel.load(drawing);
  });
  const buttons = [...byId('safety-device').children];

  function show(name) {
    press(
      buttons,
      buttons.find((button) => button.dataset.device === name),
    );
    byId('device-text').textContent = DEVICES[name].text;
    byId('rescue-steps').hidden = name !== 'fall';
    Object.values(DEVICES).forEach(({ canvas }) => {
      byId(canvas).hidden = canvas !== DEVICES[name].canvas;
    });
    if (name === 'fall' && !calm()) rescue?.play();
  }

  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      show(button.dataset.device);
      bringIntoView(byId(DEVICES[button.dataset.device].canvas));
    }),
  );
  show('fall');
}

function startRescue(stage) {
  const canvas = byId('floor-rescue');
  const scene = stage.add(canvas, (element) => new FloorRescue(element));
  if (!scene) return null;
  const steps = [...byId('rescue-steps').children];
  let last = null;
  scene.onMoment = (story) => {
    const now = STEPS_FROM.findLastIndex((from) => story >= from);
    if (now === last) return;
    last = now;
    steps.forEach((step, i) => {
      step.classList.toggle('done', i < now);
      step.classList.toggle('now', i === now);
    });
  };
  if (calm()) scene.hold(STILL);
  canvas.addEventListener('click', () => !calm() && scene.play());
  add3D(canvas, scene, loadRescueModel).then(() => !calm() && scene.play());
  letCameraFollow(canvas, canvas, scene);
  return scene;
}
