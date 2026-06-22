class TeamworkStars extends KindnessAbility {
  constructor() {
    const cfg = GameConfig.ABILITIES.TEAMWORK_STARS;
    super({ abilityId:'teamwork_stars', name:'Teamwork Stars', cooldown:cfg.COOLDOWN, kindnessPower:cfg.KINDNESS_POWER });
    this.starCount = cfg.STAR_COUNT;
    this._cfg = cfg;
  }
  fire(casePlayer, creatures) {
    const active = creatures.filter(c => c.active);
    MathUtils.shuffle(active);
    const targets = active.slice(0, this.starCount);
    if (targets.length === 0) return { projectiles:[], effects:[], calmedCreatures:[] };
    const cfg = this._cfg;
    const projectiles = targets.map(t => new KindnessProjectile(casePlayer.x, casePlayer.y, t.x, t.y, {
      kindnessPower:this.kindnessPower, speed:cfg.PROJECTILE_SPEED,
      radius:cfg.PROJECTILE_RADIUS, maxAge:cfg.PROJECTILE_MAX_AGE, type:'teamwork_star',
    }));
    return { projectiles, effects:[], calmedCreatures:[] };
  }
}
