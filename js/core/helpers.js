// Small helpers used all over the page

export const byId = (id) => document.getElementById(id);

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

export function bringIntoView(element) {
  const box = element.getBoundingClientRect();
  const isVisible = box.top >= 60 && box.bottom <= window.innerHeight;
  if (!isVisible) element.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
}

export function press(buttons, chosen) {
  buttons.forEach((button) => button.setAttribute('aria-pressed', button === chosen));
}
