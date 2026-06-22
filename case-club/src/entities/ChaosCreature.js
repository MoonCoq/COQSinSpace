// =============================================
// ChaosCreature.js — Base class for all chaos
// creatures. Individual types extend this class.
// Not yet active in the prototype — placeholder only.
// =============================================

class ChaosCreature {
  constructor(x, y, config) {
    this.x       = x;
    this.y       = y;
    this.hp      = config.hp      || 12;
    this.maxHp   = config.hp      || 12;
    this.speed   = config.speed   || 60;
    this.radius  = config.radius  || 24;
    this.damage  = config.damage  || 8;    // Damage per second on contact
    this.xpDrop  = config.xpDrop  || 10;
    this.active  = true;
  }

  // Move toward a target position
  moveToward(targetX, targetY, dt) {
    const dir = MathUtils.normalize(targetX - this.x, targetY - this.y);
    this.x += dir.x * this.speed * dt;
    this.y += dir.y * this.speed * dt;
  }

  takeDamage(amount) {
    this.hp -= amount;
    if (this.hp <= 0) {
      this.active = false;
    }
  }

  update(dt, playerX, playerY) {
    this.moveToward(playerX, playerY, dt);
  }

  // Placeholder draw — will be overridden by subclasses
  draw(ctx) {
    ctx.fillStyle = '#aaaaaa';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
