// =============================================
// CalmCircle.js — Emits an instant calming
// pulse that affects all creatures within a
// large radius of Case.
//
// Unlike projectile-based abilities, CalmCircle
// handles its own collision in fire() and returns
// calmedCreatures directly so Game.js can award
// XP and spawn Kindness Sparks.
// =============================================

class CalmCircle extends KindnessAbility {
  constructor() {
    const cfg = GameConfig.ABILITIES.CALM_CIRCLE;
    super({
      abilityId:     'calm_circle',
      name:          'Calm Circle',
      cooldown:      cfg.COOLDOWN,
      kindnessPower: cfg.KINDNESS_POWER,
    });
    this.aoeRadius = cfg.RADIUS;
  }

  fire(casePlayer, creatures) {
    const cfg             = GameConfig.ABILITIES.CALM_CIRCLE;
    const calmedCreatures = [];
    const hitEvents       = [];

    for (const c of creatures) {
      if (!c.active) continue;
      const dist = MathUtils.distance(casePlayer.x, casePlayer.y, c.x, c.y);
      if (dist <= this.aoeRadius) {
        const wasCalmed = c.takeDamage(this.kindnessPower);
        // Gentle knockback away from Case centre
        c.applyKnockback(casePlayer.x, casePlayer.y);
        hitEvents.push({ creature: c, kindnessPower: this.kindnessPower });
        if (wasCalmed) calmedCreatures.push(c);
      }
    }

    // Expanding ring visual
    const pulse = new CalmPulse(casePlayer.x, casePlayer.y, this.aoeRadius, cfg.PULSE_DURATION);

    return { projectiles: [], effects: [pulse], calmedCreatures, hitEvents };
  }
}
