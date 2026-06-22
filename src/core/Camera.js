class Camera {
  constructor(viewW,viewH,worldW,worldH){this.viewW=viewW;this.viewH=viewH;this.worldW=worldW;this.worldH=worldH;this.x=0;this.y=0;}
  follow(targetX,targetY,dt){const SPEED=8;const idealX=targetX-this.viewW/2;const idealY=targetY-this.viewH/2;this.x=this._lerp(this.x,idealX,SPEED*dt);this.y=this._lerp(this.y,idealY,SPEED*dt);this._clamp();}
  _lerp(a,b,t){t=Math.min(t,1);return a+(b-a)*t;}
  _clamp(){this.x=Math.max(0,Math.min(this.worldW-this.viewW,this.x));this.y=Math.max(0,Math.min(this.worldH-this.viewH,this.y));}
  toScreen(worldX,worldY){return{sx:worldX-this.x,sy:worldY-this.y};}
  isVisible(worldX,worldY,r=0){const margin=r+50;const sx=worldX-this.x;const sy=worldY-this.y;return sx+margin>0&&sx-margin<this.viewW&&sy+margin>0&&sy-margin<this.viewH;}
}
