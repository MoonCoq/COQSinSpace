// =============================================
// UpgradeSystem.js — Manages Case's upgrades.
//
// Upgrade DEFINITIONS live in GameConfig.UPGRADES
// (pure data, no functions). This system holds
// the application logic and per-run level tracking.
//
// Upgrade types:
//   (default)         — permanent stat change on player / beam
//   'learn_ability'   — teaches Case a new ability (shown only when not learned)
//   'upgrade_ability' — improves one stat on a specific ability (shown only when learned)
// =============================================

const UpgradeSystem = {

  levels: {},   // { upgradeId: levelsTaken }

  init() {
    this.levels = {};
  },

  // ── Selection ────────────────────────────────────────────────────────────────

  pickUpgrades(count, game) {
    const available = GameConfig.UPGRADES.filter(def => this._canOffer(def, game));

    const pool = [...available];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    return pool.slice(0, Math.min(count, pool.length));
  },

  _canOffer(def, game) {
    const taken = this.levels[def.id] || 0;
    if (def.maxLevel !== null && taken >= def.maxLevel) return false;

    if (def.type === 'learn_ability') {
      // Only offer if the ability isn't already learned
      return !AbilitySystem.hasAbility(def.abilityId);
    }

    if (def.type === 'upgrade_ability') {
      // Only offer if the ability has been learned
      return AbilitySystem.hasAbility(def.abilityId);
    }

    // Standard upgrade special cases
    if (def.id === 'take_a_breather' && game.player.hp >= game.player.maxHp) return false;

    return true;
  },

  // ── Application ──────────────────────────────────────────────────────────────

  apply(upgradeId, game) {
    const def = GameConfig.UPGRADES.find(u => u.id === upgradeId);
    if (!def) return;

    if (!def.isInstant) {
      this.levels[upgradeId] = (this.levels[upgradeId] || 0) + 1;
    }

    this._applyEffect(def, game);
  },

  _applyEffect(def, game) {
    const p = game.player;

    if (def.type === 'learn_ability') {
      AbilitySystem.learnAbility(def.abilityId);
      return;
    }

    if (def.type === 'upgrade_ability') {
      AbilitySystem.upgradeAbility(def.abilityId, def.stat, def.valuePerLevel);
      return;
    }

    // Standard upgrades
    switch (def.id) {
      case 'stronger_listening': {
        const beam = AbilitySystem.getAbilityById('listening_beam');
        if (beam) beam.kindnessPower += def.valuePerLevel;
        break;
      }
      case 'quicker_helping': {
        const beam = AbilitySystem.getAbilityById('listening_beam');
        if (beam) beam.cooldown = Math.max(0.1, beam.cooldown - def.valuePerLevel);
        break;
      }
      case 'faster_encouragement': {
        const beam = AbilitySystem.getAbilityById('listening_beam');
        if (beam) beam.projectileSpeed += def.valuePerLevel;
        break;
      }
      case 'swift_paws':
        p.speed += def.valuePerLevel;
        break;
      case 'braver_heart':
        p.maxHp += def.valuePerLevel;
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

  getEffectText(def, game) {
    if (def.type === 'learn_ability') return 'Learn a brand-new ability!';

    if (def.type === 'upgrade_ability') {
      const ability = AbilitySystem.getAbilityById(def.abilityId);
      if (!ability) return `+${def.valuePerLevel}`;

      if (def.stat === 'kindnessPower') {
        return `${ability.kindnessPower} → ${ability.kindnessPower + def.valuePerLevel} Kindness Power`;
      }
      if (def.stat === 'cooldown') {
        const next = Math.max(0.2, ability.cooldown + def.valuePerLevel);
        return `${ability.cooldown.toFixed(1)}s → ${next.toFixed(1)}s cooldown`;
      }
      if (def.stat === 'aoeRadius' || def.stat === 'maxRange') {
        const cur = ability.aoeRadius || ability.maxRange || 0;
        return `${Math.round(cur)} → ${Math.round(cur + def.valuePerLevel)} px range`;
      }
      if (def.stat === 'bubbleCount') {
        return `${ability.bubbleCount} → ${ability.bubbleCount + def.valuePerLevel} orbs`;
      }
      if (def.stat === 'starCount') {
        return `${ability.starCount} → ${ability.starCount + def.valuePerLevel} stars`;
      }
      return `+${def.valuePerLevel}`;
    }

    if (def.isInstant) return `Restore ${def.healAmount} Courage`;

    switch (def.id) {
      case 'stronger_listening': {
        const beam = AbilitySystem.getAbilityById('listening_beam');
        if (!beam) return `+${def.valuePerLevel}`;
        return `${beam.kindnessPower} → ${beam.kindnessPower + def.valuePerLevel} Kindness Power`;
      }
      case 'quicker_helping': {
        const beam = AbilitySystem.getAbilityById('listening_beam');
        if (!beam) return `+${def.valuePerLevel}`;
        const next = Math.max(0.1, beam.cooldown - def.valuePerLevel);
        return `${beam.cooldown.toFixed(2)}s → ${next.toFixed(2)}s cooldown`;
      }
      case 'faster_encouragement': {
        const beam = AbilitySystem.getAbilityById('listening_beam');
        if (!beam) return `+${def.valuePerLevel}`;
        return `${beam.projectileSpeed} → ${beam.projectileSpeed + def.valuePerLevel} px/s`;
      }
      case 'swift_paws':
        return `${game.player.speed} → ${game.player.speed + def.valuePerLevel} px/s`;
      case 'braver_heart':
        return `${game.player.maxHp} → ${game.player.maxHp + def.valuePerLevel} max Courage`;
      case 'bigger_kindness_radius':
        return `${game.player.magnetRadius} → ${game.player.magnetRadius + def.valuePerLevel} px range`;
      default:
        return `+${def.valuePerLevel}`;
    }
  },

  reset() {
    this.init();
  },

};
