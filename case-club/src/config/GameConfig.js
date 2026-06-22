// =============================================
// GameConfig.js — Single source of truth for
// all tunable constants. Change a value here
// and it takes effect everywhere in the game.
// =============================================

const GameConfig = {

  // ── Canvas & Resolution ─────────────────────────────────────────────────────
  INTERNAL_WIDTH:  1920,
  INTERNAL_HEIGHT: 1080,
  TARGET_FPS:      60,

  // ── World ────────────────────────────────────────────────────────────────────
  WORLD_WIDTH:  3840,
  WORLD_HEIGHT: 2160,

  // ── Case the Wolf ────────────────────────────────────────────────────────────
  CASE: {
    SPRITE_SIZE:            182,
    // Collision radius is much smaller than the sprite so the game feels fair —
    // a hit only counts if a creature reaches this inner circle, not the artwork.
    COLLISION_RADIUS:        28,
    SPEED:                  220,
    MAX_HP:                 100,
    START_HP:               100,
    START_LEVEL:              1,
    // MAGNET_RADIUS: how close Case must be before Kindness Sparks fly toward her
    MAGNET_RADIUS:          200,
    // PICKUP_RADIUS: how close a Spark must be to actually get collected
    PICKUP_RADIUS:           40,
    INVINCIBILITY_DURATION:  1.2,
    FLASH_SPEED:             22,
  },

  // ── Chaos Creatures ──────────────────────────────────────────────────────────
  CREATURES: {
    MAX_ACTIVE: 80,

    GRUMBLE_PUFF: {
      HP:             40,
      SPEED:          65,
      RADIUS:         30,
      DISPLAY_RADIUS: 42,
      COURAGE_IMPACT: 15,
      SPAWN_WEIGHT:   1.0,
      XP_DROP:        10,
      SPARK_TYPE:     'green',   // Spark type dropped when calmed
      SPARK_COUNT:    2,         // Number of sparks dropped
    },

    RUSH_BAT: {
      HP:             20,
      SPEED:          135,
      RADIUS:         18,
      DISPLAY_RADIUS: 26,
      COURAGE_IMPACT: 10,
      SPAWN_WEIGHT:   0.6,
      XP_DROP:        15,
      SPARK_TYPE:     'golden',
      SPARK_COUNT:    1,
    },
  },

  // ── Kindness Abilities ───────────────────────────────────────────────────────
  ABILITIES: {
    LISTENING_BEAM: {
      COOLDOWN:           0.6,
      KINDNESS_POWER:     20,
      PROJECTILE_SPEED:   520,
      PROJECTILE_RADIUS:  10,
      PROJECTILE_MAX_AGE: 2.5,
    },

    FAIRNESS_BOOMERANG: {
      COOLDOWN:        3.5,
      KINDNESS_POWER:  35,
      SPEED:           400,
      RETURN_SPEED:    520,
      RADIUS:          14,
      MAX_RANGE:       620,
      MAX_AGE:         5.0,
    },

    KINDNESS_BUBBLES: {
      COOLDOWN:        2.5,
      KINDNESS_POWER:  18,
      SPEED:           180,
      RADIUS:          15,
      COUNT:           4,
      MAX_AGE:         3.2,
    },

    CALM_CIRCLE: {
      COOLDOWN:        5.5,
      KINDNESS_POWER:  55,
      RADIUS:          320,
      PULSE_DURATION:  0.55,
    },

    TEAMWORK_STARS: {
      COOLDOWN:        2.0,
      KINDNESS_POWER:  25,
      SPEED:           620,
      RADIUS:          11,
      COUNT:           3,
      MAX_AGE:         3.0,
    },
  },

  // ── Knockback ────────────────────────────────────────────────────────────────
  KNOCKBACK: {
    FORCE:    300,
    FRICTION:  14,
  },

  // ── Screen Shake ─────────────────────────────────────────────────────────────
  SCREEN_SHAKE: {
    DAMAGE_INTENSITY: 5,
    DAMAGE_DURATION:  0.18,
  },

  // ── Spawner ──────────────────────────────────────────────────────────────────
  SPAWNER: {
    START_INTERVAL:    2.5,
    MIN_INTERVAL:      0.4,
    INTERVAL_STEP:     0.05,
    STEP_DURATION:     30,
    SPAWN_MARGIN:      80,
    WORLD_MARGIN:      40,
    RUSH_BAT_INTRO:    30,
    RUSH_BAT_RAMP:     60,
    RUSH_BAT_RATE_1:   0.20,
    RUSH_BAT_RATE_2:   0.40,
  },

  // ── Kindness Sparks ──────────────────────────────────────────────────────────
  SPARKS: {
    // Attraction phases: sparks start flying toward Case at MAGNET_RADIUS,
    // and are collected when they reach PICKUP_RADIUS (same as CASE.PICKUP_RADIUS).
    PULL_STRENGTH:  900,    // Acceleration when inside magnet range (px/s²)
    MAX_SPEED:      500,    // Speed cap while being attracted
    FRICTION:         6,    // Drag applied when outside magnet range
    GOLDEN_CHANCE:  0.05,   // Extra golden spark chance on any calmed creature

    BLUE:   { XP_VALUE:  1, COLOR: '#60c0ff', GLOW: 'rgba(80,160,255,0.35)',  RADIUS:  9 },
    GREEN:  { XP_VALUE:  5, COLOR: '#50ff88', GLOW: 'rgba(60,220,120,0.35)',  RADIUS: 11 },
    GOLDEN: { XP_VALUE: 10, COLOR: '#ffd040', GLOW: 'rgba(255,200, 40,0.45)', RADIUS: 13 },
  },

  // ── XP & Leveling ────────────────────────────────────────────────────────────
  // Threshold(level) = BASE_THRESHOLD + (level - 1) * PER_LEVEL
  //   L1→2:  10 XP    L2→3:  20 XP    L3→4:  30 XP
  //   L4→5:  40 XP    L5→6:  50 XP    L10→11: 100 XP
  XP: {
    BASE_THRESHOLD: 10,
    PER_LEVEL:      10,
  },

  // ── Upgrades ─────────────────────────────────────────────────────────────────
  // Each entry is pure data. UpgradeSystem.js contains the application logic.
  //
  // Fields:
  //   id            — unique string key used in switch statements
  //   name          — display name on the level-up card
  //   description   — one-line explanation (keep under ~48 chars)
  //   icon          — emoji shown large on the card
  //   maxLevel      — max times this can be taken (null = no limit)
  //   isInstant     — true = applied once with no permanent level (like a heal)
  //   valuePerLevel — amount added per level (non-instant upgrades)
  //   healAmount    — Courage restored (instant upgrades only)
  UPGRADES: [
    {
      id:           'stronger_listening',
      name:         'Stronger Listening',
      description:  'Listening Beam delivers more kindness per hit.',
      icon:         '✦',
      maxLevel:     5,
      isInstant:    false,
      valuePerLevel: 5,
    },
    {
      id:           'quicker_helping',
      name:         'Quicker Helping',
      description:  'Listening Beam activates more frequently.',
      icon:         '⚡',
      maxLevel:     5,
      isInstant:    false,
      valuePerLevel: 0.08,  // Seconds removed from cooldown
    },
    {
      id:           'faster_encouragement',
      name:         'Faster Encouragement',
      description:  'Kindness projectiles travel faster.',
      icon:         '→',
      maxLevel:     5,
      isInstant:    false,
      valuePerLevel: 70,    // px/s added to projectile speed
    },
    {
      id:           'swift_paws',
      name:         'Swift Paws',
      description:  'Case moves faster to help everyone.',
      icon:         '🐾',
      maxLevel:     5,
      isInstant:    false,
      valuePerLevel: 25,    // px/s added to movement speed
    },
    {
      id:           'braver_heart',
      name:         'Braver Heart',
      description:  'Maximum Courage Points increased.',
      icon:         '❤',
      maxLevel:     5,
      isInstant:    false,
      valuePerLevel: 25,    // Max HP added
    },
    {
      id:           'take_a_breather',
      name:         'Take A Breather',
      description:  'Restore 30 Courage Points right now.',
      icon:         '💚',
      maxLevel:     null,   // Always available (shown only when HP < max)
      isInstant:    true,
      healAmount:   30,
    },
    {
      id:           'bigger_kindness_radius',
      name:         'Bigger Kindness Radius',
      description:  'Kindness Sparks are attracted from further away.',
      icon:         '✨',
      maxLevel:     5,
      isInstant:    false,
      valuePerLevel: 60,    // px added to magnet radius
    },

    // ── Learn New Ability ────────────────────────────────────────────────────────
    // type: 'learn_ability' — shown only when the ability is not yet learned.
    {
      id:        'learn_fairness_boomerang',
      name:      'Fairness Boomerang',
      description: 'Learn to throw a returning boomerang that pierces creatures.',
      icon:      '↩',
      maxLevel:  1,
      isInstant: true,
      type:      'learn_ability',
      abilityId: 'fairness_boomerang',
    },
    {
      id:        'learn_kindness_bubbles',
      name:      'Kindness Bubbles',
      description: 'Learn to send out a burst of kindness orbs in all directions.',
      icon:      '🫧',
      maxLevel:  1,
      isInstant: true,
      type:      'learn_ability',
      abilityId: 'kindness_bubbles',
    },
    {
      id:        'learn_calm_circle',
      name:      'Calm Circle',
      description: 'Learn to pulse calming energy to all nearby creatures at once.',
      icon:      '◎',
      maxLevel:  1,
      isInstant: true,
      type:      'learn_ability',
      abilityId: 'calm_circle',
    },
    {
      id:        'learn_teamwork_stars',
      name:      'Teamwork Stars',
      description: 'Learn to send kindness stars to multiple creatures at once.',
      icon:      '⭐',
      maxLevel:  1,
      isInstant: true,
      type:      'learn_ability',
      abilityId: 'teamwork_stars',
    },

    // ── Ability Upgrades ─────────────────────────────────────────────────────────
    // type: 'upgrade_ability' — shown only when the matching ability is learned.
    // stat: property name on the ability to modify.
    {
      id:            'boomerang_power',
      name:          'Stronger Boomerang',
      description:   'Boomerang delivers more kindness per hit.',
      icon:          '↩',
      maxLevel:      5,
      isInstant:     false,
      type:          'upgrade_ability',
      abilityId:     'fairness_boomerang',
      stat:          'kindnessPower',
      valuePerLevel: 12,
    },
    {
      id:            'boomerang_range',
      name:          'Longer Boomerang',
      description:   'Boomerang travels further before returning.',
      icon:          '↩',
      maxLevel:      4,
      isInstant:     false,
      type:          'upgrade_ability',
      abilityId:     'fairness_boomerang',
      stat:          'aoeRadius',   // maps to maxRange on the ability
      valuePerLevel: 80,
    },
    {
      id:            'bubbles_power',
      name:          'Heartier Bubbles',
      description:   'Kindness Bubbles deliver more kindness per hit.',
      icon:          '🫧',
      maxLevel:      5,
      isInstant:     false,
      type:          'upgrade_ability',
      abilityId:     'kindness_bubbles',
      stat:          'kindnessPower',
      valuePerLevel: 8,
    },
    {
      id:            'bubbles_count',
      name:          'More Bubbles',
      description:   'Fire one extra bubble each burst.',
      icon:          '🫧',
      maxLevel:      4,
      isInstant:     false,
      type:          'upgrade_ability',
      abilityId:     'kindness_bubbles',
      stat:          'bubbleCount',
      valuePerLevel: 1,
    },
    {
      id:            'calm_circle_power',
      name:          'Wider Calm Circle',
      description:   'Calm Circle reaches further out from Case.',
      icon:          '◎',
      maxLevel:      5,
      isInstant:     false,
      type:          'upgrade_ability',
      abilityId:     'calm_circle',
      stat:          'aoeRadius',
      valuePerLevel: 50,
    },
    {
      id:            'calm_circle_quick',
      name:          'Faster Calm Circle',
      description:   'Calm Circle recharges more quickly.',
      icon:          '◎',
      maxLevel:      4,
      isInstant:     false,
      type:          'upgrade_ability',
      abilityId:     'calm_circle',
      stat:          'cooldown',
      valuePerLevel: -0.6,
    },
    {
      id:            'stars_power',
      name:          'Brighter Stars',
      description:   'Teamwork Stars deliver more kindness per hit.',
      icon:          '⭐',
      maxLevel:      5,
      isInstant:     false,
      type:          'upgrade_ability',
      abilityId:     'teamwork_stars',
      stat:          'kindnessPower',
      valuePerLevel: 10,
    },
    {
      id:            'stars_count',
      name:          'More Stars',
      description:   'Send one extra star each burst.',
      icon:          '⭐',
      maxLevel:      4,
      isInstant:     false,
      type:          'upgrade_ability',
      abilityId:     'teamwork_stars',
      stat:          'starCount',
      valuePerLevel: 1,
    },
  ],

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

    CREATURE_BAR_H: 5,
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
