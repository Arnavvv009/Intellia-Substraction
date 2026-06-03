import React from 'react';

export default function MascotBubble({ message, size = 'md' }) {
  const circleSize = size === 'sm' ? 44 : 52;
  const fontSize   = size === 'sm' ? 22 : 26;

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 20 }}>
      <div
        aria-hidden="true"
        style={{
          width: circleSize, height: circleSize, borderRadius: '50%', flexShrink: 0,
          background: 'linear-gradient(135deg,#f59e0b,#f97316)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize, boxShadow: '0 4px 16px rgba(249,115,22,0.4)',
        }}
      >
        🦊
      </div>
      <div
        style={{
          background: 'rgba(255,255,255,0.96)',
          color: '#1a0b3d',
          borderRadius: '16px 16px 16px 4px',
          padding: '10px 16px',
          fontSize: 14,
          fontWeight: 600,
          fontFamily: 'Nunito, sans-serif',
          boxShadow: '0 4px 16px rgba(0,0,0,0.22)',
          maxWidth: 340,
        }}
      >
        {message}
      </div>
    </div>
  );
}
