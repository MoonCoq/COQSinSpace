// =============================================
// UpgradeSystem.js — Manages all level-up
// choices: Kindness Ability upgrades, player
// stat upgrades, and Case Club Badges.
//
// Upgrade sources (all defined in config files):
//   GameConfig.UPGRADES  — ability + player upgrades
//   BadgeConfig.BADGES   — Club Badges
//
// Upgrade types (set via the `type` field):
//   (none/default)    — modifies a player stat or the Listening Beam
//   'learn_ability'   — teaches Case a new Kindness Ability
//   'upgrade_ability' — upgrades one stat on a specific ability
//   'badge'           — Badge level-up (handled by BadgeSystem)
// =============================================

const UpgradeSystem = {

  // How many times each non-badge upgrade has been taken this run.
  levels: {},

  init() {
    this.levels = {};
  },

  // ── Selection ────────────────────────────────────────────────────────────────

  pickUpgrades(count, game) {
    const pool = UpgradeConfig.getAll().filter(def => this._canOffer(def, game));

    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    const picks = pool.slice(0, Math.min(count, pool.length));

    // If we got fewer than `count` picks, fill the rest with fallback choices
    if (picks.length < count) {
      const fallbacks = this._fallbackUpgrades(game, picks);
      for (const f of fallbacks) {
        if (picks.length >= count) break;
        picks.push(f);
      }
    }

    return picks;
  },

  _canOffer(def, game) {
    // Badges
    if (def.category === 'badge') {
      return BadgeSystem.getLevel(def.id) < def.maxLevel;
    }

    const taken = this.levels[def.id] || 0;

    // Ability-learn upgrades: only when not yet learned
    if (def.type === 'learn_ability') {
      return def.maxLevel === null || taken < def.maxLevel;
    }

    // Ability-upgrade upgrades: only when that ability is learned
    if (def.type === 'upgrade_ability') {
      if (!AbilitySystem.hasAbility(def.abilityId)) return false;
      return def.maxLevel === null || taken < def.maxLevel;
    }

    // Standard upgrades
    if (def.maxLevel !== null && taken >= def.maxLevel) return false;
    if (def.id === 'take_a_breather' && game.player.hp >= game.player.maxHp) return false;
    return true;
  },

  // Fallback picks used when the main pool runs low.
  // Deduplicated against existing picks.
  _fallbackUpgrades(game, existing) {
    const existingIds = new Set(existing.map(u => u.id));
    const fallbacks   = [];

    const breather = GameConfig.UPGRADES.find(u => u.id === 'take_a_breather');
    if (breather && !existingIds.has('take_a_breather') && game.player.hp < game.player.maxHp) {
      fallbacks.push(breather);
    }

    return fallbacks;
  },

  // ── Application ──────────────────────────────────────────────────────────────

  apply(upgradeId, game) {
    // Badge?
    const badgeDef = BadgeConfig.BADGES.find(b => b.id === upgradeId);
    if (badgeDef) {
      BadgeSystem.levelUp(upgradeId, game);
      return;
    }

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
      case 'swift_paws':             p.speed += def.valuePerLevel; break;
      case 'braver_heart':           p.maxHp += def.valuePerLevel; p.recover(def.valuePerLevel); break;
      case 'take_a_breather':        p.recover(def.healAmount); break;
      case 'bigger_kindness_radius': p.magnetRadius += def.valuePerLevel; break;
    }
  },

  // ── Display helpers ───────────────────────────────────────────────────────────

  getCurrentLevel(id) {
    if (BadgeConfig.BADGES.some(b => b.id === id)) return BadgeSystem.getLevel(id);
    return this.levels[id] || 0;
  },

  getEffectText(def, game) {
    // Badge effect text
    if (def.category === 'badge') {
      const level = BadgeSystem.getLevel(def.id);
      const v     = def.effectValuePerLevel;
      switch (def.effectType) {
        case 'all_cooldown_reduction': return `All abilities −${v}s cooldown`;
        case 'all_kindness_power':     return `All abilities +${v} Kindness Power`;
        case 'movement_speed':         return `+${v} movement speed`;
        case 'magnet_radius':          return `+${v}px Spark attract range`;
        case 'max_courage':            return `+${v} max Courage Points`;
        case 'reward_box_luck':        return `+${Math.round(v * 100)}% Reward Box luck`;
        default: return `+${v}`;
      }
    }

    if (def.type === 'learn_ability') return 'Learn a brand-new kindness ability!';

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
        return `${Math.round(cur)} → ${Math.round(cur + def.valuePerLevel)}px range`;
      }
      if (def.stat === 'bubbleCount') return `${ability.bubbleCount} → ${ability.bubbleCount + def.valuePerLevel} orbs`;
      if (def.stat === 'starCount')   return `${ability.starCount} → ${ability.starCount + def.valuePerLevel} stars`;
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
        return `${game.player.magnetRadius} → ${game.player.magnetRadius + def.valuePerLevel}px range`;
      default:
        return `+${def.valuePerLevel}`;
    }
  },

  reset() {
    this.init();
  },

};
