// Start: builds every part of the page, from top to bottom
import { startEvenLines } from './core/even-lines.js';
import { calm } from './core/helpers.js';
import { fillLogos } from './core/logo.js';
import { Stage } from './core/stage.js';
import { startBackdrop } from './sections/backdrop.js';
import { startAgentLab } from './sections/agent-lab.js';
import { startBank } from './sections/bank.js';
import { startCarPaths } from './sections/car-paths.js';
import { startChangingRole } from './sections/changing-role.js';
import { startContact } from './sections/contact.js';
import { startDance } from './sections/dance.js';
import { startEducation } from './sections/education.js';
import { startExperience } from './sections/experience.js';
import { startGuide } from './sections/guide.js';
import { startHero } from './sections/hero.js';
import { startLungMate } from './sections/lungmate.js';
import { startMenu } from './sections/menu.js';
import { startNumbers } from './sections/numbers.js';
import { startPatents } from './sections/patents.js';
import { startPatchPilot } from './sections/patchpilot.js';
import { startPointer } from './sections/pointer.js';
import { startPreferences } from './sections/preferences.js';
import { startProjectStories } from './sections/project-story.js';
import { startProjectTabs } from './sections/project-tabs.js';
import { startSafetyDevices } from './sections/safety-devices.js';
import { startSkills } from './sections/skills.js';

const stage = new Stage({ playing: !calm() });

startMenu();
startBackdrop(stage);
startPointer();
fillLogos();
startNumbers();
startEducation();
startExperience(stage);
startProjectTabs(startProjectStories(stage));
startPatchPilot(stage);
startBank(stage);
startCarPaths(stage);
startDance(stage);
startLungMate();
startSafetyDevices(stage);
const agentLab = startAgentLab(stage);
startSkills(stage);
startPatents(stage);
startContact();
const guide = startGuide(stage);

await startPreferences({
  onLanguage: (list) => {
    agentLab.setWords(list?.drawnWords ?? null);
    guide.changeLanguage(list);
  },
});
startHero(stage, () => guide.appear());
startChangingRole();
startEvenLines();
