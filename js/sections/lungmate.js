// LungMate: the visitor looks for a tumour on a real CT scan, then sees what the model marked
import { byId, calm } from '../core/helpers.js';
import { SCANS } from '../data/scans.js';

const READING_MS = 900;
const NEAR = 0.04;

const percent = (share) => `${(share * 100).toFixed(2)}%`;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function startLungMate() {
  const scan = byId('scan');
  const image = byId('scan-image');
  const guess = byId('scan-guess');
  const box = byId('scan-box');
  const verdict = byId('scan-verdict');
  const facts = byId('scan-facts');
  let current = 0;

  const buttons = SCANS.map((_, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = `<img src="images/scans/scan-${i + 1}.webp" width="640" height="520" loading="lazy" alt="" />`;
    button.ariaLabel = `${i + 1} / ${SCANS.length}`;
    button.addEventListener('click', () => choose(i));
    return button;
  });
  byId('scan-choice').append(...buttons);

  function choose(index) {
    current = index;
    image.src = `images/scans/scan-${index + 1}.webp`;
    scan.dataset.step = 'waiting';
    verdict.textContent = 'You first, then the model.';
    facts.hidden = true;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  }

  async function look(event) {
    if (scan.dataset.step === 'reading') return;
    const index = current;
    const { type, sure, box: marked } = SCANS[index];
    const area = scan.getBoundingClientRect();
    const isKeyboard = event.detail === 0;
    const x = isKeyboard ? 0.5 : (event.clientX - area.left) / area.width;
    const y = isKeyboard ? 0.5 : (event.clientY - area.top) / area.height;
    Object.assign(guess.style, { left: percent(x), top: percent(y) });
    guess.hidden = isKeyboard;
    scan.dataset.step = 'reading';
    verdict.textContent = 'The model reads the scan.';
    facts.hidden = true;
    await wait(calm() ? 0 : READING_MS);
    if (current !== index || scan.dataset.step !== 'reading') return;

    const [left, top, width, height] = marked;
    box.style.cssText = `left:${percent(left)};top:${percent(top)};width:${percent(width)};height:${percent(height)}`;
    const isSame =
      x > left - NEAR && x < left + width + NEAR && y > top - NEAR && y < top + height + NEAR && !isKeyboard;
    if (isKeyboard) verdict.textContent = 'The model marks this area.';
    else verdict.textContent = isSame ? 'You and the model agree.' : 'The model marks another area.';
    byId('scan-type').textContent = type;
    byId('scan-sure').textContent = sure;
    facts.hidden = false;
    scan.dataset.step = 'found';
    buttons[index].classList.add('seen');
  }

  scan.addEventListener('click', look);
  choose(0);
}
