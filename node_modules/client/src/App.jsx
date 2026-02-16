import { useEffect, useState, useCallback } from 'react';
import { useTelegram } from './hooks/useTelegram';
import { supabase } from './supabaseClient';
import { runCAT, runCombatCAT, GEAR_LIBRARY } from './utils/gameLogic';

// Components
import AttributesMenu from './components/AttributesMenu';
import EquipMenu from './components/EquipMenu';
import TraphouseLobby from './components/TraphouseLobby';
import PhaserGame from './components/PhaserGame';

import './App.css';

function App() {
  const { user, triggerHaptic } = useTelegram();
  const [loading, setLoading] = useState(true);
  const [currentLocation, setCurrentLocation] = useState('traphouse'); 
  const [isSykodic, setIsSykodic] = useState(false);
  
  const [inventory, setInventory] = useState({
    koke_carried: 0, soder_res: 0, drawp_tokens: 0, rawx_coins: 0,
    strength: 5, dexterity: 5, toughness_phys: 5, toughness_ment: 5, luck: 1,
    equipped_melee: 'Bare Hands', equipped_armor: 'None',
    exposure: 0, is_feening: false
  });

  // --- DATABASE INITIALIZATION ---
  useEffect(() => {
    if (!user || !user.id) return;

    const startApp = async () => {
      setLoading(true);
      try {
        await supabase.rpc('handle_new_player', {
          tg_id: user.id,
          tg_username: user.username || user.first_name
        });

        const { data, error } = await supabase
          .from('inventories')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (error) throw error;
        if (data) setInventory(data);
      } catch (err) {
        console.error("Database Error:", err.message);
      } finally {
        setLoading(false);
      }
    };

    startApp();
  }, [user]);

  // --- SYKODIC EPISODE MONITOR (STICKY TOGGLE) ---
  useEffect(() => {
    // TRIGGER: Only if not already in an episode
    if (inventory.exposure >= 100 && !isSykodic) {
      if (Math.random() > 0.7) {
        setIsSykodic(true);
        triggerHaptic('heavy');
        console.log("SYKODIC SNAP: Episode toggled ON");
      }
    } 
    
    // RECOVERY: Must drop below 40 to snap out (Prevents blinking)
    if (inventory.exposure < 40 && isSykodic) {
      setIsSykodic(false);
      triggerHaptic('light');
      console.log("SYKODIC RECOVERY: Episode toggled OFF");
    }
  }, [inventory.exposure, isSykodic, triggerHaptic]);

  // --- KITCHEN ACTIONS ---
  const scrapeDust = async () => {
    const newCount = (inventory.koke_carried || 0) + 1;
    triggerHaptic('light');
    setInventory(prev => ({ ...prev, koke_carried: newCount }));
    await supabase.from('inventories').update({ koke_carried: newCount }).eq('user_id', user.id);
  };

  const consumeKoke = async () => {
    if (inventory.koke_carried <= 0) {
        triggerHaptic('error');
        return;
    }
    const newExposure = Math.max(0, inventory.exposure - 40); // Significant drop
    const newKoke = inventory.koke_carried - 1;
    
    triggerHaptic('medium');
    setInventory(prev => ({ 
      ...prev, 
      koke_carried: newKoke, 
      exposure: newExposure, 
      is_feening: newExposure >= 100 
    }));
    await supabase.from('inventories').update({ koke_carried: newKoke, exposure: newExposure }).eq('user_id', user.id);
  };

  const mintRawxCoin = async () => {
    if (inventory.koke_carried >= 5 && inventory.soder_res >= 3 && inventory.drawp_tokens >= 1) {
      const newExposure = (inventory.exposure || 0) + 15;
      const newInventory = {
        ...inventory,
        koke_carried: inventory.koke_carried - 5,
        soder_res: inventory.soder_res - 3,
        drawp_tokens: inventory.drawp_tokens - 1,
        rawx_coins: (inventory.rawx_coins || 0) + 1,
        exposure: newExposure,
        is_feening: newExposure >= 100
      };
      triggerHaptic('heavy');
      setInventory(newInventory);
      await supabase.from('inventories').update(newInventory).eq('user_id', user.id);
    }
  };

  const addDebugDrawp = async () => {
    const newDrawp = (inventory.drawp_tokens || 0) + 1;
    setInventory(prev => ({ ...prev, drawp_tokens: newDrawp }));
    await supabase.from('inventories').update({ drawp_tokens: newDrawp }).eq('user_id', user.id);
  };

  // --- STREET ACTIONS ---
  const toggleSykodicDebug = () => {
    setIsSykodic(prev => !prev);
    triggerHaptic('heavy');
  };

  const attemptRobbery = async () => {
    if (isSykodic) {
      alert("SYKODIC PARANOIA: You can't focus enough to rob anyone!");
      return;
    }
    const result = runCAT(inventory.dexterity, 5, inventory.luck);
    if (result.success) {
      const newSoder = (inventory.soder_res || 0) + result.degree;
      setInventory(prev => ({ ...prev, soder_res: newSoder }));
      await supabase.from('inventories').update({ soder_res: newSoder }).eq('user_id', user.id);
      alert(`Snatched ${result.degree} Soder!`);
    } else {
      alert("The target spotted you!");
    }
  };

  const handleCombat = useCallback(async () => {
    const weaponName = inventory.equipped_melee || 'Bare Hands';
    const weaponBonus = GEAR_LIBRARY.melee[weaponName]?.bonus || 0;
    const strength = isSykodic ? inventory.strength * 2 : inventory.strength;
    const result = runCombatCAT({ strength, luck: inventory.luck, weaponBonus }, { toughness: 6, armorBonus: 2 });
    if (result.hit) {
        triggerHaptic('heavy');
        alert(`HIT! Dealt ${result.damage} dmg.`);
    } else {
        alert("WHIFF!");
    }
  }, [inventory, isSykodic, triggerHaptic]);

  const handleEquip = async (slot, itemName) => {
    setInventory(prev => ({ ...prev, [slot]: itemName }));
    await supabase.from('inventories').update({ [slot]: itemName }).eq('user_id', user.id);
  };

  if (loading) return <div className="loading-screen"><h1>ENTERING DEWILLSVILLE...</h1></div>;

  return (
    <div className={`App ${isSykodic ? 'sykodic-active' : ''}`}>
      <main className="game-screen">
        
        {/* LOBBY VIEW */}
        {currentLocation === 'traphouse' && (
          <TraphouseLobby setLocation={setCurrentLocation} triggerHaptic={triggerHaptic} />
        )}

        {/* KITCHEN VIEW */}
        {currentLocation === 'kitchen' && (
          <div className="view-container">
            <div className="game-hud">
              <button className="btn-exit-hud" onClick={() => setCurrentLocation('traphouse')}>🏠</button>
              <div className={`exposure-meter ${isSykodic ? 'sykodic' : ''}`}>
                <div className="bar-bg">
                  <div className="bar-fill" style={{ width: `${inventory.exposure}%` }}></div>
                </div>
              </div>
            </div>
            
            <div className="actions" style={{ marginTop: '80px' }}>
              <button className="btn-main dose" onClick={consumeKoke}>👃 DOSE KOKE (-40 EXP)</button>
              <button className="btn-main mine" onClick={scrapeDust}>SCRAPE COUNTER</button>
              <button className="btn-main mint" onClick={mintRawxCoin}>COOK RAWX (+15 EXP)</button>
              <button className="btn-main streets-direct" onClick={() => setCurrentLocation('streets')}>💨 EXIT TO STREETS</button>
              <button className="btn-main debug" onClick={addDebugDrawp}>DEBUG: +1 DRAWP</button>
            </div>
          </div>
        )}

        {/* STREETS VIEW (PHASER) */}
        {currentLocation === 'streets' && (
          <div className="fullscreen-game-wrapper">
            <div className="game-hud" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', pointerEvents: 'none' }}>
                <button className="btn-exit-hud" style={{ pointerEvents: 'auto' }} onClick={() => setCurrentLocation('traphouse')}>🏠</button>
                <div className="hud-stats" style={{ pointerEvents: 'auto' }}>RAWX: {inventory.rawx_coins}</div>
              </div>
              <div style={{ display: 'flex', gap: '10px', pointerEvents: 'auto' }}>
                <button className="btn-hud-action" onClick={attemptRobbery}>ROB</button>
                <button 
                  className="btn-hud-action debug-trigger" 
                  onClick={toggleSykodicDebug}
                  style={{ 
                    background: isSykodic ? '#ff0000' : 'rgba(255, 0, 0, 0.2)',
                    border: '1px dashed #ff0000',
                    fontSize: '0.6rem'
                  }}
                >
                  {isSykodic ? "SNAP OUT" : "GO SYKODIC"}
                </button>
              </div>
            </div>
            <PhaserGame onEncounter={handleCombat} isSykodic={isSykodic} inventory={inventory} />
          </div>
        )}

        {/* STASH VIEW */}
        {currentLocation === 'stash' && (
          <div className="view-container">
            <div className="game-hud">
              <button className="btn-exit-hud" onClick={() => setCurrentLocation('traphouse')}>🏠</button>
              <h2 className="view-title">THE STASH</h2>
            </div>
            <div style={{ marginTop: '60px' }}>
              <AttributesMenu stats={inventory} />
              <EquipMenu inventory={inventory} onEquip={handleEquip} />
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;