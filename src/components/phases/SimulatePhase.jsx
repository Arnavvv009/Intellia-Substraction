import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import StationA_BreakTen   from '../simulate/StationA_BreakTen.jsx';
import StationB_BorrowBank from '../simulate/StationB_BorrowBank.jsx';
import StationC_Slider     from '../simulate/StationC_Slider.jsx';
import StationD_SpotError  from '../simulate/StationD_SpotError.jsx';
import { play, stop } from '../../utils/audio.js';
import {
  simulateStationANarration,
  simulateStationBNarration,
  simulateStationCNarration,
  simulateStationDNarration,
} from '../../utils/narration.js';

const STATIONS = [
  { id: 'A', letter: 'A', icon: '🧱', label: 'Break Ten',  color: '#a78bfa', narration: simulateStationANarration },
  { id: 'B', letter: 'B', icon: '🏦', label: 'Borrow',     color: '#34d399', narration: simulateStationBNarration },
  { id: 'C', letter: 'C', icon: '📉', label: 'Slider',     color: '#60a5fa', narration: simulateStationCNarration },
  { id: 'D', letter: 'D', icon: '🔍', label: 'Spot Error', color: '#fb923c', narration: simulateStationDNarration },
];

export default function SimulatePhase({ onComplete }) {
  const [active, setActive] = useState('A');
  const navigate = useNavigate();

  // Play station intro narration when tab changes
  useEffect(() => {
    const station = STATIONS.find(s => s.id === active);
    if (station) play(station.narration());
    return () => stop();
  }, [active]);

  // On first mount, also stop on unmount
  useEffect(() => {
    return () => stop();
  }, []);

  const handleSwitchStation = (id) => {
    stop();
    setActive(id);
  };

  const handlePlay = () => { onComplete?.('simulate'); navigate('/play'); };
  const isLastStation = active === 'D';

  return (
    <main
      role="main"
      className="phase-enter"
      style={{
        display: 'flex', flexDirection: 'column',
        height: 'calc(100vh - 75px)',
        padding: '12px 20px 16px',
        maxWidth: 780, margin: '0 auto', width: '100%',
        gap: 10, position: 'relative', zIndex: 1,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', flexShrink: 0 }}>
        <p style={{ color: '#fbbf24', fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.25rem', lineHeight: 1.2 }}>
          ✏️ Simulate
        </p>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, fontFamily: 'Nunito,sans-serif', fontWeight: 600 }}>
          Explore and discover — no wrong answers!
        </p>
      </div>

      {/* Station tabs */}
      <div role="tablist" aria-label="Simulation stations" style={{ display: 'flex', gap: 10, flexShrink: 0, flexWrap: 'wrap', justifyContent: 'center' }}>
        {STATIONS.map(s => {
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSwitchStation(s.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '9px 18px 9px 10px', borderRadius: 14,
                fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: 14,
                cursor: 'pointer', transition: 'all .18s', minHeight: 44,
                border: isActive ? 'none' : '1px solid rgba(255,255,255,0.18)',
                background: isActive ? '#f5b800' : 'rgba(255,255,255,0.08)',
                color: isActive ? '#1a0b3d' : 'rgba(255,255,255,0.85)',
                boxShadow: isActive ? '0 4px 16px rgba(245,184,0,0.4)' : 'none',
              }}
            >
              <span style={{
                width: 26, height: 26, borderRadius: 8,
                background: isActive ? 'rgba(26,11,61,0.3)' : s.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: 13,
                color: isActive ? '#1a0b3d' : '#fff', flexShrink: 0,
              }}>{s.letter}</span>
              <span style={{ fontSize: 16 }}>{s.icon}</span> {s.label}
            </button>
          );
        })}
      </div>

      {/* Station panel */}
      <div
        role="tabpanel"
        style={{
          background: 'rgba(36,26,90,0.92)',
          border: '1px solid rgba(168,130,255,0.25)',
          borderRadius: 22, padding: '20px 24px',
          flex: 1, overflowY: 'auto', overflowX: 'hidden', minHeight: 0,
          boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
        }}
      >
        {active === 'A' && <StationA_BreakTen />}
        {active === 'B' && <StationB_BorrowBank />}
        {active === 'C' && <StationC_Slider />}
        {active === 'D' && <StationD_SpotError />}
      </div>

      {/* Navigation row */}
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: isLastStation ? 'space-between' : 'flex-end',
        flexShrink: 0, gap: 10, paddingTop: 4,
      }}>
        {active !== 'A' && (
          <button
            onClick={() => {
              const idx = STATIONS.findIndex(s => s.id === active);
              if (idx > 0) handleSwitchStation(STATIONS[idx - 1].id);
            }}
            style={{
              background: 'rgba(255,255,255,0.1)', color: '#fff',
              fontWeight: 800, fontFamily: 'Nunito,sans-serif',
              border: '1px solid rgba(255,255,255,0.22)', borderRadius: 14,
              padding: '11px 24px', cursor: 'pointer', minHeight: 46, fontSize: '0.98rem',
            }}
          >← Previous Station</button>
        )}

        <div style={{ display: 'flex', gap: 10, marginLeft: active === 'A' ? 'auto' : 0 }}>
          {!isLastStation && (
            <button
              onClick={() => {
                const idx = STATIONS.findIndex(s => s.id === active);
                if (idx < STATIONS.length - 1) handleSwitchStation(STATIONS[idx + 1].id);
              }}
              style={{
                background: 'rgba(255,255,255,0.1)', color: '#fff',
                fontWeight: 800, fontFamily: 'Nunito,sans-serif',
                border: '1px solid rgba(255,255,255,0.22)', borderRadius: 14,
                padding: '11px 24px', cursor: 'pointer', minHeight: 46, fontSize: '0.98rem',
              }}
            >Next Station →</button>
          )}
          {isLastStation && (
            <button
              onClick={handlePlay}
              style={{
                background: '#f5b800', color: '#1a0b3d',
                fontWeight: 900, fontFamily: 'Nunito,sans-serif', border: 'none',
                borderRadius: 14, padding: '12px 32px', cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(245,184,0,0.45)', minHeight: 46, fontSize: '1.05rem',
              }}
            >🎮 Start Practice! →</button>
          )}
        </div>
      </div>
    </main>
  );
}
