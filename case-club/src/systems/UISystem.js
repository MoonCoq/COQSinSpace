// =============================================
// UISystem.js — Draws all HUD and overlay UI
// in screen space (no camera transform).
// =============================================

const UISystem = {

  // Floating text particles ("+10 XP", "Calm!", etc.)
  floatingTexts: [],

  // Spawn a floating text at a world position
  addFloatingText(text, worldX, worldY, color, camera) {
    const screen = camera.worldToScreen(worldX, worldY);
    this.floatingTexts.push({
      text,
      x:        screen.x,
      y:        screen.y,
      color:    color || '#ffffff',
      vy:       -55,
      timer:    0,
      duration: 1.2,
    });
  },

  // Main draw — called every frame after all world drawing
  // dt is now passed so floating text moves at the right speed
  draw(ctx, player, elapsedTime, fps, chaosCalmed, dt) {
    const W = GameConfig.INTERNAL_WIDTH;
    const H = GameConfig.INTERNAL_HEIGHT;
    const P = GameConfig.UI.PADDING;

    // -----------------------------------------------
    // TOP-LEFT PANEL: Title + HP + XP
    // -----------------------------------------------
    const panelW = 400, panelH = 172;
    this._drawPanel(ctx, P - 8, P - 8, panelW, panelH);

    // Title
    ctx.fillStyle    = '#f0d040';
    ctx.font         = 'bold 26px sans-serif';
    ctx.textAlign    = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Case Club: Kindness Quest', P + 4, P + 4);

    // Level
    ctx.fillStyle = '#ffffff';
    ctx.font      = 'bold 18px sans-serif';
    ctx.fillText(`Level ${player.level}`, P + 4, P + 36);

    // HP label + bar
    ctx.fillStyle = '#ffaaaa';
    ctx.font      = '15px sans-serif';
    ctx.fillText('❤  HP', P + 4, P + 64);

    const hpBarX = P + 60;
    const hpBarY = P + 62;
    this._drawBar(ctx,
      hpBarX, hpBarY,
      GameConfig.UI.HP_BAR_WIDTH, GameConfig.UI.HP_BAR_HEIGHT,
      player.hp / player.maxHp,
      GameConfig.UI.COLOR_HP_BG,
      player.hp / player.maxHp > 0.5 ? GameConfig.UI.COLOR_HP_FILL
        : player.hp / player.maxHp > 0.25 ? '#e08020' : '#cc2020'
    );
    ctx.fillStyle    = '#ffffff';
    ctx.font         = '13px sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(
      `${Math.ceil(player.hp)} / ${player.maxHp}`,
      hpBarX + GameConfig.UI.HP_BAR_WIDTH / 2, hpBarY + 4
    );

    // XP label + bar
    ctx.fillStyle    = '#aaffaa';
    ctx.font         = '15px sans-serif';
    ctx.textAlign    = 'left';
    ctx.fillText('✦  XP', P + 4, P + 100);

    const xpBarX = P + 60;
    const xpBarY = P + 98;
    this._drawBar(ctx,
      xpBarX, xpBarY,
      GameConfig.UI.XP_BAR_WIDTH, GameConfig.UI.XP_BAR_HEIGHT,
      player.xp / player.xpThreshold,
      GameConfig.UI.COLOR_XP_BG,
      GameConfig.UI.COLOR_XP_FILL
    );
    ctx.fillStyle    = '#ffffff';
    ctx.font         = '13px sans-serif';
    ctx.textAlign    = 'center';
    ctx.fillText(
      `${player.xp} / ${player.xpThreshold}`,
      xpBarX + GameConfig.UI.XP_BAR_WIDTH / 2, xpBarY + 1
    );

    // -----------------------------------------------
    // TOP-RIGHT PANEL: Timer + stats
    // -----------------------------------------------
    const timerPanelW = 270, timerPanelH = 150;
    this._drawPanel(ctx, W - P - timerPanelW - 8, P - 8, timerPanelW, timerPanelH);

    const minutes = Math.floor(elapsedTime / 60);
    const seconds = Math.floor(elapsedTime % 60);
    const timeStr = `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;

    ctx.fillStyle    = '#f0f0f0';
    ctx.font         = 'bold 44px monospace';
    ctx.textAlign    = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(timeStr, W - P, P + 4);

    // Chaos Calmed counter
    ctx.fillStyle = '#ffe080';
    ctx.font      = 'bold 18px sans-serif';
    ctx.fillText(`✨ ${chaosCalmed} Calmed`, W - P, P + 58);

    ctx.fillStyle = '#aaaaaa';
    ctx.font      = '13px sans-serif';
    ctx.fillText(`FPS: ${fps}`, W - P, P + 86);

    ctx.fillStyle = '#888888';
    ctx.font      = '12px sans-serif';
    ctx.fillText(
      `${Math.round(player.x)}, ${Math.round(player.y)}`,
      W - P, P + 104
    );

    // -----------------------------------------------
    // BOTTOM-CENTER: Active ability charge bar
    // -----------------------------------------------
    const ability    = AbilitySystem.getPrimaryAbility();
    const charge     = ability ? ability.chargePercent : 1;
    const abilityBarW = 320, abilityBarH = 34;
    const abilityBarX = W / 2 - abilityBarW / 2;
    const abilityBarY = H - P - abilityBarH;

    this._drawPanel(ctx, abilityBarX - 14, abilityBarY - 26, abilityBarW + 28, abilityBarH + 36);

    ctx.fillStyle    = '#88ccff';
    ctx.font         = 'bold 13px sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(ability ? `✨ ${ability.name}` : '✨ Listening Beam', W / 2, abilityBarY - 22);

    // Bar background
    ctx.fillStyle = '#1a3060';
    ctx.fillRect(abilityBarX, abilityBarY, abilityBarW, abilityBarH);

    // Bar fill — glows bright when ready
    const barColor = charge >= 1 ? '#60c0ff' : '#2060c0';
    ctx.fillStyle  = barColor;
    ctx.fillRect(abilityBarX, abilityBarY, abilityBarW * charge, abilityBarH);

    // Shimmer on ready bar
    if (charge >= 1) {
      const shimmerGrad = ctx.createLinearGradient(abilityBarX, 0, abilityBarX + abilityBarW, 0);
      shimmerGrad.addColorStop(0,   'rgba(255,255,255,0)');
      shimmerGrad.addColorStop(0.5, 'rgba(255,255,255,0.25)');
      shimmerGrad.addColorStop(1,   'rgba(255,255,255,0)');
      ctx.fillStyle = shimmerGrad;
      ctx.fillRect(abilityBarX, abilityBarY, abilityBarW, abilityBarH);
    }

    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth   = 1;
    ctx.strokeRect(abilityBarX, abilityBarY, abilityBarW, abilityBarH);

    ctx.fillStyle    = '#ffffff';
    ctx.font         = charge >= 1 ? 'bold 16px sans-serif' : '14px sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      charge >= 1 ? 'READY' : 'Charging…',
      W / 2, abilityBarY + abilityBarH / 2
    );

    // -----------------------------------------------
    // Floating texts
    // -----------------------------------------------
    this._updateAndDrawFloatingTexts(ctx, dt);

    // -----------------------------------------------
    // Move hint (fades out after 5s)
    // -----------------------------------------------
    if (elapsedTime < 5) {
      const alpha = elapsedTime < 4 ? 1 : (5 - elapsedTime);
      ctx.globalAlpha = alpha;
      ctx.fillStyle   = 'rgba(0,0,0,0.55)';
      ctx.fillRect(W/2 - 240, H/2 + 200, 480, 44);
      ctx.fillStyle    = '#ffffff';
      ctx.font         = 'bold 20px sans-serif';
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Move with  WASD  or  Arrow Keys', W/2, H/2 + 222);
      ctx.globalAlpha = 1;
    }
  },

  // Reusable bar (HP, XP, charge)
  _drawBar(ctx, x, y, w, h, pct, bgColor, fillColor) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = fillColor;
    ctx.fillRect(x, y, w * Math.min(pct, 1), h);
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth   = 1;
    ctx.strokeRect(x, y, w, h);
  },

  // Rounded semi-transparent dark panel
  _drawPanel(ctx, x, y, w, h) {
    const r = 10;
    ctx.fillStyle = GameConfig.UI.COLOR_PANEL_BG;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y,     x + w, y + r,     r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x,     y + h, x,     y + h - r, r);
    ctx.lineTo(x,     y + r);
    ctx.arcTo(x,     y,     x + r, y,         r);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth   = 1;
    ctx.stroke();
  },

  _updateAndDrawFloatingTexts(ctx, dt) {
    this.floatingTexts = this.floatingTexts.filter(ft => {
      ft.timer += dt;
      ft.y     += ft.vy * dt;
      const alpha = 1 - ft.timer / ft.duration;
      if (ft.timer >= ft.duration) return false;

      ctx.globalAlpha  = alpha;
      ctx.font         = 'bold 22px sans-serif';
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);

      ctx.globalAlpha = 1;
      return true;
    });
  },

};
