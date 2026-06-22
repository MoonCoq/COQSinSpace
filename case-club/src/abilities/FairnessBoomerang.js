// =============================================
// FairnessBoomerang.js — Throws a boomerang
// that travels outward then returns to Case,
// piercing creatures on both legs of the trip.
//
// Aimed toward the nearest creature at fire time.
// If no creatures exist, throws straight right.
// =============================================

class FairnessBoomerang extends KindnessAbility {
  constructor() {
    const cfg = GameConfig.ABILITIES.FAIRNESS_BOOMERANG;
    super({
      abilityId:     'fairness_boomerang',
      name:          'Fairness Boomerang',
      cooldown:      cfg.COOLDOWN,
      kindnessPower: cfg.KINDNESS_POWER,
    });
    this.throwSpeed  = cfg.SPEED;
    this.returnSpeed = cfg.RETURN_SPEED;
    this.maxRange    = cfg.MAX_RANGE;
  }

  fire(casePlayer, creatures) {
    const cfg = GameConfig.ABILITIES.FAIRNESS_BOOMERANG;

    // Aim toward nearest creature; fall back to rightward if none
    let dirX = 1, dirY = 0;
    let nearestDistSq = Infinity;
    for (const c of creatures) {
      if (!c.active) continue;
      const d = MathUtils.distanceSq(casePlayer.x, casePlayer.y, c.x, c.y);
      if (d < nearestDistSq) {
        nearestDistSq = d;
        dirX = c.x - casePlayer.x;
        dirY = c.y - casePlayer.y;
      }
    }

    const boomerang = new KindnessBoomerang(
      casePlayer.x, casePlayer.y,
      dirX, dirY,
      {
        kindnessPower: this.kindnessPower,
        speed:         this.throwSpeed,
        returnSpeed:   this.returnSpeed,
        maxRange:      this.maxRange,
        maxAge:        cfg.MAX_AGE,
        radius:        cfg.RADIUS,
      },
      casePlayer
    );

    return { projectiles: [boomerang], effects: [], calmedCreatures: [] };
  }
}
