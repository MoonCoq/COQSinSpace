// =============================================
// Input.js — Keyboard state tracker.
//
// Two types of queries:
//   isDown(code)       — true WHILE the key is held
//   wasJustPressed(code) — true only on the FIRST frame the key goes down
//
// Game.js calls clearJustPressed() at the end of each frame to reset
// the just-pressed set, so wasJustPressed never stays true for more
// than one frame even if the key is held.
// =============================================

const Input = {

  keys:           new Set(),  // Keys currently held
  justPressed:    new Set(),  // Keys pressed this frame (cleared each loop)

  init() {
    window.addEventListener('keydown', (e) => {
      // Track just-pressed only on the first keydown event (not on held repeat)
      if (!this.keys.has(e.code)) {
        this.justPressed.add(e.code);
      }
      this.keys.add(e.code);

      // Prevent arrow keys from scrolling the page during play
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    // Clear everything if the window loses focus so Case doesn't drift
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.justPressed.clear();
    });
  },

  // True while a key is held down
  isDown(code) {
    return this.keys.has(code);
  },

  // True only during the single frame the key was first pressed
  wasJustPressed(code) {
    return this.justPressed.has(code);
  },

  // Call once at the END of each game loop frame
  clearJustPressed() {
    this.justPressed.clear();
  },

  // Movement convenience getters
  get left()  { return this.isDown('KeyA') || this.isDown('ArrowLeft');  },
  get right() { return this.isDown('KeyD') || this.isDown('ArrowRight'); },
  get up()    { return this.isDown('KeyW') || this.isDown('ArrowUp');    },
  get down()  { return this.isDown('KeyS') || this.isDown('ArrowDown');  },

};
