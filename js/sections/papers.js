// Papers: the numbers, the picture in which every dot is one citation, and a card for every paper
import { CitationDots } from '../animations/citation-dots.js';
import { PaperPicture } from '../animations/paper-pictures.js';
import { byId, press } from '../core/helpers.js';

const NEXT_PAPER_MS = 4200;

export function startPapers(stage) {
  const canvas = byId('citation-dots');
  const list = byId('papers');
  const more = byId('more-papers');
  const figures = [...byId('figures').children];
  const orders = [...byId('dots-by').children];
  const papers = [...list.children].map((row) => ({
    row,
    citations: Number(row.dataset.citations),
    topic: row.dataset.topic,
    year: Number(row.dataset.year),
    isFirst: row.dataset.role === 'first',
    isPreprint: 'preprint' in row.dataset,
  }));
  const ranked = [...papers].sort((a, b) => b.citations - a.citations);
  const hIndex = ranked.filter((paper, i) => paper.citations > i).length;
  const groups = {
    all: papers,
    papers: papers.filter((paper) => !paper.isPreprint),
    first: papers.filter((paper) => paper.isFirst && !paper.isPreprint),
    h: ranked.slice(0, hIndex),
    i10: papers.filter((paper) => paper.citations >= 10),
  };

  const total = figures[0].querySelector('strong');
  const dots = stage.add(canvas, (field) => new CitationDots(field, papers, !stage.playing), count);
  const large = stage.add(byId('paper-shown-picture'), (field) => new PaperPicture(field));
  list.querySelectorAll('canvas').forEach((field) => stage.add(field, () => new PaperPicture(field)));
  let shown = 'all';
  let isTouched = false;

  function count() {
    if (Number(total.textContent) !== dots.landed) total.textContent = dots.landed;
  }

  function choose(row) {
    if (!dots) return;
    dots.chosen = dots.papers.find((paper) => paper.row === row);
    const [picture, ...text] = row.children;
    byId('paper-shown-text').replaceChildren(...text.map((part) => part.cloneNode(true)));
    large?.show(picture.dataset);
    stage.drawIfPaused(dots);
    large?.draw();
  }

  function show(name) {
    shown = name;
    const rows = groups[name].map((paper) => paper.row);
    press(
      figures,
      figures.find((figure) => figure.dataset.show === name),
    );
    [...byId('figures-say').children].forEach((text) => text.classList.toggle('shown', text.dataset.for === name));
    papers.forEach(({ row }) => {
      row.hidden = !rows.includes(row);
    });
    list.classList.toggle('whole', name !== 'all' || more.getAttribute('aria-expanded') === 'true');
    more.hidden = name !== 'all';
    dots?.light((paper) => rows.includes(paper.row));
    choose(rows[0]);
  }

  byId('figures').addEventListener('click', ({ target }) => {
    const figure = target.closest('button');
    if (figure) show(figure.dataset.show);
  });
  byId('dots-by').addEventListener('click', ({ target }) => {
    if (target.getAttribute('aria-pressed') !== 'false') return;
    press(orders, target);
    dots?.sortBy(target.dataset.by);
    stage.drawIfPaused(dots);
  });
  more.addEventListener('click', () => {
    const isOpen = more.getAttribute('aria-expanded') !== 'true';
    more.setAttribute('aria-expanded', isOpen);
    list.classList.toggle('whole', isOpen);
    more.textContent = isOpen ? 'Show fewer' : `Show all ${papers.length}`;
  });

  const point = ({ offsetX, offsetY }) => {
    const paper = dots?.find(offsetX, offsetY);
    canvas.style.cursor = paper ? 'pointer' : '';
    if (!paper || !groups[shown].some(({ row }) => row === paper.row)) return;
    isTouched = true;
    if (paper !== dots.chosen) choose(paper.row);
  };
  canvas.addEventListener('pointermove', point);
  canvas.addEventListener('pointerdown', point);

  show('all');
  if (stage.playing) {
    let isSeen = false;
    new IntersectionObserver(([entry]) => {
      isSeen = entry.isIntersecting;
    }).observe(canvas);
    const timer = setInterval(() => {
      if (isTouched) clearInterval(timer);
      else if (isSeen) {
        const turn = ranked.filter((paper) => groups[shown].includes(paper));
        choose(turn[(turn.findIndex(({ row }) => row === dots?.chosen?.row) + 1) % turn.length].row);
      }
    }, NEXT_PAPER_MS);
  }

  return {
    changeLanguage(words) {
      if (!dots) return;
      dots.nameOf = (key) => words?.words[key] ?? key;
      dots.arrange();
      choose(dots.chosen.row);
    },
  };
}
