// =============================================
// AbilitySystem.js — Manages active kindness
// abilities, fires them on cooldown, and handles
// their visual effects.
// Not active in the prototype — structure only.
// =============================================

const AbilitySystem = {

  abilities: [],    // KindnessAbility instances
  effects:   [],    // Active visual effects (expanding rings, beams, etc.)

  // Register an ability with the system
  addAbility(ability) {
    this.abilities.push(ability);
  },

  // Called each frame
  update(dt, player, creatures) {
    for (const ability of this.abilities) {
      const fired = ability.update(dt);
      if (fired) {
        this._fire(ability, player, creatures);
      }
    }

    // Update and cull expired visual effects
    this.effects = this.effects.filter(fx => {
      fx.timer += dt;
      return fx.timer < fx.duration;
    });
  },

  _fire(ability, player, creatures) {
    // Hit creatures in radius
    const hits = CollisionSystem.getCreaturesInRadius(
      creatures, player.x, player.y, ability.radius
    );
    for (const creature of hits) {
      creature.takeDamage(ability.damage);
    }

    // Spawn a ripple visual effect at the player position
    this.effects.push({
      type:     'ripple',
      x:        player.x,
      y:        player.y,
      maxR:     ability.radius,
      timer:    0,
      duration: 0.5,
    });
  },

  // Draw all active visual effects (called by Renderer)
  drawEffects(ctx) {
    for (const fx of this.effects) {
      if (fx.type === 'ripple') {
        const progress = fx.timer / fx.duration;
        const r = fx.maxR * progress;
        const alpha = 1 - progress;
        ctx.strokeStyle = `rgba(120, 220, 255, ${alpha * 0.8})`;
        ctx.lineWidth = 4 * (1 - progress) + 1;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  },

  reset() {
    this.abilities = [];
    this.effects   = [];
  },

};
