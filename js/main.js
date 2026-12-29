// Start: the first screen comes first. Everything below it follows in js/below.js
import { calm } from './core/helpers.js';
import { letBrowserKeepPlace, savedPlace } from './core/place.js';
import { Stage } from './core/stage.js';
import { prepare3D } from './core/three-d.js';
import { startChangingRole } from './sections/changing-role.js';
import { showPage, startEarth, startOpening } from './sections/hero.js';
import { startMenu } from './sections/menu.js';
import { startPreferences } from './sections/preferences.js';

const stage = new Stage({ playing: !calm() });
const language = startPreferences();
const place = savedPlace();
const below = import('./below.js');

startMenu();
await language.ready;
const earth = startEarth(stage);
startChangingRole();
if (!place) await startOpening(earth);

await (await below).startBelow(stage, language);
place?.goBack();
showPage();
letBrowserKeepPlace();
setTimeout(prepare3D, 1500);
