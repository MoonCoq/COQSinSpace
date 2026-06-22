// =============================================
// UpgradeConfig.js — Master upgrade pool used
// by UpgradeSystem.pickUpgrades().
//
// Aggregates all sources:
//   • GameConfig.UPGRADES  — ability upgrades and player upgrades
//   • BadgeConfig.BADGES   — all Case Club Badges
//
// Loaded after both GameConfig and BadgeConfig
// so both are already in scope.
//
// UpgradeSystem reads UpgradeConfig.getAll()
// rather than accessing each config directly,
// making it easy to add new upgrade sources
// later (e.g. Reward Box unlockables) without
// touching UpgradeSystem itself.
// =============================================

const UpgradeConfig = {

  // Returns the combined pool of every possible upgrade definition.
  // UpgradeSystem.pickUpgrades() filters this list each level-up.
  getAll() {
    // Normalise badge defs so they share the same `name` field as upgrade defs.
    const badges = BadgeConfig.BADGES.map(b => ({ ...b, name: b.displayName }));
    return [
      ...GameConfig.UPGRADES,
      ...badges,
    ];
  },

  // Convenience: look up any upgrade or badge by id across all sources.
  findById(id) {
    return (
      GameConfig.UPGRADES.find(u => u.id === id) ||
      BadgeConfig.BADGES.find(b => b.id === id)  ||
      null
    );
  },

};
