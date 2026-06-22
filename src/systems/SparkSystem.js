const SparkSystem = {
  spawnFromCreature(creature, sparks) {
    const count=creature.kindnessSparks||5;
    for(let i=0;i<count;i++)sparks.push(new KindnessSpark(creature.x,creature.y));
  },
  update(dt, sparks, player) {
    let totalXP=0;
    for(const spark of sparks){
      if(!spark.active)continue;
      const collected=spark.update(dt,player.x,player.y,player.magnetRadius,GameConfig.SPARKS.COLLECT_RADIUS);
      if(collected)totalXP+=spark.xpValue;
    }
    return totalXP;
  },
};
