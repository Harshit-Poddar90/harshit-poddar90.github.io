// Backdrop: starts the quiet network behind the page and tells it where the mouse is
import { Backdrop, READING_WIDTH } from '../animations/backdrop.js';
import { byId, calm } from '../core/helpers.js';

export function startBackdrop(stage) {
  if (calm()) return;
  const backdrop = stage.add(byId('backdrop'), (canvas) => new Backdrop(canvas));
  if (!backdrop) return;
  const isWide = window.matchMedia(`(min-width: ${READING_WIDTH + 1}px)`);
  const adapt = () => stage.setRunning(byId('backdrop'), isWide.matches);
  isWide.addEventListener('change', adapt);
  adapt();
  window.addEventListener(
    'pointermove',
    ({ clientX, clientY, pointerType }) => {
      if (pointerType === 'mouse') backdrop.mouse = { x: clientX, y: clientY };
    },
    { passive: true },
  );
  window.addEventListener('pointerdown', ({ clientX, clientY }) => backdrop.call(clientX, clientY), { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    backdrop.mouse = null;
  });
  new MutationObserver(() => backdrop.readColours()).observe(document.documentElement, {
    attributeFilter: ['data-theme'],
  });
}
