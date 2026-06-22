// =============================================
// GrumblePuff.js — Slow, fluffy purple chaos
// creature. Medium HP. Represents grumpiness.
// =============================================

class GrumblePuff extends ChaosCreature {
  constructor(x, y) {
    const cfg = GameConfig.CREATURES.GRUMBLE_PUFF;
    super(x, y, {
      hp:       cfg.HP,
      speed:    cfg.SPEED,
      radius:   cfg.RADIUS,
      displayR: cfg.DISPLAY,
      damage:   cfg.DAMAGE,
      type:     'grumble_puff',
    });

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
