import React from 'react';
import { useNavigate } from 'react-router-dom';

const JOURNEY = [
  { icon: '🔮', label: 'Wonder',   sub: 'Spark curiosity'   },
  { icon: '📖', label: 'Story',    sub: 'Hear the tale'     },
  { icon: '✏️', label: 'Simulate', sub: 'Explore & discover'},
  { icon: '🎮', label: 'Play',     sub: 'Test your skills'  },
  { icon: '📋', label: 'Reflect',  sub: 'What did you learn?'},
];

const FEATURES = [
  { icon: '🏦', label: 'Borrowing a Ten' },
  { icon: '🧱', label: '4 Simulations'   },
  { icon: '⛰️', label: '3 Game Worlds'   },
];

export default function IntroScreen({ onStart }) {
  const navigate = useNavigate();
  const handleStart = () => { if (onStart) onStart(); navigate('/wonder'); };

  return (
    <main role="main" className="phase-enter" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      height: '100vh', padding: '0 20px', gap: 16, position: 'relative', zIndex: 1,
    }}>

      {/* Outer card — matches reference big rounded rectangle */}
      <div style={{
        background: 'rgba(36,26,90,0.82)',
        border: '1px solid rgba(168,130,255,0.2)',
        borderRadius: 28, padding: '32px 36px',
        width: '100%', maxWidth: 640,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18,
        backdropFilter: 'blur(12px)',
      }}>
        {/* Badge */}
        <div style={{
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(168,130,255,0.2)',
          borderRadius: 50, padding: '4px 16px', fontSize: 12,
          fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: 'rgba(255,255,255,0.7)',
        }}>✨ Singapore MOE Curriculum · Grade 2</div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'Nunito, sans-serif', fontWeight: 900,
          fontSize: 'clamp(2rem,4vw,2.8rem)', textAlign: 'center', lineHeight: 1.15,
          color: '#fff',
        }}>
          Subtraction with <span style={{ color: '#f5b800' }}>Regrouping</span>
        </h1>

        {/* Mascot */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
            background: '#f5b800',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26, boxShadow: '0 4px 16px rgba(245,184,0,0.4)',
          }}>🦊</div>
          <div style={{
            background: '#fff', color: '#1a0b3d',
            borderRadius: '14px 14px 14px 4px', padding: '8px 16px',
            fontSize: 13, fontWeight: 600, fontFamily: 'Nunito, sans-serif',
            boxShadow: '0 3px 12px rgba(0,0,0,0.25)',
          }}>Ready to master subtraction? Let's go! 🌟</div>
        </div>

        {/* Subtitle */}
        <p style={{
          fontSize: 14, color: 'rgba(255,255,255,0.65)', textAlign: 'center',
          maxWidth: 440, lineHeight: 1.6,
        }}>
          Join Zara the fox and discover how breaking a ten makes subtraction possible — through stories, simulations, and exciting games!
        </p>

        {/* Journey box */}
        <div style={{
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: 16, padding: '14px 20px', width: '100%',
        }}>
          <p style={{
            textAlign: 'center', color: '#f5b800',
            fontFamily: 'Nunito, sans-serif', fontWeight: 800,
            fontSize: 11, letterSpacing: 1.5, marginBottom: 12,
          }}>YOUR LEARNING JOURNEY</p>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
            {JOURNEY.map((j, i) => (
              <React.Fragment key={j.label}>
                <div style={{
                  background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10, padding: '6px 12px',
                  display: 'flex', alignItems: 'center', gap: 6,
                  fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 13, color: '#fff',
                }}>
                  <span>{j.icon}</span> {j.label}
                </div>
                {i < JOURNEY.length - 1 && (
                  <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button className="btn-cta" onClick={handleStart} style={{ fontSize: '1.1rem', padding: '15px 52px' }}>
          🚀 Begin Your Journey!
        </button>

        {/* Feature cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, width: '100%' }}>
          {FEATURES.map(f => (
            <div key={f.label} style={{
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: 14, padding: '14px 10px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 26, marginBottom: 6 }}>{f.icon}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>{f.label}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
