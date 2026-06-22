// =============================================
// CalmPulse.js — Expanding ring effect shown
// when Calm Circle fires. Pure visual — no
// collision logic (that happens in CalmCircle
// before this is spawned).
// =============================================

class CalmPulse {
  constructor(x, y, maxRadius, duration) {
    this.x         = x;
    this.y         = y;
    this.maxRadius = maxRadius;
    this.duration  = duration || 0.55;
    this.timer     = 0;
    this.active    = true;
  }

  update(dt) {
    this.timer += dt;
    if (this.timer >= this.duration) this.active = false;
  }

  draw(ctx) {
    const t     = this.timer / this.duration;       // 0..1
    const r     = t * this.maxRadius;
    const alpha = 1 - t;

    ctx.save();

    // Filled disc (fades out)
    ctx.globalAlpha = alpha * 0.12;
    ctx.fillStyle   = '#90ffdd';
    ctx.beginPath();
    ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
    ctx.fill();

    // Ring
    ctx.globalAlpha = alpha * 0.7;
    ctx.strokeStyle = '#60ffcc';
    ctx.lineWidth   = 4 + (1 - t) * 8;
    ctx.beginPath();
    ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
    ctx.stroke();

    // Second ring slightly behind
    if (r > 40) {
      ctx.globalAlpha = alpha * 0.35;
      ctx.lineWidth   = 2;
      ctx.beginPath();
      ctx.arc(this.x, this.y, r * 0.7, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
    ctx.restore();
  }
}
