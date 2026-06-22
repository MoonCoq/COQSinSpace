// =============================================
// Spawner.js — Manages wave escalation and
// chaos creature spawning.
// Not active in the prototype — structure only.
// =============================================

const Spawner = {

  // Elapsed game time in seconds
  elapsedTime: 0,

  // Spawn timer — counts down to next spawn
  spawnTimer: 0,

  // How long between spawns (decreases over time)
  spawnInterval: 2.5,
  minSpawnInterval: 0.4,

  // List of active creatures (filled during gameplay)
  creatures: [],

  update(dt) {
    this.elapsedTime += dt;
    this._updateSpawnInterval();

    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = this.spawnInterval;
      // Spawn logic added in the next build step
    }

    // Update all active creatures
    // (placeholder — no targets yet)
    this.creatures = this.creatures.filter(c => c.active);
  },

  _updateSpawnInterval() {
    // Decrease interval every 30s but never below minimum
    const reduction = Math.floor(this.elapsedTime / 30) * 0.05;
    this.spawnInterval = Math.max(
      this.minSpawnInterval,
      2.5 - reduction
    );
  },

  reset() {
    this.elapsedTime   = 0;
    this.spawnTimer    = 0;
    this.spawnInterval = 2.5;
    this.creatures     = [];
  },

};
