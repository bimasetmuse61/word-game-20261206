// Input for Ladder Leap: the physical keyboard and the on-screen one say the same thing.
// The input box holds the guess; Enter climbs, Backspace fixes a letter, H asks for a hint.
// Letters are capped at four, and anything that is not a letter is ignored.
const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

export function createInput(doc, callbacks) {
  const guessBox = doc.getElementById('guess');
  const keyboard = doc.getElementById('keyboard');

  for (const row of KEY_ROWS) {
    const rowEl = doc.createElement('div');
    rowEl.className = 'key-row';
    for (const letter of row) {
      const key = doc.createElement('button');
      key.type = 'button';
      key.className = 'key';
      key.textContent = letter;
      key.setAttribute('aria-label', `Letter ${letter}`);
      key.addEventListener('click', () => {
        if (guessBox.value.length < 4) guessBox.value += letter.toLowerCase();
        guessBox.focus();
      });
      rowEl.appendChild(key);
    }
    if (row === 'ZXCVBNM') {
      const back = doc.createElement('button');
      back.type = 'button';
      back.className = 'key wide';
      back.textContent = '⌫ DEL';
      back.addEventListener('click', () => {
        guessBox.value = guessBox.value.slice(0, -1);
        guessBox.focus();
      });
      rowEl.appendChild(back);
      const enter = doc.createElement('button');
      enter.type = 'button';
      enter.className = 'key wide';
      enter.textContent = 'ENTER ⏎';
      enter.addEventListener('click', () => callbacks.onClimb());
      rowEl.appendChild(enter);
    }
    keyboard.appendChild(rowEl);
  }

  /** The guess as typed, lowercased. */
  function takeGuess() {
    return guessBox.value.trim().toLowerCase();
  }

  function clearGuess() {
    guessBox.value = '';
  }

  function setGuess(word) {
    guessBox.value = word;
  }

  function focus() {
    guessBox.focus();
  }

  doc.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      callbacks.onConfirm();
      return;
    }
    if (event.key === 'Backspace') return; // the input box handles it
    if (event.key === 'Escape') {
      callbacks.onEscape();
      return;
    }
    if (/^[hH]$/.test(event.key)) {
      callbacks.onHint();
      return;
    }
    if (/^[a-zA-Z]$/.test(event.key)) {
      if (guessBox.value.length >= 4) event.preventDefault();
    }
  });

  guessBox.addEventListener('input', () => {
    guessBox.value = guessBox.value.replace(/[^a-zA-Z]/g, '').slice(0, 4).toLowerCase();
  });
  guessBox.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      callbacks.onClimb();
    }
  });

  return { takeGuess, clearGuess, setGuess, focus };
}
