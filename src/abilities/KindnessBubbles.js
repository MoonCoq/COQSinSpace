class KindnessBubbles extends KindnessAbility {
  constructor() {
    const cfg = GameConfig.ABILITIES.KINDNESS_BUBBLES;
    super({ abilityId:'kindness_bubbles', name:'Kindness Bubbles', cooldown:cfg.COOLDOWN, kindnessPower:cfg.KINDNESS_POWER });
    this.bubbleCount = cfg.BUBBLE_COUNT;
    this._cfg = cfg;
  }
  fire(casePlayer, creatures) {
    const cfg = this._cfg;
    const baseAngle = Math.random() * Math.PI * 2;
    const projectiles = [];
    for (let i = 0; i < this.bubbleCount; i++) {
      const angle = baseAngle + (i / this.bubbleCount) * Math.PI * 2;
      const toX = casePlayer.x + Math.cos(angle) * 200;
      const toY = casePlayer.y + Math.sin(angle) * 200;
      projectiles.push(new KindnessProjectile(casePlayer.x, casePlayer.y, toX, toY, {
        kindnessPower:this.kindnessPower, speed:cfg.PROJECTILE_SPEED,
        radius:cfg.PROJECTILE_RADIUS, maxAge:cfg.PROJECTILE_MAX_AGE, type:'kindness_bubble',
      }));
    }
    return { projectiles, effects:[], calmedCreatures:[] };
  }
}
