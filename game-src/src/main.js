import '@fontsource/orbitron/500.css';
import '@fontsource/orbitron/700.css';
import '@fontsource/share-tech-mono/400.css';
import './style.css';
import { Game } from './game.js';

const canvas = document.getElementById('c');
const game = new Game(canvas);
const api = game.api();
window.__LUNAR__ = api;

game.boot().catch((err) => {
  console.error(err);
  const loader = document.getElementById('loader');
  loader.hidden = false;
  document.getElementById('loader-status').textContent = err && err.stack ? err.stack : String(err);
});
