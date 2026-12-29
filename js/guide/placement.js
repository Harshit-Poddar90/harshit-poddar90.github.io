// Placement: where exactly the cursor points, and where its note hides the least
const BAR = 84;
const GAP = 14;
const EDGE = 12;
const SMALL = { w: 460, h: 92 };
const KNOB = 30;
const COLUMNS = 9;
const ROWS = 14;

const bottomOf = (selector) => document.querySelector(selector).getBoundingClientRect().bottom;
const clamp = (value, low, high) => Math.max(low, Math.min(Math.max(low, high), value));
const rect = (left, top, w, h) => ({ left, top, right: left + w, bottom: top + h });
const overlap = (a, b) =>
  Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) *
  Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
const distance = (a, b) =>
  Math.hypot(Math.max(0, a.left - b.right, b.left - a.right), Math.max(0, a.top - b.bottom, b.top - a.bottom));

export function freeView() {
  const menu = Math.max(0, bottomOf('.hire-me'), bottomOf('#menu-links')) + 8;
  return { left: 0, top: menu, right: document.documentElement.clientWidth, bottom: window.innerHeight - BAR };
}

export function isInView(box) {
  const { top, right } = freeView();
  const isBetween = box.bottom > top + 8 && box.top < window.innerHeight - 8;
  return box.width > 0 && isBetween && box.right > 0 && box.left < right;
}

export function tipOn(box, isWord) {
  const { width, height, left, top, bottom } = box;
  const isSmall = width <= SMALL.w && height <= SMALL.h;
  let x = left + width / 2;
  let y = top + height / 2;
  if (isWord) {
    x = left + width * 0.72;
    y = bottom - 4;
  } else if (isSmall && width > KNOB) {
    x = left + width - 12;
    y = bottom - Math.min(12, height / 3);
  }
  return { x: clamp(x, 6, document.documentElement.clientWidth - 30), y: clamp(y, 6, window.innerHeight - 30) };
}

export function noteSpot({ thing, keepFree, texts, note: { w, h } }) {
  const view = { ...freeView(), bottom: window.innerHeight - EDGE };
  const bar = document.querySelector('#guide-form').getBoundingClientRect();
  const lastX = Math.max(EDGE, view.right - w - EDGE);
  const lastY = Math.max(view.top, view.bottom - h);
  const inView = (x, y) => rect(clamp(x, EDGE, lastX), clamp(y, view.top, lastY), w, h);
  const middle = { x: (thing.left + thing.right - w) / 2, y: (thing.top + thing.bottom - h) / 2 };
  const places = [
    inView(thing.left, thing.bottom + GAP),
    inView(thing.right + GAP, middle.y),
    inView(thing.left - w - GAP, middle.y),
    inView(thing.left, thing.top - h - GAP),
    inView(middle.x, thing.bottom + GAP),
  ];
  for (let row = 0; row < ROWS; row += 1)
    for (let column = 0; column < COLUMNS; column += 1)
      places.push(
        rect(
          EDGE + ((lastX - EDGE) * column) / (COLUMNS - 1),
          view.top + ((lastY - view.top) * row) / (ROWS - 1),
          w,
          h,
        ),
      );
  const covered = (place, boxes) => boxes.reduce((sum, box) => sum + overlap(place, box), 0) / (w * h);
  const costOf = (place) =>
    40 * covered(place, [bar]) +
    90 * covered(place, keepFree) +
    8 * covered(place, [thing]) +
    14 * covered(place, texts) +
    distance(place, thing) / 220;
  const best = places.reduce((good, place) => (costOf(place) < costOf(good) ? place : good));
  return { x: best.left, y: best.top };
}
