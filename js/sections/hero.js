// First screen: the opening and the Earth with its agents
import { AgentGlobe } from '../animations/earth.js';
import { playOpening } from '../animations/opening.js';
import { byId } from '../core/helpers.js';

const LONGEST_OPENING = 4000;

export function startHero(stage, onOpen) {
  const earth = stage.add(byId('earth'), (canvas) => new AgentGlobe(canvas));
  if (earth) connectEarth(stage, earth);
  runOpening(earth, onOpen);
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

function runOpening(earth, onOpen) {
  const cover = byId('opening');
  const page = document.documentElement;
  let stop = () => {};
  let isOver = false;
  const end = () => {
    stop();
    page.classList.remove('opening-soon');
    if (!isOver) onOpen();
    isOver = true;
  };
  if (!earth || !page.classList.contains('opening-soon') || window.scrollY > 100) {
    end();
    return;
  }
  cover.addEventListener('click', end);
  ['keydown', 'wheel', 'touchmove'].forEach((name) =>
    window.addEventListener(name, end, { once: true, passive: true }),
  );
  setTimeout(end, LONGEST_OPENING);
  try {
    stop = playOpening(cover, earth, end);
  } catch (problem) {
    console.error('The opening could not start', problem);
    end();
  }
}
