// =============================================
// GameConfig.js — All tunable constants live here.
// Change values here to tweak feel without
// hunting through multiple files.
// =============================================

const GameConfig = {

  // --- Canvas & Resolution ---
  INTERNAL_WIDTH:  1920,
  INTERNAL_HEIGHT: 1080,
  TARGET_FPS: 60,

  // --- World ---
  // The playable arena is larger than the visible screen.
  // The camera follows Case and shows a 1920x1080 window into this world.
  WORLD_WIDTH:  3840,
  WORLD_HEIGHT: 2160,

  // --- Case the Wolf ---
  CASE: {
    SPRITE_SIZE:       182,    // Source sprite dimensions (square)
    COLLISION_RADIUS:  28,     // Much smaller than sprite for fairness
    SPEED:             220,    // Pixels per second
    MAX_HP:            100,
    START_HP:          100,
    START_LEVEL:       1,
    PICKUP_RADIUS:     80,     // How close a spark must be to auto-collect
  },

  // --- XP & Leveling ---
  XP: {
    BASE_THRESHOLD: 100,       // XP needed for level 2
    SCALE_FACTOR:  1.18,       // Each level costs ~18% more XP than the last
  },

  // --- UI ---
  UI: {
    PADDING:       24,         // Pixels from canvas edge for HUD elements
    HP_BAR_WIDTH:  300,
    HP_BAR_HEIGHT: 22,
    XP_BAR_WIDTH:  400,
    XP_BAR_HEIGHT: 16,
    FONT_SMALL:    '16px sans-serif',
    FONT_MEDIUM:   '20px sans-serif',
    FONT_LARGE:    '28px sans-serif',
    FONT_TITLE:    'bold 22px sans-serif',

    // HUD colors
    COLOR_HP_BG:       '#4a1010',
    COLOR_HP_FILL:     '#e84040',
    COLOR_XP_BG:       '#1a2a10',
    COLOR_XP_FILL:     '#60d020',
    COLOR_HUD_TEXT:    '#ffffff',
    COLOR_HUD_SHADOW:  'rgba(0,0,0,0.6)',
    COLOR_PANEL_BG:    'rgba(10, 20, 40, 0.75)',
  },

  // --- Environment ---
  ENV: {
    GRASS_COLOR:         '#5ab84a',
    GRASS_DARK_COLOR:    '#4aa03a',
    PATH_COLOR:          '#c8a870',
    PATH_EDGE_COLOR:     '#b89860',
    SKY_TOP_COLOR:       '#87ceeb',
    SKY_BOTTOM_COLOR:    '#c8e8ff',
    TREE_TRUNK_COLOR:    '#7a5030',
    TREE_LEAF_COLOR:     '#3a8a2a',
    TREE_LEAF_COLOR2:    '#4aaa3a',
    BUILDING_COLOR:      '#f0e8d0',
    BUILDING_ROOF_COLOR: '#e05030',
    BUILDING_TRIM_COLOR: '#d4a030',
  },

};
