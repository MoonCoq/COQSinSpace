// =============================================
// Case.js — The player entity.
// Owns all player state: position, Courage
// (HP), invincibility window, visual flash,
// movement, and XP/level tracking.
// =============================================

class CasePlayer {
  constructor(worldX, worldY) {
    // World position (center of sprite)
    this.x = worldX;
    this.y = worldY;

    // --- Stats ---
    this.speed        = GameConfig.CASE.SPEED;
    this.maxHp        = GameConfig.CASE.MAX_HP;
    this.hp           = GameConfig.CASE.START_HP;   // "Courage Points" in the UI
    this.level        = GameConfig.CASE.START_LEVEL;
    this.xp           = 0;
    this.pickupRadius = GameConfig.CASE.PICKUP_RADIUS;

    // --- Sprite & collision ---
    this.spriteSize = GameConfig.CASE.SPRITE_SIZE;      // 182px
    this.collisionR = GameConfig.CASE.COLLISION_RADIUS; // 28px (much smaller than sprite)

    // --- Visual state ---
    this.facingLeft = false;
    this.bobOffset  = 0;
    this.bobTimer   = 0;
    this.vx = 0;
    this.vy = 0;

    // --- Invincibility (recovery window after a hit) ---
    // invincibilityTimer counts DOWN to 0 — while > 0 Case cannot lose Courage.
    this.invincibilityTimer = 0;
    // flashTimer counts UP continuously — used to compute the flicker phase.
    this.flashTimer = 0;

    // --- Contact state (set by Game.js each frame) ---
    this.isTouched = false;
  }

  // ── Update ──────────────────────────────────────────────────────────────────
  update(dt) {
    this._handleMovement(dt);
    this._handleBob(dt);
    this._tickInvincibility(dt);
  }

  _handleMovement(dt) {
    let dx = 0, dy = 0;
    if (Input.left)  dx -= 1;
    if (Input.right) dx += 1;
    if (Input.up)    dy -= 1;
    if (Input.down)  dy += 1;

    if (dx !== 0 || dy !== 0) {
      const norm = MathUtils.normalize(dx, dy);
      dx = norm.x;
      dy = norm.y;
    }

    this.vx = dx * this.speed;
    this.vy = dy * this.speed;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (dx < 0) this.facingLeft = true;
    if (dx > 0) this.facingLeft = false;

    const half = this.spriteSize / 2;
    this.x = MathUtils.clamp(this.x, half, GameConfig.WORLD_WIDTH  - half);
    this.y = MathUtils.clamp(this.y, half, GameConfig.WORLD_HEIGHT - half);
  }

  _handleBob(dt) {
    this.bobTimer  += dt * 2.5;
    this.bobOffset  = Math.sin(this.bobTimer) * 4;
  }

  _tickInvincibility(dt) {
    if (this.invincibilityTimer > 0) {
      this.invincibilityTimer = Math.max(0, this.invincibilityTimer - dt);
      this.flashTimer         += dt;
    }
  }

  // ── Invincibility helpers ────────────────────────────────────────────────────
  get isInvincible() {
    return this.invincibilityTimer > 0;
  }

  // Returns false on flicker frames so the renderer can hide the sprite briefly.
  get isFlashVisible() {
    if (!this.isInvincible) return true;
    return Math.sin(this.flashTimer * GameConfig.CASE.FLASH_SPEED) > 0;
  }

  // ── Courage (HP) ────────────────────────────────────────────────────────────

  // Returns true if damage was actually applied (false if still invincible).
  takeDamage(amount) {
    if (this.isInvincible) return false;
    this.hp = Math.max(0, this.hp - amount);
    this.invincibilityTimer = GameConfig.CASE.INVINCIBILITY_DURATION;
    this.flashTimer = 0;
    return true;
  }

  recover(amount) {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  get isDefeated() {
    return this.hp <= 0;
  }

  // ── XP / Leveling ───────────────────────────────────────────────────────────
  get xpThreshold() {
    return Math.floor(
      GameConfig.XP.BASE_THRESHOLD *
      Math.pow(GameConfig.XP.SCALE_FACTOR, this.level - 1)
    );
  }

  addXP(amount) {
    this.xp += amount;
    if (this.xp >= this.xpThreshold) {
      this.xp -= this.xpThreshold;
      this.level += 1;
      return true;
    }
    return false;
  }

  // ── Pickup ──────────────────────────────────────────────────────────────────
  canPickUp(worldX, worldY) {
    return MathUtils.distanceSq(this.x, this.y, worldX, worldY)
           < this.pickupRadius * this.pickupRadius;
  }
}
