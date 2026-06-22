// =============================================
// ChaosCreature.js — Base class for all chaos
// creatures. Handles movement, knockback,
// hit-flash, and HP. Subclasses override draw().
// =============================================

class ChaosCreature {
  constructor(x, y, config = {}) {
    this.x        = x;
    this.y        = y;
    this.hp       = config.hp       || 12;
    this.maxHp    = config.hp       || 12;
    this.speed    = config.speed    || 60;
    this.radius   = config.radius   || 24;     // Collision circle
    this.displayR = config.displayR || 24;     // Visual size (can be larger than collision)
    this.damage   = config.damage   || 10;     // Courage Points removed per hit
    this.xpDrop   = config.xpDrop   || 10;    // Future: XP granted when calmed
    this.active   = true;
    this.type     = config.type     || 'generic';

    // Knockback — separate velocity applied on projectile hit, decays over time
    this.knockbackVx = 0;
    this.knockbackVy = 0;

    // Hit flash — > 0 while the white flash overlay is visible
    this.hitFlashTimer = 0;
    this.hitFlashMax   = 0.15;  // Duration of the white flash in seconds
  }

  // ── Update ──────────────────────────────────────────────────────────────────
  update(dt, targetX, targetY) {
    // Decay knockback velocity (exponential friction)
    const friction = GameConfig.KNOCKBACK.FRICTION;
    this.knockbackVx *= Math.max(0, 1 - friction * dt);
    this.knockbackVy *= Math.max(0, 1 - friction * dt);

    // Apply knockback displacement
    this.x += this.knockbackVx * dt;
    this.y += this.knockbackVy * dt;

    // Move toward the player (regular AI movement)
    this.moveToward(targetX, targetY, dt);

    // Tick hit flash
    this.hitFlashTimer = Math.max(0, this.hitFlashTimer - dt);
  }

  moveToward(targetX, targetY, dt) {
    const dir = MathUtils.normalize(targetX - this.x, targetY - this.y);
    this.x   += dir.x * this.speed * dt;
    this.y   += dir.y * this.speed * dt;
  }

  // ── Hit response ────────────────────────────────────────────────────────────

  // Called when a kindness projectile hits this creature.
  // Returns true if the creature was just calmed (HP reached 0).
  takeDamage(amount) {
    this.hp -= amount;
    this.hitFlashTimer = this.hitFlashMax;
    if (this.hp <= 0) {
      this.hp     = 0;
      this.active = false;
      return true; // Calmed!
    }
    return false;
  }

  // Push the creature away from the projectile impact point.
  applyKnockback(fromX, fromY) {
    const force = GameConfig.KNOCKBACK.FORCE;
    const dir   = MathUtils.normalize(this.x - fromX, this.y - fromY);
    // If the projectile hit dead-center, push in a random direction
    this.knockbackVx = (dir.x || MathUtils.randFloat(-1, 1)) * force;
    this.knockbackVy = (dir.y || MathUtils.randFloat(-1, 1)) * force;
  }

  // Whether the hit-flash white overlay should be drawn this frame
  get isFlashing() {
    return this.hitFlashTimer > 0;
  }

  // ── Draw ────────────────────────────────────────────────────────────────────
  // Subclasses override this. The generic fallback draws a grey circle.
  draw(ctx) {
    ctx.fillStyle = '#aaaaaa';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.displayR, 0, Math.PI * 2);
    ctx.fill();
  }
}
