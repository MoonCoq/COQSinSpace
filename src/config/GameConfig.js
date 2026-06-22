// =============================================
// GameConfig.js — Single source of truth for
// all tunable game constants.
//
// Nothing in here should contain logic; keep
// it plain data so designers can tweak numbers
// without reading code.
// =============================================

const GameConfig = {

  INTERNAL_WIDTH:  1920,
  INTERNAL_HEIGHT: 1080,
  WORLD_WIDTH:     3840,
  WORLD_HEIGHT:    2160,

  CASE: {
    SPEED:          220,
    SPRITE_SIZE:    182,
    COLLISION_R:     34,
    MAX_HP:         100,
    INVINCIBLE_DUR:   1.0,
    MAGNET_RADIUS:  180,
  },

  ABILITIES: {

    LISTENING_BEAM: {
      COOLDOWN:           2.0,
      KINDNESS_POWER:     30,
      PROJECTILE_SPEED:  520,
      PROJECTILE_RADIUS:  12,
      PROJECTILE_MAX_AGE: 2.5,
    },

    FAIRNESS_BOOMERANG: {
      COOLDOWN:          3.5,
      KINDNESS_POWER:    45,
      PROJECTILE_SPEED: 380,
      RETURN_SPEED:     460,
      MAX_RANGE:        600,
      PROJECTILE_RADIUS: 16,
    },

    KINDNESS_BUBBLES: {
      COOLDOWN:          2.8,
      KINDNESS_POWER:    22,
      BUBBLE_COUNT:       4,
      PROJECTILE_SPEED: 280,
      PROJECTILE_RADIUS: 14,
      PROJECTILE_MAX_AGE: 2.2,
    },

    CALM_CIRCLE: {
      COOLDOWN:     5.0,
      KINDNESS_POWER: 55,
      AOE_RADIUS:   260,
      KNOCKBACK:    180,
    },

    TEAMWORK_STARS: {
      COOLDOWN:          2.2,
      KINDNESS_POWER:    28,
      STAR_COUNT:         3,
      PROJECTILE_SPEED: 440,
      PROJECTILE_RADIUS: 13,
      PROJECTILE_MAX_AGE: 2.0,
    },

  },

  CREATURES: {
    MAX_ACTIVE:   50,
    SPAWN_RATE:    3.5,
    SPAWN_RADIUS: 700,

    GRUMBLE_PUFF: {
      HP:             50,
      SPEED:          80,
      SPRITE_SIZE:   100,
      COLLISION_R:    28,
      DISPLAY_R:      42,
      COURAGE_IMPACT: 10,
      KINDNESS_SPARKS: 5,
      XP_VALUE:       15,
    },

    RUSH_BAT: {
      HP:             30,
      SPEED:         160,
      SPRITE_SIZE:    80,
      COLLISION_R:    18,
      DISPLAY_R:      28,
      COURAGE_IMPACT:  8,
      KINDNESS_SPARKS: 3,
      XP_VALUE:       12,
    },
  },

  SPARKS: {
    BASE_RADIUS:     6,
    ATTRACT_RADIUS: 180,
    ATTRACT_SPEED:  320,
    COLLECT_RADIUS:  20,
    LIFETIME:         8,
    XP_VALUE:         3,
  },

  SPAWNER: {
    INTERVAL:   3.0,
    BATCH_SIZE: 3,
  },

  REWARD_BOX: {
    SPAWN_INTERVAL: 30,
    SIZE:           48,
    COLLECT_RADIUS: 40,
  },

  XP: {
    BASE:        100,
    GROWTH:      1.25,
  },

  SCREEN_SHAKE: {
    DAMAGE_INTENSITY: 8,
    DAMAGE_DURATION:  0.35,
  },

  UPGRADES: [
    { id:'learn_fairness_boomerang', name:'Fairness Boomerang', description:'Throw a returning boomerang that pierces Chaos Creatures twice.', icon:'⛵', type:'learn_ability', abilityId:'fairness_boomerang', category:'ability' },
    { id:'learn_kindness_bubbles', name:'Kindness Bubbles', description:'Release a ring of four kindness bubbles that spread outward.', icon:'🤦', type:'learn_ability', abilityId:'kindness_bubbles', category:'ability' },
    { id:'learn_calm_circle', name:'Calm Circle', description:'Emit a pulse of calm energy that soothes all nearby Chaos Creatures.', icon:'🔵', type:'learn_ability', abilityId:'calm_circle', category:'ability' },
    { id:'learn_teamwork_stars', name:'Teamwork Stars', description:'Shoot three golden stars at different Chaos Creatures at once.', icon:'⭐', type:'learn_ability', abilityId:'teamwork_stars', category:'ability' },
    { id:'upgrade_beam_power', name:'Beam Focus', description:'Listening Beam carries +20 kindness on each hit.', icon:'💥', type:'upgrade_ability', abilityId:'listening_beam', stat:'kindnessPower', valuePerLevel:20, maxLevel:5, category:'ability' },
    { id:'upgrade_beam_cooldown', name:'Quick Listen', description:'Listening Beam fires 0.3s faster per level.', icon:'⚡', type:'upgrade_ability', abilityId:'listening_beam', stat:'cooldown', valuePerLevel:-0.3, maxLevel:5, category:'ability' },
    { id:'upgrade_boomerang_power', name:'Fair Throw', description:'Fairness Boomerang carries +25 kindness on each pass.', icon:'⚡', type:'upgrade_ability', abilityId:'fairness_boomerang', stat:'kindnessPower', valuePerLevel:25, maxLevel:5, category:'ability' },
    { id:'upgrade_boomerang_cooldown', name:'Boomerang Spin', description:'Fairness Boomerang returns 0.4s faster per level.', icon:'⏱', type:'upgrade_ability', abilityId:'fairness_boomerang', stat:'cooldown', valuePerLevel:-0.4, maxLevel:5, category:'ability' },
    { id:'upgrade_bubbles_count', name:'More Bubbles', description:'Kindness Bubbles fires one extra bubble per level.', icon:'🤦', type:'upgrade_ability', abilityId:'kindness_bubbles', stat:'bubbleCount', valuePerLevel:1, maxLevel:4, category:'ability' },
    { id:'upgrade_bubbles_power', name:'Bubble Kindness', description:'Each Kindness Bubble carries +15 more kindness.', icon:'💥', type:'upgrade_ability', abilityId:'kindness_bubbles', stat:'kindnessPower', valuePerLevel:15, maxLevel:5, category:'ability' },
    { id:'upgrade_calm_power', name:'Deep Calm', description:'Calm Circle carries +30 more kindness per pulse.', icon:'🔵', type:'upgrade_ability', abilityId:'calm_circle', stat:'kindnessPower', valuePerLevel:30, maxLevel:5, category:'ability' },
    { id:'upgrade_calm_radius', name:'Wide Calm', description:"Calm Circle's soothing wave reaches 60 further each level.", icon:'◎', type:'upgrade_ability', abilityId:'calm_circle', stat:'aoeRadius', valuePerLevel:60, maxLevel:4, category:'ability' },
    { id:'upgrade_stars_count', name:'Star Friends', description:'Teamwork Stars sends one more star per level.', icon:'⭐', type:'upgrade_ability', abilityId:'teamwork_stars', stat:'starCount', valuePerLevel:1, maxLevel:4, category:'ability' },
    { id:'upgrade_stars_power', name:'Brighter Stars', description:'Each Teamwork Star carries +18 more kindness.', icon:'💥', type:'upgrade_ability', abilityId:'teamwork_stars', stat:'kindnessPower', valuePerLevel:18, maxLevel:5, category:'ability' },
    { id:'upgrade_speed', name:'Speedy Paws', description:'Case moves 30 faster so she can help more creatures.', icon:'🐾', type:'upgrade_player', stat:'speed', valuePerLevel:30, maxLevel:5, category:'player' },
    { id:'upgrade_magnet', name:'Kindness Magnet', description:'Kindness Sparks are attracted from 60 further away.', icon:'🧲', type:'upgrade_player', stat:'magnetRadius', valuePerLevel:60, maxLevel:5, category:'player' },
    { id:'upgrade_courage', name:'Brave Heart', description:"Case's max Courage grows by 25 and she recovers some right now.", icon:'❤️', type:'upgrade_player', stat:'maxHp', valuePerLevel:25, maxLevel:5, category:'player' },
  ],

};
