// PatchPilot: a run of the repair agent, step by step
import { PatchScene } from '../animations/mechanic.js';
import { byId, calm, whenSeen } from '../core/helpers.js';

const SCRIPT = '$ python demo_broken_script.py\n\n';
const CRASH_1 = "ModuleNotFoundError: No module named 'tabulate'";
const CRASH_2 = "AttributeError: module 'tabulate' has no attribute 'init_pipeline_config'";
const FIX_1 = 'pip install tabulate';
const FIX_2 = 'remove the call to\ntabulate.init_pipeline_config()';
const OUTPUT = `--- Starting Data Pipeline ---
Initializing connection to remote server...
Processing user score...
  User ID    Score
---------  -------
      101       85`;

const RUN = 0,
  THINK = 1,
  ASK = 2,
  FIX = 3;
const CORNERS = [
  ['0%', '0%'],
  ['100%', '0%'],
  ['100%', '100%'],
  ['0%', '100%'],
];

const think = (known, fix) =>
  known
    ? `Searching memory...\nFound this crash before.\nNo LLM call needed.\n\nProposed fix:\n${fix}`
    : `Searching memory...\nNothing above 0.90 similarity.\nAsking Gemini 2.5 Flash...\n\nProposed fix:\n${fix}`;

const stepsOfRun = (known) => [
  {
    stop: RUN,
    scene: 'crash',
    title: 'The script crashed',
    text: SCRIPT + CRASH_1,
    bad: true,
    ms: 2600,
    calls: 0,
    saved: 0,
  },
  {
    stop: THINK,
    scene: known ? 'remember' : 'ask-ai',
    title: known ? 'It remembers this one' : 'It has never seen this crash',
    text: think(known, FIX_1),
    ms: 3400,
    calls: 1,
    saved: 0,
  },
  {
    stop: ASK,
    scene: 'wait',
    title: 'Paused. May it fix this?',
    text: FIX_1,
    note: 'This installs a missing part. Nothing changes until you approve.',
    asks: true,
    calls: 1,
    saved: 0,
  },
  { stop: FIX, scene: 'fix', title: 'Fixing', text: `$ ${FIX_1}`, ms: 1500, calls: 1, saved: 0 },
  {
    stop: RUN,
    scene: 'crash',
    title: 'First bug fixed, second one found',
    text: SCRIPT + CRASH_2,
    bad: true,
    ms: 3000,
    calls: 1,
    saved: 1,
  },
  {
    stop: THINK,
    scene: known ? 'remember' : 'ask-ai',
    title: known ? 'It remembers this one too' : 'Another new crash',
    text: think(known, FIX_2),
    ms: 3400,
    calls: 2,
    saved: 1,
  },
  {
    stop: ASK,
    scene: 'wait',
    title: 'Paused. May it fix this?',
    text: FIX_2,
    note: 'That call does not exist. Nothing changes until you approve.',
    asks: true,
    calls: 2,
    saved: 1,
  },
  { stop: FIX, scene: 'fix', title: 'Fixing', text: 'Rewriting demo_broken_script.py', ms: 1500, calls: 2, saved: 1 },
  {
    stop: RUN,
    scene: 'works',
    title: known ? 'Fixed again, with no new LLM calls' : 'The script runs, and both fixes are saved',
    text: SCRIPT + OUTPUT,
    isEnd: true,
    calls: 2,
    saved: 2,
  },
];
const REJECTED = {
  stop: null,
  scene: 'rejected',
  title: 'You said no, so it stops',
  text: 'File untouched.',
  isEnd: true,
};

export function startPatchPilot(stage) {
  const robot = stage.add(byId('mechanic'), (canvas) => new PatchScene(canvas));
  const stops = [...document.querySelectorAll('.loop-stop')];
  const dot = byId('loop-dot');
  const text = byId('loop-text');
  let knowsBothFixes = false;
  let current = 0;
  let nextStep = 0;
  let typing = 0;

  function show(step) {
    clearTimeout(nextStep);
    clearInterval(typing);
    robot?.play(step.scene);
    stage.drawIfPaused(robot);
    stops.forEach((stop, i) => stop.classList.toggle('active', i === step.stop));
    if (step.stop !== null) [dot.style.left, dot.style.top] = CORNERS[step.stop];
    byId('loop-title').textContent = step.title;
    text.classList.toggle('bad', Boolean(step.bad));
    typeText(step.text);
    byId('loop-note').textContent = step.note ?? '';
    byId('loop-note').hidden = !step.note;
    const pressed = document.activeElement;
    byId('approve-fix').hidden = !step.asks;
    byId('reject-fix').hidden = !step.asks;
    byId('run-again').hidden = !step.isEnd;
    if (pressed?.hidden) byId('loop-title').focus({ preventScroll: true });
    if (step === REJECTED) return;
    byId('ai-calls').textContent = knowsBothFixes ? 2 : step.calls;
    byId('fixes-saved').textContent = knowsBothFixes ? 2 : step.saved;
    if (step.ms) nextStep = setTimeout(() => goTo(current + 1), step.ms);
  }

  function typeText(whole) {
    if (calm()) {
      text.textContent = whole;
      return;
    }
    let shown = 0;
    text.textContent = '';
    typing = setInterval(() => {
      shown += 4;
      text.textContent = whole.slice(0, shown);
      if (shown >= whole.length) clearInterval(typing);
    }, 28);
  }

  function goTo(index) {
    current = index;
    show(stepsOfRun(knowsBothFixes)[index]);
  }

  byId('approve-fix').addEventListener('click', () => goTo(current + 1));
  byId('reject-fix').addEventListener('click', () => {
    current = 0;
    show(REJECTED);
  });
  byId('run-again').addEventListener('click', () => {
    if (current === 8) knowsBothFixes = true;
    goTo(0);
  });
  stops[RUN].classList.add('active');
  text.classList.add('bad');
  text.textContent = SCRIPT + CRASH_1;
  whenSeen(byId('agent-loop'), () => goTo(0));
}
