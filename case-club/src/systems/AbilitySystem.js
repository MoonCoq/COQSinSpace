// =============================================
// AbilitySystem.js — Manages all of Case's
// kindness abilities. Each frame it ticks every
// ability and creates a projectile when the
// cooldown is ready.
//
// Returns new KindnessProjectile objects so
// Game.js can add them to the projectile array.
// =============================================

const AbilitySystem = {

  abilities: [],

  init() {
    // Case starts with the Listening Beam
    this.abilities = [ new ListeningBeam() ];
  },

  // Called every frame. Returns an array of new projectiles (may be empty).
  update(dt, casePlayer, creatures) {
    const newProjectiles = [];

    for (const ability of this.abilities) {
      const fired = ability.update(dt);
      if (fired) {
        const projectile = this._fire(ability, casePlayer, creatures);
        if (projectile) newProjectiles.push(projectile);
      }
    }

    return newProjectiles;
  },

  // Dispatches to the correct firing method for each ability type
  _fire(ability, casePlayer, creatures) {
    if (ability instanceof ListeningBeam) {
      return this._fireListeningBeam(ability, casePlayer, creatures);
    }
    return null;
  },

  _fireListeningBeam(ability, casePlayer, creatures) {
    const target = ability.findNearestTarget(casePlayer.x, casePlayer.y, creatures);

    // No target — don't fire into empty air
    if (!target) return null;

    const cfg = GameConfig.ABILITIES.LISTENING_BEAM;
    return new KindnessProjectile(
      casePlayer.x, casePlayer.y,
      target.x,     target.y,
      {
        kindnessPower: ability.kindnessPower,
        speed:         ability.projectileSpeed,  // Read from ability so upgrades take effect
        radius:        cfg.PROJECTILE_RADIUS,
        maxAge:        cfg.PROJECTILE_MAX_AGE,
        type:          'listening_beam',
      }
    );
  },

  // Returns the primary (first) ability — used by UISystem for the charge bar
  getPrimaryAbility() {
    return this.abilities[0] || null;
  },

  reset() {
    this.init();
  },

};
