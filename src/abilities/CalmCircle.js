class CalmCircle extends KindnessAbility {
  constructor() {
    const cfg = GameConfig.ABILITIES.CALM_CIRCLE;
    super({ abilityId:'calm_circle', name:'Calm Circle', cooldown:cfg.COOLDOWN, kindnessPower:cfg.KINDNESS_POWER });
    this.aoeRadius = cfg.AOE_RADIUS;
    this._cfg = cfg;
  }
  fire(casePlayer, creatures) {
    const calmedCreatures = [], hitEvents = [];
    const radiusSq = this.aoeRadius * this.aoeRadius;
    for (const c of creatures) {
      if (!c.active) continue;
      const d = MathUtils.distanceSq(casePlayer.x, casePlayer.y, c.x, c.y);
      if (d <= radiusSq) {
        c.applyKnockback(casePlayer.x, casePlayer.y, this._cfg.KNOCKBACK);
        hitEvents.push({ creature:c, kindnessPower:this.kindnessPower });
        const calmed = c.takeDamage(this.kindnessPower);
        if (calmed) calmedCreatures.push(c);
      }
    }
    const pulse = new CalmPulse(casePlayer.x, casePlayer.y, this.aoeRadius);
    return { projectiles:[], effects:[pulse], calmedCreatures, hitEvents };
  }
}
