// =============================================
// UISystem.js — All HUD + overlay UI in screen
// space. Never affected by camera or shake.
//
// Exports two public methods:
//   draw()         — called every frame during gameplay
//   drawGameOver() — called when player is defeated
// =============================================

const UISystem = {

  // ── Main HUD ─────────────────────────────────────────────────────────────────
  draw(ctx, player, elapsedTime, fps, chaosCalmed, dt) {
    const W = GameConfig.INTERNAL_WIDTH;
    const H = GameConfig.INTERNAL_HEIGHT;
    const P = GameConfig.UI.PADDING;

    // -----------------------------------------------
    // TOP-LEFT: Title + Courage + XP
    // -----------------------------------------------
    const panelW = 420, panelH = 178;
    this._panel(ctx, P - 8, P - 8, panelW, panelH);

    // Title
    ctx.fillStyle    = '#f0d040';
    ctx.font         = 'bold 26px sans-serif';
    ctx.textAlign    = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Case Club: Kindness Quest', P + 4, P + 4);

    // Level badge
    ctx.fillStyle = '#ffffff';
    ctx.font      = 'bold 18px sans-serif';
    ctx.fillText(`Level ${player.level}`, P + 4, P + 36);

    // Courage label
    const hpPct   = player.hp / player.maxHp;
    const hpColor = hpPct > 0.6 ? GameConfig.UI.COLOR_HP_HIGH
                  : hpPct > 0.3 ? GameConfig.UI.COLOR_HP_MID
                  : GameConfig.UI.COLOR_HP_LOW;

    ctx.fillStyle = '#ffb0b0';
    ctx.font      = 'bold 15px sans-serif';
    ctx.fillText('❤  Courage', P + 4, P + 64);

    // Courage bar
    const hpBarX = P + 112;
    const hpBarY = P + 62;
    const hpBarW = GameConfig.UI.HP_BAR_WIDTH;
    const hpBarH = GameConfig.UI.HP_BAR_HEIGHT;

    this._bar(ctx, hpBarX, hpBarY, hpBarW, hpBarH, hpPct,
              GameConfig.UI.COLOR_HP_BG, hpColor);

    // Courage text value inside bar
    ctx.fillStyle    = '#ffffff';
    ctx.font         = 'bold 13px sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(
      `${Math.ceil(player.hp)} / ${player.maxHp}`,
      hpBarX + hpBarW / 2, hpBarY + 4
    );

    // Low Courage warning pulse
    if (hpPct < 0.3) {
      const pulse = 0.4 + Math.abs(Math.sin(Date.now() / 300)) * 0.5;
      ctx.fillStyle = `rgba(220, 40, 40, ${pulse * 0.18})`;
      ctx.fillRect(0, 0, W, H);
    }

    // XP label + bar
    ctx.fillStyle    = '#aaffaa';
    ctx.font         = '15px sans-serif';
    ctx.textAlign    = 'left';
    ctx.fillText('✦  XP', P + 4, P + 102);

    const xpBarX = P + 60;
    const xpBarY = P + 100;
    const xpBarW = GameConfig.UI.XP_BAR_WIDTH;
    const xpBarH = GameConfig.UI.XP_BAR_HEIGHT;
    const xpPct  = player.xp / player.xpThreshold;

    this._bar(ctx, xpBarX, xpBarY, xpBarW, xpBarH, xpPct,
              GameConfig.UI.COLOR_XP_BG, GameConfig.UI.COLOR_XP_FILL);

    ctx.fillStyle    = '#ffffff';
    ctx.font         = '13px sans-serif';
    ctx.textAlign    = 'center';
    ctx.fillText(
      `${player.xp} / ${player.xpThreshold}`,
      xpBarX + xpBarW / 2, xpBarY + 1
    );

    // -----------------------------------------------
    // TOP-RIGHT: Timer + Chaos Calmed + debug
    // -----------------------------------------------
    const timerW = 280, timerH = 148;
    this._panel(ctx, W - P - timerW - 8, P - 8, timerW, timerH);

    const mm = Math.floor(elapsedTime / 60);
    const ss = Math.floor(elapsedTime % 60);
    const timeStr = `${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;

    ctx.fillStyle    = '#f0f0f0';
    ctx.font         = 'bold 44px monospace';
    ctx.textAlign    = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(timeStr, W - P, P + 4);

    ctx.fillStyle = '#ffe080';
    ctx.font      = 'bold 20px sans-serif';
    ctx.fillText(`✨ ${chaosCalmed} Calmed`, W - P, P + 58);

    ctx.fillStyle = '#999999';
    ctx.font      = '13px sans-serif';
    ctx.fillText(`FPS: ${fps}`, W - P, P + 90);

    ctx.fillStyle = '#777777';
    ctx.font      = '12px sans-serif';
    ctx.fillText(
      `Pos ${Math.round(player.x)}, ${Math.round(player.y)}`,
      W - P, P + 108
    );

    // -----------------------------------------------
    // BOTTOM-CENTER: Ability charge bar
    // -----------------------------------------------
    const ability    = AbilitySystem.getPrimaryAbility();
    const charge     = ability ? ability.chargePercent : 1;
    const abW = 320, abH = 34;
    const abX = W / 2 - abW / 2;
    const abY = H - P - abH;

    this._panel(ctx, abX - 14, abY - 28, abW + 28, abH + 38);

    ctx.fillStyle    = '#88ccff';
    ctx.font         = 'bold 13px sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(ability ? `✨ ${ability.name}` : '✨ Listening Beam', W / 2, abY - 24);

    // Bar bg
    ctx.fillStyle = '#1a3060';
    ctx.fillRect(abX, abY, abW, abH);

    // Bar fill
    ctx.fillStyle = charge >= 1 ? '#60c0ff' : '#2060c0';
    ctx.fillRect(abX, abY, abW * Math.min(charge, 1), abH);

    // Shimmer when ready
    if (charge >= 1) {
      const shimmer = ctx.createLinearGradient(abX, 0, abX + abW, 0);
      shimmer.addColorStop(0,   'rgba(255,255,255,0)');
      shimmer.addColorStop(0.5, 'rgba(255,255,255,0.28)');
      shimmer.addColorStop(1,   'rgba(255,255,255,0)');
      ctx.fillStyle = shimmer;
      ctx.fillRect(abX, abY, abW, abH);
    }

    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth   = 1;
    ctx.strokeRect(abX, abY, abW, abH);

    ctx.fillStyle    = '#ffffff';
    ctx.font         = charge >= 1 ? 'bold 16px sans-serif' : '14px sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(charge >= 1 ? 'READY' : 'Charging…', W / 2, abY + abH / 2);

    // -----------------------------------------------
    // Move hint (fades after 5s)
    // -----------------------------------------------
    if (elapsedTime < 5) {
      const alpha = elapsedTime < 4 ? 1 : (5 - elapsedTime);
      ctx.globalAlpha = alpha;
      ctx.fillStyle   = 'rgba(0,0,0,0.58)';
      ctx.fillRect(W/2 - 245, H/2 + 200, 490, 44);
      ctx.fillStyle    = '#ffffff';
      ctx.font         = 'bold 20px sans-serif';
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Move with  WASD  or  Arrow Keys', W/2, H/2 + 222);
      ctx.globalAlpha = 1;
    }
  },

  // ── Game Over Overlay ─────────────────────────────────────────────────────────
  drawGameOver(ctx, player, elapsedTime, chaosCalmed) {
    const W = GameConfig.INTERNAL_WIDTH;
    const H = GameConfig.INTERNAL_HEIGHT;

    // Dark vignette overlay
    ctx.fillStyle = 'rgba(5, 10, 30, 0.82)';
    ctx.fillRect(0, 0, W, H);

    // Central card
    const cardW = 700, cardH = 520;
    const cardX = W / 2 - cardW / 2;
    const cardY = H / 2 - cardH / 2;

    this._panel(ctx, cardX, cardY, cardW, cardH);

    // Decorative star burst
    ctx.save();
    ctx.translate(W / 2, cardY + 90);
    ctx.fillStyle = 'rgba(255, 220, 40, 0.12)';
    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.rotate((i / 12) * Math.PI * 2);
      ctx.fillRect(-3, 0, 6, 90);
      ctx.restore();
    }
    ctx.restore();

    // Title
    ctx.fillStyle    = '#f0d040';
    ctx.font         = 'bold 48px sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Case Club Needs Your Help!', W / 2, cardY + 32);

    // Encouraging subtitle (picks one based on creatures calmed)
    const messages = [
      `You helped calm ${chaosCalmed} chaos creature${chaosCalmed !== 1 ? 's' : ''}!`,
      'Every act of kindness makes Case Club stronger!',
      'Great job helping Case the Wolf!',
      'Case is proud of how hard you tried!',
    ];
    const msgIdx = Math.min(Math.floor(chaosCalmed / 10), messages.length - 1);
    ctx.fillStyle = '#c8e8ff';
    ctx.font      = '26px sans-serif';
    ctx.fillText(messages[msgIdx], W / 2, cardY + 96);

    // Stat divider line
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth   = 1;
    ctx.beginPath();
    ctx.moveTo(cardX + 60, cardY + 148);
    ctx.lineTo(cardX + cardW - 60, cardY + 148);
    ctx.stroke();

    // Stats
    const mm = Math.floor(elapsedTime / 60);
    const ss = Math.floor(elapsedTime % 60);
    const timeStr = `${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;

    const stats = [
      { label: '⏱  Time Survived',         value: timeStr },
      { label: '✨  Chaos Calmed',          value: String(chaosCalmed) },
      { label: '⭐  Level Reached',         value: String(player.level) },
      { label: '📦  Reward Boxes',          value: '— (coming soon)' },
    ];

    let statY = cardY + 170;
    for (const stat of stats) {
      // Label
      ctx.fillStyle    = '#aabbcc';
      ctx.font         = '22px sans-serif';
      ctx.textAlign    = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(stat.label, cardX + 80, statY);

      // Value
      ctx.fillStyle = '#ffffff';
      ctx.font      = 'bold 22px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(stat.value, cardX + cardW - 80, statY);

      // Row divider
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.lineWidth   = 1;
      ctx.beginPath();
      ctx.moveTo(cardX + 80,         statY + 30);
      ctx.lineTo(cardX + cardW - 80, statY + 30);
      ctx.stroke();

      statY += 54;
    }

    // Restart button
    const btnW = 300, btnH = 60;
    const btnX = W / 2 - btnW / 2;
    const btnY = cardY + cardH - 90;

    // Button glow pulse
    const pulse = 0.5 + Math.abs(Math.sin(Date.now() / 600)) * 0.5;
    ctx.fillStyle = `rgba(80, 180, 255, ${pulse * 0.25})`;
    ctx.beginPath();
    ctx.roundRect(btnX - 6, btnY - 6, btnW + 12, btnH + 12, 18);
    ctx.fill();

    ctx.fillStyle = '#2060c0';
    ctx.beginPath();
    ctx.roundRect(btnX, btnY, btnW, btnH, 12);
    ctx.fill();

    ctx.fillStyle = '#88ccff';
    ctx.beginPath();
    ctx.roundRect(btnX, btnY, btnW, btnH / 2.5, [12, 12, 0, 0]);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font      = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('▶  Try Again!', W / 2, btnY + btnH / 2);

    // Keyboard hint
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font      = '16px sans-serif';
    ctx.fillText('Press  R  to restart', W / 2, btnY + btnH + 22);
  },

  // ── Shared helpers ────────────────────────────────────────────────────────────

  // Reusable progress bar
  _bar(ctx, x, y, w, h, pct, bgColor, fillColor) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(x, y, w, h);
    if (pct > 0) {
      ctx.fillStyle = fillColor;
      ctx.fillRect(x, y, w * Math.min(pct, 1), h);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth   = 1;
    ctx.strokeRect(x, y, w, h);
  },

  // Rounded semi-transparent dark panel
  _panel(ctx, x, y, w, h) {
    const r = 12;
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
    ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.lineWidth   = 1;
    ctx.stroke();
  },

};
