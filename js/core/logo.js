// Logo: makes the sign of an organisation, a project or a tool. Which one: js/data/logos.js
import { LOGOS, SIGNS } from '../data/logos.js';

const SVG = 'http://www.w3.org/2000/svg';

export function logoOf(name) {
  const { sign, file, colour } = LOGOS[name] ?? {};
  if (!sign && !file) return '';
  const box = document.createElement('span');
  box.className = 'logo-sign';
  box.ariaHidden = 'true';
  if (file) {
    box.append(Object.assign(new Image(), { loading: 'lazy', src: `images/logos/${file}`, alt: '' }));
    return box;
  }
  const [sheet, shape] = SIGNS[sign];
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', sheet);
  const path = document.createElementNS(SVG, 'path');
  path.setAttribute('d', shape);
  svg.append(path);
  box.append(svg);
  if (colour) box.style.setProperty('--brand', colour);
  return box;
}

export function fillLogos() {
  document.querySelectorAll('[data-logo]').forEach((place) => place.replaceWith(logoOf(place.dataset.logo)));
}
