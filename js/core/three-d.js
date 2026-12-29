// 3D: gives a drawing its 3D version when it comes near. Until then the canvas stays dark
import { whenNear } from './helpers.js';

const LAPTOP = 1000;
const SCENES = ['studio', 'materials', 'builder', 'building', 'worker', 'bird', 'rescue-model'];
let answer;

function has3D() {
  if (answer === undefined) {
    const test = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    test?.getExtension('WEBGL_lose_context')?.loseContext();
    answer = Boolean(test);
  }
  return answer;
}

export function add3D(canvas, drawing, load) {
  if (!drawing || !has3D()) return Promise.resolve();
  canvas.classList.add('is-loading');
  canvas.width = 0;
  drawing.isLoading = true;
  drawing.draw = () => {};
  return new Promise((isDone) => {
    whenNear(canvas, async () => {
      try {
        drawing.model = await load(drawing);
      } catch (problem) {
        console.info(`"${canvas.id}" stays flat: ${problem.message}`);
      }
      delete drawing.draw;
      drawing.isLoading = false;
      drawing.resize();
      drawing.draw();
      canvas.classList.remove('is-loading');
      isDone();
    });
  });
}

export function prepare3D() {
  const { saveData, effectiveType } = navigator.connection ?? {};
  if (window.innerWidth < LAPTOP || saveData || /2g|3g/.test(effectiveType) || !has3D()) return;
  ['vendor/three.min', ...SCENES.map((name) => `animations/3d/${name}`)].forEach((file) => {
    const link = Object.assign(document.createElement('link'), { rel: 'modulepreload', fetchPriority: 'low' });
    link.href = new URL(`../${file}.js`, import.meta.url);
    document.head.append(link);
  });
}
