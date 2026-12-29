// Car paths: guesses with and without road rules, and how random dots become a shape
import { Junction } from '../animations/junction.js';
import { NoiseToData } from '../animations/noise-to-ring.js';
import { bringIntoView, byId, press } from '../core/helpers.js';

export function startCarPaths(stage) {
  const showCount = ({ stay, total }) => {
    byId('paths-kept').textContent = stay;
    byId('paths-all').textContent = total;
  };
  const junction = stage.add(byId('junction'), (canvas) => new Junction(canvas, showCount));
  stage.add(byId('noise-to-ring'), (canvas) => new NoiseToData(canvas));

  const buttons = [...byId('road-rules').children];
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      press(buttons, button);
      junction?.setRules(button.dataset.rules === 'on');
      bringIntoView(byId('junction'));
      stage.drawIfPaused(junction);
    }),
  );
}
