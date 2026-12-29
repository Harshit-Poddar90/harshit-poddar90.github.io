// Numbers: the digits of the four cards in "About me" roll in like those of an old counter
import { byId, calm } from '../core/helpers.js';

const ROLL_MS = 1700;
const NEXT_CARD_MS = 160;
const ROUNDS = 2;
const SPECIAL = [8, 1, 3, 2];

export function startNumbers() {
  const cards = byId('number-cards');
  cards.addEventListener('pointermove', ({ clientX, clientY }) => {
    [...cards.children].forEach((card) => {
      const { left, top } = card.getBoundingClientRect();
      card.style.setProperty('--x', `${clientX - left}px`);
      card.style.setProperty('--y', `${clientY - top}px`);
    });
  });
  const counts = [...cards.querySelectorAll('.count')];
  counts.forEach((count, i) => {
    addMarks(count, SPECIAL[i], i);
    count.dataset.text = count.textContent;
    write(count, count.dataset.text);
  });
  if (calm()) return;

  cards.classList.add('waiting');
  let isReady = true;
  new IntersectionObserver(
    ([{ isIntersecting, intersectionRatio }]) => {
      if (!isIntersecting) {
        isReady = true;
        cards.classList.add('waiting');
      } else if (isReady && intersectionRatio > 0.45) {
        isReady = false;
        cards.classList.remove('waiting');
        counts.forEach((count, i) => roll(count, i * NEXT_CARD_MS));
      }
    },
    { threshold: [0, 0.45, 0.5] },
  ).observe(cards);
}

function addMarks(count, special, card) {
  const marks = document.createElement('div');
  marks.className = 'marks';
  marks.ariaHidden = 'true';
  const total = Number(count.dataset.marks);
  for (let i = 0; i < total; i += 1) {
    const mark = document.createElement('i');
    mark.classList.toggle('special', i < special);
    mark.style.setProperty('--late', `${Math.round(card * NEXT_CARD_MS + (i / total) * ROLL_MS * 0.8)}ms`);
    marks.append(mark);
  }
  count.after(marks);
}

function write(count, text) {
  const [, digits, rest] = text.match(/(\d+)(.*)/);
  const small = Object.assign(document.createElement('span'), { className: 'sign', textContent: rest });
  count.replaceChildren(digits, ...(rest ? [small] : []));
}

function roll(count, delay) {
  const { text } = count.dataset;
  count.setAttribute('aria-label', text);
  count.replaceChildren(
    ...[...text].map((letter, i) => (/\d/.test(letter) ? digit(Number(letter), delay + i * 260) : sign(letter, delay))),
  );
  clearTimeout(count.timer);
  count.timer = setTimeout(() => write(count, text), delay + ROLL_MS + 900);
}

function digit(goal, delay) {
  const box = document.createElement('span');
  box.className = 'digit';
  const last = ROUNDS * 10 + goal;
  const strip = document.createElement('span');
  strip.append(
    ...Array.from({ length: last + 1 }, (_, i) => Object.assign(document.createElement('b'), { textContent: i % 10 })),
  );
  box.append(String(goal), strip);
  strip.animate(
    [
      { transform: 'translateY(0)', filter: 'blur(0)' },
      { filter: 'blur(3px)', offset: 0.3 },
      { filter: 'blur(0)', offset: 0.75 },
      { transform: `translateY(-${last}em)`, filter: 'blur(0)' },
    ],
    { duration: ROLL_MS, delay, easing: 'cubic-bezier(0.15, 0.85, 0.25, 1)', fill: 'both' },
  );
  return box;
}

function sign(letter, delay) {
  const box = Object.assign(document.createElement('span'), { className: 'sign', textContent: letter });
  box.animate(
    [
      { transform: 'scale(0) rotate(-90deg)' },
      { transform: 'scale(1.25) rotate(8deg)', offset: 0.7 },
      { transform: 'none' },
    ],
    { duration: 480, delay: delay + ROLL_MS * 0.85, easing: 'ease-out', fill: 'both' },
  );
  return box;
}
