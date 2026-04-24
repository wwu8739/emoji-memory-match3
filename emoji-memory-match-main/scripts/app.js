import { initGame, resetGame, applySettings } from './game.js';
import { loadSettings } from './storage.js';

const settingsForm = document.getElementById('settings-form');
const playerNameInput = document.getElementById('player-name');
const difficultyInput = document.getElementById('difficulty');
const themeInput = document.getElementById('theme');
const settingsModal = document.getElementById('settingsModal');

function fillSettingsForm() {
  const settings = loadSettings();
  playerNameInput.value = settings.playerName;
  difficultyInput.value = settings.difficulty;
  themeInput.value = settings.theme;
}

function showFieldErrors() {
  [...settingsForm.elements].forEach((field) => {
    if ('setCustomValidity' in field) field.classList.toggle('is-invalid', !field.checkValidity());
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initGame();
  fillSettingsForm();

  document.getElementById('new-game').addEventListener('click', resetGame);
  document.getElementById('nav-reset').addEventListener('click', resetGame);
  document.getElementById('play-again').addEventListener('click', resetGame);

  settingsModal.addEventListener('show.bs.modal', fillSettingsForm);

  settingsForm.addEventListener('input', showFieldErrors);
  settingsForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!settingsForm.checkValidity()) {
      showFieldErrors();
      return;
    }

    applySettings({
      playerName: playerNameInput.value.trim(),
      difficulty: Number(difficultyInput.value),
      theme: themeInput.value
    });

    bootstrap.Modal.getOrCreateInstance(settingsModal).hide();
  });

  console.log('%cHint: type unlockRainbow() for a tiny safe secret.', 'color: gold; font-weight: bold;');
});
