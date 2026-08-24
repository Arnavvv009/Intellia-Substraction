import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNarration } from '../../hooks/useNarration.js';
import { wonderNarration } from '../../utils/narration.js';

export default function WonderPhase({ onComplete }) {
  const navigate = useNavigate();
  useNarration(wonderNarration);

  const handleNext = () => { if (onComplete) onComplete('wonder'); navigate('/story'); };

  return (
    <main role="main" className="phase-enter" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: 'calc(100vh - 70px)', padding: '20px', gap: 20, position: 'relative', zIndex: 1,
    }}>
      {/* Mascot row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%', flexShrink: 0,
          background: '#f5b800',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
          boxShadow: '0 4px 16px rgba(249,115,22,0.4)',
        }}>🦊</div>
        <div style={{
          background: 'rgba(255,255,255,0.96)', color: '#1a0b3d',
          borderRadius: '16px 16px 16px 4px', padding: '10px 18px',
          fontSize: 15, fontWeight: 700, fontFamily: 'Nunito, sans-serif',
          boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
        }}>Hmm… I wonder… 🤔</div>
      </div>

      {/* Wonder card */}
      <div style={{
        background: 'rgba(36,26,90,0.92)', border: '1px solid rgba(168,130,255,0.25)',
        borderRadius: 24, padding: '32px 36px', textAlign: 'center',
        width: '100%', maxWidth: 640, boxShadow: '0 12px 36px rgba(0,0,0,0.3)',
      }}>
        {/* Purple circle */}
        <div style={{
          width: 104, height: 104, borderRadius: '50%',
          background: 'rgba(168,85,247,0.25)', border: '2px solid rgba(168,85,247,0.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px', fontSize: 48,
        }}>❓</div>

        <h2 style={{
          fontFamily: 'Nunito, sans-serif', fontWeight: 900,
          fontSize: 'clamp(1.25rem, 2.5vw, 1.6rem)', lineHeight: 1.45, marginBottom: 14, color: '#fff',
        }}>
          Emma had 52 marbles and gave 27 away. How many does she have left?
        </h2>

        <p style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', marginBottom: 18, fontFamily: 'Nunito, sans-serif' }}>
          What if there aren't enough ones to subtract from?
        </p>

        <div style={{
          background: 'rgba(251,191,36,0.14)', border: '1px solid rgba(251,191,36,0.35)',
          borderRadius: 14, padding: '14px 20px', color: '#fbbf24',
          fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.15rem',
        }}>
          ✨ We might need to break a ten! ✨
        </div>
      </div>

      {/* CTA */}
      <button onClick={handleNext} style={{
        background: '#f5b800', color: '#1a0b3d',
        fontWeight: 900, fontFamily: 'Nunito, sans-serif', border: 'none',
        borderRadius: 16, padding: '16px 48px', fontSize: '1.2rem', cursor: 'pointer',
        boxShadow: '0 6px 24px rgba(245,184,0,0.45)', minHeight: 52,
      }}>
        🔍 Let's Investigate!
      </button>
    </main>
  );
}
