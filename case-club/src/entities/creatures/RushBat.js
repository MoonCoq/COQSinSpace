// =============================================
// RushBat.js — Fast, small orange chaos
// creature that represents rushing without
// thinking. Low health, darts toward Case.
// =============================================

class RushBat extends ChaosCreature {
  constructor(x, y) {
    super(x, y, {
      hp:       20,
      speed:    135,
      radius:   18,   // Collision circle
      displayR: 26,   // Visual radius
      type:     'rush_bat',
    });

    // Wing flap animation
    this.wingTimer  = Math.random() * Math.PI * 2;
    // Slight vertical weave to look like flying
    this.weaveTimer = Math.random() * Math.PI * 2;
    this.weaveAmp   = MathUtils.randFloat(10, 22);
  }

  update(dt, targetX, targetY) {
    this.wingTimer  += dt * 9;
    this.weaveTimer += dt * 3;
    super.update(dt, targetX, targetY);
  }

  draw(ctx) {
    // Apply vertical weave offset for flying feel
    const weaveY = Math.sin(this.weaveTimer) * this.weaveAmp * 0.3;
    ProceduralSprites.drawRushBat(
      ctx, this.x, this.y + weaveY,
      this.wingTimer,
      this.hp / this.maxHp
    );
  }
}
