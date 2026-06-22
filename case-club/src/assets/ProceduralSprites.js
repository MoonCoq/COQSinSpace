// =============================================
// ProceduralSprites.js — Draws all placeholder
// sprites using canvas 2D shapes.
// Each function draws centered on (0,0) so the
// caller can translate to the right position first.
// Size parameter matches the 182px sprite spec.
// =============================================

const ProceduralSprites = {

  // --- Case the Wolf ---
  // Warm orange-gold cartoon wolf with Case Club badge.
  drawCase(ctx, size, facingLeft) {
    const s = size / 182; // Scale factor so everything works at any size

    ctx.save();
    if (facingLeft) ctx.scale(-1, 1);

    // Body — rounded warm amber shape
    ctx.fillStyle = '#d4823a';
    ctx.beginPath();
    ctx.ellipse(0, 10 * s, 44 * s, 50 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Belly — lighter patch
    ctx.fillStyle = '#f0c080';
    ctx.beginPath();
    ctx.ellipse(0, 18 * s, 26 * s, 32 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = '#d4823a';
    ctx.beginPath();
    ctx.ellipse(0, -42 * s, 38 * s, 36 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ear Left
    ctx.fillStyle = '#d4823a';
    ctx.beginPath();
    ctx.moveTo(-28 * s, -68 * s);
    ctx.lineTo(-14 * s, -90 * s);
    ctx.lineTo(-4  * s, -68 * s);
    ctx.closePath();
    ctx.fill();

    // Ear Right
    ctx.beginPath();
    ctx.moveTo(28 * s, -68 * s);
    ctx.lineTo(14 * s, -90 * s);
    ctx.lineTo(4  * s, -68 * s);
    ctx.closePath();
    ctx.fill();

    // Inner ears — pink
    ctx.fillStyle = '#f0a0a0';
    ctx.beginPath();
    ctx.moveTo(-22 * s, -70 * s);
    ctx.lineTo(-14 * s, -84 * s);
    ctx.lineTo(-8  * s, -70 * s);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(22 * s, -70 * s);
    ctx.lineTo(14 * s, -84 * s);
    ctx.lineTo(8  * s, -70 * s);
    ctx.closePath();
    ctx.fill();

    // Snout
    ctx.fillStyle = '#f0c080';
    ctx.beginPath();
    ctx.ellipse(4 * s, -34 * s, 18 * s, 14 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nose
    ctx.fillStyle = '#2a1a0a';
    ctx.beginPath();
    ctx.ellipse(4 * s, -40 * s, 7 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes — friendly, slightly wide set
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(-14 * s, -50 * s, 9 * s, 10 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(10 * s, -50 * s, 9 * s, 10 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pupils — warm brown
    ctx.fillStyle = '#3a1a08';
    ctx.beginPath();
    ctx.ellipse(-14 * s, -50 * s, 5 * s, 6 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(10 * s, -50 * s, 5 * s, 6 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eye shine
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(-12 * s, -52 * s, 2.5 * s, 2.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(12 * s, -52 * s, 2.5 * s, 2.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Smile
    ctx.strokeStyle = '#2a1a0a';
    ctx.lineWidth = 2.5 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(4 * s, -30 * s, 8 * s, 0.1, Math.PI - 0.1);
    ctx.stroke();

    // Case Club badge (chest)
    ctx.fillStyle = '#f0d020';
    ctx.beginPath();
    ctx.arc(8 * s, 2 * s, 12 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c0a010';
    ctx.lineWidth = 2 * s;
    ctx.stroke();
    // Badge letter C
    ctx.fillStyle = '#804000';
    ctx.font = `bold ${14 * s}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('C', 8 * s, 3 * s);

    // Tail — curled behind body
    ctx.strokeStyle = '#d4823a';
    ctx.lineWidth = 12 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(38 * s, 20 * s);
    ctx.quadraticCurveTo(70 * s, -10 * s, 55 * s, -30 * s);
    ctx.stroke();

    // Tail tip — fluffy cream
    ctx.fillStyle = '#f0e0c0';
    ctx.beginPath();
    ctx.ellipse(55 * s, -33 * s, 9 * s, 7 * s, -0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  },

  // --- Case idle bounce overlay ---
  // Draws a small animated shadow/ground indicator
  drawCaseShadow(ctx, size) {
    const s = size / 182;
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.ellipse(2 * s, 55 * s, 38 * s, 10 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  },

  // --- Generic Tree ---
  drawTree(ctx, trunkH, canopyR, trunkColor, leafColor, leafColor2) {
    // Trunk
    ctx.fillStyle = trunkColor;
    ctx.fillRect(-10, 0, 20, trunkH);

    // Canopy shadow layer
    ctx.fillStyle = leafColor2;
    ctx.beginPath();
    ctx.arc(0, -trunkH + 10, canopyR, 0, Math.PI * 2);
    ctx.fill();

    // Canopy main
    ctx.fillStyle = leafColor;
    ctx.beginPath();
    ctx.arc(-6, -trunkH - 4, canopyR * 0.88, 0, Math.PI * 2);
    ctx.fill();

    // Canopy highlight
    ctx.fillStyle = '#6acd4a';
    ctx.beginPath();
    ctx.arc(-10, -trunkH - 14, canopyR * 0.55, 0, Math.PI * 2);
    ctx.fill();
  },

  // --- Case Club Building ---
  // Drawn with bottom-center at (0, 0)
  drawClubhouse(ctx) {
    const W = 420, H = 260;

    // Main building body
    ctx.fillStyle = GameConfig.ENV.BUILDING_COLOR;
    ctx.fillRect(-W/2, -H, W, H);

    // Roof
    ctx.fillStyle = GameConfig.ENV.BUILDING_ROOF_COLOR;
    ctx.beginPath();
    ctx.moveTo(-W/2 - 20, -H);
    ctx.lineTo(0, -H - 130);
    ctx.lineTo(W/2 + 20, -H);
    ctx.closePath();
    ctx.fill();

    // Roof trim
    ctx.strokeStyle = GameConfig.ENV.BUILDING_TRIM_COLOR;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-W/2 - 20, -H);
    ctx.lineTo(0, -H - 130);
    ctx.lineTo(W/2 + 20, -H);
    ctx.stroke();

    // Window left
    ctx.fillStyle = '#a8d8f0';
    ctx.fillRect(-W/2 + 50, -H + 60, 90, 70);
    ctx.strokeStyle = '#c0a030';
    ctx.lineWidth = 5;
    ctx.strokeRect(-W/2 + 50, -H + 60, 90, 70);
    // Window cross
    ctx.beginPath();
    ctx.moveTo(-W/2 + 95, -H + 60);
    ctx.lineTo(-W/2 + 95, -H + 130);
    ctx.moveTo(-W/2 + 50, -H + 95);
    ctx.lineTo(-W/2 + 140, -H + 95);
    ctx.stroke();

    // Window right
    ctx.fillStyle = '#a8d8f0';
    ctx.fillRect(W/2 - 140, -H + 60, 90, 70);
    ctx.strokeStyle = '#c0a030';
    ctx.lineWidth = 5;
    ctx.strokeRect(W/2 - 140, -H + 60, 90, 70);
    ctx.beginPath();
    ctx.moveTo(W/2 - 95, -H + 60);
    ctx.lineTo(W/2 - 95, -H + 130);
    ctx.moveTo(W/2 - 140, -H + 95);
    ctx.lineTo(W/2 - 50, -H + 95);
    ctx.stroke();

    // Door
    ctx.fillStyle = '#804010';
    ctx.fillRect(-36, -H + 140, 72, H - 140);
    ctx.fillStyle = '#a06030';
    ctx.fillRect(-34, -H + 142, 68, H - 144);
    // Door knob
    ctx.fillStyle = '#f0d020';
    ctx.beginPath();
    ctx.arc(24, -30, 6, 0, Math.PI * 2);
    ctx.fill();

    // Sign above door
    ctx.fillStyle = GameConfig.ENV.BUILDING_TRIM_COLOR;
    ctx.fillRect(-100, -H + 100, 200, 36);
    ctx.strokeStyle = '#a07010';
    ctx.lineWidth = 3;
    ctx.strokeRect(-100, -H + 100, 200, 36);
    ctx.fillStyle = '#3a1a00';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CASE CLUB', 0, -H + 118);

    // Foundation
    ctx.fillStyle = '#c8b888';
    ctx.fillRect(-W/2, -12, W, 12);
  },

  // --- Bush ---
  drawBush(ctx, r, color, color2) {
    ctx.fillStyle = color2 || '#2a7a1a';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color || '#3a9a2a';
    ctx.beginPath();
    ctx.arc(-r * 0.3, -r * 0.2, r * 0.75, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r * 0.3, -r * 0.2, r * 0.75, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#5aba4a';
    ctx.beginPath();
    ctx.arc(-r * 0.15, -r * 0.4, r * 0.45, 0, Math.PI * 2);
    ctx.fill();
  },

  // --- Grumble Puff ---
  // Drawn centered on (worldX, worldY).
  // wobbleTimer: animated float offset
  // squishTimer: subtle squish animation
  // hpRatio: 0..1, creature tints darker as HP drops
  drawGrumblePuff(ctx, worldX, worldY, wobbleTimer, squishTimer, hpRatio) {
    const bob    = Math.sin(wobbleTimer) * 3;
    const squishX = 1 + Math.sin(squishTimer) * 0.06;
    const squishY = 1 - Math.sin(squishTimer) * 0.06;

    ctx.save();
    ctx.translate(worldX, worldY + bob);
    ctx.scale(squishX, squishY);

    const r = 38;  // Visual radius

    // Outer glow when near-full HP
    if (hpRatio > 0.5) {
      ctx.fillStyle = 'rgba(180, 100, 220, 0.18)';
      ctx.beginPath();
      ctx.arc(0, 0, r + 10, 0, Math.PI * 2);
      ctx.fill();
    }

    // Body — purple, desaturates as HP drops
    const purpleAmt = Math.floor(160 * hpRatio + 60);
    ctx.fillStyle = `rgb(${purpleAmt}, 60, ${purpleAmt + 30})`;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // Fluffy bumps around the edge
    ctx.fillStyle = `rgb(${purpleAmt + 20}, 75, ${purpleAmt + 50})`;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + wobbleTimer * 0.3;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, 14, 0, Math.PI * 2);
      ctx.fill();
    }

    // Face — grumpy brow + downturned mouth
    // White eyes
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(-12, -8, 9, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(12, -8, 9, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pupils
    ctx.fillStyle = '#1a0a30';
    ctx.beginPath();
    ctx.ellipse(-11, -7, 5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(13, -7, 5, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Angry brows
    ctx.strokeStyle = '#1a0a30';
    ctx.lineWidth   = 3;
    ctx.lineCap     = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, -18);
    ctx.lineTo(-4,  -14);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(20, -18);
    ctx.lineTo(4,  -14);
    ctx.stroke();

    // Down-turned mouth
    ctx.beginPath();
    ctx.arc(0, 14, 10, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();

    // HP indicator dots along the bottom
    const dotCount  = 4;
    const filledDots = Math.ceil(hpRatio * dotCount);
    for (let i = 0; i < dotCount; i++) {
      const dx = (i - (dotCount - 1) / 2) * 12;
      ctx.fillStyle = i < filledDots ? '#e060ff' : 'rgba(255,255,255,0.25)';
      ctx.beginPath();
      ctx.arc(dx, r - 6, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  },

  // --- Rush Bat ---
  // Fast small orange creature. Drawn at (worldX, worldY).
  // wingTimer: fast wing flap
  // hpRatio: 0..1
  drawRushBat(ctx, worldX, worldY, wingTimer, hpRatio) {
    ctx.save();
    ctx.translate(worldX, worldY);

    const r       = 22;   // Body radius
    const wingFlap = Math.sin(wingTimer) * 0.7;  // Wing angle in radians

    // Wing glow
    ctx.fillStyle = 'rgba(255, 160, 30, 0.15)';
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 3.5, r * 1.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Left wing
    ctx.save();
    ctx.rotate(-wingFlap);
    ctx.fillStyle = `rgba(200, 100, 20, 0.85)`;
    ctx.beginPath();
    ctx.moveTo(-r * 0.4, 0);
    ctx.bezierCurveTo(-r * 2.2, -r * 0.8, -r * 2.8, r * 0.5, -r * 1.2, r * 0.8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Right wing
    ctx.save();
    ctx.rotate(wingFlap);
    ctx.fillStyle = `rgba(200, 100, 20, 0.85)`;
    ctx.beginPath();
    ctx.moveTo(r * 0.4, 0);
    ctx.bezierCurveTo(r * 2.2, -r * 0.8, r * 2.8, r * 0.5, r * 1.2, r * 0.8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Body
    const orangeAmt = Math.floor(200 * hpRatio + 55);
    ctx.fillStyle   = `rgb(${orangeAmt}, ${Math.floor(orangeAmt * 0.5)}, 20)`;
    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * 1.1, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes — wide and surprised-looking
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(-8, -5, 7, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(8, -5, 7, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1a0800';
    ctx.beginPath();
    ctx.ellipse(-7, -4, 4, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(9, -4, 4, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Speed lines behind it
    ctx.strokeStyle = 'rgba(255, 180, 60, 0.4)';
    ctx.lineWidth   = 2;
    ctx.lineCap     = 'round';
    for (let i = 0; i < 3; i++) {
      const ly = (i - 1) * 10;
      ctx.beginPath();
      ctx.moveTo(-r * 1.4, ly);
      ctx.lineTo(-r * 2.4 - i * 6, ly);
      ctx.stroke();
    }

    ctx.restore();
  },

  // --- Kindness Projectiles ---
  // Dispatches to the correct visual based on projectile type.
  drawProjectile(ctx, worldX, worldY, age, type) {
    switch (type) {
      case 'fairness_boomerang': return this._drawBoomerang(ctx, worldX, worldY, age);
      case 'kindness_bubble':    return this._drawBubble(ctx, worldX, worldY, age);
      case 'teamwork_star':      return this._drawStar(ctx, worldX, worldY, age);
      default:                   return this._drawBeam(ctx, worldX, worldY, age);
    }
  },

  // Listening Beam — cyan orb with sparkle cross
  _drawBeam(ctx, worldX, worldY, age) {
    ctx.save();
    ctx.translate(worldX, worldY);

    const pulse = 1 + Math.sin(age * 14) * 0.15;
    const r     = 10 * pulse;

    const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.8);
    grd.addColorStop(0,   'rgba(100, 210, 255, 0.7)');
    grd.addColorStop(0.5, 'rgba(60,  150, 255, 0.35)');
    grd.addColorStop(1,   'rgba(40,  100, 255, 0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#c0f0ff';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(200, 240, 255, 0.8)';
    ctx.lineWidth   = 1.5;
    const cR = r * 1.8;
    ctx.beginPath();
    ctx.moveTo(-cR, 0); ctx.lineTo(cR, 0);
    ctx.moveTo(0, -cR); ctx.lineTo(0, cR);
    ctx.stroke();

    ctx.restore();
  },

  // Fairness Boomerang — spinning yellow/gold crescent shape
  _drawBoomerang(ctx, worldX, worldY, age) {
    ctx.save();
    ctx.translate(worldX, worldY);
    ctx.rotate(age * 7);   // Spins while flying

    const r = 14;

    // Glow
    const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.2);
    grd.addColorStop(0,   'rgba(255, 220, 60, 0.5)');
    grd.addColorStop(0.5, 'rgba(255, 160, 20, 0.25)');
    grd.addColorStop(1,   'rgba(255, 120, 0, 0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Boomerang arc (two arms)
    ctx.strokeStyle = '#ffe060';
    ctx.lineWidth   = 5;
    ctx.lineCap     = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    // Center dot
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  },

  // Kindness Bubble — soft green translucent orb with highlight
  _drawBubble(ctx, worldX, worldY, age) {
    ctx.save();
    ctx.translate(worldX, worldY);

    const r     = 15;
    const pulse = 1 + Math.sin(age * 6) * 0.08;

    // Outer glow
    const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.4 * pulse);
    grd.addColorStop(0,   'rgba(100, 255, 180, 0.4)');
    grd.addColorStop(0.5, 'rgba(60,  200, 140, 0.2)');
    grd.addColorStop(1,   'rgba(40,  150, 100, 0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.4 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Bubble shell (translucent)
    ctx.fillStyle = 'rgba(130, 255, 200, 0.35)';
    ctx.beginPath();
    ctx.arc(0, 0, r * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Bubble rim
    ctx.strokeStyle = 'rgba(180, 255, 220, 0.7)';
    ctx.lineWidth   = 2;
    ctx.beginPath();
    ctx.arc(0, 0, r * pulse, 0, Math.PI * 2);
    ctx.stroke();

    // Highlight glint (upper-left)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.35, -r * 0.35, r * 0.25, r * 0.15, -Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  },

  // Teamwork Star — golden four-point star
  _drawStar(ctx, worldX, worldY, age) {
    ctx.save();
    ctx.translate(worldX, worldY);
    ctx.rotate(age * 5);

    const r = 11;

    // Glow
    const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.5);
    grd.addColorStop(0,   'rgba(255, 230, 80, 0.6)');
    grd.addColorStop(0.5, 'rgba(255, 180, 20, 0.3)');
    grd.addColorStop(1,   'rgba(255, 140,  0, 0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Four-point star shape
    ctx.fillStyle = '#ffd040';
    ctx.beginPath();
    const outer = r, inner = r * 0.4;
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const rad   = i % 2 === 0 ? outer : inner;
      if (i === 0) ctx.moveTo(Math.cos(angle) * rad, Math.sin(angle) * rad);
      else         ctx.lineTo(Math.cos(angle) * rad, Math.sin(angle) * rad);
    }
    ctx.closePath();
    ctx.fill();

    // White center
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  },

};
