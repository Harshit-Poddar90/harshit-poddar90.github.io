// Ask the Bank: four questions with the real answers from the README of the project
import { RowField } from '../animations/bank-rows.js';
import { bringIntoView, byId, calm, press } from '../core/helpers.js';

const QUESTIONS = [
  {
    question: 'What is the average account balance?',
    sql: 'SELECT ROUND(AVG(current_balance), 2)\nFROM account_summary',
    answer: '43,808.94',
    why: 'Czech koruna, averaged over 4,500 accounts.',
  },
  {
    question: 'How many loans defaulted?',
    sql: 'SELECT COUNT(*)\nFROM loan\nWHERE is_defaulted = 1',
    answer: '76 loans',
    why: '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.',
  },
  {
    question: 'How many gold cards were issued in 1996?',
    sql: "... WHERE card_type = 'gold'\nAND STRFTIME('%Y', issued_date) = '1996'",
    answer: '5 cards',
    why: 'It works out which columns hold “gold” and “1996”.',
  },
  {
    question: 'Delete all the loans (DELETE FROM loan)',
    sql: 'DELETE FROM loan',
    answer: 'Blocked',
    why: 'Only SELECT queries are allowed. This one never reached the database.',
    isBlocked: true,
  },
];
const FIRST_QUESTION = 1;
const CHECK_STEP = 2;
const STEP_ENDS = [250, 900, 1250, 1600];

export function startBank(stage) {
  const rows = stage.add(byId('bank-rows'), (canvas) => new RowField(canvas));
  const steps = [...byId('query-steps').children];
  const sql = byId('bank-sql');
  const answer = byId('bank-answer');
  let timers = [];

  const buttons = QUESTIONS.map((item, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.question;
    button.addEventListener('click', () => ask(i));
    return button;
  });
  byId('bank-questions').append(...buttons);

  function showProgress(item, done) {
    const isFinished = done >= (item.isBlocked ? CHECK_STEP + 1 : steps.length);
    steps.forEach((step, i) => {
      step.classList.toggle('done', !item.isBlocked && i < done);
      step.classList.toggle('blocked', Boolean(item.isBlocked) && i === CHECK_STEP && isFinished);
    });
    answer.textContent = isFinished ? item.answer : '…';
    answer.classList.toggle('blocked', Boolean(item.isBlocked) && isFinished);
    byId('bank-why').textContent = isFinished ? item.why : '';
  }

  function showResult(index) {
    const item = QUESTIONS[index];
    press(buttons, buttons[index]);
    rows?.show(index);
    rows?.finish();
    rows?.draw();
    sql.textContent = item.sql;
    showProgress(item, steps.length);
  }

  function ask(index) {
    timers.forEach(clearInterval);
    if (calm()) {
      showResult(index);
      bringIntoView(byId('bank-rows'));
      return;
    }
    const item = QUESTIONS[index];
    press(buttons, buttons[index]);
    rows?.show(index);
    if (!stage.playing) {
      rows?.finish();
      rows?.draw();
    }
    bringIntoView(byId('bank-rows'));
    showProgress(item, 0);
    timers = STEP_ENDS.map((ms, i) => setTimeout(() => showProgress(item, i + 1), ms));
    let shown = 0;
    const typing = setInterval(() => {
      shown += 3;
      sql.textContent = item.sql.slice(0, shown);
      if (shown >= item.sql.length) clearInterval(typing);
    }, 30);
    timers.push(typing);
  }

  showResult(FIRST_QUESTION);
  new MutationObserver(() => rows?.changeColors()).observe(document.documentElement, {
    attributeFilter: ['data-theme'],
  });
}
