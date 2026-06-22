// =============================================
// Case.js — The player entity.
// Stores all player state and handles movement.
// Drawing is handled by Renderer.js.
// =============================================

class CasePlayer {
  constructor(worldX, worldY) {
    // World position (center of sprite)
    this.x = worldX;
    this.y = worldY;

    // Stats — pulled from config so they're easy to tweak
    this.speed         = GameConfig.CASE.SPEED;
    this.hp            = GameConfig.CASE.START_HP;
    this.maxHp         = GameConfig.CASE.MAX_HP;
    this.level         = GameConfig.CASE.START_LEVEL;
    this.xp            = 0;
    this.pickupRadius  = GameConfig.CASE.PICKUP_RADIUS;

    // Sprite sizing
    this.spriteSize    = GameConfig.CASE.SPRITE_SIZE;      // 182
    this.collisionR    = GameConfig.CASE.COLLISION_RADIUS; // 28

    // Visual state
    this.facingLeft    = false;   // Flip sprite when moving left
    this.bobOffset     = 0;       // Vertical idle bob (animated)
    this.bobTimer      = 0;

    // Velocity this frame (set by update, read by renderer for effects)
    this.vx = 0;
    this.vy = 0;
  }

  // Called every frame. dt = seconds since last frame.
  update(dt) {
    this._handleMovement(dt);
    this._handleBob(dt);
  }

  _handleMovement(dt) {
    let dx = 0;
    let dy = 0;

    if (Input.left)  dx -= 1;
    if (Input.right) dx += 1;
    if (Input.up)    dy -= 1;
    if (Input.down)  dy += 1;

    // Normalize diagonal movement so it isn't faster
    if (dx !== 0 || dy !== 0) {
      const norm = MathUtils.normalize(dx, dy);
      dx = norm.x;
      dy = norm.y;
    }

    this.vx = dx * this.speed;
    this.vy = dy * this.speed;

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Track facing for sprite flip
    if (dx < 0) this.facingLeft = true;
    if (dx > 0) this.facingLeft = false;

    // Clamp within world bounds
    const half = this.spriteSize / 2;
    this.x = MathUtils.clamp(this.x, half, GameConfig.WORLD_WIDTH  - half);
    this.y = MathUtils.clamp(this.y, half, GameConfig.WORLD_HEIGHT - half);
  }

  // Gentle idle bob animation
  _handleBob(dt) {
    this.bobTimer += dt * 2.5;
    this.bobOffset = Math.sin(this.bobTimer) * 4;
  }

  // Returns true if a point is within pickup radius
  canPickUp(worldX, worldY) {
    return MathUtils.distanceSq(this.x, this.y, worldX, worldY)
           < this.pickupRadius * this.pickupRadius;
  }

  // Heal by amount, capped at maxHp
  heal(amount) {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  // Take damage (will be used when chaos creatures arrive)
  takeDamage(amount) {
    this.hp = Math.max(0, this.hp - amount);
  }

  get isDead() {
    return this.hp <= 0;
  }

  // How much XP is needed to reach the next level?
  get xpThreshold() {
    return Math.floor(
      GameConfig.XP.BASE_THRESHOLD *
      Math.pow(GameConfig.XP.SCALE_FACTOR, this.level - 1)
    );
  }

  // Add XP and handle level-ups. Returns true if a level-up occurred.
  addXP(amount) {
    this.xp += amount;
    if (this.xp >= this.xpThreshold) {
      this.xp -= this.xpThreshold;
      this.level += 1;
      return true; // Signal level-up to the game
    }
    return false;
  }
}
