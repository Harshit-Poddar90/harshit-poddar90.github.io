// Orders: what the assistant can do on the page, and the words that ask for it
export const ORDERS = [
  { words: /show me around|\btour\b|walk me through|guide me/i, tour: true },
  { words: /(explain|what is) (this|the) ?(part|section|page)?\W*$|where am i/i, explain: true },
  { words: /\bstop\b|be quiet|shut up|go away/i, stop: true },

  { words: /dark( mode| theme)?$|dark mode|night mode/i, theme: 'dark', asked: 'Dark mode', say: 'Dark mode it is.' },
  {
    words: /light( mode| theme)$|light mode|day mode|bright/i,
    theme: 'light',
    asked: 'Light mode',
    say: 'Light mode it is.',
  },

  {
    words: /(turn|switch|take|put).*\bcheck(er)?\b.*\boff\b|without.*\bchecker\b|(turn|switch) off.*\bcheck/i,
    press: '[data-part=checker]',
    on: false,
    watch: ['#agent-lab|check', '#agent-lab|score'],
    say: 'The checker is off now. Wrong answers get through, so watch the score.',
  },
  {
    words: /(turn|switch|put).*\bcheck(er)?\b.*\bon\b|(turn|switch) on.*\bcheck/i,
    press: '[data-part=checker]',
    on: true,
    watch: ['#agent-lab|check', '#agent-lab|score'],
    say: 'The checker is on again.',
  },
  {
    words: /(turn|switch|take|put).*\btools?\b.*\boff\b|(turn|switch) off.*\btools?\b/i,
    press: '[data-part=tools]',
    on: false,
    watch: ['#agent-lab|code', '#agent-lab|score'],
    say: 'The tools are off now. The model has to guess, so watch the score.',
  },
  {
    words: /(turn|switch|put).*\btools?\b.*\bon\b|(turn|switch) on.*\btools?\b/i,
    press: '[data-part=tools]',
    on: true,
    watch: ['#agent-lab|code', '#agent-lab|score'],
    say: 'The tools are on again.',
  },
  {
    words: /break (the|an|your|this) agent/i,
    press: '[data-part=tools]',
    on: false,
    watch: ['#agent-lab|model', '#agent-lab|score'],
    say: 'I took its tools away. The model has to guess now, so watch the score.',
  },

  {
    words: /^(?!.*\bhow\b).*\b(faster|speed up)\b/i,
    slide: { control: '#tempo', to: 10 },
    watch: ['#dance-chart circle.rhythm'],
    say: 'The music is 10% faster now. Look at the red line.',
  },
  {
    words: /^(?!.*\bhow\b).*\b(slower|slow down)\b/i,
    slide: { control: '#tempo', to: -10 },
    watch: ['#dance-chart circle.rhythm'],
    say: 'The music is 10% slower now. Look at the red line.',
  },
  {
    words: /\b(without|no|switch off|turn off)\b.*\brules\b|rules off/i,
    press: '[data-rules=off]',
    on: true,
    watch: ['#junction'],
    say: 'Without rules, some guesses leave the road.',
  },
  {
    words: /\b(with|add|use|switch on|turn on)\b.*\brules\b|rules on/i,
    press: '[data-rules=on]',
    on: true,
    watch: ['#junction'],
    say: 'With the rules, the guesses stay on the road.',
  },
  {
    words: /approve|fix (it|the bug|the script|this)/i,
    press: '#approve-fix',
    watch: ['#agent-loop', '#mechanic'],
    say: 'Approved. Now it repairs the script.',
    late: 'It is not asking yet. Give it a few seconds, then tell me again.',
  },
  { words: /\bcv\b|resume|r\u00e9sum\u00e9|lebenslauf/i, show: '.hero-actions a:nth-child(1)', say: 'Here is the CV.' },
  { words: /linkedin/i, show: '.hero-actions a:nth-child(2)', say: 'Here is LinkedIn.' },
  {
    words: /github|source code/i,
    show: '.hero-actions a:nth-child(3)',
    say: 'Here is GitHub, with the code of the projects.',
  },
  { words: /scholar/i, show: '.hero-actions a:nth-child(4)', say: 'Here is Google Scholar, with all his papers.' },
];

export const GO_WORDS = /\b(show me|show|go to|go|take me to|take|open|scroll|see|find|bring|jump|where is)\b/i;

export const NICKNAMES = [
  ['lungs?|cancer|tumou?rs?|ct', 'projects-4'],
  ['sql|bank', 'projects-0'],
  ['cars?|driving', 'projects-3'],
  ['dances?|music|tempo', 'projects-2'],
  ['safety|helmet|wearable', 'projects-5'],
  ['patents?|inventions?', 'patents'],
];
