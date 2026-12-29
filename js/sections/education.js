// Education: fills the bar of the current degree up to today
import { byId, whenSeen } from '../core/helpers.js';

const FIRST_DAY = new Date(2025, 7, 25);
const LAST_DAY = new Date(2027, 5, 7);

export function startEducation() {
  const share = Math.max(0, Math.min(1, (Date.now() - FIRST_DAY) / (LAST_DAY - FIRST_DAY)));
  byId('kth-percent').textContent = `${Math.round(share * 100)}%`;
  document.querySelectorAll('.degree-progress').forEach((bar) => whenSeen(bar, () => bar.classList.add('seen')));
  byId('kth-progress').closest('.degree').style.setProperty('--share', share.toFixed(3));
}
