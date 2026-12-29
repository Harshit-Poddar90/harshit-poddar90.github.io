// Answers: questions people ask about a person, which the search cannot answer well
export const ANSWERS = [
  {
    words:
      /who are you|what are you|your name|(are you|is (this|it)) (a |an )?(real|human|robot|bot|ai|agent|llm|chatgpt|claude|harshit)|real (ai|model)|vem är du|wer (bist du|sind sie)|wie ben (jij|je)|hvem er du/i,
    asked: 'Who are you?',
    text: "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.",
  },
  {
    words:
      /\bwho\b.*\b(harshit|he|him|this)\b|who is|about (him|harshit)$|^harshit( poddar)?\W*$|introduce|vem är|wer ist|wie is|hvem er/i,
    asked: 'Who is Harshit?',
    text: "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.",
    at: '#about .about-text',
  },
  {
    words:
      /\b(why|convince|any good|good at|strength\w*)\b.*\b(he|him|harshit)\b|why (should|would)|is he (any )?good/i,
    asked: 'Why should we hire him?',
    text: 'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.',
    at: '.hero-actions a:nth-child(3)',
  },
  {
    words: /\bhire\b|anställa|einstellen|aannemen|ansætte/i,
    asked: 'Can I hire him?',
    text: 'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.',
    at: '#contact-form',
  },
  {
    words:
      /\b(start\w*|begin|began|since|join\w*)\b.*\bkth\b|\bkth\b.*\b(start\w*|begin|began|since|join\w*)\b|when.*\bstud(y|ied|ies)\b/i,
    text: 'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.',
    at: '#education .degrees-list',
  },
  {
    words:
      /\b(start|begin|availab\w*|notice period|looking for|open to work)\b|börja|anfangen|beginnen|begynde|verfügbar|beschikbaar/i,
    asked: 'When can he start?',
    text: 'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.',
    at: '.looking-for',
  },
  {
    words:
      /\b(visa|(work|residence) permit|permits?|sponsor\w*|citizen\w*|salary|phone|number to call)\b|\blön\b|gehalt|salaris|\bløn\b/i,
    asked: 'Does he need a visa?',
    text: 'That is a question for Harshit himself. You can write to him here.',
    at: '#contact-form',
  },
  {
    words: /e-?mail|mejl/i,
    text: 'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.',
    at: '#contact-form',
  },
  {
    words: /contact|reach (him|harshit)|write to (him|harshit)|talk to (him|harshit)|kontakt/i,
    asked: 'How can I contact him?',
    text: 'You can write to Harshit here. He usually replies within a day.',
    at: '#contact-form',
  },
  {
    words:
      /where.*\bwork|current(ly)? (job|work|role|position)|work\w* (right )?now|what does he do( now| today| for a living)?\W*$/i,
    asked: 'Where does he work?',
    text: 'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.',
    at: '#journey .step:nth-child(2)',
  },
  {
    words: /how many.*\b(jobs?|roles?|internships?|positions?)\b/i,
    text: 'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.',
    at: '#journey',
  },
  {
    words: /\b(senior|junior)\b|(how many|how much|years of).*(years|experience)/i,
    asked: 'How much experience does he have?',
    text: 'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.',
    at: '#journey .step:nth-child(2)',
  },
  {
    words: /\b(what|which|kind of|sort of)\b.*\b(role|job|position)s?\b|looking for what/i,
    asked: 'What kind of job is he looking for?',
    text: 'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.',
    at: '#wanted',
  },
  {
    words: /\bpatents?\b|inventions?/i,
    text: 'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.',
    at: '#patents',
  },
  {
    words: /programming|coding|(code|program) in\b/i,
    asked: 'Which programming languages does he use?',
    text: 'Mostly Python and SQL. These are the tools Harshit works with.',
    at: '#skill-groups > div:nth-child(3)',
  },
  {
    words: /\b(grades?|marks|c?gpa)\b/i,
    text: 'That is not on this page. You can ask Harshit himself.',
    at: '#contact-form',
  },
  {
    words: /where (did|does|has) (he|harshit) stud|which universit|his (degrees?|education)/i,
    asked: 'Where did he study?',
    text: 'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.',
    at: '#education .degrees-list',
  },
  {
    words: /\bthesis\b|exjobb|examensarbete|masterarbeit|scriptie|speciale/i,
    text: 'That is not on this page. You can ask Harshit himself.',
    at: '#contact-form',
  },
  {
    words:
      /\b(work|move|live|job|relocate)\b.*\b(in|to) (another|europe|germany|denmark|norway|finland|switzerland|austria|france|spain|italy|ireland|england|london|berlin|munich|copenhagen|amsterdam|paris|zurich|dublin|the (netherlands|uk|us|eu))\b/i,
    text: 'Harshit lives in Stockholm and is open to moving anywhere in Europe.',
    at: '#wanted',
  },
  {
    words: /where.*\b(live|based|is he)\b|\brelocat\w*|willing to move|var bor|wo wohnt|waar woont|hvor bor/i,
    asked: 'Where does he live?',
    text: 'Harshit lives in Stockholm and is open to moving anywhere in Europe.',
    at: '#wanted',
  },
  {
    words: /\b(speak|speaks|spoken|swedish|hindi)\b|talar han|spricht er|spreekt hij|taler han/i,
    asked: 'Which languages does he speak?',
    text: "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.",
    at: '#languages',
  },
  {
    words: /how old|\bage\b|married|religion|girlfriend|hobb/i,
    text: 'That is not on this page. You can ask Harshit himself.',
    at: '#contact-form',
  },
  {
    words: /(best|strongest|favou?rite|top) (project|work)/i,
    asked: 'What is his best project?',
    text: 'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.',
    at: '#panel-0 .test-scores',
  },
  {
    words: /\b(production|deployed|real users|in use|live system)\b/i,
    text: 'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.',
    at: '#journey .step:nth-child(3)',
  },
  {
    words: /\b(graduat\w*|finish\w*)\b/i,
    asked: 'When does he graduate?',
    text: 'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.',
    at: '#education .degree',
  },
  { words: /\b(thanks?|thank you|tack|danke|bedankt|dank je)\b/i, text: 'You are welcome!' },
  {
    words: /^\W*(hi|hello|hey|hej|hallo|hoi|hallå|good (morning|afternoon|evening))\b/i,
    text: 'Hello! Ask me about Harshit, or tell me where to go.',
  },
];
