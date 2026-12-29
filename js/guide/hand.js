// Hand: how the assistant moves, presses, reads and writes
import { AssistantCursor } from '../animations/assistant-cursor.js';
import { byId, calm } from '../core/helpers.js';
import { boxOf, linesIn, stopAt, stopsAtThings, stopsAtWords } from './follow.js';
import { Light } from './light.js';
import { freeView, isInView, noteSpot, tipOn } from './placement.js';

const LETTERS = 46;
const HOP_MS = 260;
const NEAR = 160;
const READING = { lines: 4, pixels: 1500, shortest: 260 };
const SMALL_SCREEN = 700;
const NOTE_SPACE = 190;

const TEXTS =
  ':is(main, #top, footer) :is(h1, h2, h3, h4, p, a, button, input, textarea, label, dt, dd, li, pre, strong, summary, figcaption, img, svg, canvas:not(#earth))';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const isShown = (element) => element.getClientRects().length > 0;
const isSmallScreen = () => window.innerWidth < SMALL_SCREEN;

export class Hand {
  constructor(stage, { voice, onStatus }) {
    this.voice = voice;
    this.onStatus = onStatus;
    this.flyer = byId('guide-flyer');
    this.bubble = byId('guide-bubble');
    this.text = byId('guide-text');
    this.written = byId('guide-written');
    this.unwritten = byId('guide-unwritten');
    this.light = new Light(byId('guide-light'));
    this.job = new AbortController();
    this.thing = null;
    this.point = null;
    this.stops = [];
    this.keepFree = [];
    this.stage = stage;
    this.cursor = stage.add(byId('guide-canvas'), (canvas) => new AssistantCursor(canvas, byId('guide-trail')));
    if (!this.cursor) return;
    this.cursor.onMove = ({ x, y }) => {
      this.flyer.style.transform = `translate(${x}px, ${y}px)`;
      this.update();
    };
  }

  async run(task, word = 'Working') {
    this.relax();
    this.scrolledTo = window.scrollY;
    this.setStatus(word);
    try {
      await task();
    } catch (problem) {
      if (problem.name !== 'AbortError') throw problem;
    }
  }

  async pause(ms) {
    const { signal } = this.job;
    await wait(ms);
    signal.throwIfAborted();
  }

  relax() {
    this.job.abort();
    this.job = new AbortController();
    this.thing = null;
    this.point = null;
    this.stops = [];
    this.keepFree = [];
    this.cursor.isReading = false;
    this.bubble.hidden = true;
    this.light.hide();
    this.voice.stop();
    this.setStatus('');
    if (this.cursor.position) this.update();
  }

  setStatus(word) {
    this.status = word;
    this.cursor.isWorking = Boolean(word);
    this.onStatus(word);
  }

  update() {
    const goal = this.goal();
    this.cursor.isPointing = Boolean(this.thing);
    this.cursor.flyTo(goal.x, goal.y);
    this.light.follow();
    this.placeNote();
    const isIdle = !this.thing && this.bubble.hidden && !this.status;
    const isHome = isIdle && (this.isHome || this.cursor.isThere());
    if (isHome !== this.isHome) setTimeout(() => this.stage.setRunning(byId('guide-canvas'), !this.isHome));
    this.isHome = isHome;
    byId('guide').classList.toggle('resting', this.isHome);
    this.stage.drawIfPaused(this.cursor);
  }

  goal() {
    if (this.point) return tipOn(this.point.box(), this.point.isWord);
    if (this.thing) return tipOn(boxOf(this.thing), false);
    const { left, top } = byId('guide-mark').getBoundingClientRect();
    return { x: left + 2, y: top + 2 };
  }

  placeAgain() {
    this.noteKey = '';
    this.update();
  }

