// =============================================
// Projectile.js — A kindness projectile fired
// by an ability. Travels in a straight line
// toward the position of the target at fire time.
// (Not homing — aims at where the target was.)
//
// To add future projectile types, pass a
// different config.type and add a draw case
// in ProceduralSprites.
// =============================================

class Projectile {
  constructor(fromX, fromY, toX, toY, config = {}) {
    this.x      = fromX;
    this.y      = fromY;

    // Calculate direction once at creation
    const dir   = MathUtils.normalize(toX - fromX, toY - fromY);
    this.speed  = config.speed  || 520;
    this.vx     = dir.x * this.speed;
    this.vy     = dir.y * this.speed;

    this.damage = config.damage || 20;
    this.radius = 10;   // Collision radius
    this.active = true;
    this.type   = config.type || 'listening_beam';

    // Age in seconds — projectile despawns after maxAge if nothing is hit
    this.age    = 0;
    this.maxAge = 2.5;
  }

  update(dt) {
    this.x   += this.vx * dt;
    this.y   += this.vy * dt;
    this.age += dt;

    if (this.age >= this.maxAge || this._isOutOfBounds()) {
      this.active = false;
    }
  }

  _isOutOfBounds() {
    const margin = 300;
    return (
      this.x < -margin ||
      this.x > GameConfig.WORLD_WIDTH  + margin ||
      this.y < -margin ||
      this.y > GameConfig.WORLD_HEIGHT + margin
    );
  }

  draw(ctx) {
    ProceduralSprites.drawProjectile(ctx, this.x, this.y, this.age, this.type);
  }
}
