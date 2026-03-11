import { getRandomWords } from './words.js';
import './style.css';

const MODES = [
  { id: '10', label: '10 words', type: 'words', value: 10 },
  { id: '25', label: '25 words', type: 'words', value: 25 },
  { id: '50', label: '50 words', type: 'words', value: 50 },
  { id: '15s', label: '15 seconds', type: 'time', value: 15 },
  { id: '30s', label: '30 seconds', type: 'time', value: 30 },
  { id: '60s', label: '60 seconds', type: 'time', value: 60 },
];

let state = {
  mode: null,
  words: [],
  currentWordIndex: 0,
  input: '',
  startTime: null,
  endTime: null,
  timerInterval: null,
  timeLimit: null, // for timed modes (seconds left)
  status: 'idle', // idle | running | finished
};

const app = document.getElementById('app');

function render() {
  const modeSelect = state.status === 'idle';
  const showTest = state.mode && (state.status === 'running' || state.status === 'finished');
  const showResults = state.status === 'finished';

  app.innerHTML = `
    <header class="header">
      <h1>TypeTester</h1>
      <p class="tagline">Speed typing on localhost</p>
    </header>

    ${modeSelect ? renderModeSelect() : ''}
    ${showTest ? renderTest() : ''}
    ${showResults ? renderResults() : ''}
  `;

  if (showTest) {
    const inputEl = document.getElementById('typing-input');
    if (inputEl) {
      inputEl.focus();
      inputEl.addEventListener('input', onInput);
      inputEl.addEventListener('keydown', onKeyDown);
    }
  }
}

function renderModeSelect() {
  return `
    <section class="mode-select">
      <h2>Choose a mode</h2>
      <div class="mode-grid">
        ${MODES.map(
          (m) => `
          <button class="mode-btn" data-mode-id="${m.id}">
            <span class="mode-label">${m.label}</span>
            <span class="mode-type">${m.type === 'words' ? 'type X words' : 'type as many as you can'}</span>
          </button>
        `
        ).join('')}
      </div>
    </section>
  `;
}

function renderTest() {
  const isTimed = state.mode.type === 'time';
  const wordsToShow = state.words;
  const currentIndex = state.currentWordIndex;

  const wordsHtml = wordsToShow
    .map((word, i) => {
      let className = 'word';
      if (i < currentIndex) className += ' word-done';
      else if (i === currentIndex) className += ' word-current';
      const display = i === currentIndex ? highlightCurrentWord(word, state.input) : word;
      return `<span class="${className}" data-index="${i}">${display}</span>`;
    })
    .join('');

  const timerDisplay =
    state.status === 'running' && isTimed
      ? `<div class="timer-row"><span class="timer">${state.timeLimit}s</span>${state.startTime === null ? '<span class="timer-hint">Start typing to begin</span>' : ''}</div>`
      : state.status === 'running'
        ? `<div class="timer word-timer">${formatElapsed(Date.now() - state.startTime)}</div>`
        : '';

  return `
    <section class="test-area">
      <div class="test-header">
        ${timerDisplay}
        <button type="button" class="btn-cancel" id="cancel-test">Cancel</button>
      </div>
      <div class="words-display" id="words-display">${wordsHtml}</div>
      <div class="input-wrap">
        <input
          type="text"
          id="typing-input"
          class="typing-input"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
          placeholder="${state.status === 'running' ? 'Start typing...' : '...'}"
          value="${escapeHtml(state.input)}"
        />
      </div>
    </section>
  `;
}

function highlightCurrentWord(word, input) {
  let html = '';
  for (let i = 0; i < word.length; i++) {
    const char = word[i];
    const typed = input[i];
    const correct = typed === char;
    const isCursor = i === input.length;
    let cls = 'char';
    if (i < input.length) cls += correct ? ' char-correct' : ' char-wrong';
    if (isCursor) cls += ' cursor';
    html += `<span class="${cls}">${escapeHtml(char)}</span>`;
  }
  if (input.length > word.length) {
    html += `<span class="char char-wrong cursor">|</span>`;
  }
  return html || '&nbsp;';
}

