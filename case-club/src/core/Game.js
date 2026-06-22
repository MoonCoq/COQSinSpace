// =============================================
// Game.js — Central hub. Owns all game state
// and drives the update + draw loop each frame.
//
// Update order (each frame, only when playing):
//   1.  Camera follows Case
//   2.  Case moves + invincibility ticks
//   3.  Spawner creates creatures (if under cap)
//   4.  Creatures chase Case
//   5.  Ability system fires projectiles
//   6.  Projectiles move
//   7.  Projectile vs creature collision
//        → knockback, floating numbers, calming effects
//        → spawn Kindness Sparks, queue level-ups
//   8.  Creatures touch Case → Courage loss, screen shake
//   9.  Kindness Sparks update (attraction + collection)
//        → XP added, level-up queued
//   10. Effects update + cull
//   11. Game-over check
//
// Paused states:
//   levelUpPending — update halts; level-up screen shown
//   gameOver       — update halts; game-over screen shown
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

    // --- Level-up state ---
    // levelUpPending: true while the upgrade-choice screen is visible
    // pendingLevelUps: how many more level-up screens remain to show
    // pendingUpgrades: the 3 upgrade choices currently on screen
    this.levelUpPending  = false;
    this.pendingLevelUps = 0;
    this.pendingUpgrades = [];

    // --- Game state ---
    this.creatures   = [];
    this.projectiles = [];
    this.sparks      = [];
    this.effects     = [];
    this.floatTexts  = [];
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

    // Canvas clicks: handle level-up card selection OR game-over restart
    this.canvas.addEventListener('click', (e) => {
      if (this.levelUpPending) {
        this._handleLevelUpClick(e);
      } else if (this.gameOver) {
        this._restart();
      }
    });

    Input.init();
    Renderer.init();
    Spawner.init();
    AbilitySystem.init();
    UpgradeSystem.init();
  }

  // ── Scaling ─────────────────────────────────────────────────────────────────
  // Scale the CSS size of the canvas to fill the window while keeping 16:9.
  // The internal pixel resolution stays at 1920×1080.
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

    // dt = time since last frame in seconds.
    // Capped at 0.1s so a stall (tab hidden, breakpoint) doesn't cause a physics jump.
    const dt = Math.min((timestamp - this.lastTimestamp) / 1000, 0.1);
    this.lastTimestamp = timestamp;

    // Discard the very first frame (dt would be near 0 from a cold start)
    if (dt > 0.09) { requestAnimationFrame((ts) => this._loop(ts)); return; }

    // FPS counter (averaged over 1 second)
    this._fpsCount++;
    this._fpsTimer += dt;
    if (this._fpsTimer >= 1) {
      this.fps      = this._fpsCount;
      this._fpsCount = 0;
      this._fpsTimer = 0;
    }

    // Screen shake runs even during game-over so any in-progress shake completes
    ScreenShake.update(dt);

    if (this.gameOver) {
      if (Input.wasJustPressed('KeyR')) this._restart();
    } else if (this.levelUpPending) {
      this._handleLevelUpInput();
    } else {
      this.elapsedTime += dt;
      this._update(dt);

      // After update, trigger the next queued level-up screen if one is waiting
      if (this.pendingLevelUps > 0) {
        this.pendingLevelUps--;
        this._triggerLevelUp();
      }
    }

    this._draw(dt);
    Input.clearJustPressed();

    requestAnimationFrame((ts) => this._loop(ts));
  }

  // ── Update ───────────────────────────────────────────────────────────────────
  _update(dt) {
    const p = this.player;

    // 1. Camera
    this.camera.follow(p.x, p.y, dt);

    // 2. Case
    p.update(dt);

    // 3. Spawn creatures (respects MAX_ACTIVE cap)
    if (this.creatures.length < GameConfig.CREATURES.MAX_ACTIVE) {
      Spawner.update(dt, this.camera, this.creatures);
    }

    // 4. Creature AI
    for (const c of this.creatures) {
      if (c.active) c.update(dt, p.x, p.y);
    }

    // 5. Ability system → new projectiles + AoE calming
    const abilityResult = AbilitySystem.update(dt, p, this.creatures);
    for (const pr of abilityResult.projectiles) this.projectiles.push(pr);
    for (const e  of abilityResult.effects)     this.effects.push(e);

    // Floating hit numbers from AoE abilities (e.g. Calm Circle)
    for (const evt of abilityResult.hitEvents) {
      this._spawnFloatText(
        `✦ ${evt.kindnessPower}`,
        evt.creature.x,
        evt.creature.y - evt.creature.displayRadius - 10,
        '#60e8ff'
      );
    }
    // Creatures calmed by AoE abilities (e.g. Calm Circle)
    for (const c of abilityResult.calmedCreatures) {
      this.chaosCalmed++;
      this.effects.push(new CalmingEffect(c.x, c.y));
      SparkSystem.spawnFromCreature(c, this.sparks);
    }

    // 6. Move projectiles
    for (const pr of this.projectiles) {
      if (pr.active) pr.update(dt);
    }

    // 7. Projectile vs creature collision
    const { calmedCreatures, hitEvents } =
      CollisionSystem.checkProjectilesVsCreatures(this.projectiles, this.creatures);

    for (const evt of hitEvents) {
      this._spawnFloatText(
        `✦ ${evt.kindnessPower}`,
        evt.creature.x,
        evt.creature.y - evt.creature.displayRadius - 10,
        '#60e8ff'
      );
    }

    for (const c of calmedCreatures) {
      this.chaosCalmed++;
      this.effects.push(new CalmingEffect(c.x, c.y));
      // Drop Kindness Sparks at the creature's location
      SparkSystem.spawnFromCreature(c, this.sparks);
    }

    // 8. Chaos creature contact → Courage loss
    const touching = CollisionSystem.getCreaturesTouchingCase(this.creatures, p);
    p.isTouched = touching.length > 0;

    if (touching.length > 0) {
      const strongest = touching.reduce(
        (a, b) => a.courageImpact > b.courageImpact ? a : b
      );
      const hit = p.takeDamage(strongest.courageImpact);
      if (hit) {
        ScreenShake.trigger(
          GameConfig.SCREEN_SHAKE.DAMAGE_INTENSITY,
          GameConfig.SCREEN_SHAKE.DAMAGE_DURATION
        );
        this._spawnFloatText(
          `−${strongest.courageImpact} Courage`,
          p.x, p.y - 70,
          '#ff6060'
        );
      }
    }

    // 9. Kindness Sparks — attraction + collection
    const xpGained = SparkSystem.update(dt, this.sparks, p);
    if (xpGained > 0) {
      const levelsGained = p.addXP(xpGained);
      this.pendingLevelUps += levelsGained;
      // Show a small "+N XP" text at Case's position
      this._spawnFloatText(`+${xpGained} XP`, p.x, p.y - 90, '#ffe040');
    }

    // 10. Update effects and floating texts; cull inactive entities
    for (const e of this.effects) { if (e.active) e.update(dt); }
    this._updateFloatTexts(dt);

    this.creatures   = this.creatures.filter(c   => c.active);
    this.projectiles = this.projectiles.filter(pr => pr.active);
    this.sparks      = this.sparks.filter(s      => s.active);
    this.effects     = this.effects.filter(e     => e.active);

    // 11. Game-over check
    if (p.isDefeated) this.gameOver = true;
  }

  // ── Level-up ─────────────────────────────────────────────────────────────────

  _triggerLevelUp() {
    // Safety: never trigger over an active game-over screen
    if (this.gameOver) return;
    this.levelUpPending  = true;
    this.pendingUpgrades = UpgradeSystem.pickUpgrades(3, this);
  }

  // Keyboard input while the upgrade screen is showing
  _handleLevelUpInput() {
    if (Input.wasJustPressed('Digit1')) this._selectUpgrade(0);
    if (Input.wasJustPressed('Digit2')) this._selectUpgrade(1);
    if (Input.wasJustPressed('Digit3')) this._selectUpgrade(2);
  }

  // Mouse/tap click on the upgrade screen
  _handleLevelUpClick(e) {
    // Convert browser pixel coordinates to internal canvas coordinates
    const rect   = this.canvas.getBoundingClientRect();
    const scaleX = this.internalW / rect.width;
    const scaleY = this.internalH / rect.height;
    const cx     = (e.clientX - rect.left)  * scaleX;
    const cy     = (e.clientY - rect.top)   * scaleY;

    UISystem.upgradeCardRects.forEach((r, i) => {
      if (cx >= r.x && cx <= r.x + r.w && cy >= r.y && cy <= r.y + r.h) {
        this._selectUpgrade(i);
      }
    });
  }

  _selectUpgrade(index) {
    const choice = this.pendingUpgrades[index];
    if (!choice) return;

    UpgradeSystem.apply(choice.id, this);
    this.levelUpPending = false;
    this.pendingUpgrades = [];
  }

  // ── World-space floating texts ───────────────────────────────────────────────
  _spawnFloatText(text, worldX, worldY, color) {
    this.floatTexts.push({
      text,
      x:        worldX,
      y:        worldY,
      color:    color || '#ffffff',
      vy:       -70,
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
    this.gameOver        = false;
    this.levelUpPending  = false;
    this.pendingLevelUps = 0;
    this.pendingUpgrades = [];
    this.elapsedTime     = 0;
    this.creatures       = [];
    this.projectiles     = [];
    this.sparks          = [];
    this.effects         = [];
    this.floatTexts      = [];
    this.chaosCalmed     = 0;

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
    BadgeSystem.reset();
    UpgradeSystem.reset();
  }

  // ── Draw ─────────────────────────────────────────────────────────────────────
  _draw(dt) {
    const ctx = this.ctx;

    ctx.fillStyle = '#1a2a3a';
    ctx.fillRect(0, 0, this.internalW, this.internalH);

    Renderer.draw(ctx, this);

    UISystem.draw(ctx, this.player, this.elapsedTime, this.fps, this.chaosCalmed, dt);

    // Level-up screen overlays the world (but NOT the game-over screen)
    if (this.levelUpPending && !this.gameOver) {
      UISystem.drawLevelUp(ctx, this.player, this.pendingUpgrades, this);
    }

    if (this.gameOver) {
      UISystem.drawGameOver(ctx, this.player, this.elapsedTime, this.chaosCalmed);
    }
  }
}
