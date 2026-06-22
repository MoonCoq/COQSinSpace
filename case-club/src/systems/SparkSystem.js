// =============================================
// SparkSystem.js — Manages Kindness Spark
// entities: updating attraction/collection
// and spawning sparks when creatures are calmed.
// =============================================

const SparkSystem = {

  // Call each frame for all sparks.
  // Returns total XP collected this frame (0 if nothing was picked up).
  update(dt, sparks, casePlayer) {
    let xpCollected = 0;

    for (const spark of sparks) {
      if (!spark.active) continue;
      spark.update(dt, casePlayer);
      if (!spark.active) {
        // spark just became inactive — it was collected
        xpCollected += spark.xpValue;
      }
    }

    return xpCollected;
  },

  // Call when a chaos creature is calmed. Pushes new sparks into the array.
  spawnFromCreature(creature, sparks) {
    const creatureCfg = this._getCreatureConfig(creature.type);
    if (!creatureCfg) return;

    const count = creatureCfg.SPARK_COUNT || 1;
    const type  = creatureCfg.SPARK_TYPE  || 'blue';

    for (let i = 0; i < count; i++) {
      // Offset slightly so sparks in a group don't all start at the same point
      const ox = MathUtils.randFloat(-20, 20);
      const oy = MathUtils.randFloat(-20, 20);
      sparks.push(new KindnessSpark(creature.x + ox, creature.y + oy, type));
    }

    // Small chance of a bonus golden spark on any calmed creature
    if (Math.random() < GameConfig.SPARKS.GOLDEN_CHANCE) {
      sparks.push(new KindnessSpark(creature.x, creature.y - 20, 'golden'));
    }
  },

  // Look up the creature's config entry by its type string
  _getCreatureConfig(type) {
    switch (type) {
      case 'grumble_puff': return GameConfig.CREATURES.GRUMBLE_PUFF;
      case 'rush_bat':     return GameConfig.CREATURES.RUSH_BAT;
      default:             return null;
    }
  },

};
