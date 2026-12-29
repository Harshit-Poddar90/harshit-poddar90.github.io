// Menu and dots: both mark the section that is on the screen
import { byId } from '../core/helpers.js';
import { watchSections } from '../core/sections.js';

export function startMenu() {
  const row = byId('menu-links');
  const links = [...row.querySelectorAll('a'), ...byId('dots').children];
  const bringIntoView = (link) => {
    row.scrollLeft = link.offsetLeft - row.offsetLeft - (row.clientWidth - link.offsetWidth) / 2;
  };
  watchSections(({ id }) => {
    links.forEach((link) => {
      const isHere = link.hash === `#${id}`;
      if (isHere) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      if (isHere && row.contains(link)) bringIntoView(link);
    });
  });
}
