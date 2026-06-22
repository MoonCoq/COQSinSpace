// =============================================
// Game.js — Central hub. Owns all game state
// and drives the update + draw loop each frame.
//
// Update order (each frame, skipped when gameOver):
//   1.  Screen shake ticks down
//   2.  Camera follows player
//   3.  Player moves + invincibility ticks
//   4.  Spawner creates creatures (if under cap)
//   5.  Creatures move toward player
//   6.  Ability system fires projectiles
//   7.  Projectiles move
//   8.  Projectile vs creature collision
//        → knockback, floating numbers, calming effects
//   9.  Creature vs player collision
//        → Courage loss, invincibility, screen shake
//   10. Effects update + cull
//   11. Game-over check
//   12. Restart via R key (when game over)
// =============================================

class Game {
  constructor() {
    // --- Canvas ---
    this.canvas = document.getElementById('game-canvas');
    this.ctx    = this.canvas.getContext('2d');

    this.internalW = GameConfig.INTERNAL_WIDTH;
    this.internalH = GameConfig.INTERNAL_HEIGHT;
    this.canvas.width  = this.internalW;
    this.canvas.height = this.internalH;

    this._applyScale();
    window.addEventListener('resize', () => this._applyScale());

    // --- Loop timing ---
    this.lastTimestamp = 0;
    this.elapsedTime   = 0;
    this.fps           = 0;
    this._fpsTimer     = 0;
    this._fpsCount     = 0;

    this.running  = false;
    this.gameOver = false;

    // --- Game state ---
    this.creatures   = [];
    this.projectiles = [];
    this.effects     = [];         // CalmingEffect instances
    this.floatTexts  = [];         // World-space floating text entries
    this.chaosCalmed = 0;

    // --- Systems ---
    this.camera = new Camera(
      this.internalW, this.internalH,
      GameConfig.WORLD_WIDTH, GameConfig.WORLD_HEIGHT
    );

    this.player = new CasePlayer(
      GameConfig.WORLD_WIDTH  / 2,
      GameConfig.WORLD_HEIGHT / 2
    );

    // Click or tap anywhere on game-over screen to restart
    this.canvas.addEventListener('click', () => {
      if (this.gameOver) this._restart();
    });

    Input.init();
    Renderer.init();
    Spawner.init();
    AbilitySystem.init();
  }

  // ── Scaling ─────────────────────────────────────────────────────────────────
  _applyScale() {
    const wW    = window.innerWidth;
    const wH    = window.innerHeight;
    const ratio = this.internalW / this.internalH;
    let dW, dH;
    if (wW / wH > ratio) { dH = wH; dW = wH * ratio; }
    else                  { dW = wW; dH = wW / ratio; }

    const c = document.getElementById('game-container');
    c.style.width  = `${dW}px`;
    c.style.height = `${dH}px`;
    this.canvas.style.width  = `${dW}px`;
    this.canvas.style.height = `${dH}px`;
  }

  // ── Game loop ────────────────────────────────────────────────────────────────
  start() {
    this.running = true;
    requestAnimationFrame((ts) => this._loop(ts));
  }

  _loop(timestamp) {
    if (!this.running) return;

    const dt = Math.min((timestamp - this.lastTimestamp) / 1000, 0.1);
    this.lastTimestamp = timestamp;

    // Discard first frame
    if (dt > 0.09) { requestAnimationFrame((ts) => this._loop(ts)); return; }

    // FPS counter
    this._fpsCount++;
    this._fpsTimer += dt;
    if (this._fpsTimer >= 1) {
      this.fps = this._fpsCount;
      this._fpsCount = 0;
      this._fpsTimer = 0;
    }

    // Always update screen shake (runs even on game-over so shake completes)
    ScreenShake.update(dt);

    if (!this.gameOver) {
      this.elapsedTime += dt;
      this._update(dt);
    } else {
      // Only listen for restart input
      if (Input.isDown('KeyR')) this._restart();
    }

    this._draw(dt);

    requestAnimationFrame((ts) => this._loop(ts));
  }

