const UpgradeConfig = {
  getAll() {
    const badges = BadgeConfig.BADGES.map(b => ({ ...b, name: b.displayName }));
    return [ ...GameConfig.UPGRADES, ...badges ];
  },
  findById(id) {
    return GameConfig.UPGRADES.find(u => u.id === id) || BadgeConfig.BADGES.find(b => b.id === id) || null;
  },
};
