const KEY = 'lunar-drop-2088-v1';

export function peekSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.v !== 1) return null;
    return data;
  } catch {
    return null;
  }
}

export function writeSave(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: 1, ...data, savedAt: Date.now() }));
  } catch {
    /* private mode */
  }
}

export function num(value, fallback) {
  return Number.isFinite(value) ? value : fallback;
}
