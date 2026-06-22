// =============================================
// UISystem.js — Draws all HUD and overlay UI
// in screen space (no camera transform).
// =============================================

const UISystem = {

  // Floating text particles ("+8 XP", "-10 HP", etc.)
  floatingTexts: [],

  // Add a floating text at a world position
  addFloatingText(text, worldX, worldY, color, camera) {
    const screen = camera.worldToScreen(worldX, worldY);
    this.floatingTexts.push({
      text,
      x:        screen.x,
      y:        screen.y,
      color:    color || '#ffffff',
      alpha:    1,
      vy:       -60,   // Floats upward
      timer:    0,
      duration: 1.2,
    });
  },

  // Main draw — call after all world drawing is done
  draw(ctx, player, elapsedTime, fps) {
    const W  = GameConfig.INTERNAL_WIDTH;
    const H  = GameConfig.INTERNAL_HEIGHT;
    const P  = GameConfig.UI.PADDING;

    // -----------------------------------------------
    // TOP-LEFT PANEL: Title + player vitals
    // -----------------------------------------------
    const panelW = 380, panelH = 170;
    this._drawPanel(ctx, P - 8, P - 8, panelW, panelH);

    // Title
    ctx.fillStyle = '#f0d040';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Case Club: Kindness Quest', P + 4, P + 4);

    // Level
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(`Level ${player.level}`, P + 4, P + 36);

    // HP label
    ctx.fillStyle = '#ffaaaa';
    ctx.font = '15px sans-serif';
    ctx.fillText('❤  HP', P + 4, P + 64);

    // HP bar background
    const hpBarX = P + 60;
    const hpBarY = P + 62;
    ctx.fillStyle = GameConfig.UI.COLOR_HP_BG;
    ctx.fillRect(hpBarX, hpBarY, GameConfig.UI.HP_BAR_WIDTH, GameConfig.UI.HP_BAR_HEIGHT);

    // HP bar fill
    const hpPct = player.hp / player.maxHp;
    const hpColor = hpPct > 0.5 ? GameConfig.UI.COLOR_HP_FILL
                  : hpPct > 0.25 ? '#e08020'
                  : '#cc2020';
    ctx.fillStyle = hpColor;
    ctx.fillRect(hpBarX, hpBarY, GameConfig.UI.HP_BAR_WIDTH * hpPct, GameConfig.UI.HP_BAR_HEIGHT);

    // HP bar border
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(hpBarX, hpBarY, GameConfig.UI.HP_BAR_WIDTH, GameConfig.UI.HP_BAR_HEIGHT);

    // HP value text
    ctx.fillStyle = '#ffffff';
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      `${Math.ceil(player.hp)} / ${player.maxHp}`,
      hpBarX + GameConfig.UI.HP_BAR_WIDTH / 2,
      hpBarY + 4
    );

    // XP label
    ctx.fillStyle = '#aaffaa';
    ctx.font = '15px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('✦  XP', P + 4, P + 100);

    // XP bar background
    const xpBarX = P + 60;
    const xpBarY = P + 98;
    ctx.fillStyle = GameConfig.UI.COLOR_XP_BG;
    ctx.fillRect(xpBarX, xpBarY, GameConfig.UI.XP_BAR_WIDTH, GameConfig.UI.XP_BAR_HEIGHT);

    // XP bar fill
    const xpPct = player.xp / player.xpThreshold;
    ctx.fillStyle = GameConfig.UI.COLOR_XP_FILL;
    ctx.fillRect(xpBarX, xpBarY, GameConfig.UI.XP_BAR_WIDTH * xpPct, GameConfig.UI.XP_BAR_HEIGHT);

    // XP bar border
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(xpBarX, xpBarY, GameConfig.UI.XP_BAR_WIDTH, GameConfig.UI.XP_BAR_HEIGHT);

    // XP value text
    ctx.fillStyle = '#ffffff';
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      `${player.xp} / ${player.xpThreshold}`,
      xpBarX + GameConfig.UI.XP_BAR_WIDTH / 2,
      xpBarY + 1
    );

    // -----------------------------------------------
    // TOP-RIGHT PANEL: Timer + debug info
    // -----------------------------------------------
    const timerPanelW = 260, timerPanelH = 130;
    this._drawPanel(ctx, W - P - timerPanelW - 8, P - 8, timerPanelW, timerPanelH);

    const minutes = Math.floor(elapsedTime / 60);
    const seconds = Math.floor(elapsedTime % 60);
    const timeStr = `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;

    ctx.fillStyle = '#f0f0f0';
    ctx.font = 'bold 42px monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(timeStr, W - P, P + 4);

    ctx.fillStyle = '#aaaaaa';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`FPS: ${fps}`, W - P, P + 54);

    ctx.fillStyle = '#888888';
    ctx.font = '13px sans-serif';
    ctx.fillText(
      `Pos: ${Math.round(player.x)}, ${Math.round(player.y)}`,
      W - P, P + 74
    );

    // -----------------------------------------------
    // BOTTOM-CENTER: Kindness ability charge bar
    // (placeholder — shows "Ready" when implemented)
    // -----------------------------------------------
    const abilityBarW = 320, abilityBarH = 36;
    const abilityBarX = W / 2 - abilityBarW / 2;
    const abilityBarY = H - P - abilityBarH;

    this._drawPanel(ctx, abilityBarX - 12, abilityBarY - 10, abilityBarW + 24, abilityBarH + 20);

    ctx.fillStyle = '#88bbff';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('✨ Kindness Wave', W / 2, abilityBarY - 6);

    // Charge bar (full for now — becomes functional when abilities activate)
    ctx.fillStyle = '#224488';
    ctx.fillRect(abilityBarX, abilityBarY, abilityBarW, abilityBarH);
    ctx.fillStyle = '#4488ff';
    ctx.fillRect(abilityBarX, abilityBarY, abilityBarW, abilityBarH); // 100% charged placeholder
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(abilityBarX, abilityBarY, abilityBarW, abilityBarH);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('READY', W / 2, abilityBarY + 9);

    // -----------------------------------------------
    // Floating texts
    // -----------------------------------------------
    this._updateAndDrawFloatingTexts(ctx);

    // -----------------------------------------------
    // Move hint (fades after 5s)
    // -----------------------------------------------
    if (elapsedTime < 5) {
      const alpha = elapsedTime < 4 ? 1 : (5 - elapsedTime);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(W/2 - 220, H/2 + 200, 440, 44);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Move with  WASD  or  Arrow Keys', W/2, H/2 + 222);
      ctx.globalAlpha = 1;
    }
  },

  // Semi-transparent dark rounded panel background
  _drawPanel(ctx, x, y, w, h) {
    const r = 10;
    ctx.fillStyle = GameConfig.UI.COLOR_PANEL_BG;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
    ctx.fill();

    // Subtle border
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();
  },

  _updateAndDrawFloatingTexts(ctx) {
    const dt = 1 / GameConfig.TARGET_FPS; // Approximate; real dt passed in future
    this.floatingTexts = this.floatingTexts.filter(ft => {
      ft.timer += dt;
      ft.y += ft.vy * dt;
      ft.alpha = 1 - ft.timer / ft.duration;
      if (ft.timer >= ft.duration) return false;

      ctx.globalAlpha = ft.alpha;
      ctx.fillStyle = ft.color;
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Drop shadow
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);

      ctx.globalAlpha = 1;
      return true;
    });
  },

};
