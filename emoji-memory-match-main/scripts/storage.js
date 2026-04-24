export const STORAGE_KEY = 'matchySettings';

const DEFAULT_SETTINGS = {
  playerName: 'Guest',
  difficulty: 6,
  theme: 'animals',
  bestAttempts: null,
  bestTime: null
};

export function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : { ...DEFAULT_SETTINGS };
  } catch (error) {
    console.warn('Stored settings could not be read. Defaults loaded.', error);
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...DEFAULT_SETTINGS, ...settings }));
}
