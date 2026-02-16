/**
 * RAWXHEDZ GAME LOGIC ENGINE
 * Centralized math and data for the RawX universe.
 */

// 1. THE ARMORY: Defines item power and defense
export const GEAR_LIBRARY = {
  melee: {
    'Bare Hands': { bonus: 0, desc: 'Better than nothing.' },
    'Louisville Slugger': { bonus: 5, desc: '+5 Melee Damage' },
    'Pipe': { bonus: 3, desc: '+3 Melee Damage' },
    'Brass Knuckles': { bonus: 4, desc: '+4 Melee Damage' },
    'Shard of Glass': { bonus: 2, desc: 'Sharp but fragile.' }
  },
  armor: {
    'None': { defense: 0, desc: 'Vulnerable.' },
    'Leather Jacket': { defense: 2, desc: '+2 Physical Toughness' },
    'Kevlar': { defense: 10, desc: '+10 Physical Toughness' },
    'TrenchCoat': { defense: 3, desc: 'Classic urban stealth look.' }
  }
};

/**
 * STANDARD CAT (Comparative Attribute Test)
 * Used for non-combat tests like Robbery or Stealth.
 */
export const runCAT = (playerStat, npcStat, luck) => {
  // Roll 1-10 + Stats
  const playerRoll = (playerStat || 5) + Math.floor(Math.random() * 10) + (luck || 1);
  const npcRoll = (npcStat || 5) + Math.floor(Math.random() * 10);

  const difference = playerRoll - npcRoll;

  return {
    success: difference > 0,
    degree: difference > 0 ? Math.ceil(difference / 2) : 0
  };
};

/**
 * COMBAT CAT (Combat Comparative Attribute Test)
 * Handles weapon bonuses and defense for PVE encounters.
 */
export const runCombatCAT = (player, enemy) => {
  // Player Attack: Strength + Weapon + Luck + 1d10
  const playerRoll = (player.strength || 5) + 
                     (player.weaponBonus || 0) + 
                     (player.luck || 1) + 
                     Math.floor(Math.random() * 10);

  // Enemy Defense: Toughness + Armor + 1d10
  const enemyRoll = (enemy.toughness || 5) + 
                    (enemy.armorBonus || 0) + 
                    Math.floor(Math.random() * 10);

  const difference = playerRoll - enemyRoll;

  return {
    hit: difference > 0,
    damage: difference > 0 ? Math.max(1, difference) : 0,
    message: difference > 0 ? `Landed a solid hit!` : `They blocked the strike!`
  };
};