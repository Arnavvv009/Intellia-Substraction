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
  const isFirstMount = useRef(true);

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
        height: 'calc(100vh - 58px)',
        padding: '10px 20px 12px',
        maxWidth: 720, margin: '0 auto', width: '100%',
        gap: 8, position: 'relative', zIndex: 1,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', flexShrink: 0 }}>
        <p style={{ color: '#fbbf24', fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: '1rem', lineHeight: 1.2 }}>
          ✏️ Simulate
        </p>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>
          Explore and discover — no wrong answers!
        </p>
      </div>

      {/* Station tabs */}
      <div role="tablist" aria-label="Simulation stations" style={{ display: 'flex', gap: 8, flexShrink: 0, flexWrap: 'wrap' }}>
        {STATIONS.map(s => {
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSwitchStation(s.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '7px 14px 7px 8px', borderRadius: 12,
                fontFamily: 'Nunito,sans-serif', fontWeight: 700, fontSize: 13,
                cursor: 'pointer', transition: 'all .18s', minHeight: 40,
                border: isActive ? 'none' : '1px solid rgba(255,255,255,0.14)',
                background: isActive ? '#f5b800' : 'rgba(255,255,255,0.06)',
                color: isActive ? '#1a0b3d' : 'rgba(255,255,255,0.7)',
                boxShadow: isActive ? '0 3px 12px rgba(249,115,22,0.35)' : 'none',
              }}
            >
              <span style={{
                width: 22, height: 22, borderRadius: 6,
                background: isActive ? 'rgba(26,11,61,0.3)' : s.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: 12,
                color: isActive ? '#1a0b3d' : '#fff', flexShrink: 0,
              }}>{s.letter}</span>
              {s.icon} {s.label}
            </button>
          );
        })}
      </div>

      {/* Station panel */}
      <div
        role="tabpanel"
        style={{
          background: 'rgba(36,26,90,0.92)',
          border: '1px solid rgba(168,130,255,0.2)',
          borderRadius: 18, padding: '16px 18px',
          flex: 1, overflowY: 'auto', overflowX: 'hidden', minHeight: 0,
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
        flexShrink: 0, gap: 8,
      }}>
        {active !== 'A' && (
          <button
            onClick={() => {
              const idx = STATIONS.findIndex(s => s.id === active);
              if (idx > 0) handleSwitchStation(STATIONS[idx - 1].id);
            }}
            style={{
              background: 'rgba(255,255,255,0.08)', color: '#fff',
              fontWeight: 700, fontFamily: 'Nunito,sans-serif',
              border: '1px solid rgba(255,255,255,0.18)', borderRadius: 12,
              padding: '9px 20px', cursor: 'pointer', minHeight: 40, fontSize: '0.88rem',
            }}
          >← Previous Station</button>
        )}

        <div style={{ display: 'flex', gap: 8, marginLeft: active === 'A' ? 'auto' : 0 }}>
          {!isLastStation && (
            <button
              onClick={() => {
                const idx = STATIONS.findIndex(s => s.id === active);
                if (idx < STATIONS.length - 1) handleSwitchStation(STATIONS[idx + 1].id);
              }}
              style={{
                background: 'rgba(255,255,255,0.08)', color: '#fff',
                fontWeight: 700, fontFamily: 'Nunito,sans-serif',
                border: '1px solid rgba(255,255,255,0.18)', borderRadius: 12,
                padding: '9px 20px', cursor: 'pointer', minHeight: 40, fontSize: '0.88rem',
              }}
            >Next Station →</button>
          )}
          {isLastStation && (
            <button
              onClick={handlePlay}
              style={{
                background: '#f5b800', color: '#1a0b3d',
                fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: 'none',
                borderRadius: 12, padding: '10px 28px', cursor: 'pointer',
                boxShadow: '0 4px 18px rgba(249,115,22,0.4)', minHeight: 40, fontSize: '0.95rem',
              }}
            >🎮 Start Playing! →</button>
          )}
        </div>
      </div>
    </main>
  );
}
