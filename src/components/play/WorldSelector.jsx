import React from 'react';
import { WORLDS } from '../../data/worldConfig.js';

export default function WorldSelector({ worldProgress, onSelectWorld }) {
  return (
    <div className="phase-enter" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      minHeight: 'calc(100vh - 60px)', padding: '16px 20px',
      gap: 14, justifyContent: 'center', position: 'relative', zIndex: 1,
    }}>
      <h2 style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.35rem', textAlign: 'center' }}>
        🎮 Choose Your World!
      </h2>
      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, textAlign: 'center' }}>
        Beat each world to unlock the next. Earn stars and XP!
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 520 }}>
        {WORLDS.map(w => {
          const wp = worldProgress[w.key];
          const locked = !wp.unlocked;
          return (
            <div key={w.id} style={{
              background: 'rgba(30,13,74,0.88)', border: `1px solid ${locked ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.13)'}`,
              borderRadius: 16, padding: '16px 20px',
              display: 'flex', alignItems: 'center', gap: 16,
              opacity: locked ? 0.5 : 1,
              position: 'relative',
            }}>
              <span style={{ fontSize: 36, flexShrink: 0 }}>{locked ? '🔒' : w.icon}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1rem', marginBottom: 2 }}>{w.name}</p>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>{w.range}</p>
                {wp.bestScore !== null && (
                  <p style={{ fontSize: 11, color: '#fbbf24', marginTop: 2 }}>Best: {wp.bestScore}/8 ⭐</p>
                )}
              </div>
              {!locked && (
                <button onClick={() => onSelectWorld(w.id)} style={{
                  background: 'linear-gradient(135deg,#22c55e,#16a34a)', color: '#fff',
                  border: 'none', borderRadius: 10, padding: '9px 20px',
                  fontWeight: 800, fontFamily: 'Nunito,sans-serif', cursor: 'pointer',
                  fontSize: '0.9rem', minHeight: 40, flexShrink: 0,
                }}>▶ PLAY</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
