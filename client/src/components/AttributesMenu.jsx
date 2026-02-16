import React from 'react';

const AttributesMenu = ({ stats }) => {
  // Mapping the database values to your Mind Map names
  const attributeDefinitions = [
    { name: 'Strength', value: stats?.strength || 5, desc: 'Damage & Melee Bonus' },
    { name: 'Dexterity', value: stats?.dexterity || 5, desc: 'Defense & Ranged Bonus' },
    { name: 'Physical Toughness', value: stats?.toughness_phys || 5, desc: 'HP & Feen Resistance' },
    { name: 'Mental Toughness', value: stats?.toughness_ment || 5, desc: 'Panic & Shakeback Chance' },
    { name: 'Dumb Stupid Luck', value: stats?.luck || 1, desc: 'The Unpredictable Favor of the Gods' },
  ];

  return (
    <div className="attributes-menu">
      <h2 className="menu-title">CHARACTER SHEET</h2>
      <div className="stats-container">
        {attributeDefinitions.map((attr) => (
          <div key={attr.name} className="stat-card">
            <div className="stat-header">
              <span className="stat-label">{attr.name}</span>
              <span className="stat-number">{attr.value}</span>
            </div>
            <p className="stat-description">{attr.desc}</p>
          </div>
        ))}
      </div>

      <div className="derived-section">
        <h3>Vitals</h3>
        <div className="vitals-grid">
          <div className="vital-item">
            <label>HEALTH</label>
            <span>{(stats?.toughness_phys || 5) * 10} / {(stats?.toughness_phys || 5) * 10}</span>
          </div>
          <div className="vital-item">
            <label>FEEN RESIST</label>
            <span>{(stats?.toughness_phys || 5) + (stats?.toughness_ment || 5)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttributesMenu;