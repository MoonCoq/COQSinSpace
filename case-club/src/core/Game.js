// =============================================
// Game.js — The central hub.
// Owns the canvas, game loop, and all systems.
// Coordinates updates and draw calls in order.
// =============================================

class Game {
  constructor() {
    // Canvas setup
    this.canvas = document.getElementById('game-canvas');
    this.ctx    = this.canvas.getContext('2d');

    // Internal resolution
    this.internalW = GameConfig.INTERNAL_WIDTH;
    this.internalH = GameConfig.INTERNAL_HEIGHT;

    // Set canvas to internal resolution
    this.canvas.width  = this.internalW;
    this.canvas.height = this.internalH;

    // Scale the canvas to fit the window while preserving 16:9
    this._applyScale();
    window.addEventListener('resize', () => this._applyScale());

    // Game loop timing
    this.lastTimestamp  = 0;
    this.elapsedTime    = 0;    // Total seconds since game start
    this.fps            = 0;
    this._fpsTimer      = 0;
    this._fpsCount      = 0;

    // State
    this.running = false;

    // Systems
    this.camera = new Camera(
      this.internalW, this.internalH,
      GameConfig.WORLD_WIDTH, GameConfig.WORLD_HEIGHT
    );

    // Player — spawns at world center
    this.player = new CasePlayer(
      GameConfig.WORLD_WIDTH  / 2,
      GameConfig.WORLD_HEIGHT / 2
    );

    // Initialise sub-systems
    Input.init();
    Renderer.init();
  }

  // Fit canvas to window maintaining 16:9 aspect ratio
  _applyScale() {
    const windowW = window.innerWidth;
    const windowH = window.innerHeight;
    const targetRatio = this.internalW / this.internalH;
    const windowRatio = windowW / windowH;

    let displayW, displayH;
    if (windowRatio > targetRatio) {
      // Window is wider than 16:9 — constrain by height
      displayH = windowH;
      displayW = windowH * targetRatio;
    } else {
      // Window is taller than 16:9 — constrain by width
      displayW = windowW;
      displayH = windowW / targetRatio;
    }

    const container = document.getElementById('game-container');
    container.style.width  = `${displayW}px`;
    container.style.height = `${displayH}px`;

    // CSS scaling keeps canvas crisp at any display size
    this.canvas.style.width  = `${displayW}px`;
    this.canvas.style.height = `${displayH}px`;
  }

  start() {
    this.running = true;
    requestAnimationFrame((ts) => this._loop(ts));
  }

  _loop(timestamp) {
    if (!this.running) return;

    // Calculate delta time in seconds, capped at 100ms to avoid spiral of death
    const dt = Math.min((timestamp - this.lastTimestamp) / 1000, 0.1);
    this.lastTimestamp = timestamp;

    // Skip the first frame (dt would be huge)
    if (dt > 0.09) {
      requestAnimationFrame((ts) => this._loop(ts));
      return;
    }

    this.elapsedTime += dt;

    // FPS counter — update once per second
    this._fpsCount++;
    this._fpsTimer += dt;
    if (this._fpsTimer >= 1) {
      this.fps       = this._fpsCount;
      this._fpsCount = 0;
      this._fpsTimer = 0;
    }

    this._update(dt);
    this._draw();

    requestAnimationFrame((ts) => this._loop(ts));
  }

  _update(dt) {
    // Camera follows Case smoothly
    this.camera.follow(this.player.x, this.player.y, dt);

    // Player movement
    this.player.update(dt);

    // Future: Spawner.update(dt)
    // Future: AbilitySystem.update(dt, this.player, Spawner.creatures)
  }

  _draw() {
    const ctx = this.ctx;

    // Clear to a solid colour first (catches any blank strips)
    ctx.fillStyle = '#1a2a3a';
    ctx.fillRect(0, 0, this.internalW, this.internalH);

    // World rendering (applies camera transform internally)
    Renderer.draw(ctx, this.player, this.camera);

    // UI is drawn in screen space — no camera transform
    UISystem.draw(ctx, this.player, this.elapsedTime, this.fps);
  }
}
