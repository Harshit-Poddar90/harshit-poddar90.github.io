// Bar: where visitors type or say what they want from the assistant
import { byId, saveChoice, savedChoice } from '../core/helpers.js';

const QUIET_MS = 1200;
const READS_ON = 80;

export function startBar({ voice, onWish, onStop, onHide }) {
  const guide = byId('guide');
  const form = byId('guide-form');
  const input = byId('guide-input');
  const ideas = byId('guide-ideas');
  const status = byId('guide-status');

  let openedAt = 0;

  const showHint = () => {
    const isOpen = form.classList.contains('open');
    input.placeholder = isOpen
      ? byId('guide-hint').textContent
      : status.textContent || byId('guide-hint-small').textContent;
    form.style.setProperty('--letters', input.placeholder.length);
  };
  const showStatus = (word) => {
    status.textContent = word;
    status.dataset.word = word;
    form.classList.toggle('busy', Boolean(word));
    setTimeout(showHint);
  };
  const setOpen = (isOpen) => {
    form.classList.toggle('open', isOpen);
    ideas.hidden = !isOpen;
    openedAt = window.scrollY;
    showHint();
  };
  const close = () => {
    input.value = '';
    input.blur();
    setOpen(false);
  };

  const send = (wish) => {
    close();
    if (wish.trim()) onWish(wish);
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    send(input.value);
  });
  form.addEventListener('mousedown', (event) => event.target !== input && event.preventDefault());
  ['focus', 'click', 'input'].forEach((name) => input.addEventListener(name, () => setOpen(true)));
  ideas.addEventListener('click', ({ target }) => target.dataset.order && send(target.dataset.order));
  document.addEventListener('pointerdown', ({ target }) => {
    if (!form.contains(target) && !input.value.trim()) close();
  });
  form.addEventListener('focusout', ({ relatedTarget }) => {
    if (relatedTarget && !form.contains(relatedTarget) && !input.value.trim()) close();
  });
  document.addEventListener('keydown', ({ key }) => key === 'Escape' && close());

  let scrolledTo = window.scrollY;
  let comeBack = 0;
  const isSmall = window.matchMedia('(max-width: 600px) and (max-height: 760px)');
  const makeRoom = () => {
    const isReadingOn = window.scrollY > scrolledTo;
    const isTalking = !byId('guide-bubble').hidden;
    scrolledTo = window.scrollY;
    if (Math.abs(scrolledTo - openedAt) > READS_ON) ideas.hidden = true;
    form.classList.toggle('reading', isSmall.matches || scrolledTo > window.innerHeight * 0.6);
    guide.classList.toggle('away', isReadingOn && !isTalking);
    clearTimeout(comeBack);
    comeBack = setTimeout(() => guide.classList.remove('away'), QUIET_MS);
  };
  window.addEventListener('scroll', makeRoom, { passive: true });
  form.classList.toggle('reading', isSmall.matches);

  const phone = window.visualViewport;
  const stayAboveKeyboard = () => {
    const covered = Math.max(0, window.innerHeight - phone.height * phone.scale - phone.offsetTop);
    form.style.setProperty('--keyboard', `${Math.round(covered)}px`);
  };
  phone?.addEventListener('resize', stayAboveKeyboard);
  phone?.addEventListener('scroll', stayAboveKeyboard);

  const setHidden = (isHidden) => {
    form.hidden = isHidden;
    byId('guide-call').hidden = !isHidden;
    saveChoice('guide', isHidden ? 'hidden' : 'shown');
    onHide(isHidden);
  };
  byId('guide-close').addEventListener('click', () => {
    close();
    setHidden(true);
  });
  byId('guide-call').addEventListener('click', () => {
    setHidden(false);
    input.focus();
  });

  const Listener = window.SpeechRecognition ?? window.webkitSpeechRecognition;
  const mic = byId('guide-mic');
  mic.hidden = !Listener;
  let listener = null;
  mic.addEventListener('click', () => {
    onStop();
    listener = new Listener();
    listener.lang = document.documentElement.lang;
    listener.onstart = () => showStatus('Listening');
    listener.onend = () => status.dataset.word === 'Listening' && showStatus('');
    listener.onresult = ({ results }) => send(results[0][0].transcript);
    listener.start();
  });
  byId('guide-stop').addEventListener('click', () => {
    listener?.stop();
    onStop();
  });

  const speaker = byId('guide-voice');
  speaker.hidden = !voice.canSpeak;
  speaker.addEventListener('click', () => {
    const isOn = !voice.isOn;
    speaker.setAttribute('aria-pressed', isOn);
    if (isOn) voice.turnOn();
    else voice.turnOff();
  });

  return {
    showStatus,
    showHint,
    start: () => setHidden(savedChoice('guide') === 'hidden'),
  };
}
