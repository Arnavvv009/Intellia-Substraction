import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomeButton({ onHome }) {
  const navigate = useNavigate();
  const handleClick = () => { if (onHome) onHome(); else navigate('/'); };

  return (
    <button
      onClick={handleClick}
      aria-label="Back to home"
      style={{
        position: 'fixed', top: 14, left: 14, zIndex: 30,
        background: 'rgba(245,184,0,0.15)',
        border: '1px solid rgba(245,184,0,0.35)',
        color: '#f5b800',
        fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 13,
        padding: '7px 16px', borderRadius: 50,
        cursor: 'pointer', backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', gap: 6,
        transition: 'all .2s', minHeight: 36,
      }}
    >
      🏠 Home
    </button>
  );
}
