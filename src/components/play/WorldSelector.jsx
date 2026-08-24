import React from 'react';
import { WORLDS } from '../../data/worldConfig.js';

export default function WorldSelector({ worldProgress, onSelectWorld }) {
  return (
    <div className="phase-enter" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      minHeight: 'calc(100vh - 70px)', padding: '20px',
      gap: 16, justifyContent: 'center', position: 'relative', zIndex: 1,
    }}>
      <h2 style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.6rem', textAlign: 'center', color: '#fff' }}>
        🎮 Choose Your World!
      </h2>
      <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, textAlign: 'center', fontFamily: 'Nunito,sans-serif', fontWeight: 600 }}>
        Beat each world to unlock the next. Earn stars and XP!
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%', maxWidth: 560 }}>
        {WORLDS.map(w => {
          const wp = worldProgress[w.key];
          const locked = !wp.unlocked; // Keep world lock logic intact
          return (
            <div key={w.id} style={{
              background: 'rgba(36,26,90,0.92)', border: `1px solid ${locked ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.2)'}`,
              borderRadius: 20, padding: '20px 24px',
              display: 'flex', alignItems: 'center', gap: 18,
              opacity: locked ? 0.6 : 1,
              position: 'relative',
              boxShadow: locked ? 'none' : '0 6px 24px rgba(0,0,0,0.25)',
            }}>
              <span style={{ fontSize: 42, flexShrink: 0 }}>{locked ? '🔒' : w.icon}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.2rem', marginBottom: 4, color: '#fff' }}>{w.name}</p>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontFamily: 'Nunito,sans-serif', fontWeight: 600 }}>{w.range}</p>
                {wp.bestScore !== null && (
                  <p style={{ fontSize: 12, color: '#fbbf24', marginTop: 4, fontFamily: 'Nunito,sans-serif', fontWeight: 800 }}>Best: {wp.bestScore}/8 ⭐</p>
                )}
              </div>
              {!locked && (
                <button onClick={() => onSelectWorld(w.id)} style={{
                  background: 'linear-gradient(135deg,#22c55e,#16a34a)', color: '#fff',
                  border: 'none', borderRadius: 14, padding: '12px 24px',
                  fontWeight: 900, fontFamily: 'Nunito,sans-serif', cursor: 'pointer',
                  fontSize: '1rem', minHeight: 46, flexShrink: 0,
                  boxShadow: '0 4px 16px rgba(34,197,94,0.4)',
                }}>▶ PRACTICE</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
