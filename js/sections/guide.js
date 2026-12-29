// Guide: Harshit's assistant. A second mouse pointer that shows people around
import { byId } from '../core/helpers.js';
import { watchSections } from '../core/sections.js';
import { ANSWERS } from '../guide/answers.js';
import { startBar } from '../guide/bar.js';
import { findThing } from '../guide/follow.js';
import { Hand } from '../guide/hand.js';
import { GO_WORDS, NICKNAMES, ORDERS } from '../guide/orders.js';
import { readPassages } from '../guide/passages.js';
import { isInView } from '../guide/placement.js';
import { bestSentences, PageSearch, wordsOf } from '../guide/search.js';
import { ROUTE, TOUR } from '../guide/tour.js';
import { Voice } from '../guide/voice.js';

const GOOD_SHARE = 0.5;
const GOOD_FIT = 0.6;
const STAYS = 9000;
const BY_HAND = 120;
const FILLER = /\b(the|part|section|project|demo|page|again|now|let|lets|us|and)\b/gi;

const find = (selector) => document.querySelector(selector);
const findAll = (selector) => [...document.querySelectorAll(selector)];
const isShown = (element) => element.getClientRects().length > 0;
const readingTime = (note) => 1300 + note.length * 24;

export function startGuide(stage) {
  const guide = byId('guide');
  const voice = new Voice();
  const hand = new Hand(stage, { voice, onStatus: (word) => bar.showStatus(word) });
  if (!hand.cursor) return { appear() {}, changeLanguage() {} };
  const bar = startBar({
    voice,
    onWish: obey,
    onStop: relax,
    onHide(isHidden) {
      relax();
      byId('guide-flyer').hidden = isHidden;
      stage.setRunning(byId('guide-canvas'), !isHidden);
    },
  });

  let place = 'top';
  let isOnTour = false;
  let search = null;
  let language = null;

  function relax() {
    isOnTour = false;
    hand.relax();
  }

  async function work(task, word) {
    relax();
    await hand.run(async () => {
      await task();
      hand.setStatus('');
      await hand.pause(readingTime(byId('guide-text').textContent) + STAYS);
      relax();
    }, word);
  }

  async function explain(name, { button, watch = [] } = {}) {
    const { at, short, path = [] } = TOUR[name];
    const things = path.map(findThing);
    await hand.goTo(find(at), [...things, ...watch]);
    place = name;
    await hand.say(short, { button: button ?? moreButton(), path: things, words: path.length ? null : find(at) });
  }

  const moreButton = () => (TOUR[place].more ? 'Want to know more?' : '');
  async function tellMore() {
    const { at, more } = TOUR[place];
    if (more.text) {
      const things = (more.path ?? []).map(findThing);
      const words = more.words ? find(more.words) : null;
      await hand.goTo(words ?? find(at), things);
      await hand.say(more.text, { path: things, words });
      return;
    }
    const passage = findAll(more.from)[more.which ?? 0];
    await hand.goTo(passage);
    await hand.read(passage);
    await hand.say(passage.dataset.guide ?? passage.textContent.trim(), { words: passage });
  }

  async function showAround() {
    isOnTour = true;
    for (const { place: name, press, slide, watch = [], undo } of ROUTE) {
      const watched = watch.map(findThing);
      await explain(name, { button: name === ROUTE.at(-1).place ? '' : 'Stop the tour', watch: watched });
      hand.setStatus('Working');
      if (press) await hand.press(find(press));
      if (slide) await hand.slide(find(slide.control), slide.to);
      for (const thing of watched.filter(isShown)) {
        await hand.pointAt(thing);
        await hand.pause(650);
      }
      await hand.pause(readingTime(TOUR[name].short));
      if (undo) await hand.press(find(press));
    }
  }

  async function carryOut({ press, on, slide, show, late, say, watch = [] }) {
    const watched = watch.map(findThing);
    const element = find(press ?? show ?? slide.control);
    if (late && element.hidden) {
      await hand.goTo(byId('agent-loop'));
      await hand.say(late);
      return;
    }
    await hand.goTo(element, watched);
    const state = element.getAttribute('aria-checked') ?? element.getAttribute('aria-pressed');
    if (press && state !== String(on)) await hand.press(element);
    if (slide) await hand.slide(element, slide.to);
    await hand.say(say, { path: [element, ...watched] });
  }

  async function changeTheme({ theme, say }) {
    const button = byId('theme');
    await hand.goTo(button);
    if (document.documentElement.dataset.theme !== theme) await hand.press(button);
    await hand.say(say, { path: [button] });
  }

  async function changeLanguage(code) {
    const menu = byId('language');
    await hand.goTo(menu);
    hand.cursor.press();
    menu.value = code;
    menu.dispatchEvent(new Event('change', { bubbles: true }));
    for (let waited = 0; waited < 3000 && document.documentElement.lang !== code; waited += 50) await hand.pause(50);
    await hand.say('Done. The page speaks your language now.', {
      path: [menu],
    });
  }

  function obey(wish) {
    const code = languageNamed(wish);
    if (code) return work(() => changeLanguage(code));
    if (language?.phrases.stop.includes(wish.trim().toLowerCase())) return relax();
    const idea = bestMatch(wish, findAll('#guide-ideas button'), (button) => button.textContent)?.dataset.order;
    const order =
      ORDERS.find(({ words }) => words.test(idea ?? wish)) ??
      bestMatch(wish, ORDERS, ({ asked }) => inPageLanguage(asked));
    if (order?.stop) return relax();
    if (order?.tour) return work(showAround);
    if (order?.explain) return work(() => explain(place));
    if (order?.theme) return work(() => changeTheme(order));
    if (order) return work(() => carryOut(order));

    const question = bestMatch(wish, [...byId('bank-questions').children], (button) => button.textContent);
    if (question) return work(() => askTheBank(question));
    const name = placeNamed(wish);
    if (name) return work(() => explain(name));
    return work(() => answer(wish), 'Searching');
  }

  const inPageLanguage = (text) => (text && language?.words[text]) || text || '';

  async function askTheBank(question) {
    const steps = findAll('#query-steps > div');
    await hand.goTo(question, [find('.bank-result')]);
    await hand.press(question);
    const [, write, check, run] = steps;
    await hand.say('Watch: it writes the query and a checker reads it. Only a safe query runs.', {
      path: [write, check, run, byId('bank-answer')],
    });
  }

  async function answer(question) {
    const known =
      ANSWERS.find(({ words }) => words.test(question)) ??
      bestMatch(question, ANSWERS, ({ asked }) => inPageLanguage(asked));
    if (known) return tell(known.text, known.at ? find(known.at) : null);

    search ??= new PageSearch(readPassages());
    const passages = search.passages.length;
    const [best] = search.find(question);
    if (!best || best.share < GOOD_SHARE || best.fit < GOOD_FIT)
      return tell('I could not find that on this page. You can ask Harshit here.', byId('contact-form'));

    const place = best.element;
    await hand.goTo(place);
    await hand.read(place);
    return hand.say(best.says ?? bestSentences(best), {
      source: { name: partOf(best.element), passages },
      words: place,
    });
  }

  async function tell(text, element) {
    if (!element) return hand.say(text);
    if (element.id === 'contact-form') {
      const path = [element.querySelector('textarea'), byId('contact-send')];
      await hand.goTo(element, path);
      return hand.say(text, { path });
    }
    await hand.goTo(element);
    if (element.textContent.trim().length > 40) await hand.read(element);
    return hand.say(text, { source: { name: partOf(element) }, words: element });
  }

  function placeNamed(wish) {
    const names = [
      ...findAll('#project-tabs strong').map((tab, i) => [tab.textContent, `projects-${i}`]),
      ...findAll('#menu-links a').map((link) => [link.textContent, link.hash.slice(1)]),
      [find('.hire-me').textContent, 'contact'],
      ['top', 'top'],
    ];
    const hit = [...names, ...NICKNAMES].find(([name]) => wholeWord(name).test(wish));
    if (!hit) return null;
    let rest = wish.replace(wholeWord(hit[0]), ' ');
    language?.phrases.show.forEach((phrase) => {
      rest = rest.replace(wholeWord(phrase), ' ');
    });
    rest = rest.replace(new RegExp(GO_WORDS, 'gi'), ' ').replace(FILLER, ' ');
    if (wordsOf(rest).some((word) => !language || word.length > 3)) return null;
    return hit[1] === 'projects' ? openProject() : hit[1];
  }

  byId('guide-more').addEventListener('click', () => (isOnTour ? relax() : work(tellMore)));

  const letGo = ({ target }) => {
    if (hand.status && !guide.contains(target)) relax();
  };
  window.addEventListener('wheel', letGo, { passive: true });
  window.addEventListener('touchmove', letGo, { passive: true });
  document.addEventListener('keydown', ({ key }) => key === 'Escape' && !guide.hidden && relax());
  window.addEventListener(
    'scroll',
    () => {
      if (hand.isScrolling) return;
      const isByHand = hand.status && Math.abs(window.scrollY - hand.scrolledTo) > BY_HAND;
      const isGone = !hand.status && hand.thing && !isInView(hand.thing.getBoundingClientRect());
      if (isByHand || isGone) relax();
    },
    { passive: true },
  );
  window.addEventListener('resize', () => hand.placeAgain());

  const openProject = () => find('#project-tabs [aria-selected=true]').id.replace('tab-', 'projects-');
  watchSections(({ id }) => {
    place = id === 'projects' ? openProject() : id;
  });
  byId('project-tabs').addEventListener('click', () => {
    if (place.startsWith('projects')) place = openProject();
  });

  return {
    appear() {
      guide.hidden = false;
      const home = byId('guide-mark').getBoundingClientRect();
      hand.cursor.startAt(home.left, home.top);
      bar.start();
    },
    changeLanguage(list) {
      language = list;
      search = null;
      bar.showHint();
    },
  };
}

