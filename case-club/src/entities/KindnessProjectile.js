// =============================================
// KindnessProjectile.js — A projectile fired
// by a kindness ability. Travels in a straight
// line toward the target's position at fire time
// (not homing — aims at where the target was).
//
// Each ability can customize speed, radius,
// maxAge, and kindnessPower via the config arg.
// =============================================

class KindnessProjectile {
  constructor(fromX, fromY, toX, toY, config = {}) {
    this.x = fromX;
    this.y = fromY;

    // Direction is fixed at creation time and never changes
    const dir    = MathUtils.normalize(toX - fromX, toY - fromY);
    this.speed   = config.speed  || GameConfig.ABILITIES.LISTENING_BEAM.PROJECTILE_SPEED;
    this.vx      = dir.x * this.speed;
    this.vy      = dir.y * this.speed;

    this.kindnessPower = config.kindnessPower || GameConfig.ABILITIES.LISTENING_BEAM.KINDNESS_POWER;
    this.radius        = config.radius        || GameConfig.ABILITIES.LISTENING_BEAM.PROJECTILE_RADIUS;
    this.type          = config.type          || 'listening_beam';

    this.active = true;
    this.age    = 0;
    this.maxAge = config.maxAge || GameConfig.ABILITIES.LISTENING_BEAM.PROJECTILE_MAX_AGE;
  }

  // Called every frame
  update(dt) {
    this.x   += this.vx * dt;
    this.y   += this.vy * dt;
    this.age += dt;

    if (this.age >= this.maxAge || this._isOutOfBounds()) {
      this.active = false;
    }
  }

  // Deactivate if the projectile leaves the world entirely
  _isOutOfBounds() {
    const m = 300;
    return (
      this.x < -m ||
      this.x > GameConfig.WORLD_WIDTH  + m ||
      this.y < -m ||
      this.y > GameConfig.WORLD_HEIGHT + m
    );
  }

  draw(ctx) {
    ProceduralSprites.drawProjectile(ctx, this.x, this.y, this.age, this.type);
  }
}
