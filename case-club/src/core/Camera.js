// =============================================
// Camera.js — Tracks a target (Case) and
// provides the world-to-screen transform.
// The camera smoothly follows its target
// and stays within world bounds.
// =============================================

class Camera {
  constructor(viewWidth, viewHeight, worldWidth, worldHeight) {
    // View dimensions (internal resolution)
    this.viewW = viewWidth;
    this.viewH = viewHeight;

    // World dimensions (total scrollable area)
    this.worldW = worldWidth;
    this.worldH = worldHeight;

    // Camera position = top-left corner of the visible area in world space
    this.x = 0;
    this.y = 0;

    // Smooth follow speed (1.0 = instant, lower = smoother lag)
    this.followSpeed = 0.10;
  }

  // Call each frame with the target world position
  follow(targetX, targetY, dt) {
    // Where the camera wants to be: center the target on screen
    const desiredX = targetX - this.viewW / 2;
    const desiredY = targetY - this.viewH / 2;

    // Smooth toward desired position
    this.x = MathUtils.lerp(this.x, desiredX, this.followSpeed);
    this.y = MathUtils.lerp(this.y, desiredY, this.followSpeed);

    // Clamp so we never show outside the world
    this.x = MathUtils.clamp(this.x, 0, this.worldW - this.viewW);
    this.y = MathUtils.clamp(this.y, 0, this.worldH - this.viewH);
  }

  // Convert a world coordinate to a screen coordinate
  worldToScreen(worldX, worldY) {
    return {
      x: worldX - this.x,
      y: worldY - this.y,
    };
  }

  // Convert a screen coordinate back to world space
  screenToWorld(screenX, screenY) {
    return {
      x: screenX + this.x,
      y: screenY + this.y,
    };
  }

  // Apply camera transform to a canvas context.
  // Call ctx.save() before and ctx.restore() after drawing world objects.
  applyTransform(ctx) {
    ctx.translate(-Math.round(this.x), -Math.round(this.y));
  }
}
