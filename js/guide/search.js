// Search: finds the piece of this page that fits a question best

const REPEAT_LIMIT = 1.4;
const LENGTH_WEIGHT = 0.6;
const SHORT = 260;
const TITLE_WEIGHT = 2;
const NAMED = 2;

const KINDS = [
  ['role', /\b(when|where|how long|role|title|position|dates?|since)\b/i],
  ['outcome', /\b(outcomes?|results?|achieve\w*|impact|came out)\b/i],
  ['how', /\bhow\b|\b(do|did|does|doing|build|built)\b/i],
  ['what', /./],
];
const RIGHT_KIND = 1.6;

const STOP_WORDS = new Set(
  `a about all an and any are as at be been but by can could did do does for from had has have he her him his how i if in is it its
  me more most my of on or our she so some tell than that the their them there these they this to use used uses was we were what when
  where which who why will with would you your harshit poddar please know want much many work works write wrote written show`.split(
    /\s+/,
  ),
);

const SAME_MEANING = {
  accuracy: ['right', 'score'],
  accurate: ['right', 'score'],
  correct: ['right', 'score'],
  precision: ['score', 'map'],
  tumor: ['tumour'],
  cancer: ['tumour'],
  music: ['dance', 'song'],
  driving: ['car', 'path'],
  vehicle: ['car'],
  database: ['sql', 'bank'],
  university: ['kth', 'institute'],
  study: ['institute', 'degree'],
  studied: ['institute', 'degree'],
  publication: ['paper'],
  publications: ['paper'],
  publish: ['paper'],
  published: ['paper'],
  award: ['raman'],
  prize: ['raman'],
  bug: ['crash', 'fix'],
  repair: ['fix'],
  space: ['isro'],
  defence: ['drdo'],
  rocket: ['rocketry'],
  hospital: ['tata', 'karolinska'],
  eye: ['karolinska'],
  eyes: ['karolinska'],
  cybersecurity: ['massive'],
  threshold: ['similarity'],
  count: ['citations'],
};

const stem = (word) => (word.length > 4 ? word.replace(/(ings?|ers?|ed|es|e|s)$/, '') : word.replace(/s$/, ''));
export const wordsOf = (text) =>
  (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((word) => !STOP_WORDS.has(word));

export class PageSearch {
  constructor(passages) {
    this.passages = passages.map((passage) => {
      const words = [...wordsOf(passage.text), ...Array(TITLE_WEIGHT).fill(wordsOf(passage.title)).flat()].map(stem);
      const counts = new Map();
      words.forEach((word) => counts.set(word, (counts.get(word) ?? 0) + 1));
      return { ...passage, counts, length: words.length };
    });
    this.averageLength = this.passages.reduce((sum, passage) => sum + passage.length, 0) / this.passages.length;
  }

  weightOf(word) {
    const having = this.passages.filter((passage) => passage.counts.has(word)).length;
    return Math.log(1 + (this.passages.length - having + 0.5) / (having + 0.5));
  }

  find(question, howMany = 3) {
    const wantsExplanation = /^\W*what('s| is| are| does)\b/i.test(question);
    const [askedKind, kindWords] = KINDS.find(([, words]) => words.test(question));
    const namesKind = (word) => ['role', 'outcome'].includes(askedKind) && kindWords.test(word);
    const asked = [...new Set(wordsOf(question))].filter((word) => !namesKind(word));
    const groups = asked.map((word) => [
      stem(word),
      ...(SAME_MEANING[word] ?? SAME_MEANING[stem(word)] ?? []).map(stem),
    ]);
    const askedStems = new Set(asked.map(stem));
    return this.passages
      .map((passage) => {
        let score = 0;
        let found = 0;
        let weight = 0;
        let foundWeight = 0;
        const titleWords = wordsOf(passage.title).map(stem);
        groups.forEach((group) => {
          const best = Math.max(...group.map((word, i) => this.scoreOf(passage, word) * (i ? 0.7 : 1)));
          score += best;
          if (best > 0) found += 1;
          if (group.some((word) => titleWords.includes(word))) return;
          const rarity = this.weightOf(group[0]);
          weight += rarity;
          if (best > 0) foundWeight += rarity;
        });
        if (titleWords.filter((word) => askedStems.has(word)).length > 1) score *= NAMED;
        if (passage.kind === askedKind) score *= RIGHT_KIND;
        if (passage.kind === 'role' && askedKind !== 'role') score /= RIGHT_KIND;
        if (wantsExplanation && (passage.kind === 'how' || !/[.!?]$/.test(passage.text))) score *= 0.5;
        const share = groups.length ? found / groups.length : 0;
        return { ...passage, score, share, fit: weight ? foundWeight / weight : 1, asked: groups.flat() };
      })
      .filter((passage) => passage.score > 0)
      .sort((one, other) => other.score * other.share - one.score * one.share)
      .slice(0, howMany);
  }

  scoreOf(passage, word) {
    const count = passage.counts.get(word) ?? 0;
    if (!count) return 0;
    const lengthPenalty = 1 - LENGTH_WEIGHT + LENGTH_WEIGHT * (passage.length / this.averageLength);
    return (this.weightOf(word) * count * (REPEAT_LIMIT + 1)) / (count + REPEAT_LIMIT * lengthPenalty);
  }
}

export function bestSentences({ text, asked }) {
  const sentences = [...new Intl.Segmenter(undefined, { granularity: 'sentence' }).segment(text)].map(({ segment }) =>
    segment.trim(),
  );
  if (sentences.length < 3 || text.length < SHORT) return text;
  const hits = sentences.map((sentence) => {
    const words = new Set(wordsOf(sentence).map(stem));
    return asked.filter((word) => words.has(word)).length;
  });
  if (Math.max(...hits) === 0) return sentences.slice(0, 3).join(' ');
  const pairs = hits.slice(1).map((hit, i) => hits[i] + hit);
  const start = pairs.indexOf(Math.max(...pairs));
  return sentences.slice(start, start + 2).join(' ');
}
