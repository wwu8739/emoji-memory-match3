import { loadSettings, saveSettings } from './storage.js';

const themes = {
  animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'],
  foods: ['🍎', '🍉', '🍓', '🍒', '🥑', '🍕', '🍔', '🌮'],
  faces: ['😀', '😂', '😍', '😎', '🥳', '🤩', '😢', '😡']
};

let deck = [];
let flipped = [];
let matched = 0;
let attempts = 0;
let seconds = 0;
let timer = null;
let settings = loadSettings();

const boardEl = document.getElementById('board');
const attemptsEl = document.getElementById('attempts-display');
const timeEl = document.getElementById('time-display');
const matchesEl = document.getElementById('matches-display');
const bestEl = document.getElementById('best-display');
const playerEl = document.getElementById('player-display');
const statusEl = document.getElementById('status');
const winStatsEl = document.getElementById('win-stats');

function shuffle(items) {
  return [...items].sort(() => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32 - 0.5);
}

export function createDeck(pairs, theme) {
  const emojis = shuffle(themes[theme] ?? themes.animals).slice(0, pairs);
  return shuffle(emojis.flatMap((emoji, index) => [
    { id: `${index}-a`, emoji, matched: false },
    { id: `${index}-b`, emoji, matched: false }
  ]));
}

function startTimer() {
  if (timer) return;
  timer = setInterval(() => {
    seconds += 1;
    updateUI();
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function updateUI() {
  attemptsEl.textContent = attempts;
  timeEl.textContent = `${seconds}s`;
  matchesEl.textContent = `${matched / 2}/${deck.length / 2}`;
  bestEl.textContent = settings.bestAttempts === null ? '—' : `${settings.bestAttempts} tries / ${settings.bestTime}s`;
  playerEl.textContent = `Player: ${settings.playerName}`;
}

function announce(message) {
  statusEl.textContent = message;
}

function renderBoard() {
  boardEl.innerHTML = '';
  boardEl.style.setProperty('--card-count', deck.length);

  deck.forEach((card, index) => {
    const button = document.createElement('button');
    button.className = 'memory-card';
    button.type = 'button';
    button.dataset.emoji = card.emoji;
    button.dataset.id = card.id;
    button.setAttribute('aria-label', `Hidden emoji card ${index + 1}`);
    button.innerHTML = `
      <span class="card-inner" aria-hidden="true">
        <span class="back">?</span>
        <span class="front">${card.emoji}</span>
      </span>`;
    button.addEventListener('click', () => flipCard(button));
    boardEl.appendChild(button);
  });
}

function flipCard(cardEl) {
  if (flipped.length >= 2 || cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;

  startTimer();
  cardEl.classList.add('flipped');
  cardEl.setAttribute('aria-label', `Revealed ${cardEl.dataset.emoji}`);
  flipped.push(cardEl);

  if (flipped.length !== 2) return;

  attempts += 1;
  const [first, second] = flipped;
  const isMatch = first.dataset.emoji === second.dataset.emoji;

  if (isMatch) {
    first.classList.add('matched');
    second.classList.add('matched');
    first.disabled = true;
    second.disabled = true;
    matched += 2;
    flipped = [];
    announce(`Match found: ${first.dataset.emoji}`);
    if (matched === deck.length) endGame();
  } else {
    announce('Not a match. Try again.');
    setTimeout(() => {
      first.classList.remove('flipped');
      second.classList.remove('flipped');
      first.setAttribute('aria-label', 'Hidden emoji card');
      second.setAttribute('aria-label', 'Hidden emoji card');
      flipped = [];
    }, 850);
  }
  updateUI();
}

function endGame() {
  stopTimer();
  const noBestYet = settings.bestAttempts === null || settings.bestTime === null;
  const betterScore = noBestYet || attempts < settings.bestAttempts || (attempts === settings.bestAttempts && seconds < settings.bestTime);

  if (betterScore) {
    settings = { ...settings, bestAttempts: attempts, bestTime: seconds };
    saveSettings(settings);
  }

  winStatsEl.innerHTML = `You won in <strong>${attempts}</strong> attempts and <strong>${seconds}</strong> seconds!`;
  announce(betterScore ? 'New best score saved!' : 'Board complete. Great job!');
  updateUI();
  bootstrap.Modal.getOrCreateInstance(document.getElementById('winModal')).show();
}

export function initGame() {
  settings = loadSettings();
  deck = createDeck(Number(settings.difficulty), settings.theme);
  flipped = [];
  matched = 0;
  attempts = 0;
  seconds = 0;
  stopTimer();
  renderBoard();
  updateUI();
  announce('Click a card to start.');
}

export function applySettings(newSettings) {
  settings = { ...settings, ...newSettings };
  saveSettings(settings);
  initGame();
}

export function resetGame() {
  initGame();
}

window.unlockRainbow = () => {
  boardEl.classList.toggle('rainbow-mode');
  console.log('%c🌈 Rainbow mode toggled. Type unlockRainbow() again to switch it off.', 'color:#d63384; font-size:16px');
};
