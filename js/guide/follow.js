// Follow: where on the page the cursor stands while a note is written or spoken

const WORD = /[\p{L}\p{N}]+(?:[.,]\d+)*/gu;
const SAME_START = 5;

export function boxOf(element) {
  const box = element.getBoundingClientRect();
  if (element.type !== 'range') return box;
  const share = (element.value - element.min) / (element.max - element.min);
  return new DOMRect(box.left + 8 + share * (box.width - 16) - 12, box.top, 24, box.height);
}

class PicturePart {
  constructor(canvas, name) {
    this.canvas = canvas;
    this.name = name;
  }
  getBoundingClientRect() {
    const { left, top } = this.canvas.getBoundingClientRect();
    const { x, y, w, h } = this.canvas.partAt(this.name);
    return new DOMRect(left + x, top + y, w, h);
  }
  getClientRects() {
    return this.canvas.getClientRects();
  }
}

export function findThing(selector) {
  const [element, part] = selector.split('|');
  const found = document.querySelector(element);
  return part && found?.partAt ? new PicturePart(found, part) : found;
}

export const stopAt = (thing, start = 0) => ({
  start,
  box: () => boxOf(thing),
  isWord: false,
  round: thing instanceof Element ? parseFloat(getComputedStyle(thing).borderRadius) || 0 : 6,
});

function wordsIn(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const words = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.getClientRects().length) continue;
    for (const { 0: word, index } of node.data.matchAll(WORD)) {
      const range = document.createRange();
      range.setStart(node, index);
      range.setEnd(node, index + word.length);
      words.push({ word: word.toLowerCase(), box: () => range.getBoundingClientRect() });
    }
  }
  return words;
}

export function linesIn(element) {
  const lines = [];
  wordsIn(element).forEach(({ box }) => {
    const { left, right, top, bottom } = box();
    const line = lines.at(-1);
    const isSameLine = line && Math.abs((top + bottom) / 2 - (line.top + line.bottom) / 2) < (bottom - top) / 2;
    if (isSameLine && left > line.left) line.right = Math.max(line.right, right);
    else lines.push({ left, right, top, bottom });
  });
  return lines;
}

const isTelling = (word) => word.length > 3 || /\d|^\p{Lu}{2,}$/u.test(word);
const isSame = (one, other) =>
  one === other ||
  (one.length > SAME_START && other.length > SAME_START && one.slice(0, SAME_START) === other.slice(0, SAME_START));

export function stopsAtWords(note, element) {
  const onPage = wordsIn(element);
  let last = -1;
  return [...note.matchAll(WORD)].flatMap(({ 0: word, index }) => {
    if (!isTelling(word)) return [];
    const fits = (other) => isSame(other.word, word.toLowerCase());
    const next = onPage.findIndex((other, i) => i > last && fits(other));
    const hit = next >= 0 ? next : onPage.findIndex(fits);
    if (hit < 0) return [];
    last = hit;
    return [{ start: index, box: onPage[hit].box, isWord: true }];
  });
}

export const stopsAtThings = (note, things) =>
  things.map((thing, i) => stopAt(thing, Math.floor((i / things.length) * note.length)));
