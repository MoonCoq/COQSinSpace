// =============================================
// main.js — Entry point.
// Waits for the DOM to be ready, then starts
// the game. This is the only file that calls
// new Game() and game.start().
// =============================================

window.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
  game.start();
});
