// =============================================
// ListeningBeam.js — Case's starter ability.
// Automatically fires a kindness projectile
// at the nearest chaos creature on cooldown.
// If no creatures are present, waits silently.
// =============================================

class ListeningBeam extends KindnessAbility {
  constructor() {
    const cfg = GameConfig.ABILITIES.LISTENING_BEAM;
    super({
      name:          'Listening Beam',
      cooldown:      cfg.COOLDOWN,
      kindnessPower: cfg.KINDNESS_POWER,
    });
  }

  // Returns the nearest active chaos creature to the given position,
  // or null if no creatures exist. Uses squared distance to avoid sqrt.
  findNearestTarget(fromX, fromY, creatures) {
    let nearest       = null;
    let nearestDistSq = Infinity;

    for (const creature of creatures) {
      if (!creature.active) continue;
      const d = MathUtils.distanceSq(fromX, fromY, creature.x, creature.y);
      if (d < nearestDistSq) {
        nearestDistSq = d;
        nearest = creature;
      }
    }

    return nearest;
  }
}
