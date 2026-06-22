class FairnessBoomerang extends KindnessAbility {
  constructor() {
    const cfg = GameConfig.ABILITIES.FAIRNESS_BOOMERANG;
    super({ abilityId:'fairness_boomerang', name:'Fairness Boomerang', cooldown:cfg.COOLDOWN, kindnessPower:cfg.KINDNESS_POWER });
    this._cfg = cfg;
  }
  fire(casePlayer, creatures) {
    const target = this._findNearest(casePlayer.x, casePlayer.y, creatures);
    let dirX = 1, dirY = 0;
    if (target) { dirX=target.x-casePlayer.x; dirY=target.y-casePlayer.y; }
    const cfg = this._cfg;
    const boomerang = new KindnessBoomerang(
      casePlayer.x, casePlayer.y, dirX, dirY,
      { speed:cfg.PROJECTILE_SPEED, returnSpeed:cfg.RETURN_SPEED, maxRange:cfg.MAX_RANGE, radius:cfg.PROJECTILE_RADIUS, kindnessPower:this.kindnessPower },
      casePlayer
    );
    return { projectiles:[boomerang], effects:[], calmedCreatures:[] };
  }
  _findNearest(fromX, fromY, creatures) {
    let nearest=null, nearestDistSq=Infinity;
    for(const c of creatures){
      if(!c.active)continue;
      const d=MathUtils.distanceSq(fromX,fromY,c.x,c.y);
      if(d<nearestDistSq){nearestDistSq=d;nearest=c;}
    }
    return nearest;
  }
}
