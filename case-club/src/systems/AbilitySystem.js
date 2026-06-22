// =============================================
// AbilitySystem.js — Manages all of Case's
// kindness abilities. Each frame it ticks every
// ability and fires when the cooldown is ready.
//
// Firing returns new Projectile objects which
// Game.js adds to its projectile array.
// =============================================

const AbilitySystem = {

  // Active ability instances
  abilities: [],

  init() {
    // Case starts with the Listening Beam
    this.abilities = [ new ListeningBeam() ];
  },

  // Called every frame.
  // Returns an array of new Projectile objects (may be empty).
  update(dt, player, creatures) {
    const newProjectiles = [];

    for (const ability of this.abilities) {
      const fired = ability.update(dt);

      if (fired) {
        const projectile = this._fire(ability, player, creatures);
        if (projectile) newProjectiles.push(projectile);
      }
    }

    return newProjectiles;
  },

  // Handle firing logic for each ability type
  _fire(ability, player, creatures) {
    if (ability instanceof ListeningBeam) {
      return this._fireListeningBeam(ability, player, creatures);
    }
    return null;
  },

  _fireListeningBeam(ability, player, creatures) {
    // Find the nearest chaos creature
    const target = ability.findNearestTarget(player.x, player.y, creatures);

    // No target? Ability waits — don't fire randomly
    if (!target) return null;

    return new Projectile(
      player.x, player.y,
      target.x, target.y,
      { damage: ability.damage, type: 'listening_beam' }
    );
  },

  // Get the primary (first) ability — used by UISystem to show charge bar
  getPrimaryAbility() {
    return this.abilities[0] || null;
  },

  reset() {
    this.init();
  },

};
