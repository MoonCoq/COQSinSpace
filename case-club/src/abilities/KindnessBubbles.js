// =============================================
// KindnessBubbles.js — Fires a burst of slow
// kindness orbs in a ring pattern around Case.
//
// Each burst sends COUNT orbs at evenly-spaced
// angles, with a small random spread so they
// don't look mechanical. Orbs travel slowly
// outward and hit creatures they pass through.
// =============================================

class KindnessBubbles extends KindnessAbility {
  constructor() {
    const cfg = GameConfig.ABILITIES.KINDNESS_BUBBLES;
    super({
      abilityId:     'kindness_bubbles',
      name:          'Kindness Bubbles',
      cooldown:      cfg.COOLDOWN,
      kindnessPower: cfg.KINDNESS_POWER,
    });
    this.bubbleCount = cfg.COUNT;
    this.bubbleSpeed = cfg.SPEED;
  }

  fire(casePlayer, creatures) {
    const cfg        = GameConfig.ABILITIES.KINDNESS_BUBBLES;
    const projectiles = [];
    const count      = this.bubbleCount;
    const angleStep  = (Math.PI * 2) / count;

    // Offset the whole ring by a random angle so it's never the same pattern twice
    const baseAngle = Math.random() * Math.PI * 2;

    for (let i = 0; i < count; i++) {
      const angle = baseAngle + i * angleStep + MathUtils.randFloat(-0.15, 0.15);
      const toX   = casePlayer.x + Math.cos(angle) * 200;
      const toY   = casePlayer.y + Math.sin(angle) * 200;

      projectiles.push(new KindnessProjectile(
        casePlayer.x, casePlayer.y,
        toX, toY,
        {
          kindnessPower: this.kindnessPower,
          speed:         this.bubbleSpeed,
          radius:        cfg.RADIUS,
          maxAge:        cfg.MAX_AGE,
          type:          'kindness_bubble',
        }
      ));
    }

    return { projectiles, effects: [], calmedCreatures: [] };
  }
}
