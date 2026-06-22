// =============================================
// ChaosCreature.js — Base class for all chaos
// creatures. Subclasses override draw() to
// give each type its own look.
// =============================================

class ChaosCreature {
  constructor(x, y, config = {}) {
    this.x        = x;
    this.y        = y;
    this.hp       = config.hp       || 12;
    this.maxHp    = config.hp       || 12;
    this.speed    = config.speed    || 60;
    this.radius   = config.radius   || 24;   // Collision radius (smaller than visual)
    this.displayR = config.displayR || config.radius || 24;  // Visual radius
    this.damage   = config.damage   || 8;    // Contact damage per second (future use)
    this.xpDrop   = config.xpDrop   || 10;  // XP granted when calmed (future use)
    this.active   = true;
    this.type     = config.type     || 'generic';
  }

  // Move toward a world position at this creature's speed
  moveToward(targetX, targetY, dt) {
    const dir = MathUtils.normalize(targetX - this.x, targetY - this.y);
    this.x   += dir.x * this.speed * dt;
    this.y   += dir.y * this.speed * dt;
  }

  // Called each frame. Subclasses can override to add animation timers.
  update(dt, targetX, targetY) {
    this.moveToward(targetX, targetY, dt);
  }

  // Apply kindness damage to this creature.
  // Returns true if the creature was just calmed (reached 0 HP).
  takeDamage(amount) {
    this.hp -= amount;
    if (this.hp <= 0) {
      this.hp     = 0;
      this.active = false;
      return true;  // Calmed!
    }
    return false;
  }

  // Override in subclasses for unique visuals
  draw(ctx) {
    // Generic fallback — grey circle
    ctx.fillStyle = '#aaaaaa';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
