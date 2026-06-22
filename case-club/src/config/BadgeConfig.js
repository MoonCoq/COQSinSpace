// =============================================
// BadgeConfig.js — Definitions for all Case
// Club Badges. Pure data only — no logic here.
//
// Badges are supportive traits that improve
// Case globally. They differ from Kindness
// Abilities (which are active auto-firing skills)
// in that they provide persistent passive bonuses.
//
// Fields:
//   id                 — unique key used in switch statements
//   displayName        — shown on Badge cards and the Badge panel
//   description        — one-line kid-friendly explanation
//   icon               — emoji placeholder on the card
//   maxLevel           — max times this badge can be leveled (1–5)
//   effectType         — string key used by BadgeSystem._apply()
//   effectValuePerLevel — amount added per level
//   category           — always 'badge' (used by UpgradeSystem to
//                        distinguish badges from ability upgrades)
// =============================================

const BadgeConfig = {

  BADGES: [

    {
      id:                  'listening_badge',
      displayName:         'Listening Badge',
      description:         'Case listens faster, so all kindness abilities recharge sooner.',
      icon:                '👂',
      maxLevel:            5,
      effectType:          'all_cooldown_reduction',
      effectValuePerLevel: 0.07,   // seconds removed from every ability's cooldown
      category:            'badge',
    },

    {
      id:                  'fairness_badge',
      displayName:         'Fairness Badge',
      description:         'Case\'s fairness helps every kindness ability deliver more.',
      icon:                '⚖',
      maxLevel:            5,
      effectType:          'all_kindness_power',
      effectValuePerLevel: 8,      // kindness power added to every ability
      category:            'badge',
    },

    {
      id:                  'swift_paws_badge',
      displayName:         'Swift Paws Badge',
      description:         'Case moves faster to help friends all around Case Club.',
      icon:                '🐾',
      maxLevel:            5,
      effectType:          'movement_speed',
      effectValuePerLevel: 20,     // px/s added to Case movement speed
      category:            'badge',
    },

    {
      id:                  'kindness_magnet_badge',
      displayName:         'Kindness Magnet Badge',
      description:         'Kindness Sparks are drawn to Case from even further away.',
      icon:                '🧲',
      maxLevel:            5,
      effectType:          'magnet_radius',
      effectValuePerLevel: 50,     // px added to Case magnet radius
      category:            'badge',
    },

    {
      id:                  'braver_heart_badge',
      displayName:         'Braver Heart Badge',
      description:         'Case becomes braver and can handle more chaos at once.',
      icon:                '❤',
      maxLevel:            5,
      effectType:          'max_courage',
      effectValuePerLevel: 20,     // max HP added (and healed) per level
      category:            'badge',
    },

    {
      id:                  'lucky_clover_badge',
      displayName:         'Lucky Clover Badge',
      description:         'Case has better luck finding great rewards in Reward Boxes.',
      icon:                '🍀',
      maxLevel:            5,
      effectType:          'reward_box_luck',
      effectValuePerLevel: 0.15,   // multiplier boost stored for future Reward Box system
      category:            'badge',
    },

  ],

};