function partOf(element) {
  const panel = element.closest('[role=tabpanel]');
  if (panel) return find(`#${panel.getAttribute('aria-labelledby')} strong`).textContent;
  return element.closest('section')?.querySelector('h2')?.textContent ?? '';
}

const wholeWord = (words) => new RegExp(`(?<!\\p{L})(${words})(?!\\p{L})`, 'iu');

function bestMatch(wish, things, textOf) {
  const asked = new Set(wish.toLowerCase().match(/[\p{L}\p{N}]+/gu));
  let best = { share: 0.7 };
  things.forEach((thing) => {
    const wanted =
      textOf(thing)
        .replace(/\(.*\)/, '')
        .toLowerCase()
        .match(/[\p{L}\p{N}]+/gu) ?? [];
    const hits = wanted.filter((word) => asked.has(word)).length;
    const share = hits / Math.max(wanted.length, asked.size);
    if (hits > 1 && share > best.share) best = { share, thing };
  });
  return best.thing;
}

function languageNamed(wish) {
  const words = wish.toLowerCase().match(/[\p{L}]+/gu) ?? [];
  if (words.length > 6 || /\b(he|his|him|speaks?|harshit|know)\b/i.test(wish)) return null;
  const namesIn = (reader) => new Intl.DisplayNames([reader], { type: 'language' });
  const readers = ['en', document.documentElement.lang].map(namesIn);
  const option = [...byId('language').options].find(({ value, text }) =>
    [text, ...readers.map((names) => names.of(value))].some((name) => name.toLowerCase() === words.at(-1)),
  );
  return option?.value ?? null;
}
