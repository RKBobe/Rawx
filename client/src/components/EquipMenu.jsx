import React from 'react';
import { GEAR_LIBRARY } from '../utils/gameLogic';

const EquipMenu = ({ inventory, onEquip }) => {
  // Defensive check: If inventory hasn't loaded from Supabase yet, show a mini-loader
  if (!inventory) {
    return <div className="loading-text">UNPACKING DUFFEL BAG...</div>;
  }

  const currentMelee = inventory.equipped_melee || 'Bare Hands';
  const currentArmor = inventory.equipped_armor || 'None';

  return (
    <div className="equip-menu">
      <h2 className="menu-title">THE ARMORY</h2>
      
      {/* CURRENTLY EQUIPPED SECTION */}
      <section className="equipped-slots">
        <div className="slot-card">
          <label>ACTIVE WEAPON</label>
          <div className="item-name">{currentMelee}</div>
          <span className="item-stat">
            Bonus: +{GEAR_LIBRARY.melee[currentMelee]?.bonus || 0}
          </span>
        </div>

        <div className="slot-card">
          <label>BODY ARMOR</label>
          <div className="item-name">{currentArmor}</div>
          <span className="item-stat">
            Defense: +{GEAR_LIBRARY.armor[currentArmor]?.defense || 0}
          </span>
        </div>
      </section>

      <hr className="divider" />

      {/* SELECTION AREA */}
      <section className="gear-selection">
        <h3>MELEE STASH</h3>
        <div className="btn-grid">
          {Object.keys(GEAR_LIBRARY.melee).map((itemName) => (
            <button 
              key={itemName} 
              className={`btn-equip ${currentMelee === itemName ? 'active' : ''}`}
              onClick={() => onEquip('equipped_melee', itemName)}
            >
              {itemName}
            </button>
          ))}
        </div>

        <h3>CLOSET (ARMOR)</h3>
        <div className="btn-grid">
          {Object.keys(GEAR_LIBRARY.armor).map((itemName) => (
            <button 
              key={itemName} 
              className={`btn-equip ${currentArmor === itemName ? 'active' : ''}`}
              onClick={() => onEquip('equipped_armor', itemName)}
            >
              {itemName}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EquipMenu;