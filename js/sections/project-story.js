// Project story: the drawing above "problem, built, result" plays when a project opens
import { StoryPicture } from '../animations/story-pictures.js';
import { byId, calm } from '../core/helpers.js';

const PICTURES = ['rows', 'crash', 'tempo', 'paths', 'slices', 'pulse'];

export function startProjectStories(stage) {
  const stories = PICTURES.map((name, i) => {
    const panel = byId(`panel-${i}`);
    const list = panel.querySelector('.story');
    const canvas = Object.assign(document.createElement('canvas'), { className: 'story-picture', id: `story-${i}` });
    canvas.ariaHidden = 'true';
    list.before(canvas);

    const steps = [...list.children];
    const mark = (part) => {
      steps.forEach((step, k) => step.classList.toggle('told', k < part || part === 3));
      if (part === 3) panel.classList.add('invites');
    };
    const picture = stage.add(canvas, (element) => new StoryPicture(element, name, mark));
    const play = () => {
      if (calm() || !picture) return mark(3);
      mark(0);
      picture.play();
    };
    play();
    new IntersectionObserver(([{ boundingClientRect }]) => boundingClientRect.bottom < 0 && mark(3)).observe(canvas);

    const scrub = ({ clientX, pointerType }) => {
      if (pointerType !== 'mouse' || !picture || picture.reached < 3) return;
      const box = canvas.getBoundingClientRect();
      picture.scrub(Math.max(0, Math.min(1, (clientX - box.left) / box.width)));
    };
    if (!calm()) {
      canvas.addEventListener('pointermove', scrub);
      canvas.addEventListener('pointerleave', () => picture?.scrub(null));
      canvas.addEventListener('click', play);
    }
    ['click', 'input'].forEach((type) =>
      panel.addEventListener(type, ({ target }) => {
        if (target.closest('button, input') && !target.closest('.next-project')) panel.classList.add('accepted');
      }),
    );
    return play;
  });
  return (index) => stories[index]();
}
