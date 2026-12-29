// Even lines: justified text without holes
const WIDEST = 2.2;
const SPACINGS = ['', '-0.008em', '0.008em', '-0.014em', '0.014em'];
const TEXTS = 'main p, main dd, main figcaption, footer p';

const ruler = document.createElement('canvas').getContext('2d');
const checked = new WeakMap();

function widestGap(text) {
  ruler.font = getComputedStyle(text).font;
  const space = ruler.measureText(' ').width;
  const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let widest = 0;
  while (walker.nextNode()) {
    const words = walker.currentNode;
    for (let at = words.data.indexOf(' '); at >= 0; at = words.data.indexOf(' ', at + 1)) {
      range.setStart(words, at);
      range.setEnd(words, at + 1);
      widest = Math.max(widest, range.getBoundingClientRect().width);
    }
  }
  return widest / space;
}

const neighboursOf = (text) => [...text.parentElement.children].filter((other) => other.matches(TEXTS));

function hasChanged(text) {
  const now = `${text.clientWidth} ${text.textContent}`;
  if (!text.clientWidth || checked.get(text) === now) return false;
  checked.set(text, now);
  return true;
}

function setSpacing(texts, spacing) {
  texts.forEach((text) => {
    text.style.letterSpacing = spacing;
  });
}

function check(texts) {
  const changed = texts.filter(hasChanged);
  changed.forEach((text) => text.classList.remove('ragged'));
  setSpacing(changed, '');
  let loose = changed.filter((text) => getComputedStyle(text).textAlign === 'justify');
  SPACINGS.forEach((spacing) => {
    setSpacing(loose, spacing);
    loose = loose.filter((text) => widestGap(text) > WIDEST);
  });
  setSpacing(loose, '');
  loose.flatMap(neighboursOf).forEach((text) => text.classList.add('ragged'));
}

export async function startEvenLines() {
  const texts = [...document.querySelectorAll(TEXTS)];
  await document.fonts.ready;
  const watcher = new ResizeObserver((entries) => check(entries.map((entry) => entry.target)));
  texts.forEach((text) => watcher.observe(text));
  new MutationObserver(() => requestAnimationFrame(() => check(texts))).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang'],
  });
}
