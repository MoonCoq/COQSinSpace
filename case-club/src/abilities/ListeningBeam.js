// =============================================
// ListeningBeam.js — Case's starter ability.
// Automatically fires a kindness projectile
// at the nearest chaos creature every 0.6s.
// If no creatures are present, waits silently.
// =============================================

class ListeningBeam extends KindnessAbility {
  constructor() {
    super({
      name:     'Listening Beam',
      cooldown: 0.6,
      damage:   20,
    });
  }

  // Finds the nearest active chaos creature to the player.
  // Returns the creature object, or null if none exist.
  findNearestTarget(playerX, playerY, creatures) {
    let nearest     = null;
    let nearestDistSq = Infinity;

    for (const creature of creatures) {
      if (!creature.active) continue;
      const d = MathUtils.distanceSq(playerX, playerY, creature.x, creature.y);
      if (d < nearestDistSq) {
        nearestDistSq = d;
        nearest = creature;
      }
    }

    return nearest;
  }
}
