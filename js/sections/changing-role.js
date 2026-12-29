// First screen: types one job title after the other, like in a text editor
import { byId, calm } from '../core/helpers.js';

const TYPE_MS = 55;
const ERASE_MS = 28;
const READ_MS = 2000;
const OFF_SCREEN_MS = 600;

export function startChangingRole() {
  if (calm()) return;
  const shown = byId('role');
  const titles = [...byId('role-titles').children];
  shown.dataset.keep = '';
  shown.classList.add('typing');

  let isOnScreen = true;
  new IntersectionObserver(([entry]) => {
    isOnScreen = entry.isIntersecting;
  }).observe(shown);

  let current = 0;
  let isErasing = true;
  const next = () => {
    if (!isOnScreen) return OFF_SCREEN_MS;
    const title = titles[current].textContent;
    if (isErasing) {
      shown.textContent = shown.textContent.slice(0, -1);
      if (shown.textContent) return ERASE_MS;
      isErasing = false;
      current = (current + 1) % titles.length;
      return TYPE_MS;
    }
    shown.textContent = title.slice(0, shown.textContent.length + 1);
    if (shown.textContent.length < title.length) return TYPE_MS;
    isErasing = true;
    return READ_MS;
  };
  const tick = () => setTimeout(tick, next());
  setTimeout(tick, READ_MS);
}
