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
    // BOTTOM-LEFT: Badge panel
    // -----------------------------------------------
    this._drawBadgePanel(ctx, W, H, P);

    // -----------------------------------------------
    // BOTTOM-CENTER: Ability panel (all learned abilities)
    // -----------------------------------------------
    this._drawAbilityPanel(ctx, W, H, P);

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

  // ── Badge Panel ──────────────────────────────────────────────────────────────
  _drawBadgePanel(ctx, W, H, P) {
    const owned = BadgeSystem.getOwned();
    if (owned.length === 0) return;

    const lineH  = 22;
    const panelW = 248;
    const panelH = owned.length * lineH + 18;
    const panelX = P - 8;
    const panelY = H - P - panelH - 86;   // sits just above the ability panel gap

    this._panel(ctx, panelX, panelY, panelW, panelH);

    // "Badges" header line
    ctx.fillStyle    = '#ffd040';
    ctx.font         = 'bold 12px sans-serif';
    ctx.textAlign    = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Case Club Badges', panelX + 10, panelY + 5);

    for (let i = 0; i < owned.length; i++) {
      const badge = owned[i];
      const level = BadgeSystem.getLevel(badge.id);
      const y     = panelY + 6 + (i + 1) * lineH - 4;

      ctx.fillStyle = '#c8e8ff';
      ctx.font      = '13px sans-serif';
      ctx.fillText(`${badge.icon}  ${badge.displayName}`, panelX + 10, y);

      // Level badge (right-aligned)
      ctx.fillStyle = '#ffe080';
      ctx.font      = 'bold 12px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`Lv.${level}`, panelX + panelW - 10, y);

      ctx.textAlign = 'left';
    }
  },

  // ── Ability Panel ────────────────────────────────────────────────────────────
  _drawAbilityPanel(ctx, W, H, P) {
    const abilities = AbilitySystem.abilities;
    if (!abilities || abilities.length === 0) return;

    const slotW  = 190;
    const slotH  = 68;
    const gap    = 10;
    const totalW = abilities.length * slotW + (abilities.length - 1) * gap;
    const startX = W / 2 - totalW / 2;
    const panelY = H - P - slotH;

    // Draw each ability slot
    for (let i = 0; i < abilities.length; i++) {
      const ability = abilities[i];
      const slotX   = startX + i * (slotW + gap);
      const charge  = ability.chargePercent;
      const ready   = charge >= 1;

      // Slot background
      ctx.fillStyle = ready ? 'rgba(10, 40, 80, 0.92)' : 'rgba(8, 18, 40, 0.85)';
      ctx.beginPath();
      ctx.roundRect(slotX, panelY, slotW, slotH, 10);
      ctx.fill();

      // Border — glows when ready
      ctx.strokeStyle = ready ? 'rgba(100, 200, 255, 0.8)' : 'rgba(255,255,255,0.15)';
      ctx.lineWidth   = ready ? 2 : 1;
      ctx.beginPath();
      ctx.roundRect(slotX, panelY, slotW, slotH, 10);
      ctx.stroke();

      // Ability name
      ctx.fillStyle    = ready ? '#b0e8ff' : '#778899';
      ctx.font         = `bold 13px sans-serif`;
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(ability.name, slotX + slotW / 2, panelY + 7);

      // Level badge
      ctx.fillStyle = ready ? '#ffd040' : '#556677';
      ctx.font      = '11px sans-serif';
      ctx.fillText(`Lv ${ability.level}`, slotX + slotW / 2, panelY + 24);

      // Charge bar background
      const barX = slotX + 10;
      const barY = panelY + slotH - 18;
      const barW = slotW - 20;
      const barH = 10;
      ctx.fillStyle = '#0a1a30';
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW, barH, 4);
      ctx.fill();

      // Charge bar fill
      ctx.fillStyle = ready ? '#60c0ff' : '#2060a0';
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW * Math.min(charge, 1), barH, 4);
      ctx.fill();

      // "READY" text on bar
      if (ready) {
        const shimmer = ctx.createLinearGradient(barX, 0, barX + barW, 0);
        shimmer.addColorStop(0,   'rgba(255,255,255,0)');
        shimmer.addColorStop(0.5, 'rgba(255,255,255,0.35)');
        shimmer.addColorStop(1,   'rgba(255,255,255,0)');
        ctx.fillStyle = shimmer;
        ctx.beginPath();
        ctx.roundRect(barX, barY, barW, barH, 4);
        ctx.fill();

        ctx.fillStyle    = '#ffffff';
        ctx.font         = 'bold 9px sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText('READY', slotX + slotW / 2, barY + barH / 2);
      }

      // Bar border
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth   = 1;
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW, barH, 4);
      ctx.stroke();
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

  // ── Level-Up Screen ───────────────────────────────────────────────────────────
  // upgradeCardRects is updated each draw so Game.js can do click detection
  upgradeCardRects: [],

  drawLevelUp(ctx, player, upgrades, game) {
    const W = GameConfig.INTERNAL_WIDTH;
    const H = GameConfig.INTERNAL_HEIGHT;

    // Dark overlay behind the cards
    ctx.fillStyle = 'rgba(5, 12, 35, 0.88)';
    ctx.fillRect(0, 0, W, H);

    // Animated star shimmer in the background
    const shimmerPhase = Date.now() / 800;
    for (let i = 0; i < 16; i++) {
      const sx    = W * 0.1 + (i % 4) * W * 0.27;
      const sy    = 80 + Math.floor(i / 4) * 240;
      const alpha = 0.06 + Math.abs(Math.sin(shimmerPhase + i)) * 0.08;
      ctx.fillStyle = `rgba(200, 220, 255, ${alpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Title — varies based on what kinds of choices are being offered
    const titleStr = this._getLevelUpTitle(upgrades);
    ctx.fillStyle    = '#ffd040';
    ctx.font         = 'bold 52px sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(titleStr, W / 2, 40);

    // Level badge
    ctx.fillStyle = '#c8e8ff';
    ctx.font      = 'bold 28px sans-serif';
    ctx.fillText(`Now at Level ${player.level}`, W / 2, 112);

    // Hint text
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font      = '20px sans-serif';
    ctx.fillText('Choose one to keep growing!', W / 2, 154);

    // --- Upgrade cards ---
    const cardW   = 510;
    const cardH   = 380;
    const gap     = 45;
    const totalW  = upgrades.length * cardW + (upgrades.length - 1) * gap;
    const startX  = W / 2 - totalW / 2;
    const cardY   = 200;

    this.upgradeCardRects = [];

    for (let i = 0; i < upgrades.length; i++) {
      const cardX = startX + i * (cardW + gap);
      this.upgradeCardRects.push({ x: cardX, y: cardY, w: cardW, h: cardH });
      this._drawUpgradeCard(ctx, cardX, cardY, cardW, cardH, upgrades[i], i + 1, game);
    }
  },

  // Choose a friendly level-up title based on what's being offered this screen.
  _getLevelUpTitle(upgrades) {
    const hasBadge        = upgrades.some(u => u.category === 'badge');
    const hasLearnAbility = upgrades.some(u => u.type === 'learn_ability');

    if (hasBadge && hasLearnAbility) return '✨  Case is Growing Stronger!  ✨';
    if (hasBadge && !hasLearnAbility) return '✨  Case Earned a Club Badge!  ✨';
    if (hasLearnAbility)               return '✨  Case Learned a New Ability!  ✨';
    return '✨  Case Learned a New Way to Help!  ✨';
  },

  _drawUpgradeCard(ctx, x, y, w, h, def, keyNum, game) {
    const currentLevel = UpgradeSystem.getCurrentLevel(def.id);
    const effectText   = UpgradeSystem.getEffectText(def, game);
    const isInstant    = def.isInstant;

    // Card background
    ctx.fillStyle = 'rgba(15, 28, 65, 0.95)';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 18);
    ctx.fill();

    // Border colour: warm amber for badges, gold for abilities
    const isBadge      = def.category === 'badge';
    const borderColor  = isBadge ? '#e8a040' : '#c8a030';
    const accentColor  = isBadge ? 'rgba(255, 160, 40,' : 'rgba(255, 200, 40,';

    ctx.strokeStyle = borderColor;
    ctx.lineWidth   = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 18);
    ctx.stroke();

    // Top accent stripe
    const accentGrad = ctx.createLinearGradient(x, y, x + w, y);
    accentGrad.addColorStop(0,   `${accentColor} 0)`);
    accentGrad.addColorStop(0.5, `${accentColor} 0.3)`);
    accentGrad.addColorStop(1,   `${accentColor} 0)`);
    ctx.fillStyle = accentGrad;
    ctx.fillRect(x, y, w, 4);

    // Icon (large, centered)
    ctx.font         = '72px sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(def.icon, x + w / 2, y + 22);

    // Name
    ctx.fillStyle    = '#ffffff';
    ctx.font         = 'bold 26px sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(def.name, x + w / 2, y + 108);

    // Divider
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth   = 1;
    ctx.beginPath();
    ctx.moveTo(x + 40, y + 148);
    ctx.lineTo(x + w - 40, y + 148);
    ctx.stroke();

    // Description
    ctx.fillStyle    = '#aabbcc';
    ctx.font         = '18px sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(def.description, x + w / 2, y + 162);

    // Level indicator
    if (def.type === 'learn_ability') {
      ctx.fillStyle = '#80ffcc';
      ctx.font      = 'bold 15px sans-serif';
      ctx.fillText('NEW ABILITY', x + w / 2, y + 202);
    } else if (def.category === 'badge' && currentLevel === 0) {
      ctx.fillStyle = '#ffd080';
      ctx.font      = 'bold 15px sans-serif';
      ctx.fillText('NEW BADGE', x + w / 2, y + 202);
    } else if (!isInstant) {
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.font      = '15px sans-serif';
      ctx.fillText(`Level ${currentLevel}  →  ${currentLevel + 1}`, x + w / 2, y + 202);
    }

    // Effect text (what this pick actually does)
    ctx.fillStyle = '#60e8ff';
    ctx.font      = 'bold 20px sans-serif';
    ctx.fillText(effectText, x + w / 2, y + 232);

    // Key hint button at the bottom
    const btnW = 200, btnH = 48;
    const btnX = x + w / 2 - btnW / 2;
    const btnY = y + h - 72;

    ctx.fillStyle = '#1a4a8a';
    ctx.beginPath();
    ctx.roundRect(btnX, btnY, btnW, btnH, 10);
    ctx.fill();
    ctx.strokeStyle = '#4488cc';
    ctx.lineWidth   = 1.5;
    ctx.stroke();

    ctx.fillStyle    = '#ffffff';
    ctx.font         = 'bold 20px sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(`Press  [${keyNum}]`, x + w / 2, btnY + btnH / 2);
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
