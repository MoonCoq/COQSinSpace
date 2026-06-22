// =============================================
// ScreenShake.js — Applies a brief camera
// shake when Case loses Courage. Kept very
// gentle so it stays comfortable for kids.
//
// Usage:
//   ScreenShake.trigger(intensity, duration)
//   ScreenShake.update(dt)      ← call each frame
//   ScreenShake.apply(ctx)      ← call before drawing world
//   ScreenShake.reset(ctx)      ← not needed; ctx.restore() handles it
// =============================================

const ScreenShake = {

  dx:        0,
  dy:        0,
  timer:     0,
  duration:  0,
  intensity: 0,

  // Start a shake. Calling again while active re-triggers with new values.
  trigger(intensity, duration) {
    this.intensity = intensity;
    this.duration  = duration;
    this.timer     = duration;
  },

  // Call once per frame before drawing
  update(dt) {
    if (this.timer <= 0) {
      this.dx = 0;
      this.dy = 0;
      return;
    }

    this.timer -= dt;

    // Strength falls off linearly toward the end of the shake
    const strength = (this.timer / this.duration) * this.intensity;
    this.dx = MathUtils.randFloat(-strength, strength);
    this.dy = MathUtils.randFloat(-strength, strength);
  },

  // Apply as a translate on the canvas context before world rendering.
  // The caller must wrap this in ctx.save() / ctx.restore().
  apply(ctx) {
    if (this.dx !== 0 || this.dy !== 0) {
      ctx.translate(Math.round(this.dx), Math.round(this.dy));
    }
  },

  reset() {
    this.dx = this.dy = this.timer = this.duration = this.intensity = 0;
  },

};
