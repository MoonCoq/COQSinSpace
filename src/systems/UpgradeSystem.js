// =============================================
// UpgradeSystem.js — Manages all level-up
// choices and applies selected upgrades.
//
// Upgrade types dispatched here:
//   learn_ability   → AbilitySystem.learnAbility()
//   upgrade_ability → AbilitySystem.upgradeAbility()
//   upgrade_player  → direct player stat mutation
//   badge           → BadgeSystem.levelUp()
// =============================================

const UpgradeSystem = {

  _levels: {},

  init() { this._levels = {}; },

  getCurrentLevel(upgradeId) {
    return this._levels[upgradeId] || 0;
  },

  // Returns up to `count` upgrade defs that are currently offerable.
  pickUpgrades(count, game) {
    const all = UpgradeConfig.getAll();
    const available = all.filter(def => this._canOffer(def, game));

    // Shuffle and return up to `count`
    MathUtils.shuffle(available);
    return available.slice(0, count);
  },

  _canOffer(def, game) {
    // Badges: not yet at maxLevel
    if (def.category === 'badge') {
      return BadgeSystem.getLevel(def.id) < def.maxLevel;
    }

    // Learn ability: not yet learned
    if (def.type === 'learn_ability') {
      return !AbilitySystem.hasAbility(def.abilityId);
    }

    // Upgrade ability: ability must be learned, and upgrade not maxed
    if (def.type === 'upgrade_ability') {
      if (!AbilitySystem.hasAbility(def.abilityId)) return false;
      return this.getCurrentLevel(def.id) < (def.maxLevel || 5);
    }

    // Player upgrade: not maxed
    if (def.type === 'upgrade_player') {
      return this.getCurrentLevel(def.id) < (def.maxLevel || 5);
    }

    return false;
  },

  apply(upgradeId, game) {
    const def = UpgradeConfig.findById(upgradeId);
    if (!def) return;

    if (def.category === 'badge') {
      BadgeSystem.levelUp(upgradeId, game);
      this._levels[upgradeId] = BadgeSystem.getLevel(upgradeId);
      return;
    }

    this._levels[upgradeId] = (this._levels[upgradeId] || 0) + 1;

    if (def.type === 'learn_ability') {
      AbilitySystem.learnAbility(def.abilityId);
      return;
    }

    if (def.type === 'upgrade_ability') {
      AbilitySystem.upgradeAbility(def.abilityId, def.stat, def.valuePerLevel);
      return;
    }

    if (def.type === 'upgrade_player') {
      if (def.stat === 'maxHp') {
        game.player.maxHp += def.valuePerLevel;
        game.player.recover(def.valuePerLevel);
      } else {
        game.player[def.stat] = (game.player[def.stat] || 0) + def.valuePerLevel;
      }
    }
  },

  getEffectText(def, game) {
    if (!def) return '';

    if (def.category === 'badge') {
      const lv = BadgeSystem.getLevel(def.id);
      return lv > 0 ? `Level ${lv} → ${lv + 1}` : 'New Badge!';
    }

    if (def.type === 'learn_ability') return 'New Ability!';

    const lv = this.getCurrentLevel(def.id);
    return lv > 0 ? `Level ${lv} → ${lv + 1}` : 'Level 1';
  },

  reset() { this.init(); },

};
