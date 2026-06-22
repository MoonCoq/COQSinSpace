// =============================================
// KindnessAbility.js — Base class for all of
// Case's kindness abilities.
//
// Each ability tracks its own cooldown timer
// and signals to AbilitySystem when it is
// ready to fire. Subclasses add targeting logic.
// =============================================

class KindnessAbility {
  constructor(config) {
    this.name          = config.name          || 'Kindness Wave';
    this.cooldown      = config.cooldown      || 2.0;   // Seconds between fires
    // kindnessPower is the amount of kindness delivered per hit
    this.kindnessPower = config.kindnessPower || 20;

    // timer counts up each frame; ability fires when timer >= cooldown
    this.timer = 0;
  }

  // Called every frame. Returns true when the ability is ready to fire.
  update(dt) {
    this.timer += dt;
    if (this.timer >= this.cooldown) {
      this.timer = 0;
      return true;
    }
    return false;
  }

  // Charge progress as 0..1 (used by UISystem to draw the charge bar)
  get chargePercent() {
    return Math.min(this.timer / this.cooldown, 1);
  }
}
