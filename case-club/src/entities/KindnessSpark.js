// =============================================
// KindnessSpark.js — XP pickup dropped by
// calmed chaos creatures.
// Not yet active in the prototype — placeholder only.
// =============================================

class KindnessSpark {
  constructor(x, y) {
    this.x       = x;
    this.y       = y;
    this.xpValue = 8;
    this.radius  = 12;
    this.active  = true;
    this.lifetime = 15;   // Seconds before despawn

    // Slight random drift on spawn
    this.vx = MathUtils.randFloat(-30, 30);
    this.vy = MathUtils.randFloat(-30, 30);

    // Visual pulse
    this.pulseTimer = Math.random() * Math.PI * 2;
  }

  update(dt) {
    // Friction on the scatter velocity
    this.vx *= 1 - (8 * dt);
    this.vy *= 1 - (8 * dt);
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    this.pulseTimer += dt * 4;
    this.lifetime -= dt;
    if (this.lifetime <= 0) this.active = false;
  }

  // Drift toward the player when within pickup radius
  pullToward(targetX, targetY, dt, pullStrength) {
    const dir = MathUtils.normalize(targetX - this.x, targetY - this.y);
    this.vx += dir.x * pullStrength * dt;
    this.vy += dir.y * pullStrength * dt;
  }

  draw(ctx) {
    const pulse = 1 + Math.sin(this.pulseTimer) * 0.2;
    const r = this.radius * pulse;

    ctx.save();
    ctx.translate(this.x, this.y);

    // Glow
    const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2);
    grd.addColorStop(0, 'rgba(255, 240, 80, 0.6)');
    grd.addColorStop(1, 'rgba(255, 200, 0, 0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2, 0, Math.PI * 2);
    ctx.fill();

    // Core
    ctx.fillStyle = '#ffe040';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
