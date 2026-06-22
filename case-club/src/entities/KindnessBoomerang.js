// =============================================
// KindnessBoomerang.js — A piercing projectile
// thrown by the Fairness Boomerang ability.
//
// Phases:
//   outgoing  — travels in the fired direction
//   returning — steers back toward Case
//
// Hits each creature at most once per trip.
// Marks itself inactive once it returns to Case.
// =============================================

class KindnessBoomerang {
  constructor(fromX, fromY, dirX, dirY, config, casePlayer) {
    this.x             = fromX;
    this.y             = fromY;
    this.casePlayer    = casePlayer;
    this.kindnessPower = config.kindnessPower || 35;
    this.radius        = config.radius        || 14;
    this.speed         = config.speed         || 400;
    this.returnSpeed   = config.returnSpeed   || 520;
    this.maxRange      = config.maxRange      || 620;
    this.maxAge        = config.maxAge        || 5.0;

    // piercing = true tells CollisionSystem not to deactivate on first hit
    this.piercing      = true;
    this.hitCreatures  = new Set();

    this.type   = 'fairness_boomerang';
    this.active = true;
    this.age    = 0;

    const dir = MathUtils.normalize(dirX, dirY);
    this.vx = dir.x * this.speed;
    this.vy = dir.y * this.speed;

    this._returning = false;
    // Store spawn position so we know when we've travelled maxRange
    this._originX = fromX;
    this._originY = fromY;
  }

  update(dt) {
    this.age += dt;
    if (this.age >= this.maxAge) { this.active = false; return; }

    if (!this._returning) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;

      const distFromOrigin = MathUtils.distance(this.x, this.y, this._originX, this._originY);
      if (distFromOrigin >= this.maxRange) {
        this._returning = true;
        // Allow hitting creatures again on the return trip
        this.hitCreatures.clear();
      }
    } else {
      // Steer toward Case
      const toCase = MathUtils.normalize(
        this.casePlayer.x - this.x,
        this.casePlayer.y - this.y
      );
      this.vx = toCase.x * this.returnSpeed;
      this.vy = toCase.y * this.returnSpeed;
      this.x += this.vx * dt;
      this.y += this.vy * dt;

      // Deactivate once it reaches Case
      if (MathUtils.distance(this.x, this.y, this.casePlayer.x, this.casePlayer.y) < 35) {
        this.active = false;
      }
    }
  }

  draw(ctx) {
    ProceduralSprites.drawProjectile(ctx, this.x, this.y, this.age, 'fairness_boomerang');
  }
}
