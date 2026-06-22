// =============================================
// UISystem.js — All HUD + overlay UI in screen
// space (not world space).
//
// draw()        — called every frame (HUD)
// drawLevelUp() — called when levelUpPending
// drawGameOver()— called when gameOver
// =============================================

const UISystem = {

  // Rects of the 3 upgrade cards (set during drawLevelUp, read by Game click handler)
  upgradeCardRects: [],

  // ── HUD ──────────────────────────────────────────────────────────────────────
  draw(ctx, player, elapsedTime, fps, chaosCalmed, dt) {
    const W = GameConfig.INTERNAL_WIDTH;
    const H = GameConfig.INTERNAL_HEIGHT;

    // Courage bar (top-left)
    this._drawCourageBar(ctx, player, W);

    // XP bar (bottom, full width)
    this._drawXPBar(ctx, player, W, H);

    // Ability panel (bottom-centre)
    this._drawAbilityPanel(ctx, player, W, H);

    // Badge panel (bottom-left)
    this._drawBadgePanel(ctx, player, W, H);

    // Stats (top-right)
    this._drawStats(ctx, elapsedTime, fps, chaosCalmed, W);
  },

  _drawCourageBar(ctx, player, W) {
    const barW = 340, barH = 28;
    const x = 30, y = 30;
    const ratio = Math.max(0, player.hp / player.maxHp);

    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.beginPath(); ctx.roundRect(x-4, y-4, barW+8, barH+8, 8); ctx.fill();

    ctx.fillStyle = '#1a3a1a';
    ctx.beginPath(); ctx.roundRect(x, y, barW, barH, 6); ctx.fill();

    const grad = ctx.createLinearGradient(x, y, x+barW*ratio, y);
    grad.addColorStop(0, '#ff4466');
    grad.addColorStop(1, '#ff8866');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.roundRect(x, y, barW*ratio, barH, 6); ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`❤ ${Math.ceil(player.hp)} / ${player.maxHp}`, x+10, y+barH/2);

    ctx.fillStyle = '#aaa';
    ctx.font = '15px sans-serif';
    ctx.fillText(`Lv ${player.level}`, x+barW+14, y+barH/2);
  },

  _drawXPBar(ctx, player, W, H) {
    const barW = W, barH = 10;
    const x = 0, y = H - barH;
    const ratio = player.xpPercent;

    ctx.fillStyle = '#0a1a0a';
    ctx.fillRect(x, y, barW, barH);

    const grad = ctx.createLinearGradient(x, y, x+barW, y);
    grad.addColorStop(0, '#44ff88');
    grad.addColorStop(1, '#88ffcc');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, barW*ratio, barH);
  },

  _drawAbilityPanel(ctx, player, W, H) {
    const abilities = AbilitySystem.abilities;
    if (!abilities || abilities.length === 0) return;

    const slotSize = 64, gap = 8, padding = 10;
    const totalW = abilities.length * slotSize + (abilities.length-1)*gap + padding*2;
    const panelH = slotSize + padding*2 + 20;
    const panelX = W/2 - totalW/2;
    const panelY = H - panelH - 20;

    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.roundRect(panelX, panelY, totalW, panelH, 10); ctx.fill();

    abilities.forEach((ability, i) => {
      const sx = panelX + padding + i*(slotSize+gap);
      const sy = panelY + padding;

      // Slot background
      ctx.fillStyle = 'rgba(30,60,80,0.8)';
      ctx.beginPath(); ctx.roundRect(sx, sy, slotSize, slotSize, 8); ctx.fill();

      // Charge fill
      const charge = ability.chargePercent;
      const fillH  = slotSize * charge;
      ctx.fillStyle = 'rgba(60,180,255,0.35)';
      ctx.beginPath(); ctx.roundRect(sx, sy+slotSize-fillH, slotSize, fillH, charge>=1?8:0); ctx.fill();

      // Ready flash
      if (charge >= 1) {
        ctx.strokeStyle = '#60e8ff';
        ctx.lineWidth   = 2;
        ctx.beginPath(); ctx.roundRect(sx, sy, slotSize, slotSize, 8); ctx.stroke();
      }

      // Icon
      const icons = { listening_beam:'🟦', fairness_boomerang:'⛵', kindness_bubbles:'🤦', calm_circle:'🔵', teamwork_stars:'⭐' };
      ctx.font = '28px sans-serif';
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(icons[ability.abilityId]||'?', sx+slotSize/2, sy+slotSize/2);

      // Name label
      ctx.fillStyle    = '#aad';
      ctx.font         = '11px sans-serif';
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'top';
      const shortNames = { listening_beam:'Listen', fairness_boomerang:'Fairness', kindness_bubbles:'Bubbles', calm_circle:'Calm', teamwork_stars:'Stars' };
      ctx.fillText(shortNames[ability.abilityId]||ability.name, sx+slotSize/2, sy+slotSize+2);
    });
  },

  _drawBadgePanel(ctx, player, W, H) {
    const owned = BadgeSystem.getOwned();
    if (!owned || owned.length === 0) return;

    const slotSize=44, gap=6, padding=8;
    const cols = Math.min(owned.length, 6);
    const rows = Math.ceil(owned.length / cols);
    const panelW = cols*slotSize+(cols-1)*gap+padding*2;
    const panelH = rows*slotSize+(rows-1)*gap+padding*2;
    const panelX = 20;
    const panelY = H - panelH - 70;

    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.roundRect(panelX, panelY, panelW, panelH, 8); ctx.fill();

    owned.forEach((badge, i) => {
      const col = i%cols, row = Math.floor(i/cols);
      const sx = panelX+padding+col*(slotSize+gap);
      const sy = panelY+padding+row*(slotSize+gap);
      const lv = BadgeSystem.getLevel(badge.id);

      ctx.fillStyle='rgba(60,40,20,0.7)';
      ctx.strokeStyle='#c8922a';
      ctx.lineWidth=1.5;
      ctx.beginPath(); ctx.roundRect(sx,sy,slotSize,slotSize,6); ctx.fill(); ctx.stroke();

      ctx.font='22px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(badge.icon, sx+slotSize/2, sy+slotSize/2-4);

      ctx.fillStyle='#ffe080'; ctx.font='bold 11px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom';
      ctx.fillText(`Lv${lv}`, sx+slotSize/2, sy+slotSize-1);
    });
  },

  _drawStats(ctx, elapsedTime, fps, chaosCalmed, W) {
    const mins = Math.floor(elapsedTime/60).toString().padStart(2,'0');
    const secs = Math.floor(elapsedTime%60).toString().padStart(2,'0');
    ctx.fillStyle='rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.roundRect(W-220,20,200,80,8); ctx.fill();
    ctx.fillStyle='#cce'; ctx.font='bold 22px monospace'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(`${mins}:${secs}`, W-120, 46);
    ctx.fillStyle='#8af'; ctx.font='14px sans-serif';
    ctx.fillText(`Calmed: ${chaosCalmed}`, W-120, 68);
    ctx.fillStyle='#666'; ctx.font='12px sans-serif';
    ctx.fillText(`${fps} fps`, W-120, 86);
  },

  // ── Level-up screen ───────────────────────────────────────────────────────────
  drawLevelUp(ctx, player, upgrades, game) {
    const W = GameConfig.INTERNAL_WIDTH;
    const H = GameConfig.INTERNAL_HEIGHT;

    // Dim overlay
    ctx.fillStyle = 'rgba(0,0,0,0.72)';
    ctx.fillRect(0, 0, W, H);

    // Title
    const title = this._getLevelUpTitle(upgrades);
    ctx.fillStyle = '#ffe580';
    ctx.font = 'bold 52px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, W/2, 140);

    ctx.fillStyle = '#aac';
    ctx.font = '26px sans-serif';
    ctx.fillText(`Level ${player.level}  —  Choose your reward`, W/2, 202);

    // Cards
    this.upgradeCardRects = [];
    const cardW=380, cardH=320, gap=40;
    const totalW = upgrades.length*cardW + (upgrades.length-1)*gap;
    const startX = W/2 - totalW/2;
    const cardY   = H/2 - cardH/2 + 20;

    upgrades.forEach((upgrade, i) => {
      const cardX = startX + i*(cardW+gap);
      this.upgradeCardRects.push({x:cardX, y:cardY, w:cardW, h:cardH});
      this._drawUpgradeCard(ctx, upgrade, cardX, cardY, cardW, cardH, i+1, game);
    });

    ctx.fillStyle='rgba(150,150,180,0.6)';
    ctx.font='20px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('Press 1, 2, 3 or click a card', W/2, cardY+cardH+50);
  },

  _getLevelUpTitle(upgrades) {
    const hasBadge   = upgrades.some(u => u.category==='badge');
    const hasAbility = upgrades.some(u => u.type==='learn_ability');
    if (hasBadge && hasAbility) return '⭐ Level Up!';
    if (hasBadge)   return '🏅 Badge Earned!';
    if (hasAbility) return '✨ New Ability!';
    return '⭐ Level Up!';
  },

  _drawUpgradeCard(ctx, upgrade, x, y, w, h, num, game) {
    const isBadge   = upgrade.category === 'badge';
    const isNewAbility = upgrade.type === 'learn_ability';

    // Card background
    const bgColor  = isBadge ? 'rgba(60,42,10,0.92)' : isNewAbility ? 'rgba(10,40,60,0.92)' : 'rgba(12,28,48,0.92)';
    const rimColor = isBadge ? '#c8922a' : '#3a6a9a';

    ctx.fillStyle = bgColor;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill();
    ctx.strokeStyle = rimColor; ctx.lineWidth = isBadge ? 3 : 2;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke();

    // Number key hint
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.beginPath(); ctx.arc(x+30, y+30, 18, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle='#fff'; ctx.font='bold 18px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(num, x+30, y+30);

    // Icon
    ctx.font='64px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(upgrade.icon||'?', x+w/2, y+95);

    // Name
    ctx.fillStyle = isBadge ? '#ffe080' : '#e8f4ff';
    ctx.font = 'bold 26px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(upgrade.name||upgrade.displayName||'', x+w/2, y+168);

    // Effect text
    const effectText = UpgradeSystem.getEffectText(upgrade, game);
    ctx.fillStyle = isBadge ? '#ffd060' : '#60c8ff';
    ctx.font = 'bold 19px sans-serif';
    ctx.fillText(effectText, x+w/2, y+200);

    // Description
    ctx.fillStyle='rgba(200,210,230,0.8)'; ctx.font='16px sans-serif';
    const words=(upgrade.description||'').split(' ');
    let line='', lineY=y+238, lineH=22;
    for(const word of words){
      const test=line?line+' '+word:word;
      if(ctx.measureText(test).width>w-40&&line){ctx.fillText(line,x+w/2,lineY);line=word;lineY+=lineH;}else{line=test;}
    }
    if(line)ctx.fillText(line,x+w/2,lineY);
  },

  // ── Game-over screen ─────────────────────────────────────────────────────────
  drawGameOver(ctx, player, elapsedTime, chaosCalmed) {
    const W=GameConfig.INTERNAL_WIDTH, H=GameConfig.INTERNAL_HEIGHT;
    ctx.fillStyle='rgba(0,0,0,0.82)'; ctx.fillRect(0,0,W,H);

    ctx.fillStyle='#ff6688'; ctx.font='bold 72px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('Case needs a break!', W/2, H/2-120);

    const mins=Math.floor(elapsedTime/60).toString().padStart(2,'0');
    const secs=Math.floor(elapsedTime%60).toString().padStart(2,'0');
    ctx.fillStyle='#cce'; ctx.font='36px sans-serif';
    ctx.fillText(`Time: ${mins}:${secs}`, W/2, H/2-40);
    ctx.fillText(`Chaos Calmed: ${chaosCalmed}`, W/2, H/2+10);
    ctx.fillText(`Level reached: ${player.level}`, W/2, H/2+60);

    ctx.fillStyle='rgba(255,255,255,0.5)'; ctx.font='24px sans-serif';
    ctx.fillText('Click or press R to try again', W/2, H/2+130);
  },

};
