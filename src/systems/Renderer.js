// =============================================
// Renderer.js — Draws everything to the canvas
// each frame, in the correct order.
// =============================================

const Renderer = {

  init() {},

  draw(ctx, game) {
    const camera = game.camera;

    // Expose camera offset for ProceduralSprites helpers
    window._cameraX = camera.x + ScreenShake.offsetX;
    window._cameraY = camera.y + ScreenShake.offsetY;

    ctx.save();
    ctx.translate(-window._cameraX, -window._cameraY);

    // World boundary
    ProceduralSprites.drawWorldBounds(ctx, camera, GameConfig.WORLD_WIDTH, GameConfig.WORLD_HEIGHT);

    // Collect all y-sortable entities
    const entities = [];
    for (const c of game.creatures)  if (c.active) entities.push(c);
    entities.push(game.player);

    // Y-sort
    entities.sort((a, b) => a.y - b.y);

    // Draw each entity
    for (const e of entities) {
      if (e instanceof CasePlayer) {
        e.draw(ctx, camera);
      } else {
        e.draw(ctx, camera);
      }
    }

    // Projectiles (on top of entities)
    for (const pr of game.projectiles) {
      if (pr.active) ProceduralSprites.drawProjectile(ctx, pr);
    }

    // Effects
    for (const e of game.effects) {
      if (!e.active) continue;
      if (e instanceof CalmingEffect) ProceduralSprites.drawCalmingEffect(ctx, e);
      else if (e instanceof CalmPulse) ProceduralSprites.drawCalmPulse(ctx, e);
    }

    // Sparks
    for (const s of game.sparks) {
      if (s.active) ProceduralSprites.drawSpark(ctx, s);
    }

    // Floating texts
    for (const ft of game.floatTexts) {
      ctx.save();
      ctx.globalAlpha = 1 - ft.timer / ft.duration;
      ctx.fillStyle   = ft.color;
      ctx.font        = 'bold 28px sans-serif';
      ctx.textAlign   = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }

    ctx.restore();
  },

};
