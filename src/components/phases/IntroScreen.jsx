import React from 'react';
import { useNavigate } from 'react-router-dom';

const JOURNEY = [
  { icon: '🔮', label: 'Wonder',   sub: 'Spark curiosity'   },
  { icon: '📖', label: 'Story',    sub: 'Hear the tale'     },
  { icon: '✏️', label: 'Simulate', sub: 'Explore & discover'},
  { icon: '🎮', label: 'Practice', sub: 'Test your skills'  },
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
      minHeight: '100vh', padding: '24px 20px', gap: 20, position: 'relative', zIndex: 1,
    }}>

      {/* Outer card — matches reference big rounded rectangle */}
      <div style={{
        background: 'rgba(36,26,90,0.88)',
        border: '1px solid rgba(168,130,255,0.25)',
        borderRadius: 28, padding: '36px 40px',
        width: '100%', maxWidth: 700,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
        backdropFilter: 'blur(12px)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.35)',
      }}>
        {/* Badge */}
        <div style={{
          background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(168,130,255,0.3)',
          borderRadius: 50, padding: '6px 20px', fontSize: 13,
          fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#fbbf24',
        }}>✨ Singapore MOE Curriculum · Grade 3</div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'Nunito, sans-serif', fontWeight: 900,
          fontSize: 'clamp(2.2rem,4.5vw,3rem)', textAlign: 'center', lineHeight: 1.15,
          color: '#fff',
        }}>
          Subtraction with <span style={{ color: '#f5b800' }}>Regrouping</span>
        </h1>

        {/* Mascot */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 58, height: 58, borderRadius: '50%', flexShrink: 0,
            background: '#f5b800',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 30, boxShadow: '0 4px 18px rgba(245,184,0,0.4)',
          }}>🦊</div>
          <div style={{
            background: '#fff', color: '#1a0b3d',
            borderRadius: '16px 16px 16px 4px', padding: '10px 18px',
            fontSize: 15, fontWeight: 700, fontFamily: 'Nunito, sans-serif',
            boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
          }}>Ready to master subtraction? Let's go! 🌟</div>
        </div>

        {/* Subtitle */}
        <p style={{
          fontSize: 16, color: 'rgba(255,255,255,0.85)', textAlign: 'center',
          maxWidth: 520, lineHeight: 1.6, fontFamily: 'Nunito, sans-serif', fontWeight: 600,
        }}>
          Join Zara the fox and discover how breaking a ten makes subtraction possible — through stories, simulations, and exciting practice games!
        </p>

        {/* Journey box */}
        <div style={{
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 18, padding: '16px 22px', width: '100%',
        }}>
          <p style={{
            textAlign: 'center', color: '#f5b800',
            fontFamily: 'Nunito, sans-serif', fontWeight: 900,
            fontSize: 13, letterSpacing: 1.5, marginBottom: 14,
          }}>YOUR LEARNING JOURNEY</p>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
            {JOURNEY.map((j, i) => (
              <React.Fragment key={j.label}>
                <div style={{
                  background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 12, padding: '8px 14px',
                  display: 'flex', alignItems: 'center', gap: 8,
                  fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 14, color: '#fff',
                }}>
                  <span style={{ fontSize: 16 }}>{j.icon}</span> {j.label}
                </div>
                {i < JOURNEY.length - 1 && (
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 15, fontWeight: 900 }}>→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button className="btn-cta" onClick={handleStart} style={{ fontSize: '1.25rem', padding: '16px 56px', borderRadius: 16 }}>
          🚀 Begin Your Journey!
        </button>

        {/* Feature cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, width: '100%' }}>
          {FEATURES.map(f => (
            <div key={f.label} style={{
              background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 16, padding: '16px 12px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 30, marginBottom: 6 }}>{f.icon}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: 'Nunito, sans-serif', fontWeight: 800 }}>{f.label}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
