import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomeButton({ onHome }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onHome) onHome();
    else navigate('/');
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Back to home"
      style={{
        position: 'fixed',
        top: 16,
        left: 16,
        zIndex: 30,
        background: 'rgba(0,0,0,0.42)',
        border: '1px solid rgba(255,255,255,0.18)',
        color: '#fff',
        fontFamily: 'Nunito, sans-serif',
        fontWeight: 700,
        fontSize: 13,
        padding: '8px 16px',
        borderRadius: 24,
        cursor: 'pointer',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        transition: 'all .2s',
        minHeight: 44,
      }}
    >
      🏠 Home
    </button>
  );
}
