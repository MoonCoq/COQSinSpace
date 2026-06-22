class RewardBox {
  constructor(x, y) {
    this.x=x; this.y=y; this.radius=20; this.active=true;
    this.rewardTypes=['hp','xp_burst','shield','evolution_token'];
    this.reward=MathUtils.randFrom(this.rewardTypes);
    this.bobTimer=Math.random()*Math.PI*2;
  }
  update(dt){this.bobTimer+=dt*2;}
  collect(player){
    this.active=false;
    switch(this.reward){
      case 'hp': player.recover(30); break;
      case 'xp_burst': player.addXP(50); break;
    }
  }
  draw(ctx){
    const bob=Math.sin(this.bobTimer)*4;
    ctx.save(); ctx.translate(this.x,this.y+bob);
    ctx.fillStyle='#f0c030'; ctx.fillRect(-16,-16,32,32);
    ctx.strokeStyle='#c09010'; ctx.lineWidth=3; ctx.strokeRect(-16,-16,32,32);
    ctx.strokeStyle='#e04040'; ctx.lineWidth=4;
    ctx.beginPath(); ctx.moveTo(0,-16); ctx.lineTo(0,16); ctx.moveTo(-16,0); ctx.lineTo(16,0); ctx.stroke();
    ctx.fillStyle='#e04040'; ctx.beginPath(); ctx.arc(0,0,6,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }
}
