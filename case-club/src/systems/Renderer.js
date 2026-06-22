// =============================================
// Renderer.js — Draws everything to the canvas
// each frame in the correct layer order:
//   1. Background / sky
//   2. World environment (grass, paths, trees, buildings)
//   3. Ground-level world objects (shadows)
//   4. Entities (sparks, creatures, Case)
//   5. Ability effects
//   6. UI (drawn in screen space — not affected by camera)
// =============================================

const Renderer = {

  // Pre-built list of environment objects.
  // Generated once so we don't recalculate every frame.
  trees:   [],
  bushes:  [],

  // Set up environment layout once at startup
  init() {
    this._buildEnvironment();
  },

  _buildEnvironment() {
    const W = GameConfig.WORLD_WIDTH;
    const H = GameConfig.WORLD_HEIGHT;

    // --- Trees ---
    // Scatter trees across the world, avoiding the center plaza
    const treePositions = [
      // Left forest band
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
      // Right forest band
      { x: W-120,  y: 240,  h: 88,  r: 50 },
      { x: W-260,  y: 410,  h: 105, r: 57 },
      { x: W-100,  y: 600,  h: 82,  r: 46 },
      { x: W-320,  y: 760,  h: 112, r: 62 },
      { x: W-150,  y: 940,  h: 96,  r: 52 },
      { x: W-280,  y: 1100, h: 102, r: 56 },
      { x: W-110,  y: 1300, h: 88,  r: 49 },
      { x: W-340,  y: 1460, h: 115, r: 63 },
      { x: W-180,  y: 1640, h: 92,  r: 51 },
      { x: W-90,   y: 1820, h: 100, r: 55 },
      // Top scatter
      { x: 600,  y: 100,  h: 80,  r: 45 },
      { x: 900,  y: 80,   h: 90,  r: 50 },
      { x: 1300, y: 110,  h: 85,  r: 48 },
      { x: 1700, y: 95,   h: 95,  r: 52 },
      { x: 2200, y: 100,  h: 80,  r: 46 },
      { x: 2800, y: 85,   h: 92,  r: 51 },
      { x: 3300, y: 105,  h: 88,  r: 49 },
      // Bottom scatter
      { x: 700,   y: H-80,  h: 85,  r: 48 },
      { x: 1200,  y: H-100, h: 98,  r: 54 },
      { x: 1900,  y: H-85,  h: 82,  r: 46 },
      { x: 2600,  y: H-95,  h: 105, r: 58 },
      { x: 3200,  y: H-75,  h: 90,  r: 50 },
      // Mid-world clusters
      { x: 700,   y: 500,  h: 88,  r: 50 },
      { x: 800,   y: 650,  h: 78,  r: 44 },
      { x: 3000,  y: 800,  h: 102, r: 56 },
      { x: 3100,  y: 650,  h: 90,  r: 50 },
      { x: 700,   y: 1600, h: 95,  r: 53 },
      { x: 3000,  y: 1400, h: 100, r: 55 },
    ];

    this.trees = treePositions;

    // --- Bushes ---
    const bushPositions = [];
    // Scatter bushes semi-randomly along path edges
    for (let i = 0; i < 60; i++) {
      const t = i / 60;
      const side = (i % 2 === 0) ? -1 : 1;
      bushPositions.push({
        x: W/2 + side * (MathUtils.randFloat(120, 280)),
        y: MathUtils.randFloat(200, H - 200),
        r: MathUtils.randFloat(24, 44),
      });
    }
    this.bushes = bushPositions;
  },

  // Main draw call — called every frame by Game.js
  draw(ctx, player, camera) {
    const W = GameConfig.INTERNAL_WIDTH;
    const H = GameConfig.INTERNAL_HEIGHT;

    // --- Layer 1: Sky gradient (screen space) ---
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.45);
    skyGrad.addColorStop(0, GameConfig.ENV.SKY_TOP_COLOR);
    skyGrad.addColorStop(1, GameConfig.ENV.SKY_BOTTOM_COLOR);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    // Everything below here is in WORLD SPACE (camera transform applied)
    ctx.save();
    camera.applyTransform(ctx);

    const WW = GameConfig.WORLD_WIDTH;
    const WH = GameConfig.WORLD_HEIGHT;

    // --- Layer 2: Grass ---
    ctx.fillStyle = GameConfig.ENV.GRASS_COLOR;
    ctx.fillRect(0, 0, WW, WH);

    // Subtle grass stripe pattern
    ctx.fillStyle = GameConfig.ENV.GRASS_DARK_COLOR;
    for (let gx = 0; gx < WW; gx += 120) {
      ctx.fillRect(gx, 0, 60, WH);
    }

    // --- Layer 3: Walking path (vertical center strip) ---
    const pathW = 260;
    const pathX = WW / 2 - pathW / 2;
    ctx.fillStyle = GameConfig.ENV.PATH_EDGE_COLOR;
    ctx.fillRect(pathX - 6, 0, pathW + 12, WH);
    ctx.fillStyle = GameConfig.ENV.PATH_COLOR;
    ctx.fillRect(pathX, 0, pathW, WH);

    // Path dashes
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.setLineDash([40, 40]);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(WW / 2, 0);
    ctx.lineTo(WW / 2, WH);
    ctx.stroke();
    ctx.setLineDash([]);

    // Horizontal path (crossing)
    const hPathY = WH / 2 - 130;
    ctx.fillStyle = GameConfig.ENV.PATH_EDGE_COLOR;
    ctx.fillRect(0, hPathY - 6, WW, pathW + 12);
    ctx.fillStyle = GameConfig.ENV.PATH_COLOR;
    ctx.fillRect(0, hPathY, WW, pathW);

    // --- Layer 4: Plaza / courtyard center ---
    const plazaW = 700, plazaH = 500;
    const plazaX = WW / 2 - plazaW / 2;
    const plazaY = hPathY - plazaH / 2 + pathW / 2;
    ctx.fillStyle = '#d8c8a0';
    ctx.fillRect(plazaX, plazaY, plazaW, plazaH);
    // Plaza border
    ctx.strokeStyle = '#b8a880';
    ctx.lineWidth = 6;
    ctx.strokeRect(plazaX, plazaY, plazaW, plazaH);

    // --- Layer 5: Case Club Building ---
    ctx.save();
    ctx.translate(WW / 2, plazaY + 20);
    ProceduralSprites.drawClubhouse(ctx);
    ctx.restore();

    // --- Layer 6: Bushes (behind trees) ---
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

    // --- Layer 7: Trees (sorted back to front by Y) ---
    const sortedTrees = [...this.trees].sort((a, b) => a.y - b.y);
    for (const t of sortedTrees) {
      ctx.save();
      ctx.translate(t.x, t.y);
      ProceduralSprites.drawTree(
        ctx,
        t.h, t.r,
        GameConfig.ENV.TREE_TRUNK_COLOR,
        GameConfig.ENV.TREE_LEAF_COLOR,
        GameConfig.ENV.TREE_LEAF_COLOR2
      );
      ctx.restore();
    }

    // --- Layer 8: Case shadow (ground) ---
    ctx.save();
    ctx.translate(player.x, player.y);
    ProceduralSprites.drawCaseShadow(ctx, player.spriteSize);
    ctx.restore();

    // --- Layer 9: Case sprite ---
    ctx.save();
    ctx.translate(player.x, player.y + player.bobOffset);
    ProceduralSprites.drawCase(ctx, player.spriteSize, player.facingLeft);
    ctx.restore();

    // --- Layer 10: Ability effects (world space) ---
    AbilitySystem.drawEffects(ctx);

    // Restore to screen space
    ctx.restore();
  },

};
