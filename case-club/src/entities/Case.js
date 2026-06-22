// =============================================
// Case.js — The player entity.
// Owns all player state: position, Courage
// (HP), invincibility, movement, XP, level,
// and spark attraction radii.
// =============================================

class CasePlayer {
  constructor(worldX, worldY) {
    this.x = worldX;
    this.y = worldY;

    // --- Core stats (can be upgraded during a run) ---
    this.speed   = GameConfig.CASE.SPEED;
    this.maxHp   = GameConfig.CASE.MAX_HP;
    this.hp      = GameConfig.CASE.START_HP;
    this.level   = GameConfig.CASE.START_LEVEL;
    this.xp      = 0;

    // --- Kindness Spark attraction ---
    // magnetRadius: sparks start flying toward Case when within this distance
    // pickupRadius: sparks are collected when they reach this distance
    this.magnetRadius = GameConfig.CASE.MAGNET_RADIUS;
    this.pickupRadius = GameConfig.CASE.PICKUP_RADIUS;

    // --- Sprite & collision ---
    this.spriteSize = GameConfig.CASE.SPRITE_SIZE;      // 182px source size
    this.collisionR = GameConfig.CASE.COLLISION_RADIUS; // 28px — much smaller than sprite

    // --- Visual state ---
    this.facingLeft = false;
    this.bobOffset  = 0;
    this.bobTimer   = 0;
    this.vx = 0;
    this.vy = 0;

    // --- Invincibility (brief protection window after being touched) ---
    this.invincibilityTimer = 0;  // Counts DOWN; Case is protected while > 0
    this.flashTimer         = 0;  // Counts UP; drives the flicker sine wave

    // --- Contact flag (set by Game.js each frame) ---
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

    // Normalize diagonal movement so it isn't faster than cardinal movement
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

    // Keep Case within the world bounds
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
      this.flashTimer        += dt;
    }
  }

  // ── Invincibility ────────────────────────────────────────────────────────────
  get isInvincible() {
    return this.invincibilityTimer > 0;
  }

  // False on "flicker-off" frames so the renderer hides the sprite briefly
  get isFlashVisible() {
    if (!this.isInvincible) return true;
    return Math.sin(this.flashTimer * GameConfig.CASE.FLASH_SPEED) > 0;
  }

  // ── Courage (HP) ─────────────────────────────────────────────────────────────

  // Returns true if damage was applied; false if still invincible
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

  // ── XP & Leveling ────────────────────────────────────────────────────────────
  // XP needed to advance from the current level:
  //   Level 1→2: 10,  2→3: 20,  3→4: 30,  4→5: 40 …
  get xpThreshold() {
    return GameConfig.XP.BASE_THRESHOLD + (this.level - 1) * GameConfig.XP.PER_LEVEL;
  }

  // Add XP and process all levels earned in one call.
  // Returns the number of levels gained (0 or more).
  // Overflow XP is preserved so it applies toward the next level.
  addXP(amount) {
    this.xp += amount;
    let levelsGained = 0;
    // Loop because xpThreshold grows each time level increases
    while (this.xp >= this.xpThreshold) {
      this.xp -= this.xpThreshold;
      this.level += 1;
      levelsGained++;
    }
    return levelsGained;
  }
}
