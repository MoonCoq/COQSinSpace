// =============================================
// GrumblePuff.js — Slow, fluffy purple chaos
// creature that represents grumpiness and
// frustration. Medium health, plods toward Case.
// =============================================

class GrumblePuff extends ChaosCreature {
  constructor(x, y) {
    super(x, y, {
      hp:       40,
      speed:    65,
      radius:   30,   // Collision circle (fair, smaller than visual)
      displayR: 42,   // Visual radius
      type:     'grumble_puff',
    });

    // Animation timers
    this.wobbleTimer = Math.random() * Math.PI * 2;
    this.squishTimer = Math.random() * Math.PI * 2;
  }

  update(dt, targetX, targetY) {
    this.wobbleTimer += dt * 1.8;
    this.squishTimer += dt * 2.5;
    super.update(dt, targetX, targetY);
  }

  draw(ctx) {
    ProceduralSprites.drawGrumblePuff(
      ctx, this.x, this.y,
      this.wobbleTimer, this.squishTimer,
      this.hp / this.maxHp
    );
  }
}
