// =============================================
// ProceduralSprites.js — Draws all placeholder
// sprites using canvas 2D shapes.
// Each function draws centered on (0,0) so the
// caller can translate to the right position first.
// Size parameter matches the 182px sprite spec.
// =============================================

const ProceduralSprites = {

  drawCase(ctx, size, walkCycle, isTouched) {
    const s = size / 182;
    ctx.save();
    ctx.scale(s, s);
    ctx.fillStyle = isTouched ? '#ff9966' : '#e8834a';
    ctx.beginPath(); ctx.ellipse(0, 10, 38, 46, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#f5c99a';
    ctx.beginPath(); ctx.ellipse(0, 16, 22, 30, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#e8834a';
    ctx.beginPath(); ctx.ellipse(0, -44, 34, 32, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#e8834a';
    ctx.beginPath(); ctx.moveTo(-28,-66); ctx.lineTo(-16,-88); ctx.lineTo(-6,-66); ctx.fill();
    ctx.beginPath(); ctx.moveTo(6,-66); ctx.lineTo(16,-88); ctx.lineTo(28,-66); ctx.fill();
    ctx.fillStyle = '#f5a07a';
    ctx.beginPath(); ctx.moveTo(-23,-68); ctx.lineTo(-16,-82); ctx.lineTo(-9,-68); ctx.fill();
    ctx.beginPath(); ctx.moveTo(9,-68); ctx.lineTo(16,-82); ctx.lineTo(23,-68); ctx.fill();
    ctx.fillStyle = '#2a1a0a';
    ctx.beginPath(); ctx.arc(-12,-46,5,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(12,-46,5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-10,-48,2,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(14,-48,2,0,Math.PI*2); ctx.fill();
    ctx.fillStyle = '#1a0a00';
    ctx.beginPath(); ctx.ellipse(0,-33,6,4,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle = '#f5c99a';
    ctx.beginPath(); ctx.ellipse(0,-30,14,10,0,0,Math.PI*2); ctx.fill();
    const armAngle = walkCycle * 0.4;
    ctx.fillStyle = '#e8834a';
    ctx.save(); ctx.translate(-36,-10); ctx.rotate(-armAngle); ctx.beginPath(); ctx.ellipse(0,18,10,22,0,0,Math.PI*2); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(36,-10); ctx.rotate(armAngle); ctx.beginPath(); ctx.ellipse(0,18,10,22,0,0,Math.PI*2); ctx.fill(); ctx.restore();
    const legSwing = walkCycle * 14;
    ctx.fillStyle = '#c8692a';
    ctx.beginPath(); ctx.ellipse(-14+legSwing*0.3,52,12,20,legSwing*0.02,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(14-legSwing*0.3,52,12,20,-legSwing*0.02,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#e8834a'; ctx.lineWidth=12; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(30,20); ctx.quadraticCurveTo(60,-10,50,-30); ctx.stroke();
    ctx.strokeStyle='#f5c99a'; ctx.lineWidth=6;
    ctx.beginPath(); ctx.moveTo(30,20); ctx.quadraticCurveTo(60,-10,50,-30); ctx.stroke();
    ctx.restore();
  },

  drawGrumblePuff(ctx, size, animPhase) {
    const s = size / 100;
    ctx.save(); ctx.scale(s, s);
    const spikes=8, innerR=28, outerR=42+Math.sin(animPhase*3)*4;
    ctx.fillStyle='#4a2870'; ctx.beginPath();
    for(let i=0;i<spikes*2;i++){const angle=(i/(spikes*2))*Math.PI*2-Math.PI/2;const r=i%2===0?outerR:innerR;const x=Math.cos(angle)*r;const y=Math.sin(angle)*r;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
    ctx.closePath(); ctx.fill();
    ctx.fillStyle='#6a3890'; ctx.beginPath(); ctx.arc(0,0,innerR-6,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ff4444';
    ctx.beginPath(); ctx.arc(-10,-4,7,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(10,-4,7,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#000';
    ctx.beginPath(); ctx.arc(-10,-4,3,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(10,-4,3,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#2a1040'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(0,12,10,0.3,Math.PI-0.3); ctx.stroke();
    ctx.restore();
  },

  drawRushBat(ctx, size, animPhase) {
    const s = size / 80;
    ctx.save(); ctx.scale(s, s);
    const flapY = Math.sin(animPhase*8)*6;
    ctx.fillStyle='#2a1850';
    ctx.beginPath(); ctx.moveTo(-4,0); ctx.quadraticCurveTo(-30,-20+flapY,-40,10); ctx.quadraticCurveTo(-20,16,-4,8); ctx.fill();
    ctx.beginPath(); ctx.moveTo(4,0); ctx.quadraticCurveTo(30,-20+flapY,40,10); ctx.quadraticCurveTo(20,16,4,8); ctx.fill();
    ctx.fillStyle='#3a2460'; ctx.beginPath(); ctx.ellipse(0,4,12,16,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ff3366';
    ctx.beginPath(); ctx.arc(-4,0,3,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(4,0,3,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#2a1850';
    ctx.beginPath(); ctx.moveTo(-6,-10); ctx.lineTo(-10,-22); ctx.lineTo(-2,-10); ctx.fill();
    ctx.beginPath(); ctx.moveTo(6,-10); ctx.lineTo(10,-22); ctx.lineTo(2,-10); ctx.fill();
    ctx.restore();
  },

  drawProjectile(ctx, proj) {
    ctx.save();
    ctx.translate(proj.x-(window._cameraX||0), proj.y-(window._cameraY||0));
    switch(proj.type){
      case 'fairness_boomerang': this._drawBoomerang(ctx,proj); break;
      case 'kindness_bubble':    this._drawBubble(ctx,proj);    break;
      case 'teamwork_star':      this._drawStar(ctx,proj);      break;
      default:                   this._drawBeam(ctx,proj);      break;
    }
    ctx.restore();
  },

  _drawBeam(ctx, proj) {
    const r=proj.radius||12;
    const gradient=ctx.createRadialGradient(0,0,0,0,0,r*1.6);
    gradient.addColorStop(0,'rgba(120,240,255,1.0)'); gradient.addColorStop(0.5,'rgba(60,200,255,0.7)'); gradient.addColorStop(1,'rgba(20,120,200,0)');
    ctx.fillStyle=gradient; ctx.beginPath(); ctx.arc(0,0,r*1.6,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#c0f8ff'; ctx.beginPath(); ctx.arc(0,0,r*0.5,0,Math.PI*2); ctx.fill();
  },

  _drawBoomerang(ctx, proj) {
    const r=proj.radius||16, age=proj.age||0;
    ctx.rotate(age*6);
    ctx.strokeStyle='#ffd700'; ctx.lineWidth=4; ctx.lineCap='round';
    ctx.beginPath(); ctx.arc(0,0,r,0.3,Math.PI-0.3); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,0,r*0.55,0.3,Math.PI-0.3); ctx.stroke();
    ctx.shadowColor='#ffd700'; ctx.shadowBlur=8; ctx.strokeStyle='rgba(255,215,0,0.4)'; ctx.lineWidth=8;
    ctx.beginPath(); ctx.arc(0,0,r,0.3,Math.PI-0.3); ctx.stroke();
    ctx.shadowBlur=0;
  },

  _drawBubble(ctx, proj) {
    const r=proj.radius||14;
    ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2);
    ctx.fillStyle='rgba(80,230,140,0.25)'; ctx.fill();
    ctx.strokeStyle='rgba(100,255,160,0.85)'; ctx.lineWidth=2.5; ctx.stroke();
    ctx.fillStyle='rgba(200,255,220,0.7)';
    ctx.beginPath(); ctx.arc(-r*0.28,-r*0.3,r*0.22,0,Math.PI*2); ctx.fill();
  },

  _drawStar(ctx, proj) {
    const r=proj.radius||13, age=proj.age||0;
    ctx.rotate(age*4);
    ctx.fillStyle='#ffe040'; ctx.shadowColor='#ffe040'; ctx.shadowBlur=10;
    ctx.beginPath();
    for(let i=0;i<8;i++){const a=(i/8)*Math.PI*2;const rad=i%2===0?r:r*0.42;if(i===0)ctx.moveTo(Math.cos(a)*rad,Math.sin(a)*rad);else ctx.lineTo(Math.cos(a)*rad,Math.sin(a)*rad);}
    ctx.closePath(); ctx.fill(); ctx.shadowBlur=0;
  },

  drawSpark(ctx, spark) {
    ctx.save();
    ctx.translate(spark.x-(window._cameraX||0), spark.y-(window._cameraY||0));
    const r=spark.radius||6, age=spark.age||0, pulse=1+Math.sin(age*4)*0.15;
    ctx.scale(pulse,pulse);
    const grad=ctx.createRadialGradient(0,0,0,0,0,r*2);
    grad.addColorStop(0,'rgba(255,230,80,1)'); grad.addColorStop(0.4,'rgba(255,180,30,0.8)'); grad.addColorStop(1,'rgba(255,120,0,0)');
    ctx.fillStyle=grad; ctx.beginPath(); ctx.arc(0,0,r*2,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#fff8c0'; ctx.beginPath(); ctx.arc(0,0,r*0.4,0,Math.PI*2); ctx.fill();
    ctx.restore();
  },

  drawCalmingEffect(ctx, effect) {
    ctx.save();
    ctx.translate(effect.x-(window._cameraX||0), effect.y-(window._cameraY||0));
    const t=effect.timer/effect.duration, alpha=1-t, r=effect.radius*t;
    ctx.strokeStyle=`rgba(100,220,255,${alpha*0.8})`; ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle=`rgba(160,240,255,${alpha*0.3})`;
    ctx.beginPath(); ctx.arc(0,0,r*0.6,0,Math.PI*2); ctx.fill();
    const starCount=effect.starCount||6;
    for(let i=0;i<starCount;i++){
      const angle=(i/starCount)*Math.PI*2+t*Math.PI, sr=r*0.7;
      ctx.fillStyle=`rgba(220,255,100,${alpha})`; ctx.font=`${14*(1-t*0.5)}px sans-serif`;
      ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText('✴',Math.cos(angle)*sr,Math.sin(angle)*sr);
    }
    ctx.restore();
  },

  drawCalmPulse(ctx, pulse) {
    ctx.save();
    ctx.translate(pulse.x-(window._cameraX||0), pulse.y-(window._cameraY||0));
    const t=pulse.timer/pulse.duration, alpha=1-t, r=pulse.maxRadius*t;
    ctx.strokeStyle=`rgba(80,200,255,${alpha*0.9})`; ctx.lineWidth=4*(1-t*0.5);
    ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle=`rgba(160,240,255,${alpha*0.4})`; ctx.lineWidth=10*(1-t);
    ctx.beginPath(); ctx.arc(0,0,r*0.85,0,Math.PI*2); ctx.stroke();
    ctx.restore();
  },

  drawRewardBox(ctx, box) {
    ctx.save();
    ctx.translate(box.x-(window._cameraX||0), box.y-(window._cameraY||0));
    const s=box.size||48, half=s/2, bob=Math.sin((box.age||0)*2)*3;
    ctx.translate(0,bob);
    ctx.fillStyle='#8844cc'; ctx.strokeStyle='#cc88ff'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.roundRect(-half,-half,s,s,6); ctx.fill(); ctx.stroke();
    ctx.fillStyle='#cc88ff'; ctx.fillRect(-half,-6,s,12); ctx.fillRect(-6,-half,12,s);
    ctx.fillStyle='#ffccff';
    ctx.beginPath(); ctx.ellipse(-10,0,9,6,-0.5,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10,0,9,6,0.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#cc88ff'; ctx.beginPath(); ctx.arc(0,0,5,0,Math.PI*2); ctx.fill();
    ctx.restore();
  },

  drawWorldBounds(ctx, camera, worldW, worldH) {
    ctx.save(); ctx.strokeStyle='rgba(80,130,180,0.3)'; ctx.lineWidth=4;
    ctx.setLineDash([20,15]); ctx.strokeRect(-camera.x,-camera.y,worldW,worldH); ctx.setLineDash([]); ctx.restore();
  },

};
