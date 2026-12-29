// Small helpers used all over the page

const NEAR = '900px';
const WINDOW = window.top === window ? null : document;

export const byId = (id) => document.getElementById(id);

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const nextTurn = () => new Promise((done) => setTimeout(done));

export function savedChoice(name) {
  try {
    return localStorage.getItem(`hp.${name}`);
  } catch {
    return null;
  }
}

export function saveChoice(name, value) {
  try {
    localStorage.setItem(`hp.${name}`, value);
  } catch {
    // Not remembered. Everything else still works.
  }
}

export function whenSeen(element, callback) {
  const watcher = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      callback();
    },
    { threshold: 0.2 },
  );
  watcher.observe(element);
}

export function whenNear(element, callback) {
  const watcher = new IntersectionObserver(
    (entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
      watcher.disconnect();
      callback();
    },
    { root: WINDOW, rootMargin: NEAR },
  );
  watcher.observe(element);
}

export async function showPhoto(image, src, draw) {
  image.src = src;
  try {
    await image.decode();
    draw();
  } catch {
    console.info(`The photo ${src} could not be loaded`);
  }
}

export function bringIntoView(element) {
  const box = element.getBoundingClientRect();
  const isVisible = box.top >= 60 && box.bottom <= window.innerHeight;
  if (!isVisible) element.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
}

export function press(buttons, chosen) {
  buttons.forEach((button) => button.setAttribute('aria-pressed', button === chosen));
}
