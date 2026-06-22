// =============================================
// KindnessAbility.js — Base class for all of
// Case's kindness abilities.
//
// Each ability owns its cooldown timer and level.
// Subclasses implement fire() to return the
// projectiles and effects produced each time the
// cooldown expires.
// =============================================

class KindnessAbility {
  constructor(config) {
    this.abilityId     = config.abilityId     || 'unknown';
    this.name          = config.name          || 'Kindness Wave';
    this.cooldown      = config.cooldown      || 2.0;
    this.kindnessPower = config.kindnessPower || 20;
    this.level         = 1;
    this.timer         = 0;
  }

  // Called every frame. Returns true when the cooldown fires.
  // AbilitySystem calls fire() when this returns true.
  tick(dt) {
    this.timer += dt;
    if (this.timer >= this.cooldown) {
      this.timer = 0;
      return true;
    }
    return false;
  }

  // Override in each subclass. Called by AbilitySystem when tick() returns true.
  // Must return { projectiles: [], effects: [], calmedCreatures: [] }
  fire(casePlayer, creatures) {
    return { projectiles: [], effects: [], calmedCreatures: [] };
  }

  // Charge progress 0..1 (used by UISystem to draw each ability's charge bar)
  get chargePercent() {
    return Math.min(this.timer / this.cooldown, 1);
  }
}
