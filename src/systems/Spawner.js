// =============================================
// Spawner.js — Creates chaos creatures at the
// edge of the visible viewport.
// =============================================

const Spawner = {

  _timer: 0,

  init() { this._timer = 0; },

  update(dt, camera, creatures) {
    this._timer += dt;
    if (this._timer < GameConfig.SPAWNER.INTERVAL) return;
    this._timer = 0;

    for (let i = 0; i < GameConfig.SPAWNER.BATCH_SIZE; i++) {
      this._spawnOne(camera, creatures);
    }
  },

  _spawnOne(camera, creatures) {
    const viewCX = camera.x + camera.viewW / 2;
    const viewCY = camera.y + camera.viewH / 2;
    const spawnR  = GameConfig.CREATURES.SPAWN_RADIUS;

    const angle = Math.random() * Math.PI * 2;
    let x = viewCX + Math.cos(angle) * spawnR;
    let y = viewCY + Math.sin(angle) * spawnR;

    x = MathUtils.clamp(x, 0, GameConfig.WORLD_WIDTH);
    y = MathUtils.clamp(y, 0, GameConfig.WORLD_HEIGHT);

    // 60% GrumblePuff, 40% RushBat
    const creature = Math.random() < 0.6
      ? new GrumblePuff(x, y)
      : new RushBat(x, y);

    creatures.push(creature);
  },

  reset() { this.init(); },

};
