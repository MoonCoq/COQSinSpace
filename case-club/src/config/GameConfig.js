// =============================================
// GameConfig.js — All tunable constants live here.
// Change a value here and it takes effect everywhere.
// =============================================

const GameConfig = {

  // --- Canvas & Resolution ---
  INTERNAL_WIDTH:  1920,
  INTERNAL_HEIGHT: 1080,
  TARGET_FPS: 60,

  // --- World ---
  WORLD_WIDTH:  3840,
  WORLD_HEIGHT: 2160,

  // --- Case the Wolf ---
  CASE: {
    SPRITE_SIZE:             182,   // Source sprite square size
    COLLISION_RADIUS:         28,   // Much smaller than sprite — keeps game fair
    SPEED:                   220,   // Pixels per second
    MAX_HP:                  100,   // Maximum Courage Points
    START_HP:                100,
    START_LEVEL:               1,
    PICKUP_RADIUS:            80,
    INVINCIBILITY_DURATION:  1.2,   // Seconds of protection after a hit
    FLASH_SPEED:              22,   // Flicker frequency during invincibility (higher = faster)
  },

  // --- Chaos Creatures ---
  CREATURES: {
    MAX_ACTIVE:    80,    // Hard cap — prevents slowdowns in long sessions
    GRUMBLE_PUFF: {
      HP:      40,
      SPEED:   65,
      RADIUS:  30,       // Collision radius
      DISPLAY: 42,       // Visual radius (larger than collision = more forgiving)
      DAMAGE:  15,       // Courage lost per hit
    },
    RUSH_BAT: {
      HP:      20,
      SPEED:   135,
      RADIUS:  18,
      DISPLAY: 26,
      DAMAGE:  10,
    },
  },

  // --- Knockback ---
  KNOCKBACK: {
    FORCE:   300,   // Initial velocity applied on projectile hit
    FRICTION: 14,   // How quickly knockback decays (higher = shorter slide)
  },

  // --- Screen Shake ---
  SCREEN_SHAKE: {
    DAMAGE_INTENSITY: 5,    // Pixels of shake on Courage loss
    DAMAGE_DURATION:  0.18, // Seconds
  },

  // --- XP & Leveling ---
  XP: {
    BASE_THRESHOLD: 100,
    SCALE_FACTOR:   1.18,
  },

  // --- UI ---
  UI: {
    PADDING:       24,
    HP_BAR_WIDTH:  300,
    HP_BAR_HEIGHT: 22,
    XP_BAR_WIDTH:  400,
    XP_BAR_HEIGHT: 16,

    COLOR_HP_BG:       '#3a0e0e',
    COLOR_HP_FILL:     '#e84040',
    COLOR_HP_HIGH:     '#e84040',
    COLOR_HP_MID:      '#e07020',
    COLOR_HP_LOW:      '#cc2020',
    COLOR_XP_BG:       '#1a2a10',
    COLOR_XP_FILL:     '#60d020',
    COLOR_HUD_TEXT:    '#ffffff',
    COLOR_PANEL_BG:    'rgba(10, 20, 40, 0.78)',

    CREATURE_BAR_H:    5,    // Height of the HP bar above each creature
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
