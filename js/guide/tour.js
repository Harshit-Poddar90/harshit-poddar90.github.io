// Tour: what the assistant says about each part of the page, and what it points at meanwhile
export const TOUR = {
  top: {
    at: '#top h1',
    path: ['#top h1', '#guide-form .guide-line'],
    short: "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.",
  },
  about: {
    at: '#about .about-text',
    short: 'This is Harshit. He studies at KTH and does research at Karolinska Institutet.',
    more: {
      text: 'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.',
      words: '#wanted',
    },
  },
  'projects-1': {
    at: '#agent-loop',
    path: ['#loop-title', '.loop-stop.bottom.right', '.loop-stop.bottom.left'],
    short: 'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.',
    more: { from: '#panel-1 details p' },
  },
  'projects-0': {
    at: '#bank-questions',
    path: ['#bank-questions button', '#query-steps > div:nth-child(2)', '#query-steps > div:nth-child(3)'],
    short: 'Ask a question in English, and Ask the Bank turns it into a database query you can check.',
    more: { from: '#panel-0 details p' },
  },
  'projects-3': {
    at: '#junction',
    path: ['#junction', '[data-rules=on]', '#junction'],
    short: 'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.',
    more: { from: '#panel-3 details p[data-guide]' },
  },
  'projects-2': {
    at: '#dance-chart',
    path: ['#dance-chart circle.rhythm', '#dance-chart circle.tempo', '#score-tempo'],
    short: 'This model seemed to know its dances. In fact it had mostly learned how fast the music was.',
    more: { from: '#panel-2 details p' },
  },
  'projects-4': {
    at: '#scan',
    path: ['#scan', '#scan-choice'],
    short: 'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.',
    more: { from: '#panel-4 .small-note' },
  },
  'projects-5': {
    at: '#floor-rescue',
    path: ['[data-device=wearable]', '[data-device=fall]', '#floor-rescue'],
    short: 'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.',
    more: { from: '#device-text' },
  },
  agents: {
    at: '#agent-lab',
    path: ['#agent-lab|model', '[data-part=checker]', '#agent-lab|score'],
    short: 'This is what happens inside an agent. Switch a part off and watch the score drop.',
    more: {
      text: 'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.',
      path: ['#agent-lab|plan', '#agent-lab|code', '#agent-lab|model', '#agent-lab|check', '#agent-lab|model'],
    },
  },
  experience: {
    at: '#journey .step:nth-child(2)',
    path: [2, 3, 4].map((step) => `#journey .step:nth-child(${step}) h3`),
    short:
      'These are his jobs and internships. A green light means that he still works there, a red one means completed.',
    more: { from: '#journey .outcome p' },
  },
  education: {
    at: '#education .degrees-list',
    short: 'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.',
    more: { from: '#education .degree', which: 0 },
  },
  skills: {
    at: '#skill-map',
    path: [
      '.chip[data-name=LangGraph]',
      '.place[data-name=PatchPilot]',
      '.chip[data-name=PyTorch]',
      '.place[data-name=LungMate]',
    ],
    short: 'Every line goes from a skill to the place where Harshit used it. Pick one and see.',
  },
  research: {
    at: '#research .section-head p',
    short: 'Harshit has 16 papers and book chapters, and is first author on eight.',
    more: {
      text: 'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.',
      words: '#papers',
    },
  },
  patents: {
    at: '#patents .registered',
    path: ['#patents .registered h4', '#camera-view', '#patents .design-number'],
    short:
      'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.',
  },
  contact: {
    at: '#contact-form',
    path: ['#contact-form textarea', '#contact-send'],
    short: 'Write to Harshit here. He usually replies within a day.',
  },
};

export const ROUTE = [
  { place: 'experience' },
  { place: 'projects-0', press: '#bank-questions button:nth-child(2)', watch: ['#bank-answer'] },
  { place: 'projects-1' },
  { place: 'projects-2', slide: { control: '#tempo', to: 10 }, watch: ['#dance-chart circle.rhythm', '#score-rhythm'] },
  { place: 'agents', press: '[data-part=checker]', undo: true, watch: ['#agent-lab|check', '#agent-lab|score'] },
  { place: 'skills' },
  { place: 'patents' },
  { place: 'contact' },
];
