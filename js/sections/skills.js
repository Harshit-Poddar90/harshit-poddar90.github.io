// Skills: a map with a line from every skill to the jobs and projects where it was used
import { SkillLines } from '../animations/skill-lines.js';
import { byId, calm } from '../core/helpers.js';
import { logoOf } from '../core/logo.js';
import { PLACES, SKILLS } from '../data/skills.js';

const TOUR = ['LangGraph', 'Evaluation', 'PyTorch', 'Guardrails', 'Flow matching', 'Python'];
const SHOW_MS = 3600;

export function startSkills(stage) {
  const map = byId('skill-map');
  const chips = new Map();
  const places = new Map();

  SKILLS.forEach(({ group, says, skills }) => {
    const box = document.createElement('div');
    box.dataset.guide = says;
    box.innerHTML = '<h3 class="small-title"></h3><div class="chips"></div>';
    box.firstChild.textContent = group;
    skills.forEach((skill) => {
      const chip = addButton(box.lastChild, 'chip', skill.name);
      const marks = document.createElement('i');
      marks.style.setProperty('--places', skill.places.length);
      chip.append(marks);
      chips.set(skill.name, chip);
    });
    byId('skill-groups').append(box);
  });
  const list = document.createElement('div');
  list.className = 'place-list';
  byId('skill-places').append(list);
  PLACES.forEach((name) => places.set(name, addButton(list, 'place', name)));

  const links = SKILLS.flatMap(({ skills }) =>
    skills.flatMap((skill) => skill.places.map((place) => ({ skill: skill.name, place }))),
  );
  const lines = stage.add(byId('skill-lines'), (canvas) => {
    const ends = links.map((link) => ({ ...link, from: chips.get(link.skill), to: places.get(link.place) }));
    return new SkillLines(canvas, ends);
  });

  let shown = '';
  function show(name) {
    if (name === shown) return;
    shown = name;
    const lit = links.filter((link) => link.skill === name || link.place === name);
    map.querySelectorAll('.lit').forEach((button) => button.classList.remove('lit'));
    void map.offsetWidth;
    chips.forEach((chip, skill) =>
      mark(
        chip,
        skill === name,
        lit.some((link) => link.skill === skill),
      ),
    );
    places.forEach((button, place) =>
      mark(
        button,
        place === name,
        lit.some((link) => link.place === place),
      ),
    );
    lines?.show(name);
    stage.drawIfPaused(lines);
  }

  const goTo = findWays();
  let isTouched = false;
  let wasPicked = false;
  const pick = (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    isTouched = true;
    show(button.dataset.name);
  };
  map.addEventListener('pointerdown', ({ target, pointerType }) => {
    const button = target.closest('button');
    wasPicked = pointerType === 'mouse' || button?.getAttribute('aria-pressed') === 'true' || button?.matches('.lit');
  });
  map.addEventListener('pointerover', (event) => event.pointerType === 'mouse' && pick(event));
  map.addEventListener('focusin', pick);
  map.addEventListener('click', (event) => {
    pick(event);
    const isKey = event.detail === 0;
    const place = event.target.closest('.place');
    if (place && (wasPicked || isKey)) goTo.get(place.dataset.name)?.();
  });

  show(TOUR[0]);
  if (calm()) return;
  let isSeen = false;
  let index = 0;
  new IntersectionObserver(
    ([entry]) => {
      isSeen = entry.isIntersecting;
    },
    { threshold: 0.3 },
  ).observe(map);
  const timer = setInterval(() => {
    if (isTouched) clearInterval(timer);
    else if (isSeen) show(TOUR[(index += 1) % TOUR.length]);
  }, SHOW_MS);
}

function findWays() {
  const ways = new Map();
  const behavior = calm() ? 'auto' : 'smooth';
  document.querySelectorAll('#journey .step h3').forEach((title) => {
    ways.set(title.textContent, () => title.closest('.step').scrollIntoView({ behavior, block: 'center' }));
  });
  document.querySelectorAll('#project-tabs [role=tab]').forEach((tab) => {
    ways.set(tab.querySelector('strong').textContent, () => {
      tab.click();
      byId('project-tabs').scrollIntoView({ behavior, block: 'start' });
    });
  });
  return ways;
}

function addButton(box, className, name) {
  const button = Object.assign(document.createElement('button'), { type: 'button', className });
  const label = document.createElement('span');
  label.append(logoOf(name), name);
  button.append(label);
  button.dataset.name = name;
  box.append(button);
  return button;
}

function mark(button, isPicked, isLit) {
  button.setAttribute('aria-pressed', isPicked);
  button.classList.toggle('lit', isLit);
}
