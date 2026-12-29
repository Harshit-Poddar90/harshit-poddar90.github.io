// Contact form: sent in the background, so the visitor stays on the page
import { byId } from '../core/helpers.js';

const THANKS = 'Thank you, your message is on its way.';
const SORRY = 'That did not go through. Please write to me on LinkedIn instead.';

export function startContact() {
  const form = byId('contact-form');
  const button = byId('contact-send');
  const result = byId('contact-result');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.elements.message.value.trim()) {
      form.elements.message.value = '';
      form.reportValidity();
      return;
    }
    button.disabled = true;
    button.textContent = 'Sending';
    result.textContent = '';
    const wasSent = await send(form);
    if (wasSent) form.reset();
    result.textContent = wasSent ? THANKS : SORRY;
    button.textContent = 'Send message';
    button.disabled = false;
  });
}

async function send(form) {
  try {
    const answer = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    return answer.ok;
  } catch {
    return false;
  }
}
