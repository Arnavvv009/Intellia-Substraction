import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNarration } from '../../hooks/useNarration.js';
import { wonderNarration } from '../../utils/narration.js';
import AudioButton from '../shared/AudioButton.jsx';

export default function WonderPhase({ onComplete }) {
  const navigate = useNavigate();
  const { replay } = useNarration(wonderNarration);

  const handleNext = () => { if (onComplete) onComplete('wonder'); navigate('/story'); };

  return (
    <main role="main" className="phase-enter" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: 'calc(100vh - 60px)', padding: '16px 20px', gap: 16, position: 'relative', zIndex: 1,
    }}>
      {/* Mascot row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 48, height: 48, borderRadius: '50%', flexShrink: 0,
          background: 'linear-gradient(135deg,#f59e0b,#f97316)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
          boxShadow: '0 4px 14px rgba(249,115,22,0.4)',
        }}>🦊</div>
        <div style={{
          background: 'rgba(255,255,255,0.96)', color: '#1a0b3d',
          borderRadius: '14px 14px 14px 4px', padding: '8px 14px',
          fontSize: 13, fontWeight: 600, fontFamily: 'Nunito, sans-serif',
        }}>Hmm… I wonder… 🤔</div>
      </div>

      {/* Wonder card */}
      <div style={{
        background: 'rgba(30,13,74,0.88)', border: '1px solid rgba(255,255,255,0.13)',
        borderRadius: 20, padding: '28px 32px', textAlign: 'center',
        width: '100%', maxWidth: 560,
      }}>
        {/* Purple circle */}
        <div style={{
          width: 100, height: 100, borderRadius: '50%',
          background: 'rgba(168,85,247,0.25)', border: '2px solid rgba(168,85,247,0.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px', fontSize: 44,
        }}>❓</div>

        <h2 style={{
          fontFamily: 'Nunito, sans-serif', fontWeight: 900,
          fontSize: 'clamp(1rem,2.2vw,1.35rem)', lineHeight: 1.45, marginBottom: 10, color: '#fff',
        }}>
          Emma had 52 marbles and gave 27 away. How many does she have left?
        </h2>

        <p style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: 14 }}>
          What if there aren't enough ones to subtract from?
        </p>

        <div style={{
          background: 'rgba(251,191,36,0.11)', border: '1px solid rgba(251,191,36,0.25)',
          borderRadius: 10, padding: '10px 16px', color: '#fbbf24',
          fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: '0.95rem',
        }}>
          ✨ We might need to break a ten! ✨
        </div>
      </div>

      {/* CTA */}
      <button onClick={handleNext} style={{
        background: 'linear-gradient(135deg,#f59e0b,#f97316)', color: '#1a0b3d',
        fontWeight: 800, fontFamily: 'Nunito, sans-serif', border: 'none',
        borderRadius: 14, padding: '13px 40px', fontSize: '1rem', cursor: 'pointer',
        boxShadow: '0 4px 20px rgba(249,115,22,0.42)', minHeight: 44,
      }}>
        🔍 Let's Investigate!
      </button>

      <AudioButton onReplay={replay} />
    </main>
  );
}
