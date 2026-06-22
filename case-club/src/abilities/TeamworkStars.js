// =============================================
// TeamworkStars.js — Fires kindness stars at
// multiple random creatures simultaneously.
//
// Unlike Listening Beam (which always targets
// the nearest creature), Teamwork Stars spreads
// help across COUNT different targets each burst,
// helping the whole crowd, not just the closest.
// =============================================

class TeamworkStars extends KindnessAbility {
  constructor() {
    const cfg = GameConfig.ABILITIES.TEAMWORK_STARS;
    super({
      abilityId:     'teamwork_stars',
      name:          'Teamwork Stars',
      cooldown:      cfg.COOLDOWN,
      kindnessPower: cfg.KINDNESS_POWER,
    });
    this.starCount = cfg.COUNT;
    this.starSpeed = cfg.SPEED;
  }

  fire(casePlayer, creatures) {
    const cfg         = GameConfig.ABILITIES.TEAMWORK_STARS;
    const active      = creatures.filter(c => c.active);
    if (active.length === 0) return { projectiles: [], effects: [], calmedCreatures: [] };

    // Shuffle and pick up to starCount unique targets
    const shuffled = [...active];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const targets     = shuffled.slice(0, Math.min(this.starCount, shuffled.length));
    const projectiles = [];

    for (const target of targets) {
      projectiles.push(new KindnessProjectile(
        casePlayer.x, casePlayer.y,
        target.x, target.y,
        {
          kindnessPower: this.kindnessPower,
          speed:         this.starSpeed,
          radius:        cfg.RADIUS,
          maxAge:        cfg.MAX_AGE,
          type:          'teamwork_star',
        }
      ));
    }

    return { projectiles, effects: [], calmedCreatures: [] };
  }
}
