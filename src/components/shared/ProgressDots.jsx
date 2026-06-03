import React from 'react';

export default function ProgressDots({ total, current }) {
  return (
    <div style={{ display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          style={{
            width: i === current ? 24 : 10,
            height: 10,
            borderRadius: i === current ? 5 : '50%',
            background: i === current ? '#fbbf24' : 'rgba(255,255,255,0.24)',
            transition: 'all .2s',
          }}
        />
      ))}
    </div>
  );
}
