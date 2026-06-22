// =============================================
// BadgeSystem.js — Owns all of Case's earned
// Club Badges and applies their effects.
//
// Effects are applied once per level gained,
// directly modifying the relevant live stats.
// When a new ability is learned after badges
// have already been earned, applyToNewAbility()
// backfills the badge bonuses onto that ability.
//
// rewardBoxLuck is accumulated here and will
// be read by the Reward Box system in future.
// =============================================

const BadgeSystem = {

  // How many levels the player has in each badge this run.
  // { badgeId: currentLevel }
  owned: {},

  // Accumulated luck multiplier from Lucky Clover Badge.
  // Stored here for the future Reward Box system to read.
  rewardBoxLuck: 1.0,

  init() {
    this.owned        = {};
    this.rewardBoxLuck = 1.0;
  },

  // ── Queries ─────────────────────────────────────────────────────────────────

  getLevel(badgeId)  { return this.owned[badgeId] || 0; },
  hasBadge(badgeId)  { return (this.owned[badgeId] || 0) > 0; },

  // All badges the player currently owns, sorted by acquisition order.
  getOwned() {
    return BadgeConfig.BADGES.filter(b => this.hasBadge(b.id));
  },

  // ── Acquisition ─────────────────────────────────────────────────────────────

  // Level up a badge by one, applying the effect delta to the game.
  levelUp(badgeId, game) {
    const def = BadgeConfig.BADGES.find(b => b.id === badgeId);
    if (!def) return;

    const current = this.getLevel(badgeId);
    if (current >= def.maxLevel) return;

    this.owned[badgeId] = current + 1;
    this._applyDelta(def, game);
  },

  // ── Effect application ───────────────────────────────────────────────────────

  // Apply one level's worth of a badge's effect.
  _applyDelta(def, game) {
    const v = def.effectValuePerLevel;

    switch (def.effectType) {
      case 'all_cooldown_reduction':
        for (const ability of AbilitySystem.abilities) {
          ability.cooldown = Math.max(0.15, ability.cooldown - v);
        }
        break;

      case 'all_kindness_power':
        for (const ability of AbilitySystem.abilities) {
          ability.kindnessPower += v;
        }
        break;

      case 'movement_speed':
        game.player.speed += v;
        break;

      case 'magnet_radius':
        game.player.magnetRadius += v;
        break;

      case 'max_courage':
        game.player.maxHp += v;
        game.player.recover(v);   // also grant the courage immediately
        break;

      case 'reward_box_luck':
        this.rewardBoxLuck += v;
        break;
    }
  },

  // Called by AbilitySystem.learnAbility() when a new ability is unlocked.
  // Applies the accumulated badge bonuses to the freshly-created ability so
  // existing Listening Badge and Fairness Badge levels take effect on it.
  applyToNewAbility(ability) {
    const cooldownDef = BadgeConfig.BADGES.find(b => b.effectType === 'all_cooldown_reduction');
    const powerDef    = BadgeConfig.BADGES.find(b => b.effectType === 'all_kindness_power');

    if (cooldownDef) {
      const levels = this.getLevel(cooldownDef.id);
      if (levels > 0) {
        ability.cooldown = Math.max(
          0.15,
          ability.cooldown - levels * cooldownDef.effectValuePerLevel
        );
      }
    }

    if (powerDef) {
      const levels = this.getLevel(powerDef.id);
      if (levels > 0) {
        ability.kindnessPower += levels * powerDef.effectValuePerLevel;
      }
    }
  },

  reset() {
    this.init();
  },

};
