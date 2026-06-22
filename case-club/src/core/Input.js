// =============================================
// Input.js — Keyboard state tracker.
// Tracks which keys are currently held down.
// Other systems read from Input.keys — they
// never need to manage event listeners themselves.
// =============================================

const Input = {

  // Set of currently pressed key codes (e.g. 'ArrowUp', 'KeyW')
  keys: new Set(),

  // Call this once at startup to attach global listeners
  init() {
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
      // Prevent arrow keys from scrolling the page
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    // Clear all keys if the window loses focus so Case doesn't drift
    window.addEventListener('blur', () => {
      this.keys.clear();
    });
  },

  // Returns true while a key is held
  isDown(code) {
    return this.keys.has(code);
  },

  // Convenience: is the player pressing left (A or ArrowLeft)?
  get left()  { return this.isDown('KeyA') || this.isDown('ArrowLeft');  },
  get right() { return this.isDown('KeyD') || this.isDown('ArrowRight'); },
  get up()    { return this.isDown('KeyW') || this.isDown('ArrowUp');    },
  get down()  { return this.isDown('KeyS') || this.isDown('ArrowDown');  },

};
