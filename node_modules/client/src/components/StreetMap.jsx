import React, { useState } from 'react';

// 0: Asphalt, 1: Building (Solid), 2: Sidewalk, 3: Grass/Park
const WORLD_MAP = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 2, 2, 2, 2, 2, 2, 0, 1],
  [1, 0, 2, 1, 1, 1, 1, 2, 0, 1],
  [1, 0, 2, 1, 3, 3, 1, 2, 0, 1],
  [1, 0, 2, 1, 3, 3, 1, 2, 0, 1],
  [1, 0, 2, 1, 1, 1, 1, 2, 0, 1],
  [1, 0, 2, 2, 2, 2, 2, 2, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

const StreetMap = ({ onEncounter }) => {
  const [pos, setPos] = useState({ x: 1, y: 1 });
  const [facing, setFacing] = useState('down');

  const move = (dx, dy, direction) => {
    setFacing(direction);
    const nextX = pos.x + dx;
    const nextY = pos.y + dy;

    if (WORLD_MAP[nextY] && WORLD_MAP[nextY][nextX] !== 1) {
      setPos({ x: nextX, y: nextY });
      if (Math.random() > 0.85) onEncounter();
    }
  };

  return (
    <div className="street-engine">
      <div className="viewport">
        <div className="world-grid">
          {WORLD_MAP.map((row, y) => (
            <div key={y} className="map-row">
              {row.map((tileType, x) => (
                <div key={x} className={`tile type-${tileType}`}>
                  {pos.x === x && pos.y === y && (
                    <span className={`player-sprite facing-${facing}`}>🏎️</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="d-pad">
        <button onClick={() => move(0, -1, 'up')}>▲</button>
        <div className="d-pad-mid">
          <button onClick={() => move(-1, 0, 'left')}>◀</button>
          <button onClick={() => move(1, 0, 'right')}>▶</button>
        </div>
        <button onClick={() => move(0, 1, 'down')}>▼</button>
      </div>
    </div>
  );
};

export default StreetMap;