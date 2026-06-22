// =============================================
// Spawner.js — Manages chaos creature spawning
// and wave escalation over time.
//
// Creatures spawn at the edges of the visible
// screen so they're always just out of sight
// when they appear. The spawn interval slowly
// decreases, and later creature types are
// gradually introduced as time passes.
// =============================================

const Spawner = {

  elapsedTime:      0,
  spawnTimer:       0,
  spawnInterval:    2.5,    // Starting seconds between spawns
  minSpawnInterval: 0.4,    // Fastest possible spawn rate

  init() {
    this.elapsedTime   = 0;
    this.spawnTimer    = 0;
    this.spawnInterval = 2.5;
  },

  // dt      = delta time in seconds
  // camera  = Camera instance (for screen-edge spawn positions)
  // creatures = the game's creature array (we push new ones in)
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
    // Decrease interval by 0.05s every 30 seconds of play, down to minimum
    const reduction      = Math.floor(this.elapsedTime / 30) * 0.05;
    this.spawnInterval   = Math.max(this.minSpawnInterval, 2.5 - reduction);
  },

  // Pick a creature type based on elapsed time, then spawn it at a screen edge
  _createCreature(camera) {
    const { x, y } = this._pickSpawnPosition(camera);

    // Time-gated creature introduction:
    // 0–30s:  only GrumblePuffs
    // 30–60s: mostly GrumblePuffs, 20% RushBats
    // 60s+:   60% GrumblePuffs, 40% RushBats
    let useRushBat = false;
    if (this.elapsedTime > 60) {
      useRushBat = Math.random() < 0.40;
    } else if (this.elapsedTime > 30) {
      useRushBat = Math.random() < 0.20;
    }

    return useRushBat ? new RushBat(x, y) : new GrumblePuff(x, y);
  },

  // Choose a random position just off the edge of the current camera view
  _pickSpawnPosition(camera) {
    const margin = 80;   // Pixels outside the screen edge

    const left   = camera.x - margin;
    const right  = camera.x + camera.viewW + margin;
    const top    = camera.y - margin;
    const bottom = camera.y + camera.viewH + margin;

    // Pick a random side: 0=top, 1=right, 2=bottom, 3=left
    const side = MathUtils.randInt(0, 3);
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
    x = MathUtils.clamp(x, 40, GameConfig.WORLD_WIDTH  - 40);
    y = MathUtils.clamp(y, 40, GameConfig.WORLD_HEIGHT - 40);

    return { x, y };
  },

  reset() {
    this.init();
  },

};
