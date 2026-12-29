// Projects: six tabs, one panel open at a time, and a button to the next one
import { byId, calm } from '../core/helpers.js';

export function startProjectTabs(onOpen = () => {}) {
  const tabs = [...byId('project-tabs').querySelectorAll('[role=tab]')];
  const names = tabs.map((tab) => tab.querySelector('strong').textContent);
  const nextButton = byId('next-project');
  let current = 0;

  const nameNext = () => {
    byId('next-project-name').textContent = names[(current + 1) % tabs.length];
  };
  const open = (index) => {
    const isNew = index !== current;
    current = index;
    tabs.forEach((tab, i) => {
      const isOpen = i === index;
      tab.setAttribute('aria-selected', isOpen);
      tab.tabIndex = isOpen ? 0 : -1;
      byId(tab.getAttribute('aria-controls')).hidden = !isOpen;
    });
    nameNext();
    if (isNew) onOpen(index);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => open(i));
    tab.addEventListener('keydown', (event) => {
      const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!move) return;
      event.preventDefault();
      const next = (i + move + tabs.length) % tabs.length;
      open(next);
      tabs[next].focus();
    });
  });
  nextButton.addEventListener('click', () => {
    open((current + 1) % tabs.length);
    tabs[current].focus({ preventScroll: true });
    byId('project-tabs').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
  });
  nameNext();
}
