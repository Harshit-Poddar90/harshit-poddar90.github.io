// Experience: one step per job on a line that fills while the visitor scrolls
import { JobPicture } from '../animations/job-pictures.js';
import { byId, calm } from '../core/helpers.js';
import { logoOf } from '../core/logo.js';
import { add3D } from '../core/three-d.js';
import { CAREER } from '../data/career.js';

const OPEN_JOBS = 1;
const READING_LINE = 0.62;

const MODELS = {
  radar: async () => (await import('../animations/3d/radar-model.js')).RadarModel.load(),
  satellite: async () => (await import('../animations/3d/satellite-model.js')).SatelliteModel.load(),
};

const element = (tag, className, ...children) => {
  const made = document.createElement(tag);
  made.className = className;
  made.append(...children);
  return made;
};

export function startExperience(stage) {
  const journey = byId('journey');
  const steps = CAREER.map(createStep);
  steps.forEach((step, i) => step.fold(i >= OPEN_JOBS));
  journey.append(...steps);
  steps.forEach((step, i) => {
    const { picture } = CAREER[i];
    const canvas = step.querySelector('canvas');
    const drawing = stage.add(canvas, () => asleep(new JobPicture(canvas, picture), step));
    if (MODELS[picture]) add3D(canvas, drawing, MODELS[picture]);
  });
  fillTheLine(journey, steps);
}

function asleep(picture, step) {
  const move = picture.step.bind(picture);
  picture.step = (seconds) => step.classList.contains('reached') && move(seconds);
  return picture;
}

function createStep(job) {
  const status = element('p', `status ${job.isNow ? 'now' : 'done'}`, element('i', ''));
  status.append(job.isNow ? 'Working there now' : 'Completed');

  const facts = element(
    'div',
    'step-facts',
    element('span', 'role', job.role),
    element('span', 'when', job.when),
    element('span', 'where', job.place),
  );
  const title = element('div', 'step-title', status, logoOf(job.name), element('h3', '', job.name), facts);

  const canvas = element('canvas', 'step-picture');
  canvas.ariaHidden = 'true';

  const [value, meaning] = job.big;
  const big = element(
    'div',
    'step-big',
    element('strong', /\d/.test(value) ? '' : 'words', value),
    element('span', '', meaning),
  );
  const story = element(
    'dl',
    'step-story',
    part('What', job.what),
    part('How', job.how),
    part('Outcome', big, element('p', '', job.outcome)),
  );
  story.lastChild.classList.add('outcome');

  const tools = element('ul', 'step-tools', ...job.tools.map((tool) => element('li', '', logoOf(tool), tool)));
  tools.dataset.keep = '';

  const light = element('span', `step-light ${job.isNow ? 'now' : 'done'}`);
  light.ariaHidden = 'true';
  const more = element('button', 'step-more', element('span', '', 'What it was about, and how'));
  more.type = 'button';
  const step = element('li', 'step', light, element('div', 'step-card', title, canvas, story, tools, more));
  const fold = (isFolded) => {
    step.classList.toggle('folded', isFolded);
    more.setAttribute('aria-expanded', !isFolded);
  };
  more.addEventListener('click', () => fold(!step.classList.contains('folded')));
  step.fold = fold;
  return step;
}

const part = (name, ...content) => element('div', '', element('dt', '', name), element('dd', '', ...content));

function fillTheLine(journey, steps) {
  const line = element('li', 'journey-line', element('i', ''));
  const year = element('span', 'journey-year');
  year.dataset.keep = '';
  const head = element('li', 'journey-head', year);
  [line, head].forEach((part) => part.setAttribute('aria-hidden', 'true'));
  journey.append(line, head);
  const lights = steps.map((step) => step.querySelector('.step-light'));
  let stops = [];

  const measure = () => {
    const top = journey.getBoundingClientRect().top;
    stops = lights.map((light) => {
      const box = light.getBoundingClientRect();
      return box.top + box.height / 2 - top;
    });
    line.style.top = `${stops[0]}px`;
    line.style.height = `${stops.at(-1) - stops[0]}px`;
    update();
  };
  const update = () => {
    const top = journey.getBoundingClientRect().top;
    const place = calm()
      ? stops.at(-1)
      : Math.max(stops[0], Math.min(stops.at(-1), window.innerHeight * READING_LINE - top));
    line.firstChild.style.transform = `scaleY(${(place - stops[0]) / (stops.at(-1) - stops[0])})`;
    head.style.transform = `translateY(${place}px)`;
    const isInside = top < window.innerHeight * READING_LINE - stops[0];
    const passed = stops.filter((stop) => stop <= place + 1).length;
    if (!isInside && !calm()) return;
    steps.slice(0, passed).forEach((step) => step.classList.add('reached'));
    const text = String(CAREER[Math.max(0, passed - 1)].when.match(/\d{4}/)[0]);
    if (year.textContent !== text) year.textContent = text;
  };
  let frame = 0;
  const onScroll = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  new ResizeObserver(measure).observe(journey);
  measure();
}
