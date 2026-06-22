// =============================================
// CalmingEffect.js — Visual sparkle burst
// that plays when a chaos creature is calmed.
// Drawn in world space at the creature's position.
// =============================================

class CalmingEffect {
  constructor(x, y) {
    this.x        = x;
    this.y        = y;
    this.timer    = 0;
    this.duration = 0.75;
    this.active   = true;

    // Pre-generate sparkle particles once so each effect is unique
    const sparkColors = ['#ffe040', '#ff80c0', '#80e8ff', '#a0ff80', '#ffffff', '#ffb040'];
    this.sparks = Array.from({ length: 12 }, () => ({
      angle:  Math.random() * Math.PI * 2,
      reach:  MathUtils.randFloat(30, 80),
      size:   MathUtils.randFloat(4, 9),
      color:  MathUtils.randFrom(sparkColors),
      speed:  MathUtils.randFloat(0.8, 1.4),  // Individual speed multiplier
    }));

    // Star points for a "cheer!" star burst in the center
    this.starAngles = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2);
  }

  update(dt) {
    this.timer += dt;
    if (this.timer >= this.duration) this.active = false;
  }

  // progress: 0 = just spawned, 1 = fully faded
  draw(ctx) {
    const p     = this.timer / this.duration;
    const alpha = 1 - p;

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.globalAlpha = alpha;

    // Expanding ring
    ctx.strokeStyle = '#ffe080';
    ctx.lineWidth   = 4 * (1 - p) + 1;
    ctx.beginPath();
    ctx.arc(0, 0, 70 * p, 0, Math.PI * 2);
    ctx.stroke();

    // Inner ring (faster)
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth   = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 40 * p, 0, Math.PI * 2);
    ctx.stroke();

    // Sparkle particles flying outward
    for (const spark of this.sparks) {
      const dist = spark.reach * p * spark.speed;
      const sx   = Math.cos(spark.angle) * dist;
      const sy   = Math.sin(spark.angle) * dist;
      const r    = spark.size * (1 - p * 0.6);

      ctx.fillStyle = spark.color;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();

      // Little tail trail behind each sparkle
      ctx.globalAlpha = alpha * 0.4;
      ctx.fillStyle   = spark.color;
      ctx.beginPath();
      ctx.arc(sx * 0.7, sy * 0.7, r * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = alpha;
    }

    // Bright center flash on first ~30% of animation
    if (p < 0.35) {
      const flashP = 1 - (p / 0.35);
      ctx.fillStyle = `rgba(255, 255, 200, ${flashP * 0.85})`;
      ctx.beginPath();
      ctx.arc(0, 0, 36 * flashP, 0, Math.PI * 2);
      ctx.fill();
    }

    // "Calm" star in center
    if (p < 0.6) {
      const starAlpha = 1 - p / 0.6;
      const starR     = 14 * (1 - p * 0.5);
      ctx.globalAlpha = alpha * starAlpha;
      ctx.fillStyle   = '#ffffff';
      this._drawStar(ctx, 0, 0, starR, starR * 0.45, 6);
    }

    ctx.globalAlpha = 1;
    ctx.restore();
  }

  _drawStar(ctx, cx, cy, outerR, innerR, points) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
      const r     = i % 2 === 0 ? outerR : innerR;
      const x     = cx + Math.cos(angle) * r;
      const y     = cy + Math.sin(angle) * r;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }
}
