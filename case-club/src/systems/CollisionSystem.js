// =============================================
// CollisionSystem.js — Pure collision logic.
// No state, no drawing, no side effects.
//
// checkProjectilesVsCreatures now returns both
// calmed creatures AND hit events so Game.js
// can spawn floating numbers and knockback.
// =============================================

const CollisionSystem = {

  circlesOverlap(ax, ay, ar, bx, by, br) {
    const combined = ar + br;
    return MathUtils.distanceSq(ax, ay, bx, by) < combined * combined;
  },

  // --- Projectiles vs Creatures ---
  // Returns:
  //   calmedCreatures — creatures that just reached 0 HP this frame
  //   hitEvents       — { creature, projX, projY, damage } for every hit
  //                     (includes calmed creatures, so callers must check active)
  checkProjectilesVsCreatures(projectiles, creatures) {
    const calmedCreatures = [];
    const hitEvents       = [];

    for (const proj of projectiles) {
      if (!proj.active) continue;

      for (const creature of creatures) {
        if (!creature.active) continue;

        if (this.circlesOverlap(
          proj.x, proj.y, proj.radius,
          creature.x, creature.y, creature.radius
        )) {
          proj.active = false;

          const wasCalmed = creature.takeDamage(proj.damage);
          creature.applyKnockback(proj.x, proj.y);

          hitEvents.push({
            creature,
            projX:  proj.x,
            projY:  proj.y,
            damage: proj.damage,
          });

          if (wasCalmed) calmedCreatures.push(creature);

          break; // Each projectile hits one creature
        }
      }
    }

    return { calmedCreatures, hitEvents };
  },

  // --- Creatures vs Player ---
  // Returns all creatures currently overlapping Case's collision circle.
  // Damage is NOT applied here — Game.js decides what to do with this list.
  getCreaturesTouchingPlayer(creatures, player) {
    return creatures.filter(c =>
      c.active &&
      this.circlesOverlap(
        c.x, c.y, c.radius,
        player.x, player.y, player.collisionR
      )
    );
  },

  // --- Sparks vs Player (future) ---
  getSparksInRange(sparks, player) {
    return sparks.filter(s =>
      s.active &&
      this.circlesOverlap(
        s.x, s.y, s.radius,
        player.x, player.y, player.pickupRadius
      )
    );
  },

  // --- Area radius vs Creatures (future: area abilities) ---
  getCreaturesInRadius(creatures, cx, cy, radius) {
    return creatures.filter(c =>
      c.active &&
      this.circlesOverlap(cx, cy, radius, c.x, c.y, c.radius)
    );
  },

};
