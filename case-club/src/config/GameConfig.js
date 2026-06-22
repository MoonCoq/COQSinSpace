// =============================================
// GameConfig.js — Single source of truth for
// all tunable constants. Change a value here
// and it takes effect everywhere in the game.
// =============================================

const GameConfig = {

  // ── Canvas & Resolution ─────────────────────────────────────────────────────
  // The game always renders at 1920×1080 internally, then CSS scales it to fit
  // the browser window while keeping the 16:9 aspect ratio.
  INTERNAL_WIDTH:  1920,
  INTERNAL_HEIGHT: 1080,
  TARGET_FPS:      60,

  // ── World ────────────────────────────────────────────────────────────────────
  // The scrollable world is 2× the screen in each dimension.
  WORLD_WIDTH:  3840,
  WORLD_HEIGHT: 2160,

  // ── Case the Wolf ────────────────────────────────────────────────────────────
  CASE: {
    SPRITE_SIZE:            182,   // Source sprite square size (px)
    // Collision radius is much smaller than the sprite so the game feels fair.
    // A hit only counts if a creature touches this inner circle, not the artwork.
    COLLISION_RADIUS:        28,
    SPEED:                  220,   // Movement speed (px/s)
    MAX_HP:                 100,   // Maximum Courage Points
    START_HP:               100,   // Courage at the start of each run
    START_LEVEL:              1,
    START_XP:                 0,   // XP system placeholder — not yet active
    PICKUP_RADIUS:           80,   // Radius for collecting Kindness Sparks (future)
    INVINCIBILITY_DURATION:  1.2,  // Seconds of protection after being touched
    FLASH_SPEED:             22,   // Flicker frequency during invincibility (higher = faster)
  },

  // ── Chaos Creatures ──────────────────────────────────────────────────────────
  CREATURES: {
    MAX_ACTIVE: 80,   // Hard cap — prevents slowdowns in long sessions

    GRUMBLE_PUFF: {
      HP:             40,
      SPEED:          65,
      RADIUS:         30,    // Collision radius (circle used for hit detection)
      DISPLAY_RADIUS: 42,    // Visual radius — larger than collision for fair gameplay
      COURAGE_IMPACT: 15,    // Courage Points Case loses per contact hit
      SPAWN_WEIGHT:   1.0,   // Relative spawn frequency (higher = appears more often)
      XP_DROP:        10,    // Kindness Sparks XP value when calmed (future)
    },

    RUSH_BAT: {
      HP:             20,
      SPEED:          135,
      RADIUS:         18,
      DISPLAY_RADIUS: 26,
      COURAGE_IMPACT: 10,
      SPAWN_WEIGHT:   0.6,
      XP_DROP:        15,    // Faster creature rewards a bit more XP
    },
  },

  // ── Kindness Abilities ───────────────────────────────────────────────────────
  ABILITIES: {
    LISTENING_BEAM: {
      COOLDOWN:           0.6,    // Seconds between shots
      KINDNESS_POWER:     20,     // How much kindness the beam delivers per hit
      PROJECTILE_SPEED:   520,    // Pixels per second
      PROJECTILE_RADIUS:  10,     // Collision circle of the projectile
      PROJECTILE_MAX_AGE: 2.5,    // Seconds before projectile despawns if nothing hit
    },
  },

  // ── Knockback ────────────────────────────────────────────────────────────────
  KNOCKBACK: {
    FORCE:    300,   // Initial velocity applied when a projectile hits a creature (px/s)
    FRICTION:  14,   // How quickly knockback decays (higher = shorter slide)
  },

  // ── Screen Shake ─────────────────────────────────────────────────────────────
  SCREEN_SHAKE: {
    DAMAGE_INTENSITY: 5,     // Max pixel offset on Courage loss
    DAMAGE_DURATION:  0.18,  // Seconds
  },

  // ── Spawner ──────────────────────────────────────────────────────────────────
  SPAWNER: {
    START_INTERVAL:    2.5,   // Starting seconds between spawns
    MIN_INTERVAL:      0.4,   // Fastest possible spawn rate
    INTERVAL_STEP:     0.05,  // Interval reduction every STEP_DURATION seconds
    STEP_DURATION:     30,    // Seconds per escalation step
    SPAWN_MARGIN:      80,    // Pixels outside camera edge where creatures spawn
    WORLD_MARGIN:      40,    // Min distance from world border
    RUSH_BAT_INTRO:    30,    // Seconds before RushBats first appear
    RUSH_BAT_RAMP:     60,    // Seconds before RushBat rate increases
    RUSH_BAT_RATE_1:   0.20,  // RushBat chance at RUSH_BAT_INTRO
    RUSH_BAT_RATE_2:   0.40,  // RushBat chance at RUSH_BAT_RAMP
  },

  // ── XP & Leveling ────────────────────────────────────────────────────────────
  // Placeholder values — leveling system not yet active.
  XP: {
    BASE_THRESHOLD: 100,
    SCALE_FACTOR:   1.18,  // Each level needs 18% more XP than the last
  },

  // ── UI ───────────────────────────────────────────────────────────────────────
  UI: {
    PADDING:       24,
    HP_BAR_WIDTH:  300,
    HP_BAR_HEIGHT: 22,
    XP_BAR_WIDTH:  400,
    XP_BAR_HEIGHT: 16,

    COLOR_HP_BG:    '#3a0e0e',
    COLOR_HP_HIGH:  '#e84040',
    COLOR_HP_MID:   '#e07020',
    COLOR_HP_LOW:   '#cc2020',
    COLOR_XP_BG:    '#1a2a10',
    COLOR_XP_FILL:  '#60d020',
    COLOR_PANEL_BG: 'rgba(10, 20, 40, 0.78)',

    CREATURE_BAR_H: 5,   // Height of the Courage bar above each creature (px)
  },

  // ── Environment ──────────────────────────────────────────────────────────────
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
