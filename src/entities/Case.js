// =============================================
// Case.js — The player entity.
// Owns all player stats, movement, invincibility
// timer, and XP / level management.
// =============================================

class CasePlayer {
  constructor(x, y) {
    this.x = x;
    this.y = y;

    this.speed        = GameConfig.CASE.SPEED;
    this.spriteSize   = GameConfig.CASE.SPRITE_SIZE;
    this.collisionR   = GameConfig.CASE.COLLISION_R;
    this.maxHp        = GameConfig.CASE.MAX_HP;
    this.hp           = this.maxHp;
    this.magnetRadius = GameConfig.CASE.MAGNET_RADIUS;

    this.isTouched      = false;
    this.invincible     = false;
    this.invincibleTimer = 0;

    this.xp        = 0;
    this.level     = 1;
    this.xpToNext  = GameConfig.XP.BASE;

    this._walkTimer = 0;
    this._walkCycle = 0;
  }

  get isDefeated() { return this.hp <= 0; }

  update(dt) {
    // Movement
    let dx = 0, dy = 0;
    if (Input.isHeld('ArrowLeft')  || Input.isHeld('KeyA')) dx -= 1;
    if (Input.isHeld('ArrowRight') || Input.isHeld('KeyD')) dx += 1;
    if (Input.isHeld('ArrowUp')    || Input.isHeld('KeyW')) dy -= 1;
    if (Input.isHeld('ArrowDown')  || Input.isHeld('KeyS')) dy += 1;

    if (dx !== 0 || dy !== 0) {
      const len = Math.sqrt(dx*dx + dy*dy);
      this.x += (dx/len) * this.speed * dt;
      this.y += (dy/len) * this.speed * dt;
      this._walkTimer += dt;
      this._walkCycle  = Math.sin(this._walkTimer * 8);
    } else {
      this._walkCycle *= 0.85;
    }

    // Clamp to world bounds
    this.x = MathUtils.clamp(this.x, this.spriteSize/2, GameConfig.WORLD_WIDTH  - this.spriteSize/2);
    this.y = MathUtils.clamp(this.y, this.spriteSize/2, GameConfig.WORLD_HEIGHT - this.spriteSize/2);

    // Invincibility
    if (this.invincible) {
      this.invincibleTimer -= dt;
      if (this.invincibleTimer <= 0) this.invincible = false;
    }
  }

  takeDamage(amount) {
    if (this.invincible) return false;
    this.hp = Math.max(0, this.hp - amount);
    this.invincible      = true;
    this.invincibleTimer = GameConfig.CASE.INVINCIBLE_DUR;
    return true;
  }

  recover(amount) {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  // Returns the number of levels gained
  addXP(amount) {
    this.xp += amount;
    let levelsGained = 0;
    while (this.xp >= this.xpToNext) {
      this.xp      -= this.xpToNext;
      this.level   += 1;
      levelsGained += 1;
      this.xpToNext = Math.floor(GameConfig.XP.BASE * Math.pow(GameConfig.XP.GROWTH, this.level - 1));
    }
    return levelsGained;
  }

  get xpPercent() {
    return this.xp / this.xpToNext;
  }

  draw(ctx, camera) {
    const sx = this.x - camera.x;
    const sy = this.y - camera.y;
    const flash = this.invincible && Math.floor(this.invincibleTimer * 10) % 2 === 0;
    if (flash) return;

    ctx.save();
    ctx.translate(sx, sy);
    ProceduralSprites.drawCase(ctx, this.spriteSize, this._walkCycle, this.isTouched);
    ctx.restore();
  }
}
