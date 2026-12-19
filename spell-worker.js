importScripts('typo.js');
let d = null;
const ready = Promise.all([
  fetch('en_US-aff.txt').then(r => r.text()),
  fetch('en_US-dic.txt').then(r => r.text())
]).then(([a, b]) => { d = new Typo('en_US', a, b); });
const ok = w => d.check(w) || d.check(w.toLowerCase()) || (/in$/i.test(w) && d.check(w + 'g'));
onmessage = async e => {
  const { id, op, words, word } = e.data;
  try {
    await ready;
    if (op === 'check') postMessage({ id, bad: words.filter(w => !ok(w)) });
    else postMessage({ id, sug: d.suggest(word, 5) });
  } catch (err) { postMessage({ id, error: String(err) }); }
};
