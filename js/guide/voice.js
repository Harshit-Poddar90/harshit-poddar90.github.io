// Voice: the assistant reads its notes aloud
const LETTERS = 14.5;
const GOOD_VOICES = /natural|neural|online|premium|enhanced|siri|google/i;

export class Voice {
  constructor() {
    this.isOn = false;
    this.canSpeak = 'speechSynthesis' in window;
  }

  turnOn() {
    this.isOn = true;
  }
  turnOff() {
    this.isOn = false;
    this.stop();
  }
  stop() {
    if (this.canSpeak) window.speechSynthesis.cancel();
  }

  bestFor(language) {
    const voices = window.speechSynthesis.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith(language));
    return voices.find((voice) => GOOD_VOICES.test(voice.name)) ?? voices[0] ?? null;
  }

  speak(text, language) {
    this.stop();
    const voice = this.canSpeak ? this.bestFor(language) : null;
    if (!voice) return null;
    const speech = new SpeechSynthesisUtterance(text);
    speech.voice = voice;
    speech.lang = voice.lang;
    const startedAt = performance.now();
    let heard = 0;
    let isOver = false;
    const end = () => {
      isOver = true;
    };
    speech.onboundary = ({ charIndex }) => {
      heard = charIndex;
    };
    speech.onend = end;
    speech.onerror = end;
    window.speechSynthesis.speak(speech);
    return () => {
      if (isOver) return text.length;
      const guess = ((performance.now() - startedAt) / 1000) * LETTERS;
      return Math.min(text.length - 1, heard || guess);
    };
  }
}
