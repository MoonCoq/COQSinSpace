// =============================================
// CollisionSystem.js — Pure collision checks.
// No state, no drawing, no side effects.
//
// All collision uses circle vs circle math:
//   Two circles overlap when the distance
//   between their centers is less than the
//   sum of their radii. We compare squared
//   distances to avoid the cost of sqrt().
// =============================================

const CollisionSystem = {

  // Returns true if two circles overlap
  circlesOverlap(ax, ay, ar, bx, by, br) {
    const combined = ar + br;
    return MathUtils.distanceSq(ax, ay, bx, by) < combined * combined;
  },

  // ── Kindness Projectiles vs Chaos Creatures ──────────────────────────────────
  // Returns:
  //   calmedCreatures — creatures that reached 0 HP this frame (for CalmingEffect)
  //   hitEvents       — { creature, kindnessPower } for every hit (for floating text)
  checkProjectilesVsCreatures(projectiles, creatures) {
    const calmedCreatures = [];
    const hitEvents       = [];

    for (const proj of projectiles) {
      if (!proj.active) continue;

      for (const creature of creatures) {
        if (!creature.active) continue;

        // Piercing projectiles (e.g. boomerang) track which creatures they've already hit
        if (proj.hitCreatures && proj.hitCreatures.has(creature)) continue;

        if (this.circlesOverlap(
          proj.x, proj.y, proj.radius,
          creature.x, creature.y, creature.radius
        )) {
          if (proj.piercing) {
            // Record hit so we don't hit the same creature again on this leg of the trip
            proj.hitCreatures.add(creature);
          } else {
            proj.active = false;
          }

          const wasCalmed = creature.takeDamage(proj.kindnessPower);
          creature.applyKnockback(proj.x, proj.y);

          hitEvents.push({ creature, kindnessPower: proj.kindnessPower });

          if (wasCalmed) calmedCreatures.push(creature);

          // Non-piercing: one hit per projectile
          if (!proj.piercing) break;
        }
      }
    }

    return { calmedCreatures, hitEvents };
  },

  // ── Chaos Creatures vs Case ──────────────────────────────────────────────────
  // Returns all creatures currently overlapping Case's collision circle.
  // Courage loss is NOT applied here — Game.js decides what to do with the list.
  getCreaturesTouchingCase(creatures, casePlayer) {
    return creatures.filter(c =>
      c.active &&
      this.circlesOverlap(
        c.x, c.y, c.radius,
        casePlayer.x, casePlayer.y, casePlayer.collisionR
      )
    );
  },

  // ── Area radius vs Creatures ─────────────────────────────────────────────────
  // Future: used by area abilities (Cheer Beam, Fairness Shield, etc.)
  getCreaturesInRadius(creatures, cx, cy, radius) {
    return creatures.filter(c =>
      c.active &&
      this.circlesOverlap(cx, cy, radius, c.x, c.y, c.radius)
    );
  },

  // ── Kindness Sparks vs Case ──────────────────────────────────────────────────
  // Future: XP pickup collection
  getSparksInRange(sparks, casePlayer) {
    return sparks.filter(s =>
      s.active &&
      this.circlesOverlap(
        s.x, s.y, s.radius,
        casePlayer.x, casePlayer.y, casePlayer.pickupRadius
      )
    );
  },

};
