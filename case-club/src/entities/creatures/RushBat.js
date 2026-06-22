// =============================================
// RushBat.js — Fast, small orange chaos
// creature. Low HP. Represents rushing without
// thinking.
// =============================================

class RushBat extends ChaosCreature {
  constructor(x, y) {
    const cfg = GameConfig.CREATURES.RUSH_BAT;
    super(x, y, {
      hp:            cfg.HP,
      speed:         cfg.SPEED,
      radius:        cfg.RADIUS,
      displayRadius: cfg.DISPLAY_RADIUS,
      courageImpact: cfg.COURAGE_IMPACT,
      xpDrop:        cfg.XP_DROP,
      type:          'rush_bat',
    });

    this.wingTimer  = Math.random() * Math.PI * 2;
    this.weaveTimer = Math.random() * Math.PI * 2;
    this.weaveAmp   = MathUtils.randFloat(10, 22);
  }

  update(dt, targetX, targetY) {
    this.wingTimer  += dt * 9;
    this.weaveTimer += dt * 3;
    super.update(dt, targetX, targetY);
  }

  draw(ctx) {
    const weaveY = Math.sin(this.weaveTimer) * this.weaveAmp * 0.3;
    ProceduralSprites.drawRushBat(
      ctx, this.x, this.y + weaveY,
      this.wingTimer,
      this.hp / this.maxHp
    );
  }
}
