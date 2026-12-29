// Passages: cuts the page into small pieces that the search can find
import { byId } from '../core/helpers.js';

const clean = (text) => text.replace(/\s+/g, ' ').trim();
const KINDS = ['what', 'how', 'outcome'];
const storyPart = (p) => [...(p.closest('.story')?.children ?? [])].indexOf(p.closest('.story li'));
const all = (selector, root = document) => [...root.querySelectorAll(selector)];

const numberAndLabel = (box) => [...box.childNodes].map((node) => node.textContent.trim()).join(' ');

export function readPassages() {
  const passages = [];
  const add = (title, text, element, kind = '') => {
    if (clean(text).length > 20)
      passages.push({ title: clean(title), text: clean(text), element, kind, says: element.dataset.guide });
  };
  const headingOf = (section) => byId(section).querySelector('h2').textContent;

  all('#top .hero-text p:not(.hero-role), #about .about-text p').forEach((p) =>
    add(headingOf('about'), p.textContent, p),
  );
  all('#wanted, #about .number-card').forEach((card) => add(headingOf('about'), linesOf(card), card));
  all('#project-tabs [role=tab]').forEach((tab, i) => {
    const name = tab.querySelector('strong').textContent;
    const panel = byId(`panel-${i}`);
    const inScores = (p) => p.closest('.test-scores') || p.previousElementSibling?.matches('.measured');
    all('p:not(#loop-note):not(.numbers-title):not(.try-it)', panel)
      .filter((p) => !inScores(p))
      .forEach((p) => add(name, p.textContent, p, KINDS[storyPart(p)]));
    all('.measured', panel).forEach((numbers) =>
      add(
        name,
        `${[...numbers.children].map(numberAndLabel).join(', ')}. ${numbers.nextElementSibling.textContent}`,
        numbers,
      ),
    );
    all('.test-scores', panel).forEach((scores) => {
      const lines = all('.score-label', scores).map(
        (line) => `${line.children[0].textContent}: ${line.children[1].textContent}.`,
      );
      add(
        name,
        [scores.querySelector('h4'), ...lines, scores.querySelector('p')]
          .map((part) => part.textContent ?? part)
          .join(' '),
        scores,
      );
    });
  });
  all('#agents .section-head p').forEach((p) => add(headingOf('agents'), p.textContent, p));
  all('#journey .step:not(.next)').forEach((step) => {
    const name = step.querySelector('h3').textContent;
    const role = all('.step-facts span', step).map((fact) => fact.textContent);
    add(name, `${name}: ${role.join(', ')}.`, step.querySelector('.step-title'), 'role');
    all('.step-story > div', step).forEach((part, i) =>
      add(name, linesOf(part.querySelector('dd > p') ?? part.querySelector('dd')), part, KINDS[i]),
    );
  });
  all('#education .degree, #education figcaption').forEach((part) =>
    add(part.querySelector('h3').textContent, linesOf(part), part),
  );
  all('#skill-groups > div').forEach((group) => {
    const names = all('.chip', group).map((chip) => chip.textContent);
    add(group.querySelector('h3').textContent, names.join(', '), group);
  });
  all('#languages').forEach((box) => add(headingOf('skills'), linesOf(box), box));
  all('#research .section-head p').forEach((p) => add(headingOf('research'), p.textContent, p));
  add(headingOf('research'), linesOf(byId('figures-say')), byId('citations'));
  all('#research .papers > div').forEach((paper) => add(headingOf('research'), linesOf(paper), paper));
  all('#patents .patent').forEach((patent) => add(patent.querySelector('h4').textContent, linesOf(patent), patent));
  return passages;
}

function linesOf(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const pieces = [];
  while (walker.nextNode()) pieces.push(clean(walker.currentNode.data));
  return pieces
    .filter(Boolean)
    .map((piece) => (/[.!?]$/.test(piece) ? piece : `${piece}.`))
    .join(' ');
}
