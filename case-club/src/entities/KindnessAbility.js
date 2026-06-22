// =============================================
// KindnessAbility.js — Base class for all
// kindness abilities. Auto-fires on cooldown.
// Not yet active in the prototype — placeholder only.
// =============================================

class KindnessAbility {
  constructor(config) {
    this.name        = config.name     || 'Kindness Wave';
    this.cooldown    = config.cooldown || 2.0;   // Seconds between fires
    this.damage      = config.damage   || 20;
    this.radius      = config.radius   || 150;
    this.timer       = 0;   // Counts up; fires when timer >= cooldown
    this.active      = false;

    // Visual effect state (managed by AbilitySystem)
    this.effects = [];
  }

  // Called every frame. Returns true when ability fires.
  update(dt) {
    this.timer += dt;
    if (this.timer >= this.cooldown) {
      this.timer = 0;
      return true; // Signal: fire this ability
    }
    return false;
  }

  // Cooldown progress as 0..1
  get chargePercent() {
    return Math.min(this.timer / this.cooldown, 1);
  }
}
