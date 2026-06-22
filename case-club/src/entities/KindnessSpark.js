// =============================================
// KindnessSpark.js — XP pickup dropped when a
// chaos creature is calmed.
//
// Three types: blue (1 XP), green (5 XP), golden (10 XP).
//
// Behaviour:
//   1. Spawns with a small scatter kick.
//   2. Floats in place (friction slows scatter).
//   3. Once Case enters magnetRadius, the spark
//      accelerates toward her.
//   4. Collected (active = false) when Case's
//      pickupRadius is reached.
// =============================================

class KindnessSpark {
  constructor(x, y, type = 'blue') {
    this.x    = x;
    this.y    = y;
    this.type = type;

    const cfg      = GameConfig.SPARKS[type.toUpperCase()];
    this.xpValue   = cfg.XP_VALUE;
    this.color     = cfg.COLOR;
    this.glowColor = cfg.GLOW;
    this.radius    = cfg.RADIUS;

    this.active = true;

    // Small random scatter velocity on spawn so sparks don't stack
    this.vx = MathUtils.randFloat(-50, 50);
    this.vy = MathUtils.randFloat(-60, -20);  // Slight upward pop

    // Visual pulse phase (random so sparks in a group pulse differently)
    this.pulseTimer = Math.random() * Math.PI * 2;
  }

  // Called each frame. casePlayer is passed so the spark can test distance
  // and apply attraction.
  update(dt, casePlayer) {
    this.pulseTimer += dt * 3.5;

    const dist = MathUtils.distance(this.x, this.y, casePlayer.x, casePlayer.y);

    if (dist < casePlayer.magnetRadius) {
      // Accelerate toward Case (stronger the closer we are)
      const pullFactor = 1 - dist / casePlayer.magnetRadius;
      const dir        = MathUtils.normalize(casePlayer.x - this.x, casePlayer.y - this.y);
      const pull       = GameConfig.SPARKS.PULL_STRENGTH * pullFactor;

      this.vx += dir.x * pull * dt;
      this.vy += dir.y * pull * dt;

      // Speed cap so sparks don't overshoot
      const spd = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
      if (spd > GameConfig.SPARKS.MAX_SPEED) {
        this.vx = (this.vx / spd) * GameConfig.SPARKS.MAX_SPEED;
        this.vy = (this.vy / spd) * GameConfig.SPARKS.MAX_SPEED;
      }
    } else {
      // Outside magnet range — apply gentle friction to settle the scatter
      const f = GameConfig.SPARKS.FRICTION;
      this.vx *= Math.max(0, 1 - f * dt);
      this.vy *= Math.max(0, 1 - f * dt);
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Collected when close enough to Case
    if (dist < casePlayer.pickupRadius) {
      this.active = false;
    }
  }

  draw(ctx) {
    const pulse = 0.85 + Math.sin(this.pulseTimer) * 0.15;
    const r     = this.radius * pulse;

    ctx.save();
    ctx.translate(this.x, this.y);

    // Soft outer glow
    const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.8);
    grd.addColorStop(0,   this.glowColor);
    grd.addColorStop(1,   'rgba(0,0,0,0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Core circle
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // Bright center highlight
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.arc(-r * 0.25, -r * 0.25, r * 0.38, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
