import React from 'react';

export default function GameHUD({ stars, hearts, multiplier, currentIndex, total, worldName }) {
  const pct = (currentIndex / total) * 100;
  return (
    <div style={{ flexShrink: 0 }}>
      <div style={{ textAlign: 'center', marginBottom: 8 }}>
        <span style={{
          background: 'rgba(245,184,0,0.15)', border: '1px solid rgba(245,184,0,0.35)',
          borderRadius: 20, padding: '4px 14px',
          fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: 12, color: '#f5b800',
        }}>{worldName}</span>
      </div>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(15,10,40,0.5)', border: '1px solid rgba(168,130,255,0.15)',
        borderRadius: 14, padding: '10px 18px', marginBottom: 10,
      }}>
        <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: '1rem' }}>⭐ {stars}</span>
        <span style={{ fontSize: '1.1rem' }} aria-label={`${hearts} hearts`}>
          {Array.from({ length: 3 }, (_, i) => i < hearts ? '❤️' : '🖤').join('')}
        </span>
        <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: '0.95rem', color: '#f5b800' }}>🔥 {multiplier}x</span>
      </div>
      <div style={{ marginBottom: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(255,255,255,0.55)', marginBottom: 4 }}>
          <span>Question {currentIndex + 1}/{total}</span>
          <span>{Math.round(pct)}%</span>
        </div>
        <div style={{ height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3 }}>
          <div style={{ height: '100%', width: `${pct}%`, background: '#f5b800', borderRadius: 3, transition: 'width .4s' }} />
        </div>
      </div>
    </div>
  );
}
