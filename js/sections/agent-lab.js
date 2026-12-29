// Inside an agent: switch a part off and watch the score of the simulation
import { AgentLab } from '../animations/agent-lab.js';
import { byId } from '../core/helpers.js';

function noteFor(isOff) {
  if (isOff.length > 1) return 'Several parts are off. Watch the errors grow.';
  return (
    {
      tools: 'No tools: the agent answers without looking anything up.',
      checker: 'No checker: wrong answers go straight through.',
      retry: 'No second try: a caught mistake still goes out.',
    }[isOff[0]] ?? 'Everything is on, so most answers are right.'
  );
}

export function startAgentLab(stage) {
  const lab = stage.add(byId('agent-lab'), (canvas) => new AgentLab(canvas));
  const switches = [...byId('agent-parts').children];
  const isOn = (button) => button.getAttribute('aria-checked') === 'true';

  const placeSwitches = () => {
    const places = switches.map((button) => lab.switchAt(button.dataset.part));
    byId('agent-parts').classList.toggle('placed', places.every(Boolean));
    switches.forEach((button, i) => button.style.setProperty('--at', `${places[i] ?? 0}px`));
  };
  if (lab) {
    lab.onLayout = placeSwitches;
    placeSwitches();
  }

  switches.forEach((button) =>
    button.addEventListener('click', () => {
      button.setAttribute('aria-checked', !isOn(button));
      lab?.setPart(button.dataset.part, isOn(button));
      byId('agent-note').textContent = noteFor(
        switches.filter((other) => !isOn(other)).map((other) => other.dataset.part),
      );
      stage.drawIfPaused(lab);
    }),
  );

  return {
    changeLanguage(list) {
      lab?.setLabels(list?.drawnWords ?? AgentLab.LABELS);
      stage.drawIfPaused(lab);
    },
  };
}
