const BadgeConfig = {
  BADGES: [
    { id:'listening_badge', displayName:'Listening Badge', description:'Listening carefully helps Case act faster — all ability cooldowns reduce by 0.07s.', icon:'👂', maxLevel:5, effectType:'all_cooldown_reduction', effectValuePerLevel:0.07, category:'badge' },
    { id:'fairness_badge', displayName:'Fairness Badge', description:'Being fair makes kindness stronger — all abilities gain +8 Kindness Power.', icon:'⚖️', maxLevel:5, effectType:'all_kindness_power', effectValuePerLevel:8, category:'badge' },
    { id:'swift_paws_badge', displayName:'Swift Paws Badge', description:'Quick feet help Case reach those who need help — movement speed +20.', icon:'🐾', maxLevel:5, effectType:'movement_speed', effectValuePerLevel:20, category:'badge' },
    { id:'kindness_magnet_badge', displayName:'Kindness Magnet Badge', description:'Kindness attracts kindness — Kindness Sparks are drawn from 50 further away.', icon:'🧲', maxLevel:5, effectType:'magnet_radius', effectValuePerLevel:50, category:'badge' },
    { id:'braver_heart_badge', displayName:'Braver Heart Badge', description:'A braver heart holds more Courage — max Courage +20 and restore some now.', icon:'❤️', maxLevel:5, effectType:'max_courage', effectValuePerLevel:20, category:'badge' },
    { id:'lucky_clover_badge', displayName:'Lucky Clover Badge', description:'A lucky clover brings better rewards from Reward Boxes.', icon:'🍀', maxLevel:5, effectType:'reward_box_luck', effectValuePerLevel:0.15, category:'badge' },
  ],
};