function escapeHtml(s) {
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

function formatElapsed(ms) {
  const sec = Math.floor(ms / 1000);
  const min = Math.floor(sec / 60);
  const s = sec % 60;
  return min > 0 ? `${min}:${s.toString().padStart(2, '0')}` : `${sec}s`;
}

function renderResults() {
  const elapsedMs = state.endTime - state.startTime;
  const elapsedMin = elapsedMs / 60000;
  const wordsCompleted =
    state.mode.type === 'words' ? state.mode.value : state.currentWordIndex;
  const wpm = elapsedMin > 0 ? Math.round(wordsCompleted / elapsedMin) : 0;

  return `
    <section class="results">
      <h2>Result</h2>
      <div class="result-stats">
        <div class="stat">
          <span class="stat-value">${wpm}</span>
          <span class="stat-label">WPM</span>
        </div>
        <div class="stat">
          <span class="stat-value">${wordsCompleted}</span>
          <span class="stat-label">words</span>
        </div>
        <div class="stat">
          <span class="stat-value">${(elapsedMs / 1000).toFixed(1)}s</span>
          <span class="stat-label">time</span>
        </div>
      </div>
      <button type="button" class="btn-primary" id="try-again">Try again</button>
    </section>
  `;
}

function startTest(modeId) {
  const mode = MODES.find((m) => m.id === modeId);
  if (!mode) return;

  const wordCount = mode.type === 'words' ? mode.value : 100;
  state = {
    mode,
    words: getRandomWords(wordCount),
    currentWordIndex: 0,
    input: '',
    startTime: null,
    endTime: null,
    timerInterval: null,
    timeLimit: mode.type === 'time' ? mode.value : null,
    status: 'running',
  };
  render();
}

function onInput(e) {
  const input = e.target.value;
  const isSpace = input.endsWith(' ');
  let newInput = input.trimEnd();
  const currentWord = state.words[state.currentWordIndex];

  if (state.mode.type === 'time' && state.timerInterval === null && newInput.length > 0) {
    state.startTime = Date.now();
    state.timerInterval = setInterval(tickTimedMode, 100);
  }
  if (state.mode.type === 'words' && state.startTime === null && newInput.length > 0) {
    state.startTime = Date.now();
  }

  if (isSpace && newInput.length > 0) {
    const typedWord = newInput.replace(/\s/g, '');
    if (typedWord === currentWord) {
      state.currentWordIndex++;
      state.input = '';
      e.target.value = '';
      newInput = '';

      if (state.mode.type === 'words' && state.currentWordIndex >= state.mode.value) {
        finishTest();
        return;
      }
    } else {
      state.input = newInput;
    }
  } else {
    state.input = newInput;
  }

  render();
  const inputEl = document.getElementById('typing-input');
  if (inputEl) {
    inputEl.value = state.input;
    inputEl.addEventListener('input', onInput);
    inputEl.addEventListener('keydown', onKeyDown);
  }
}

function onKeyDown(e) {
  if (e.key === 'Escape') {
    cancelTest();
  }
}

function tickTimedMode() {
  if (state.status !== 'running' || state.mode.type !== 'time') return;
  const elapsed = (Date.now() - state.startTime) / 1000;
  state.timeLimit = Math.max(0, Math.ceil(state.mode.value - elapsed));
  if (state.timeLimit <= 0) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    finishTest();
  }
  render();
  const inputEl = document.getElementById('typing-input');
  if (inputEl) {
    inputEl.focus();
    inputEl.addEventListener('input', onInput);
    inputEl.addEventListener('keydown', onKeyDown);
  }
}

function finishTest() {
  state.endTime = Date.now();
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  if (state.mode.type === 'words' && state.startTime === null) state.startTime = state.endTime;
  state.status = 'finished';
  render();
  document.getElementById('try-again')?.addEventListener('click', reset);
}

function cancelTest() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.status = 'idle';
  state.mode = null;
  render();
}

function reset() {
  state = {
    mode: null,
    words: [],
    currentWordIndex: 0,
    input: '',
    startTime: null,
    endTime: null,
    timerInterval: null,
    timeLimit: null,
    status: 'idle',
  };
  render();
}

app.addEventListener('click', (e) => {
  const modeBtn = e.target.closest('.mode-btn');
  if (modeBtn) {
    startTest(modeBtn.dataset.modeId);
    return;
  }
  if (e.target.id === 'cancel-test') cancelTest();
});

render();
