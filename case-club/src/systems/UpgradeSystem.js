// =============================================
// UpgradeSystem.js — Manages Case's upgrades.
//
// Upgrade DEFINITIONS live in GameConfig.UPGRADES
// (pure data, no functions). This system holds
// the application logic and per-run level tracking.
//
// To add a future upgrade:
//   1. Add an entry to GameConfig.UPGRADES
//   2. Add a case to _applyEffect() below
// =============================================

const UpgradeSystem = {

  // How many times each upgrade has been taken this run
  // { 'stronger_listening': 2, 'swift_paws': 1, ... }
  levels: {},

  init() {
    this.levels = {};
  },

  // ── Selection ────────────────────────────────────────────────────────────────

  // Returns up to `count` upgrade definitions, randomly chosen from
  // those that are currently available. Never duplicates within one pick.
  pickUpgrades(count, game) {
    const available = GameConfig.UPGRADES.filter(def => this._canOffer(def, game));

    // Fisher-Yates shuffle so every valid combination is equally likely
    const pool = [...available];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    return pool.slice(0, Math.min(count, pool.length));
  },

  _canOffer(def, game) {
    const taken = this.levels[def.id] || 0;

    // Exclude upgrades that have reached their level cap
    if (def.maxLevel !== null && taken >= def.maxLevel) return false;

    // Special case: Take A Breather is pointless at full HP
    if (def.id === 'take_a_breather' && game.player.hp >= game.player.maxHp) return false;

    return true;
  },

  // ── Application ──────────────────────────────────────────────────────────────

  // Apply the chosen upgrade and increment its level counter
  apply(upgradeId, game) {
    const def = GameConfig.UPGRADES.find(u => u.id === upgradeId);
    if (!def) return;

    if (!def.isInstant) {
      this.levels[upgradeId] = (this.levels[upgradeId] || 0) + 1;
    }

    this._applyEffect(def, game);
  },

  _applyEffect(def, game) {
    const p    = game.player;
    const beam = AbilitySystem.abilities[0];   // Listening Beam is always index 0

    switch (def.id) {
      case 'stronger_listening':
        beam.kindnessPower += def.valuePerLevel;
        break;

      case 'quicker_helping':
        beam.cooldown = Math.max(0.1, beam.cooldown - def.valuePerLevel);
        break;

      case 'faster_encouragement':
        beam.projectileSpeed += def.valuePerLevel;
        break;

      case 'swift_paws':
        p.speed += def.valuePerLevel;
        break;

      case 'braver_heart':
        p.maxHp += def.valuePerLevel;
        // Also heal by the same amount — gaining Courage feels more rewarding
        p.recover(def.valuePerLevel);
        break;

      case 'take_a_breather':
        p.recover(def.healAmount);
        break;

      case 'bigger_kindness_radius':
        p.magnetRadius += def.valuePerLevel;
        break;
    }
  },

  // ── Display helpers ───────────────────────────────────────────────────────────

  getCurrentLevel(upgradeId) {
    return this.levels[upgradeId] || 0;
  },

  // Returns a short string describing what this pick will do
  getEffectText(def, game) {
    if (def.isInstant) {
      return `Restore ${def.healAmount} Courage`;
    }

    // For upgrades where showing absolute current values is more useful,
    // we calculate directly from the live ability/player stat
    switch (def.id) {
      case 'stronger_listening': {
        const beam = AbilitySystem.abilities[0];
        return `${beam.kindnessPower} → ${beam.kindnessPower + def.valuePerLevel} Kindness Power`;
      }
      case 'quicker_helping': {
        const beam  = AbilitySystem.abilities[0];
        const newCD = Math.max(0.1, beam.cooldown - def.valuePerLevel);
        return `${beam.cooldown.toFixed(2)}s → ${newCD.toFixed(2)}s cooldown`;
      }
      case 'faster_encouragement': {
        const beam = AbilitySystem.abilities[0];
        return `${beam.projectileSpeed} → ${beam.projectileSpeed + def.valuePerLevel} px/s`;
      }
      case 'swift_paws': {
        return `${game.player.speed} → ${game.player.speed + def.valuePerLevel} px/s`;
      }
      case 'braver_heart': {
        return `${game.player.maxHp} → ${game.player.maxHp + def.valuePerLevel} max Courage`;
      }
      case 'bigger_kindness_radius': {
        return `${game.player.magnetRadius} → ${game.player.magnetRadius + def.valuePerLevel} px range`;
      }
      default:
        return `+${def.valuePerLevel}`;
    }
  },

  reset() {
    this.init();
  },

};
