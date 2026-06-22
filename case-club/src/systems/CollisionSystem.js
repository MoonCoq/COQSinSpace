// =============================================
// CollisionSystem.js — Circle vs circle
// collision detection between game entities.
// Pure logic: no drawing, no state changes.
// =============================================

const CollisionSystem = {

  // Core check: do two circles overlap?
  circlesOverlap(ax, ay, ar, bx, by, br) {
    const combined = ar + br;
    return MathUtils.distanceSq(ax, ay, bx, by) < combined * combined;
  },

  // --- Projectiles vs Creatures ---
  // Checks every active projectile against every active creature.
  // When a projectile hits a creature:
  //   • The projectile is deactivated.
  //   • Damage is applied to the creature.
  //   • If the creature is calmed (hp reaches 0), it's added to the returned list.
  //
  // Returns: array of creatures that were just calmed this frame.
  checkProjectilesVsCreatures(projectiles, creatures) {
    const calmedCreatures = [];

    for (const proj of projectiles) {
      if (!proj.active) continue;

      for (const creature of creatures) {
        if (!creature.active) continue;

        if (this.circlesOverlap(
          proj.x, proj.y, proj.radius,
          creature.x, creature.y, creature.radius
        )) {
          // Projectile is used up on first hit
          proj.active = false;

          const wasCalmed = creature.takeDamage(proj.damage);
          if (wasCalmed) {
            calmedCreatures.push(creature);
          }

          break; // Move to next projectile
        }
      }
    }

    return calmedCreatures;
  },

  // --- Creatures vs Player ---
  // Returns all creatures currently touching Case.
  // (Damage is not applied here — called by Game.js which decides what to do.)
  getCreaturesTouchingPlayer(creatures, player) {
    return creatures.filter(c =>
      c.active &&
      this.circlesOverlap(
        c.x, c.y, c.radius,
        player.x, player.y, player.collisionR
      )
    );
  },

  // --- Sparks vs Player (future use) ---
  getSparksInRange(sparks, player) {
    return sparks.filter(s =>
      s.active &&
      this.circlesOverlap(
        s.x, s.y, s.radius,
        player.x, player.y, player.pickupRadius
      )
    );
  },

  // --- Ability radius vs Creatures (future: area abilities) ---
  getCreaturesInRadius(creatures, cx, cy, radius) {
    return creatures.filter(c =>
      c.active &&
      this.circlesOverlap(cx, cy, radius, c.x, c.y, c.radius)
    );
  },

};