  // ── Update ───────────────────────────────────────────────────────────────────
  _update(dt) {
    const p = this.player;

    // 1. Camera
    this.camera.follow(p.x, p.y, dt);

    // 2. Player
    p.update(dt);

    // 3. Spawn creatures (respects MAX_ACTIVE cap)
    if (this.creatures.length < GameConfig.CREATURES.MAX_ACTIVE) {
      Spawner.update(dt, this.camera, this.creatures);
    }

    // 4. Creature AI
    for (const c of this.creatures) {
      if (c.active) c.update(dt, p.x, p.y);
    }

    // 5. Ability system → new projectiles
    const newProj = AbilitySystem.update(dt, p, this.creatures);
    for (const pr of newProj) this.projectiles.push(pr);

    // 6. Move projectiles
    for (const pr of this.projectiles) {
      if (pr.active) pr.update(dt);
    }

    // 7. Projectile vs creature collision
    const { calmedCreatures, hitEvents } =
      CollisionSystem.checkProjectilesVsCreatures(this.projectiles, this.creatures);

    // Spawn calming effects + floating damage numbers for every hit
    for (const evt of hitEvents) {
      // Floating kindness number above the creature
      this._spawnFloatText(
        `✦ ${evt.damage}`,
        evt.creature.x,
        evt.creature.y - evt.creature.displayR - 10,
        '#60e8ff'
      );
    }
    for (const c of calmedCreatures) {
      this.chaosCalmed++;
      this.effects.push(new CalmingEffect(c.x, c.y));
    }

    // 8. Creature vs player contact → Courage loss
    const touching = CollisionSystem.getCreaturesTouchingPlayer(this.creatures, p);
    p.isTouched = touching.length > 0;

    if (touching.length > 0) {
      // Find the creature dealing the most damage this frame
      const strongest = touching.reduce((a, b) => a.damage > b.damage ? a : b);
      const hit = p.takeDamage(strongest.damage);
      if (hit) {
        ScreenShake.trigger(
          GameConfig.SCREEN_SHAKE.DAMAGE_INTENSITY,
          GameConfig.SCREEN_SHAKE.DAMAGE_DURATION
        );
        // Floating text showing Courage lost
        this._spawnFloatText(
          `−${strongest.damage} Courage`,
          p.x,
          p.y - 70,
          '#ff6060'
        );
      }
    }

    // 9. Update calming effects + floating texts
    for (const e of this.effects) { if (e.active) e.update(dt); }
    this._updateFloatTexts(dt);

    // 10. Cull dead entities
    this.creatures   = this.creatures.filter(c  => c.active);
    this.projectiles = this.projectiles.filter(pr => pr.active);
    this.effects     = this.effects.filter(e  => e.active);

    // 11. Game-over check
    if (p.isDefeated) {
      this.gameOver = true;
    }
  }

  // ── World-space floating texts ───────────────────────────────────────────────
  // These are drawn by Renderer (world space) so they move with the camera.
  _spawnFloatText(text, worldX, worldY, color) {
    this.floatTexts.push({
      text,
      x:        worldX,
      y:        worldY,
      color:    color || '#ffffff',
      vy:       -70,       // px/s upward
      timer:    0,
      duration: 0.9,
    });
  }

  _updateFloatTexts(dt) {
    for (const ft of this.floatTexts) {
      ft.timer += dt;
      ft.y     += ft.vy * dt;
    }
    this.floatTexts = this.floatTexts.filter(ft => ft.timer < ft.duration);
  }

  // ── Restart ──────────────────────────────────────────────────────────────────
  _restart() {
    this.gameOver    = false;
    this.elapsedTime = 0;
    this.creatures   = [];
    this.projectiles = [];
    this.effects     = [];
    this.floatTexts  = [];
    this.chaosCalmed = 0;

    this.player = new CasePlayer(
      GameConfig.WORLD_WIDTH  / 2,
      GameConfig.WORLD_HEIGHT / 2
    );

    this.camera = new Camera(
      this.internalW, this.internalH,
      GameConfig.WORLD_WIDTH, GameConfig.WORLD_HEIGHT
    );

    ScreenShake.reset();
    Spawner.reset();
    AbilitySystem.reset();
  }

  // ── Draw ─────────────────────────────────────────────────────────────────────
  _draw(dt) {
    const ctx = this.ctx;

    ctx.fillStyle = '#1a2a3a';
    ctx.fillRect(0, 0, this.internalW, this.internalH);

    Renderer.draw(ctx, this);

    UISystem.draw(ctx, this.player, this.elapsedTime, this.fps, this.chaosCalmed, dt);

    if (this.gameOver) {
      UISystem.drawGameOver(ctx, this.player, this.elapsedTime, this.chaosCalmed);
    }
  }
}
