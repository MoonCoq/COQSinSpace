// =============================================
// GrumblePuff.js — Slow, fluffy purple chaos
// creature. Represents grumbling and not
// listening. High HP, low speed.
// =============================================

class GrumblePuff extends ChaosCreature {
  constructor(x, y) {
    const cfg = GameConfig.CREATURES.GRUMBLE_PUFF;
    super(x, y, {
      hp:            cfg.HP,
      speed:         cfg.SPEED,
      radius:        cfg.RADIUS,
      displayRadius: cfg.DISPLAY_RADIUS,
      courageImpact: cfg.COURAGE_IMPACT,
      xpDrop:        cfg.XP_DROP,
      type:          'grumble_puff',
    });

    // Random start phase so groups of GrumblePuffs don't all animate identically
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
