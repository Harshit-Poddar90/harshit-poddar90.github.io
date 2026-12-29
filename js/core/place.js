// Place: brings visitors back to where they were, once the whole page is there
const KEY = 'hp.place';
const FIRST_SCREEN = 100;

function read() {
  try {
    return Number(sessionStorage.getItem(KEY));
  } catch {
    return 0;
  }
}

function save() {
  try {
    sessionStorage.setItem(KEY, Math.round(window.scrollY));
  } catch {
    // Not remembered. The page starts at the top.
  }
}

export function letBrowserKeepPlace() {
  window.history.scrollRestoration = 'auto';
}

export function savedPlace() {
  const [{ type } = {}] = performance.getEntriesByType('navigation');
  const isReturning = type === 'reload' || type === 'back_forward';
  const height = isReturning ? read() : 0;
  const target = document.getElementById(window.location.hash.slice(1));
  const isAtTop = height < FIRST_SCREEN && (isReturning || !target || target.id === 'top');
  window.history.scrollRestoration = 'manual';
  window.addEventListener('pagehide', () => {
    window.history.scrollRestoration = 'manual';
    save();
  });
  if (isAtTop) return null;

  let hasMoved = false;
  ['wheel', 'touchmove', 'keydown'].forEach((name) =>
    window.addEventListener(name, () => (hasMoved = true), { once: true, passive: true }),
  );
  return {
    goBack() {
      if (hasMoved) return;
      if (isReturning) window.scrollTo({ top: height, behavior: 'instant' });
      else target.scrollIntoView({ behavior: 'instant' });
    },
  };
}
