// =============================================
// ListeningBeam.js — Case's starter ability.
// Fires a kindness projectile at the nearest
// chaos creature whenever the cooldown expires.
// =============================================

class ListeningBeam extends KindnessAbility {
  constructor() {
    const cfg = GameConfig.ABILITIES.LISTENING_BEAM;
    super({
      abilityId:     'listening_beam',
      name:          'Listening Beam',
      cooldown:      cfg.COOLDOWN,
      kindnessPower: cfg.KINDNESS_POWER,
    });
    this.projectileSpeed = cfg.PROJECTILE_SPEED;
  }

  fire(casePlayer, creatures) {
    const target = this._findNearest(casePlayer.x, casePlayer.y, creatures);
    if (!target) return { projectiles: [], effects: [], calmedCreatures: [] };

    const cfg  = GameConfig.ABILITIES.LISTENING_BEAM;
    const proj = new KindnessProjectile(
      casePlayer.x, casePlayer.y,
      target.x,     target.y,
      {
        kindnessPower: this.kindnessPower,
        speed:         this.projectileSpeed,
        radius:        cfg.PROJECTILE_RADIUS,
        maxAge:        cfg.PROJECTILE_MAX_AGE,
        type:          'listening_beam',
      }
    );
    return { projectiles: [proj], effects: [], calmedCreatures: [] };
  }

  _findNearest(fromX, fromY, creatures) {
    let nearest = null, nearestDistSq = Infinity;
    for (const c of creatures) {
      if (!c.active) continue;
      const d = MathUtils.distanceSq(fromX, fromY, c.x, c.y);
      if (d < nearestDistSq) { nearestDistSq = d; nearest = c; }
    }
    return nearest;
  }
}
