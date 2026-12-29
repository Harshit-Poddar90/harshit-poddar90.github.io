// Language and light or dark mode. Both are remembered in this browser
import { byId, saveChoice, savedChoice } from '../core/helpers.js';
import { Translator } from '../core/translator.js';

export function startPreferences() {
  startTheme();
  return startLanguage();
}

function startTheme() {
  const page = document.documentElement;
  const button = byId('theme');
  const show = (theme) => {
    page.dataset.theme = theme;
    button.ariaLabel = theme === 'dark' ? 'Use light mode' : 'Use dark mode';
    button.title = button.ariaLabel;
  };
  show(page.dataset.theme);
  button.addEventListener('click', () => {
    const theme = page.dataset.theme === 'dark' ? 'light' : 'dark';
    saveChoice('theme', theme);
    show(theme);
  });
}

function startLanguage() {
  const translator = new Translator(document.body);
  const menu = byId('language');
  const followers = [];
  let list = null;
  const show = async (language) => {
    menu.value = language;
    byId('language-code').textContent = language.toUpperCase();
    try {
      list = await translator.use(language);
      followers.forEach((follower) => follower(list));
    } catch (problem) {
      console.error('This language could not be loaded, so the page stays in English', problem);
    }
  };
  menu.addEventListener('change', () => {
    saveChoice('language', menu.value);
    show(menu.value);
  });
  const saved = savedChoice('language');
  const isKnown = [...menu.options].some((option) => option.value === saved);
  return {
    ready: show(isKnown ? saved : 'en'),
    follow(follower) {
      followers.push(follower);
      follower(list);
    },
  };
}
