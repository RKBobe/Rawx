import React from 'react';

const TraphouseLobby = ({ setLocation, triggerHaptic }) => {
  const rooms = [
    { 
      id: 'kitchen', 
      name: 'THE KITCHEN', 
      icon: '🍳', 
      desc: 'Process product and cook Rawx.' 
    },
    { 
      id: 'streets', 
      name: 'THE STREETS', 
      icon: '🏙️', 
      desc: 'Hit licks and patrol the block.' 
    },
    { 
      id: 'stash', 
      name: 'THE STASH', 
      icon: '📦', 
      desc: 'Check stats and equip your gear.' 
    },
  ];

  const handleNavigation = (id) => {
    triggerHaptic('medium');
    setLocation(id);
  };

  return (
    <div className="lobby-menu">
      <div className="lobby-header">
        <p className="lobby-status">SECURE LOCATION: DEVILLE</p>
      </div>
      
      <div className="room-list">
        {rooms.map((room) => (
          <button 
            key={room.id} 
            className="room-btn"
            onClick={() => handleNavigation(room.id)}
          >
            <div className="room-content">
              <span className="room-icon">{room.icon}</span>
              <div className="room-text">
                <span className="room-name">{room.name}</span>
                <span className="room-desc">{room.desc}</span>
              </div>
            </div>
            <span className="room-arrow">❯</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TraphouseLobby;