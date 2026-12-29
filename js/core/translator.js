// Languages: English is in the page, the others are word lists from English to that language

const SKIP = '[data-keep], script, style, pre';

export class Translator {
  words = null;
  english = new WeakMap();
  shown = new WeakMap();

  constructor(root) {
    this.root = root;
    const watcher = new MutationObserver((changes) => this.words && changes.forEach((change) => this.follow(change)));
    watcher.observe(root, { childList: true, characterData: true, subtree: true });
  }

  async use(language) {
    const list = language === 'en' ? null : await import(`../languages/${language}.js`);
    this.words = list?.words ?? null;
    document.documentElement.lang = list ? language : 'en';
    this.translateAll(this.root);
    return list;
  }

  follow(change) {
    if (change.type === 'characterData') this.translate(change.target);
    else change.addedNodes.forEach((node) => this.translateAll(node));
  }

  translateAll(node) {
    if (node.nodeType === Node.TEXT_NODE) this.translate(node);
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) this.translate(walker.currentNode);
  }

  translate(node) {
    if (!node.parentElement || node.parentElement.closest(SKIP)) return;
    if (node.data !== this.shown.get(node)) this.english.set(node, node.data);
    const original = this.english.get(node);
    const key = original.replace(/\s+/g, ' ').trim();
    if (!key) return;
    const translation = this.words?.[key];
    const next = translation ? original.replace(original.trim(), () => translation) : original;
    if (node.data === next) return;
    this.shown.set(node, next);
    node.data = next;
  }
}
