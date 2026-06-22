const AbilitySystem = {
  abilities: [],
  init() { this.abilities=[new ListeningBeam()]; },
  update(dt, casePlayer, creatures) {
    const projectiles=[],effects=[],calmedCreatures=[],hitEvents=[];
    for(const ability of this.abilities){
      if(!ability.tick(dt))continue;
      const result=ability.fire(casePlayer,creatures);
      for(const p of result.projectiles)projectiles.push(p);
      for(const e of result.effects)effects.push(e);
      for(const c of result.calmedCreatures)calmedCreatures.push(c);
      if(result.hitEvents)for(const h of result.hitEvents)hitEvents.push(h);
    }
    return{projectiles,effects,calmedCreatures,hitEvents};
  },
  hasAbility(id){return this.abilities.some(a=>a.abilityId===id);},
  getAbilityById(id){return this.abilities.find(a=>a.abilityId===id)||null;},
  learnAbility(abilityId){
    if(this.hasAbility(abilityId))return;
    const map={fairness_boomerang:()=>new FairnessBoomerang(),kindness_bubbles:()=>new KindnessBubbles(),calm_circle:()=>new CalmCircle(),teamwork_stars:()=>new TeamworkStars()};
    const factory=map[abilityId];
    if(factory){const ability=factory();BadgeSystem.applyToNewAbility(ability);this.abilities.push(ability);}
  },
  upgradeAbility(abilityId,stat,valuePerLevel){
    const ability=this.getAbilityById(abilityId);
    if(!ability)return;
    if(stat==='cooldown')ability.cooldown=Math.max(0.2,ability.cooldown+valuePerLevel);
    else ability[stat]=(ability[stat]||0)+valuePerLevel;
  },
  reset(){this.init();},
};
