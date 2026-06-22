// =============================================
// ChaosCreature.js — Base class for all chaos
// creatures. Handles movement toward Case,
// knockback from kindness projectiles,
// hit-flash, and Courage impact tracking.
//
// Subclasses (GrumblePuff, RushBat) override
// draw() with their own look and animations.
// =============================================

class ChaosCreature {
  constructor(x, y, config = {}) {
    // Position (world space, center of creature)
    this.x = x;
    this.y = y;

    // Stats
    this.hp            = config.hp            || 12;
    this.maxHp         = config.hp            || 12;
    this.speed         = config.speed         || 60;
    // courageImpact: Courage Points Case loses when this creature touches her
    this.courageImpact = config.courageImpact || 10;
    this.xpDrop        = config.xpDrop        || 10;   // Future: XP when calmed
    this.type          = config.type          || 'generic';

    // radius: invisible collision circle (smaller than artwork for fair gameplay)
    this.radius        = config.radius        || 24;
    // displayRadius: visual size used for drawing HP bars and flash overlays
    this.displayRadius = config.displayRadius || 24;

    // active: false means this creature should be removed from the game
    this.active = true;

    // Knockback: a separate velocity added when hit by a projectile.
    // It decays to zero over time via friction.
    this.knockbackVx = 0;
    this.knockbackVy = 0;

    // hitFlashTimer: counts down while the white flash overlay is visible
    this.hitFlashTimer = 0;
    this.hitFlashMax   = 0.15;  // Flash duration in seconds
  }

  // ── Update ──────────────────────────────────────────────────────────────────
  update(dt, targetX, targetY) {
    // Decay knockback — multiplying by a value < 1 each frame creates exponential falloff
    const friction = GameConfig.KNOCKBACK.FRICTION;
    this.knockbackVx *= Math.max(0, 1 - friction * dt);
    this.knockbackVy *= Math.max(0, 1 - friction * dt);

    this.x += this.knockbackVx * dt;
    this.y += this.knockbackVy * dt;

    // Chase Case (basic pursuit AI)
    this.moveToward(targetX, targetY, dt);

    this.hitFlashTimer = Math.max(0, this.hitFlashTimer - dt);
  }

  moveToward(targetX, targetY, dt) {
    const dir = MathUtils.normalize(targetX - this.x, targetY - this.y);
    this.x   += dir.x * this.speed * dt;
    this.y   += dir.y * this.speed * dt;
  }

  // ── Hit response ────────────────────────────────────────────────────────────

  // Called when a kindness projectile hits this creature.
  // Returns true if the creature was just calmed (HP reached zero).
  takeDamage(amount) {
    this.hp -= amount;
    this.hitFlashTimer = this.hitFlashMax;
    if (this.hp <= 0) {
      this.hp     = 0;
      this.active = false;
      return true;   // Calmed!
    }
    return false;
  }

  // Push the creature away from the projectile's impact point
  applyKnockback(fromX, fromY) {
    const force = GameConfig.KNOCKBACK.FORCE;
    const dir   = MathUtils.normalize(this.x - fromX, this.y - fromY);
    // If the hit was dead-center the direction is zero — use a random push instead
    this.knockbackVx = (dir.x || MathUtils.randFloat(-1, 1)) * force;
    this.knockbackVy = (dir.y || MathUtils.randFloat(-1, 1)) * force;
  }

  // True while the white flash overlay should be drawn
  get isFlashing() {
    return this.hitFlashTimer > 0;
  }

  // ── Draw ────────────────────────────────────────────────────────────────────
  // Subclasses override this. The fallback draws a grey circle.
  draw(ctx) {
    ctx.fillStyle = '#aaaaaa';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.displayRadius, 0, Math.PI * 2);
    ctx.fill();
  }
}
