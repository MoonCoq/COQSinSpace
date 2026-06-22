const CollisionSystem = {
  circlesOverlap(ax, ay, ar, bx, by, br) {
    const dx=bx-ax, dy=by-ay, distSq=dx*dx+dy*dy, minDist=ar+br;
    return distSq<=minDist*minDist;
  },
  checkProjectilesVsCreatures(projectiles, creatures) {
    const calmedCreatures=[], hitEvents=[];
    for(const proj of projectiles){
      if(!proj.active)continue;
      for(const creature of creatures){
        if(!creature.active)continue;
        if(proj.hitCreatures&&proj.hitCreatures.has(creature))continue;
        if(!this.circlesOverlap(proj.x,proj.y,proj.radius,creature.x,creature.y,creature.collisionR))continue;
        if(proj.piercing){proj.hitCreatures.add(creature);}else{proj.active=false;}
        creature.applyKnockback(proj.x,proj.y,200);
        hitEvents.push({creature,kindnessPower:proj.kindnessPower});
        const calmed=creature.takeDamage(proj.kindnessPower);
        if(calmed)calmedCreatures.push(creature);
        if(!proj.piercing)break;
      }
    }
    return{calmedCreatures,hitEvents};
  },
  getCreaturesTouchingCase(creatures, casePlayer) {
    return creatures.filter(c=>c.active&&this.circlesOverlap(c.x,c.y,c.collisionR,casePlayer.x,casePlayer.y,casePlayer.collisionR));
  },
};
