// Below the first screen: starts one part after the other, so the page never stands still
import { startEvenLines } from './core/even-lines.js';
import { nextTurn } from './core/helpers.js';
import { fillLogos } from './core/logo.js';
import { startAgentLab } from './sections/agent-lab.js';
import { startBackdrop } from './sections/backdrop.js';
import { startBank } from './sections/bank.js';
import { startCarPaths } from './sections/car-paths.js';
import { startContact } from './sections/contact.js';
import { startDance } from './sections/dance.js';
import { startEducation } from './sections/education.js';
import { startExperience } from './sections/experience.js';
import { startGuide } from './sections/guide.js';
import { startLungMate } from './sections/lungmate.js';
import { startNumbers } from './sections/numbers.js';
import { startPapers } from './sections/papers.js';
import { startPatchPilot } from './sections/patchpilot.js';
import { startPatents } from './sections/patents.js';
import { startPointer } from './sections/pointer.js';
import { startProjectStories } from './sections/project-story.js';
import { startProjectTabs } from './sections/project-tabs.js';
import { startSafetyDevices } from './sections/safety-devices.js';
import { startSkills } from './sections/skills.js';

const LONGEST_TURN = 25;

export async function startBelow(stage, language) {
  const parts = [
    () => startExperience(stage),
    fillLogos,
    startNumbers,
    startEducation,
    startPointer,
    () => startBackdrop(stage),
    () => startProjectTabs(startProjectStories(stage)),
    () => startPatchPilot(stage),
    () => startBank(stage),
    () => startCarPaths(stage),
    () => startDance(stage),
    startLungMate,
    () => startSafetyDevices(stage),
    () => language.follow(startAgentLab(stage).changeLanguage),
    () => startSkills(stage),
    () => language.follow(startPapers(stage).changeLanguage),
    () => startPatents(stage),
    startContact,
    () => language.follow(startGuide(stage).changeLanguage),
    startEvenLines,
  ];
  let began = performance.now();
  for (const start of parts) {
    try {
      start();
    } catch (problem) {
      console.error('A part of the page could not start', problem);
    }
    if (performance.now() - began < LONGEST_TURN) continue;
    await nextTurn();
    began = performance.now();
  }
}
