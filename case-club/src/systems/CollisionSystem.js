// =============================================
// CollisionSystem.js — Handles circle vs circle
// collision detection between game entities.
// Pure logic: no drawing, no state.
// =============================================

const CollisionSystem = {

  // Returns true if two circles overlap
  circlesOverlap(ax, ay, ar, bx, by, br) {
    const combinedR = ar + br;
    return MathUtils.distanceSq(ax, ay, bx, by) < combinedR * combinedR;
  },

  // Check all chaos creatures against the player
  // Returns list of creatures currently touching Case
  getCreaturesTouchingPlayer(creatures, player) {
    return creatures.filter(c =>
      c.active &&
      this.circlesOverlap(
        c.x, c.y, c.radius,
        player.x, player.y, player.collisionR
      )
    );
  },

  // Check all sparks within player pickup radius
  getSparksInRange(sparks, player) {
    return sparks.filter(s =>
      s.active &&
      this.circlesOverlap(
        s.x, s.y, s.radius,
        player.x, player.y, player.pickupRadius
      )
    );
  },

  // Check if an ability's radius hits any creatures
  getCreaturesInRadius(creatures, cx, cy, radius) {
    return creatures.filter(c =>
      c.active &&
      this.circlesOverlap(cx, cy, radius, c.x, c.y, c.radius)
    );
  },

};
