// =============================================
// MathUtils.js — Reusable math helpers.
// All pure functions, no side effects.
// =============================================

const MathUtils = {

  // Linear interpolation between a and b by factor t (0..1)
  lerp(a, b, t) {
    return a + (b - a) * t;
  },

  // Clamp a value between min and max
  clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  },

  // Distance between two points
  distance(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
  },

  // Squared distance — faster when you only need to compare distances
  distanceSq(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return dx * dx + dy * dy;
  },

  // Angle in radians from point A toward point B
  angleTo(x1, y1, x2, y2) {
    return Math.atan2(y2 - y1, x2 - x1);
  },

  // Convert degrees to radians
  toRad(deg) {
    return deg * Math.PI / 180;
  },

  // Random float between min and max
  randFloat(min, max) {
    return min + Math.random() * (max - min);
  },

  // Random integer between min (inclusive) and max (inclusive)
  randInt(min, max) {
    return Math.floor(min + Math.random() * (max - min + 1));
  },

  // Pick a random element from an array
  randFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },

  // Normalize a 2D vector, returns {x, y}
  normalize(x, y) {
    const len = Math.sqrt(x * x + y * y);
    if (len === 0) return { x: 0, y: 0 };
    return { x: x / len, y: y / len };
  },

};
