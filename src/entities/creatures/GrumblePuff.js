class GrumblePuff extends ChaosCreature {
  constructor(x, y) {
    const cfg = GameConfig.CREATURES.GRUMBLE_PUFF;
    super(x, y, {
      hp: cfg.HP, speed: cfg.SPEED, spriteSize: cfg.SPRITE_SIZE,
      collisionR: cfg.COLLISION_R, displayR: cfg.DISPLAY_R,
      courageImpact: cfg.COURAGE_IMPACT, kindnessSparks: cfg.KINDNESS_SPARKS, xpValue: cfg.XP_VALUE,
    });
    this.type = 'grumble_puff';
  }
  draw(ctx, camera) {
    const sx = this.x - camera.x;
    const sy = this.y - camera.y;
    ctx.save(); ctx.translate(sx, sy);
    ProceduralSprites.drawGrumblePuff(ctx, this.spriteSize, this.animPhase);
    ctx.restore();
  }
}
