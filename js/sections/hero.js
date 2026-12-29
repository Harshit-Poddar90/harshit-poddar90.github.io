// First screen: the opening and the Earth with its agents
import { AgentGlobe } from '../animations/earth.js';
import { playOpening } from '../animations/opening.js';
import { byId } from '../core/helpers.js';

const LATEST_OPENING = 900;

export function startEarth(stage) {
  const earth = stage.add(byId('earth'), (canvas) => new AgentGlobe(canvas));
  if (earth) connectEarth(stage, earth);
  return earth;
}

function connectEarth(stage, earth) {
  const canvas = byId('earth');
  const placeOf = (event) => {
    const box = canvas.getBoundingClientRect();
    return [event.clientX - box.left, event.clientY - box.top];
  };
  canvas.addEventListener('pointerdown', (event) => {
    canvas.setPointerCapture(event.pointerId);
    earth.hold(event.clientX, event.clientY);
  });
  canvas.addEventListener('pointermove', (event) => {
    earth.drag(event.clientX, event.clientY);
    if (event.pointerType === 'mouse') earth.pointer = placeOf(event);
    stage.drawIfPaused(earth);
  });
  canvas.addEventListener('pointerup', () => earth.release());
  ['pointerleave', 'pointercancel'].forEach((name) =>
    canvas.addEventListener(name, () => {
      earth.release();
      earth.pointer = null;
    }),
  );
  canvas.addEventListener('click', (event) => {
    earth.breakAt(...placeOf(event));
    stage.drawIfPaused(earth);
  });
}

export const showPage = () => document.documentElement.classList.remove('opening-soon');

export function startOpening(earth) {
  const cover = byId('opening');
  const isHidden = getComputedStyle(cover).visibility === 'hidden';
  const isTooLate = isHidden || performance.now() > LATEST_OPENING || window.scrollY > 100;
  return new Promise((open) => {
    let stop = () => {};
    const end = () => {
      stop();
      showPage();
      open();
    };
    if (!earth || isTooLate || !document.documentElement.classList.contains('opening-soon')) {
      end();
      return;
    }
    cover.addEventListener('click', end);
    ['keydown', 'wheel', 'touchmove'].forEach((name) =>
      window.addEventListener(name, end, { once: true, passive: true }),
    );
    try {
      cover.style.animation = 'none';
      stop = playOpening(cover, earth, end);
    } catch (problem) {
      console.error('The opening could not start', problem);
      end();
    }
  });
}
