const BadgeSystem = {
  owned: {},
  rewardBoxLuck: 1.0,
  init() { this.owned={}; this.rewardBoxLuck=1.0; },
  getLevel(id) { return this.owned[id]||0; },
  hasBadge(id) { return (this.owned[id]||0)>0; },
  getOwned() { return BadgeConfig.BADGES.filter(b=>this.hasBadge(b.id)); },
  levelUp(badgeId, game) {
    const def=BadgeConfig.BADGES.find(b=>b.id===badgeId);
    if(!def)return;
    const current=this.getLevel(badgeId);
    if(current>=def.maxLevel)return;
    this.owned[badgeId]=current+1;
    this._applyDelta(def,game);
  },
  _applyDelta(def, game) {
    const v=def.effectValuePerLevel;
    switch(def.effectType){
      case 'all_cooldown_reduction': for(const a of AbilitySystem.abilities)a.cooldown=Math.max(0.15,a.cooldown-v); break;
      case 'all_kindness_power': for(const a of AbilitySystem.abilities)a.kindnessPower+=v; break;
      case 'movement_speed': game.player.speed+=v; break;
      case 'magnet_radius': game.player.magnetRadius+=v; break;
      case 'max_courage': game.player.maxHp+=v; game.player.recover(v); break;
      case 'reward_box_luck': this.rewardBoxLuck+=v; break;
    }
  },
  applyToNewAbility(ability) {
    const cooldownDef=BadgeConfig.BADGES.find(b=>b.effectType==='all_cooldown_reduction');
    const powerDef=BadgeConfig.BADGES.find(b=>b.effectType==='all_kindness_power');
    if(cooldownDef){const lv=this.getLevel(cooldownDef.id);if(lv>0)ability.cooldown=Math.max(0.15,ability.cooldown-lv*cooldownDef.effectValuePerLevel);}
    if(powerDef){const lv=this.getLevel(powerDef.id);if(lv>0)ability.kindnessPower+=lv*powerDef.effectValuePerLevel;}
  },
  reset() { this.init(); },
};