  placeNote() {
    if (this.bubble.hidden) return;
    const { x, y } = this.goal();
    const thing = this.thing ? boxOf(this.thing) : new DOMRect(x, y, this.cursor.size.w, this.cursor.size.h);
    const note = { w: this.bubble.offsetWidth, h: this.bubble.offsetHeight };
    const sizes = [thing.width, thing.height, note.w, note.h, window.innerWidth, window.innerHeight];
    const key = sizes.map(Math.round).join();
    if (key !== this.noteKey) {
      this.noteKey = key;
      const keepFree = this.keepFree.filter(isShown).map((thing) => thing.getBoundingClientRect());
      this.spot = noteSpot({ thing, keepFree, texts: textsOnScreen(), note });
      this.spotOf = thing;
    }
    const view = freeView();
    const top = Math.max(
      view.top,
      Math.min(window.innerHeight - note.h - 10, this.spot.y + thing.top - this.spotOf.top),
    );
    const left = this.spot.x + thing.left - this.spotOf.left;
    this.bubble.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`;
  }

  async arrive() {
    this.update();
    for (let waited = 0; waited < 1200 && !this.cursor.isThere(); waited += 25) await this.pause(25);
  }

  async goTo(element, together = []) {
    const panel = element.closest('[role=tabpanel]');
    if (panel?.hidden) byId(panel.getAttribute('aria-labelledby')).click();
    const details = element.closest('details');
    if (details) details.open = true;
    if (element.closest('#papers:not(.whole)')) byId('more-papers').click();
    element.closest('.step.folded')?.fold(false);
    this.bubble.hidden = true;
    this.light.hide();
    this.stops = [];
    this.point = null;
    this.thing = element;
    this.keepFree = together;
    this.update();
    await this.scrollTo([element, ...together.filter(isShown)]);
    await this.arrive();
  }

  async scrollTo(elements) {
    if (elements[0].closest('#guide, nav')) return;
    const view = freeView();
    const height = view.bottom - view.top - (isSmallScreen() ? NOTE_SPACE : 0);
    const around = (list) => {
      const boxes = list.map((element) => element.getBoundingClientRect());
      return { top: Math.min(...boxes.map((box) => box.top)), bottom: Math.max(...boxes.map((box) => box.bottom)) };
    };
    let box = around(elements);
    if (box.bottom - box.top > height) box = around(elements.slice(0, 1));
    const isTall = box.bottom - box.top > height;
    const isVisible = box.top >= view.top && box.bottom <= view.top + height;
    if (isVisible) return;
    const space = isTall || isSmallScreen() ? 14 : (view.bottom - view.top - (box.bottom - box.top)) / 2;
    const from = window.scrollY;
    const way = box.top - view.top - space;
    const steps = calm() ? 1 : Math.round(Math.min(650, 240 + Math.abs(way) * 0.15) / 16);
    this.isScrolling = true;
    try {
      const startedAt = performance.now();
      for (let share = 0; share < 1;) {
        await this.pause(calm() ? 0 : 14);
        share = calm() ? 1 : Math.min(1, (performance.now() - startedAt) / (steps * 16));
        window.scrollTo({ top: from + way * (1 - (1 - share) ** 3), behavior: 'instant' });
      }
    } finally {
      this.isScrolling = false;
      this.scrolledTo = window.scrollY;
    }
  }

  async press(element) {
    await this.pointAt(element);
    await this.pause(calm() ? 0 : 90);
    this.cursor.press();
    await this.pause(calm() ? 0 : 100);
    element.click();
    await this.pause(calm() ? 0 : 260);
  }

  async pointAt(element) {
    this.stops = [];
    this.point = stopAt(element);
    this.light.show(this.point.box, 'item', this.point.round);
    await this.arrive();
  }

  async slide(slider, to) {
    const from = Number(slider.value);
    await this.pointAt(slider);
    this.cursor.press();
    await this.pause(calm() ? 0 : 160);
    for (let step = 1; step <= 20; step += 1) {
      slider.value = from + ((to - from) * step) / 20;
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      await this.pause(calm() ? 0 : 36);
    }
  }

  async read(element) {
    if (calm()) return;
    this.setStatus('Reading');
    const lines = linesIn(element)
      .filter((line) => isInView({ ...line, width: line.right - line.left }))
      .slice(0, READING.lines);
    const scrolled = window.scrollY;
    this.cursor.isReading = true;
    for (const line of lines) {
      const ms = Math.max(READING.shortest, ((line.right - line.left) / READING.pixels) * 1000);
      const startedAt = performance.now();
      const move = () => window.scrollY - scrolled;
      const x = () => line.left + Math.min(1, (performance.now() - startedAt) / ms) * (line.right - line.left);
      this.point = { box: () => new DOMRect(x() - 6, line.top - move(), 6, line.bottom - line.top), isWord: true };
      const end = () => Math.max(line.left, Math.min(line.right, this.cursor.position.x));
      this.light.show(
        () => new DOMRect(line.left, line.top - move(), end() - line.left, line.bottom - line.top),
        'reading',
      );
      await this.pause(ms + 40);
    }
    this.cursor.isReading = false;
  }

  async say(note, { button = '', source = null, path = [], words = null } = {}) {
    if (this.status) this.setStatus(this.voice.isOn ? 'Speaking' : 'Writing');
    this.text.textContent = note;
    await this.pause(0);
    const text = this.text.textContent;
    const things = path.filter(isShown);
    this.stops = words ? stopsAtWords(text, words) : stopsAtThings(text, things);
    if (!this.stops.length && this.thing) await this.pointAt(this.thing);
    this.keepFree = [...this.keepFree, ...things];
    this.showButtonAndSource(button, source);
    this.showLetters(0);
    this.bubble.hidden = false;
    this.noteKey = '';
    this.update();

    const spoken = this.voice.isOn ? this.voice.speak(text, document.documentElement.lang) : null;
    const startedAt = performance.now();
    for (let letters = 0; letters < text.length;) {
      const seconds = (performance.now() - startedAt) / 1000;
      letters = Math.floor(spoken?.() ?? (calm() ? text.length : seconds * LETTERS));
      this.showLetters(letters);
      this.goToStop(calm() ? 0 : letters);
      await this.pause(30);
    }
    this.goToStop(calm() ? 0 : text.length);
  }

  showButtonAndSource(button, source) {
    byId('guide-more').hidden = !button;
    byId('guide-more').textContent = button;
    byId('guide-source').hidden = !source?.name;
    if (!source) return;
    byId('guide-source-name').textContent = source.name;
    byId('guide-source-count').textContent = source.passages;
    byId('guide-source-rank').hidden = !source.passages;
  }

  showLetters(count) {
    const text = this.text.textContent;
    this.written.textContent = text.slice(0, count);
    this.unwritten.textContent = text.slice(count);
    this.bubble.classList.toggle('writing', count < text.length);
  }

  goToStop(letters) {
    const stop = this.stops.findLast(({ start }) => start <= letters);
    if (!stop || stop === this.point) return;
    const box = stop.box();
    if (!isInView(box)) return;
    const now = performance.now();
    const { x, y } = tipOn(box, stop.isWord);
    const isFar = Math.hypot(x - this.cursor.position.x, y - this.cursor.position.y) > NEAR;
    if (isFar && now - this.hoppedAt < HOP_MS) return;
    this.hoppedAt = now;
    this.point = stop;
    this.light.show(stop.box, stop.isWord ? 'word' : 'item', stop.round);
    this.update();
  }
}

function textsOnScreen() {
  return [...document.querySelectorAll(TEXTS)]
    .map((element) => element.getBoundingClientRect())
    .filter(({ width, top, bottom }) => width && bottom > 0 && top < window.innerHeight);
}
