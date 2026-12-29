// Sections: tells which section of the page is on the screen
const READING_LINE = 0.4;
const NEAR_TOP = 40;

export function watchSections(onChange) {
  const sections = [...document.querySelectorAll('header[id], main > section[id], footer[id]')];
  let current = null;
  const look = () => {
    const line = window.innerHeight * READING_LINE;
    const isAtEnd = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - NEAR_TOP;
    let now = sections.findLast((section) => section.getBoundingClientRect().top <= line);
    if (window.scrollY < NEAR_TOP || !now) [now] = sections;
    else if (isAtEnd) now = sections.at(-1);
    if (now === current) return;
    current = now;
    onChange(now);
  };
  window.addEventListener('scroll', look, { passive: true });
  window.addEventListener('resize', look);
  look();
}
