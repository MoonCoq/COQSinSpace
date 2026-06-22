// =============================================
// AbilitySystem.js — Owns and drives all of
// Case's kindness abilities.
//
// Each frame it ticks every learned ability and
// calls fire() when the cooldown expires.
// Returns combined results to Game.js.
//
// AbilitySystem.update() returns:
//   { projectiles, effects, calmedCreatures, hitEvents }
// =============================================

const AbilitySystem = {

  // All currently-learned abilities in display order.
  // Case always starts with Listening Beam (index 0).
  abilities: [],

  init() {
    this.abilities = [ new ListeningBeam() ];
  },

  // Called every frame. Returns all new projectiles and effects produced
  // by any ability that fired this frame.
  update(dt, casePlayer, creatures) {
    const projectiles     = [];
    const effects         = [];
    const calmedCreatures = [];
    const hitEvents       = [];

    for (const ability of this.abilities) {
      if (!ability.tick(dt)) continue;

      const result = ability.fire(casePlayer, creatures);
      for (const p  of result.projectiles)     projectiles.push(p);
      for (const e  of result.effects)         effects.push(e);
      for (const c  of result.calmedCreatures) calmedCreatures.push(c);
      if (result.hitEvents) {
        for (const h of result.hitEvents) hitEvents.push(h);
      }
    }

    return { projectiles, effects, calmedCreatures, hitEvents };
  },

  // ── Ability management ───────────────────────────────────────────────────────

  hasAbility(abilityId) {
    return this.abilities.some(a => a.abilityId === abilityId);
  },

  getAbilityById(abilityId) {
    return this.abilities.find(a => a.abilityId === abilityId) || null;
  },

  learnAbility(abilityId) {
    if (this.hasAbility(abilityId)) return;

    const map = {
      fairness_boomerang: () => new FairnessBoomerang(),
      kindness_bubbles:   () => new KindnessBubbles(),
      calm_circle:        () => new CalmCircle(),
      teamwork_stars:     () => new TeamworkStars(),
    };

    const factory = map[abilityId];
    if (factory) {
      const ability = factory();
      // Apply any badge bonuses already earned (Listening Badge, Fairness Badge)
      BadgeSystem.applyToNewAbility(ability);
      this.abilities.push(ability);
    }
  },

  // Apply a stat change to a specific ability (used by upgrade_ability upgrades).
  // stat is the property name; valuePerLevel is added directly (can be negative).
  upgradeAbility(abilityId, stat, valuePerLevel) {
    const ability = this.getAbilityById(abilityId);
    if (!ability) return;

    if (stat === 'cooldown') {
      // Negative value reduces cooldown; hard floor at 0.2s
      ability.cooldown = Math.max(0.2, ability.cooldown + valuePerLevel);
    } else {
      // All other stats increase directly
      ability[stat] = (ability[stat] || 0) + valuePerLevel;
    }
  },

  reset() {
    this.init();
  },

};
