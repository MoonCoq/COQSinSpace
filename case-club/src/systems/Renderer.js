// =============================================
// Renderer.js — Draws everything to the canvas
// in the correct visual layer order:
//
//   1. Sky gradient (screen space)
//   2. Grass + paths + plaza
//   3. Case Club building
//   4. Bushes
//   5. Trees (Y-sorted, back to front)
//   6. Ground shadows
//   7. Creatures + Case (Y-sorted for depth)
//   8. Projectiles
//   9. Calming effects
//  10. UI (screen space — drawn by UISystem)
// =============================================

const Renderer = {

  trees:  [],
  bushes: [],

  init() {
    this._buildEnvironment();
  },

  _buildEnvironment() {
    const W = GameConfig.WORLD_WIDTH;
    const H = GameConfig.WORLD_HEIGHT;

    this.trees = [
      // Left band
      { x: 120,  y: 220,  h: 90,  r: 52 },
      { x: 230,  y: 380,  h: 110, r: 60 },
      { x: 90,   y: 560,  h: 80,  r: 46 },
      { x: 310,  y: 700,  h: 100, r: 55 },
      { x: 140,  y: 880,  h: 95,  r: 50 },
      { x: 270,  y: 1050, h: 105, r: 58 },
      { x: 100,  y: 1250, h: 85,  r: 48 },
      { x: 340,  y: 1400, h: 115, r: 62 },
      { x: 180,  y: 1580, h: 90,  r: 52 },
      { x: 80,   y: 1750, h: 100, r: 56 },
      { x: 310,  y: 1920, h: 110, r: 60 },
      // Right band
      { x: W-120, y: 240,  h: 88,  r: 50 },
      { x: W-260, y: 410,  h: 105, r: 57 },
      { x: W-100, y: 600,  h: 82,  r: 46 },
      { x: W-320, y: 760,  h: 112, r: 62 },
      { x: W-150, y: 940,  h: 96,  r: 52 },
      { x: W-280, y: 1100, h: 102, r: 56 },
      { x: W-110, y: 1300, h: 88,  r: 49 },
      { x: W-340, y: 1460, h: 115, r: 63 },
      { x: W-180, y: 1640, h: 92,  r: 51 },
      { x: W-90,  y: 1820, h: 100, r: 55 },
      // Top scatter
      { x: 600,  y: 100, h: 80, r: 45 },
      { x: 900,  y: 80,  h: 90, r: 50 },
      { x: 1300, y: 110, h: 85, r: 48 },
      { x: 1700, y: 95,  h: 95, r: 52 },
      { x: 2200, y: 100, h: 80, r: 46 },
      { x: 2800, y: 85,  h: 92, r: 51 },
      { x: 3300, y: 105, h: 88, r: 49 },
      // Bottom scatter
      { x: 700,  y: H-80,  h: 85,  r: 48 },
      { x: 1200, y: H-100, h: 98,  r: 54 },
      { x: 1900, y: H-85,  h: 82,  r: 46 },
      { x: 2600, y: H-95,  h: 105, r: 58 },
      { x: 3200, y: H-75,  h: 90,  r: 50 },
      // Mid clusters
      { x: 700,  y: 500,  h: 88,  r: 50 },
      { x: 800,  y: 650,  h: 78,  r: 44 },
      { x: 3000, y: 800,  h: 102, r: 56 },
      { x: 3100, y: 650,  h: 90,  r: 50 },
      { x: 700,  y: 1600, h: 95,  r: 53 },
      { x: 3000, y: 1400, h: 100, r: 55 },
    ];

    // Scatter bushes along path edges
    this.bushes = [];
    for (let i = 0; i < 60; i++) {
      const side = (i % 2 === 0) ? -1 : 1;
      this.bushes.push({
        x: W/2 + side * MathUtils.randFloat(120, 280),
        y: MathUtils.randFloat(200, H - 200),
        r: MathUtils.randFloat(24, 44),
      });
    }
  },

  // Main draw — called every frame by Game.js
  // game = the Game instance (gives access to all entity arrays)
  draw(ctx, game) {
    const { player, camera, creatures, projectiles, effects } = game;
    const W  = GameConfig.INTERNAL_WIDTH;
    const H  = GameConfig.INTERNAL_HEIGHT;
    const WW = GameConfig.WORLD_WIDTH;
    const WH = GameConfig.WORLD_HEIGHT;

    // --- Layer 1: Sky (screen space) ---
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.45);
    skyGrad.addColorStop(0, GameConfig.ENV.SKY_TOP_COLOR);
    skyGrad.addColorStop(1, GameConfig.ENV.SKY_BOTTOM_COLOR);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    // ---- Switch to WORLD SPACE ----
    ctx.save();
    camera.applyTransform(ctx);

    // --- Layer 2: Grass ---
    ctx.fillStyle = GameConfig.ENV.GRASS_COLOR;
    ctx.fillRect(0, 0, WW, WH);

    ctx.fillStyle = GameConfig.ENV.GRASS_DARK_COLOR;
    for (let gx = 0; gx < WW; gx += 120) {
      ctx.fillRect(gx, 0, 60, WH);
    }

    // --- Layer 3: Paths ---
    const pathW = 260;
    const pathX = WW / 2 - pathW / 2;

    ctx.fillStyle = GameConfig.ENV.PATH_EDGE_COLOR;
    ctx.fillRect(pathX - 6, 0, pathW + 12, WH);
    ctx.fillStyle = GameConfig.ENV.PATH_COLOR;
    ctx.fillRect(pathX, 0, pathW, WH);

    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.setLineDash([40, 40]);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(WW / 2, 0);
    ctx.lineTo(WW / 2, WH);
    ctx.stroke();
    ctx.setLineDash([]);

    const hPathY = WH / 2 - 130;
    ctx.fillStyle = GameConfig.ENV.PATH_EDGE_COLOR;
    ctx.fillRect(0, hPathY - 6, WW, pathW + 12);
    ctx.fillStyle = GameConfig.ENV.PATH_COLOR;
    ctx.fillRect(0, hPathY, WW, pathW);

    // --- Layer 4: Plaza ---
    const plazaW = 700, plazaH = 500;
    const plazaX = WW / 2 - plazaW / 2;
    const plazaY = hPathY - plazaH / 2 + pathW / 2;
    ctx.fillStyle   = '#d8c8a0';
    ctx.fillRect(plazaX, plazaY, plazaW, plazaH);
    ctx.strokeStyle = '#b8a880';
    ctx.lineWidth   = 6;
    ctx.strokeRect(plazaX, plazaY, plazaW, plazaH);

    // --- Layer 5: Clubhouse ---
    ctx.save();
    ctx.translate(WW / 2, plazaY + 20);
    ProceduralSprites.drawClubhouse(ctx);
    ctx.restore();

    // --- Layer 6: Bushes ---
    for (const b of this.bushes) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ProceduralSprites.drawBush(
        ctx, b.r,
        GameConfig.ENV.TREE_LEAF_COLOR,
        GameConfig.ENV.TREE_LEAF_COLOR2
      );
      ctx.restore();
    }

    // --- Layer 7: Trees (Y-sorted back to front) ---
    const sortedTrees = [...this.trees].sort((a, b) => a.y - b.y);
    for (const t of sortedTrees) {
      ctx.save();
      ctx.translate(t.x, t.y);
      ProceduralSprites.drawTree(
        ctx, t.h, t.r,
        GameConfig.ENV.TREE_TRUNK_COLOR,
        GameConfig.ENV.TREE_LEAF_COLOR,
        GameConfig.ENV.TREE_LEAF_COLOR2
      );
      ctx.restore();
    }

    // --- Layer 8: Ground shadows ---
    // Case shadow
    ctx.save();
    ctx.translate(player.x, player.y);
    ProceduralSprites.drawCaseShadow(ctx, player.spriteSize);
    ctx.restore();

    // Creature shadows
    for (const c of creatures) {
      if (!c.active) continue;
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y + c.radius * 0.8, c.radius * 0.85, c.radius * 0.25, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Layer 9: Creatures + Case (Y-sorted for depth) ---
    // Build a combined list so Case overlaps creatures correctly
    const drawables = [
      { y: player.y, drawFn: () => {
        ctx.save();
        ctx.translate(player.x, player.y + player.bobOffset);
        ProceduralSprites.drawCase(ctx, player.spriteSize, player.facingLeft);
        ctx.restore();

        // Touch flash: white outline when a creature is touching Case
        if (player.isTouched) {
          ctx.save();
          ctx.translate(player.x, player.y + player.bobOffset);
          ctx.globalAlpha = 0.35;
          ctx.fillStyle   = '#ff4444';
          ctx.beginPath();
          ctx.arc(0, 0, player.collisionR + 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.restore();
        }
      }},
    ];

    for (const c of creatures) {
      if (!c.active) continue;
      drawables.push({ y: c.y, drawFn: () => c.draw(ctx) });
    }

    // Sort by Y so things lower on screen appear in front
    drawables.sort((a, b) => a.y - b.y);
    for (const d of drawables) d.drawFn();

    // --- Layer 10: Projectiles ---
    for (const p of projectiles) {
      if (p.active) p.draw(ctx);
    }

    // --- Layer 11: Calming effects ---
    for (const e of effects) {
      if (e.active) e.draw(ctx);
    }

    // ---- Return to SCREEN SPACE ----
    ctx.restore();
  },

};
