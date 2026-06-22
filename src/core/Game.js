class Game {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx    = this.canvas.getContext('2d');
    this.internalW = GameConfig.INTERNAL_WIDTH;
    this.internalH = GameConfig.INTERNAL_HEIGHT;
    this.canvas.width  = this.internalW;
    this.canvas.height = this.internalH;
    this._applyScale();
    window.addEventListener('resize', () => this._applyScale());
    this.lastTimestamp = 0;
    this.elapsedTime   = 0;
    this.fps           = 0;
    this._fpsTimer     = 0;
    this._fpsCount     = 0;
    this.running  = false;
    this.gameOver = false;
    this.levelUpPending  = false;
    this.pendingLevelUps = 0;
    this.pendingUpgrades = [];
    this.creatures   = [];
    this.projectiles = [];
    this.sparks      = [];
    this.effects     = [];
    this.floatTexts  = [];
    this.chaosCalmed = 0;
    this.camera = new Camera(this.internalW, this.internalH, GameConfig.WORLD_WIDTH, GameConfig.WORLD_HEIGHT);
    this.player = new CasePlayer(GameConfig.WORLD_WIDTH/2, GameConfig.WORLD_HEIGHT/2);
    this.canvas.addEventListener('click', (e) => {
      if (this.levelUpPending) this._handleLevelUpClick(e);
      else if (this.gameOver) this._restart();
    });
    Input.init();
    Renderer.init();
    Spawner.init();
    AbilitySystem.init();
    UpgradeSystem.init();
  }
  _applyScale() {
    const wW=window.innerWidth,wH=window.innerHeight,ratio=this.internalW/this.internalH;
    let dW,dH;
    if(wW/wH>ratio){dH=wH;dW=wH*ratio;}else{dW=wW;dH=wW/ratio;}
    const c=document.getElementById('game-container');
    c.style.width=`${dW}px`;c.style.height=`${dH}px`;
    this.canvas.style.width=`${dW}px`;this.canvas.style.height=`${dH}px`;
  }
  start(){this.running=true;requestAnimationFrame((ts)=>this._loop(ts));}
  _loop(timestamp) {
    if(!this.running)return;
    const dt=Math.min((timestamp-this.lastTimestamp)/1000,0.1);
    this.lastTimestamp=timestamp;
    if(dt>0.09){requestAnimationFrame((ts)=>this._loop(ts));return;}
    this._fpsCount++;this._fpsTimer+=dt;
    if(this._fpsTimer>=1){this.fps=this._fpsCount;this._fpsCount=0;this._fpsTimer=0;}
    ScreenShake.update(dt);
    if(this.gameOver){if(Input.wasJustPressed('KeyR'))this._restart();}
    else if(this.levelUpPending){this._handleLevelUpInput();}
    else{
      this.elapsedTime+=dt;
      this._update(dt);
      if(this.pendingLevelUps>0){this.pendingLevelUps--;this._triggerLevelUp();}
    }
    this._draw(dt);
    Input.clearJustPressed();
    requestAnimationFrame((ts)=>this._loop(ts));
  }
  _update(dt) {
    const p=this.player;
    this.camera.follow(p.x,p.y,dt);
    p.update(dt);
    if(this.creatures.length<GameConfig.CREATURES.MAX_ACTIVE)Spawner.update(dt,this.camera,this.creatures);
    for(const c of this.creatures)if(c.active)c.update(dt,p.x,p.y);
    const abilityResult=AbilitySystem.update(dt,p,this.creatures);
    for(const pr of abilityResult.projectiles)this.projectiles.push(pr);
    for(const e of abilityResult.effects)this.effects.push(e);
    for(const evt of abilityResult.hitEvents)this._spawnFloatText(`✦ ${evt.kindnessPower}`,evt.creature.x,evt.creature.y-evt.creature.displayRadius-10,'#60e8ff');
    for(const c of abilityResult.calmedCreatures){this.chaosCalmed++;this.effects.push(new CalmingEffect(c.x,c.y));SparkSystem.spawnFromCreature(c,this.sparks);}
    for(const pr of this.projectiles)if(pr.active)pr.update(dt);
    const{calmedCreatures,hitEvents}=CollisionSystem.checkProjectilesVsCreatures(this.projectiles,this.creatures);
    for(const evt of hitEvents)this._spawnFloatText(`✦ ${evt.kindnessPower}`,evt.creature.x,evt.creature.y-evt.creature.displayRadius-10,'#60e8ff');
    for(const c of calmedCreatures){this.chaosCalmed++;this.effects.push(new CalmingEffect(c.x,c.y));SparkSystem.spawnFromCreature(c,this.sparks);}
    const touching=CollisionSystem.getCreaturesTouchingCase(this.creatures,p);
    p.isTouched=touching.length>0;
    if(touching.length>0){
      const strongest=touching.reduce((a,b)=>a.courageImpact>b.courageImpact?a:b);
      const hit=p.takeDamage(strongest.courageImpact);
      if(hit){ScreenShake.trigger(GameConfig.SCREEN_SHAKE.DAMAGE_INTENSITY,GameConfig.SCREEN_SHAKE.DAMAGE_DURATION);this._spawnFloatText(`−${strongest.courageImpact} Courage`,p.x,p.y-70,'#ff6060');}
    }
    const xpGained=SparkSystem.update(dt,this.sparks,p);
    if(xpGained>0){const levelsGained=p.addXP(xpGained);this.pendingLevelUps+=levelsGained;this._spawnFloatText(`+${xpGained} XP`,p.x,p.y-90,'#ffe040');}
    for(const e of this.effects)if(e.active)e.update(dt);
    this._updateFloatTexts(dt);
    this.creatures=this.creatures.filter(c=>c.active);
    this.projectiles=this.projectiles.filter(pr=>pr.active);
    this.sparks=this.sparks.filter(s=>s.active);
    this.effects=this.effects.filter(e=>e.active);
    if(p.isDefeated)this.gameOver=true;
  }
  _triggerLevelUp(){if(this.gameOver)return;this.levelUpPending=true;this.pendingUpgrades=UpgradeSystem.pickUpgrades(3,this);}
  _handleLevelUpInput(){if(Input.wasJustPressed('Digit1'))this._selectUpgrade(0);if(Input.wasJustPressed('Digit2'))this._selectUpgrade(1);if(Input.wasJustPressed('Digit3'))this._selectUpgrade(2);}
  _handleLevelUpClick(e){
    const rect=this.canvas.getBoundingClientRect();
    const scaleX=this.internalW/rect.width,scaleY=this.internalH/rect.height;
    const cx=(e.clientX-rect.left)*scaleX,cy=(e.clientY-rect.top)*scaleY;
    UISystem.upgradeCardRects.forEach((r,i)=>{if(cx>=r.x&&cx<=r.x+r.w&&cy>=r.y&&cy<=r.y+r.h)this._selectUpgrade(i);});
  }
  _selectUpgrade(index){const choice=this.pendingUpgrades[index];if(!choice)return;UpgradeSystem.apply(choice.id,this);this.levelUpPending=false;this.pendingUpgrades=[];}
  _spawnFloatText(text,worldX,worldY,color){this.floatTexts.push({text,x:worldX,y:worldY,color:color||'#ffffff',vy:-70,timer:0,duration:0.9});}
  _updateFloatTexts(dt){for(const ft of this.floatTexts){ft.timer+=dt;ft.y+=ft.vy*dt;}this.floatTexts=this.floatTexts.filter(ft=>ft.timer<ft.duration);}
  _restart(){
    this.gameOver=false;this.levelUpPending=false;this.pendingLevelUps=0;this.pendingUpgrades=[];this.elapsedTime=0;
    this.creatures=[];this.projectiles=[];this.sparks=[];this.effects=[];this.floatTexts=[];this.chaosCalmed=0;
    this.player=new CasePlayer(GameConfig.WORLD_WIDTH/2,GameConfig.WORLD_HEIGHT/2);
    this.camera=new Camera(this.internalW,this.internalH,GameConfig.WORLD_WIDTH,GameConfig.WORLD_HEIGHT);
    ScreenShake.reset();Spawner.reset();AbilitySystem.reset();BadgeSystem.reset();UpgradeSystem.reset();
  }
  _draw(dt){
    const ctx=this.ctx;
    ctx.fillStyle='#1a2a3a';ctx.fillRect(0,0,this.internalW,this.internalH);
    Renderer.draw(ctx,this);
    UISystem.draw(ctx,this.player,this.elapsedTime,this.fps,this.chaosCalmed,dt);
    if(this.levelUpPending&&!this.gameOver)UISystem.drawLevelUp(ctx,this.player,this.pendingUpgrades,this);
    if(this.gameOver)UISystem.drawGameOver(ctx,this.player,this.elapsedTime,this.chaosCalmed);
  }
}
