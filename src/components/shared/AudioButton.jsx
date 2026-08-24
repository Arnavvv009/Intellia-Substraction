import React, { useState } from 'react';
import { isMuted, toggleMute } from '../../utils/audio.js';

export default function AudioButton({ onReplay }) {
  const [muted, setMuted] = useState(isMuted());

  const handleToggle = (e) => {
    e.stopPropagation();
    const nextState = toggleMute();
    setMuted(nextState);
  };

  return (
    <button
      onClick={handleToggle}
      aria-label={muted ? 'Unmute audio' : 'Mute audio'}
      title={muted ? 'Unmute audio' : 'Mute audio'}
      style={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        background: muted ? 'rgba(239,68,68,0.22)' : 'rgba(15,10,40,0.75)',
        border: muted ? '1.5px solid rgba(239,68,68,0.6)' : '1px solid rgba(255,255,255,0.18)',
        color: muted ? '#ef4444' : '#f5b800',
        fontSize: 20,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(16px)',
        transition: 'all .2s',
        flexShrink: 0,
        boxShadow: muted ? '0 0 12px rgba(239,68,68,0.3)' : '0 2px 10px rgba(0,0,0,0.25)',
      }}
    >
      {muted ? '🔇' : '🔊'}
    </button>
  );
}
