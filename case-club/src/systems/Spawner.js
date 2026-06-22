// =============================================
// Spawner.js — Creates chaos creatures at the
// edges of the camera view so they're just
// out of sight when they appear.
//
// Escalation: spawn interval decreases over
// time and RushBats are introduced gradually.
// All timing values come from GameConfig.SPAWNER.
// =============================================

const Spawner = {

  elapsedTime:   0,
  spawnTimer:    0,
  spawnInterval: 0,  // Set properly in init()

  init() {
    this.elapsedTime   = 0;
    this.spawnTimer    = 0;
    this.spawnInterval = GameConfig.SPAWNER.START_INTERVAL;
  },

  // dt       = delta time in seconds
  // camera   = Camera instance (for screen-edge spawn positions)
  // creatures = the game's creature array (new creatures are pushed in)
  update(dt, camera, creatures) {
    this.elapsedTime += dt;
    this._updateSpawnInterval();

    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = this.spawnInterval;
      const creature = this._createCreature(camera);
      if (creature) creatures.push(creature);
    }
  },

  _updateSpawnInterval() {
    const cfg       = GameConfig.SPAWNER;
    // Reduce interval by INTERVAL_STEP every STEP_DURATION seconds, down to minimum
    const steps     = Math.floor(this.elapsedTime / cfg.STEP_DURATION);
    this.spawnInterval = Math.max(
      cfg.MIN_INTERVAL,
      cfg.START_INTERVAL - steps * cfg.INTERVAL_STEP
    );
  },

  // Choose a creature type based on elapsed time, then spawn at a screen edge
  _createCreature(camera) {
    const { x, y } = this._pickSpawnPosition(camera);
    const cfg       = GameConfig.SPAWNER;

    // Time-gated introduction — RushBats appear gradually after the first 30 seconds
    let useRushBat = false;
    if (this.elapsedTime > cfg.RUSH_BAT_RAMP) {
      useRushBat = Math.random() < cfg.RUSH_BAT_RATE_2;
    } else if (this.elapsedTime > cfg.RUSH_BAT_INTRO) {
      useRushBat = Math.random() < cfg.RUSH_BAT_RATE_1;
    }

    return useRushBat ? new RushBat(x, y) : new GrumblePuff(x, y);
  },

  // Choose a random position just off one of the four camera edges
  _pickSpawnPosition(camera) {
    const margin = GameConfig.SPAWNER.SPAWN_MARGIN;

    const left   = camera.x - margin;
    const right  = camera.x + camera.viewW + margin;
    const top    = camera.y - margin;
    const bottom = camera.y + camera.viewH + margin;

    const side = MathUtils.randInt(0, 3);  // 0=top, 1=right, 2=bottom, 3=left
    let x, y;

    if (side === 0) {        // Top edge
      x = MathUtils.randFloat(left, right);
      y = top;
    } else if (side === 1) { // Right edge
      x = right;
      y = MathUtils.randFloat(top, bottom);
    } else if (side === 2) { // Bottom edge
      x = MathUtils.randFloat(left, right);
      y = bottom;
    } else {                 // Left edge
      x = left;
      y = MathUtils.randFloat(top, bottom);
    }

    // Keep within world bounds so creatures don't spawn off the map
    const wm = GameConfig.SPAWNER.WORLD_MARGIN;
    x = MathUtils.clamp(x, wm, GameConfig.WORLD_WIDTH  - wm);
    y = MathUtils.clamp(y, wm, GameConfig.WORLD_HEIGHT - wm);

    return { x, y };
  },

  reset() {
    this.init();
  },

};
