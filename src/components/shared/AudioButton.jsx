import React from 'react';

export default function AudioButton({ onReplay, label = 'Replay narration' }) {
  return (
    <button
      onClick={onReplay}
      aria-label={label}
      title={label}
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 30,
        width: 48,
        height: 48,
        borderRadius: '50%',
        background: 'rgba(251,191,36,0.18)',
        border: '2px solid rgba(251,191,36,0.5)',
        color: '#fbbf24',
        fontSize: 20,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(8px)',
        transition: 'all .2s',
      }}
    >
      🔊
    </button>
  );
}
