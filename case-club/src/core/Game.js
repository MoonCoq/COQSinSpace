// =============================================
// Game.js — Central hub. Owns all game state
// and drives the update + draw loop each frame.
//
// Update order (each frame):
//   1. Camera follows player
//   2. Player moves
//   3. Spawner creates new creatures
//   4. Ability system fires projectiles
//   5. Projectiles move
//   6. Collision: projectiles vs creatures
//   7. Collision: creatures vs player (logged only)
//   8. Effects update
//   9. Cull inactive entities
//
// Draw order (each frame):
//   Renderer handles world layers, then UISystem draws HUD.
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

    this.running = false;

    // --- Game state ---
    this.creatures   = [];   // Active ChaosCreature instances
    this.projectiles = [];   // Active Projectile instances
    this.effects     = [];   // Active CalmingEffect instances
    this.chaosCalmed = 0;    // How many creatures Case has helped

    // --- Core systems ---
    this.camera = new Camera(
      this.internalW, this.internalH,
      GameConfig.WORLD_WIDTH, GameConfig.WORLD_HEIGHT
    );

    // Player spawns at world center
    this.player = new CasePlayer(
      GameConfig.WORLD_WIDTH  / 2,
      GameConfig.WORLD_HEIGHT / 2
    );

    // Initialize all systems
    Input.init();
    Renderer.init();
    Spawner.init();
    AbilitySystem.init();
  }

  // Maintain 16:9 letterbox at any window size
  _applyScale() {
    const wW     = window.innerWidth;
    const wH     = window.innerHeight;
    const ratio  = this.internalW / this.internalH;
    const wRatio = wW / wH;

    let dW, dH;
    if (wRatio > ratio) {
      dH = wH;  dW = wH * ratio;
    } else {
      dW = wW;  dH = wW / ratio;
    }

    const container = document.getElementById('game-container');
    container.style.width  = `${dW}px`;
    container.style.height = `${dH}px`;
    this.canvas.style.width  = `${dW}px`;
    this.canvas.style.height = `${dH}px`;
  }

  start() {
    this.running = true;
    requestAnimationFrame((ts) => this._loop(ts));
  }

  _loop(timestamp) {
    if (!this.running) return;

    // Delta time in seconds, capped to prevent spiral-of-death on tab switch
    const dt = Math.min((timestamp - this.lastTimestamp) / 1000, 0.1);
    this.lastTimestamp = timestamp;

    // Skip the very first frame (dt would be unreliable)
    if (dt > 0.09) {
      requestAnimationFrame((ts) => this._loop(ts));
      return;
    }

    this.elapsedTime += dt;

    // FPS counter (updates once per second)
    this._fpsCount++;
    this._fpsTimer += dt;
    if (this._fpsTimer >= 1) {
      this.fps       = this._fpsCount;
      this._fpsCount = 0;
      this._fpsTimer = 0;
    }

    this._update(dt);
    this._draw(dt);

    requestAnimationFrame((ts) => this._loop(ts));
  }

  _update(dt) {
    const player = this.player;

    // 1. Camera
    this.camera.follow(player.x, player.y, dt);

    // 2. Player
    player.update(dt);

    // 3. Spawn new creatures at screen edges
    Spawner.update(dt, this.camera, this.creatures);

    // 4. Update all creatures — they move toward Case
    for (const c of this.creatures) {
      if (c.active) c.update(dt, player.x, player.y);
    }

    // 5. Ability system — fires projectiles at nearest creature
    const newProjectiles = AbilitySystem.update(dt, player, this.creatures);
    for (const p of newProjectiles) this.projectiles.push(p);

    // 6. Move all projectiles
    for (const p of this.projectiles) {
      if (p.active) p.update(dt);
    }

    // 7. Collision: projectiles vs creatures
    const calmed = CollisionSystem.checkProjectilesVsCreatures(
      this.projectiles, this.creatures
    );

    for (const creature of calmed) {
      this.chaosCalmed++;
      // Spawn a calming sparkle effect at the creature's position
      this.effects.push(new CalmingEffect(creature.x, creature.y));
    }

    // 8. Collision: creatures vs player (no damage yet — confirm detection only)
    const touching = CollisionSystem.getCreaturesTouchingPlayer(
      this.creatures, player
    );
    player.isTouched = touching.length > 0;

    // 9. Update calming effects
    for (const e of this.effects) {
      if (e.active) e.update(dt);
    }

    // 10. Cull inactive entities to keep arrays clean
    this.creatures   = this.creatures.filter(c => c.active);
    this.projectiles = this.projectiles.filter(p => p.active);
    this.effects     = this.effects.filter(e => e.active);
  }

  _draw(dt) {
    const ctx = this.ctx;

    // Clear canvas
    ctx.fillStyle = '#1a2a3a';
    ctx.fillRect(0, 0, this.internalW, this.internalH);

    // All world layers (passes the whole game object so Renderer has access to arrays)
    Renderer.draw(ctx, this);

    // HUD in screen space
    UISystem.draw(
      ctx,
      this.player,
      this.elapsedTime,
      this.fps,
      this.chaosCalmed,
      dt
    );
  }

  reset() {
    this.creatures   = [];
    this.projectiles = [];
    this.effects     = [];
    this.chaosCalmed = 0;
    this.elapsedTime = 0;

    this.player = new CasePlayer(
      GameConfig.WORLD_WIDTH  / 2,
      GameConfig.WORLD_HEIGHT / 2
    );

    Spawner.reset();
    AbilitySystem.reset();
  }
}
