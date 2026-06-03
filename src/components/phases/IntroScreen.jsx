import React from 'react';
import { useNavigate } from 'react-router-dom';

const S = {
  shell: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    height: '100vh', padding: '0 20px', gap: 14, position: 'relative', zIndex: 1,
  },
  badge: {
    background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)',
    borderRadius: 50, padding: '5px 16px', fontSize: 12,
    fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: 'rgba(255,255,255,0.8)',
  },
  title: {
    fontFamily: 'Nunito, sans-serif', fontWeight: 900,
    fontSize: 'clamp(2rem,4vw,2.8rem)', textAlign: 'center', lineHeight: 1.15,
  },
  mascotRow: {
    display: 'flex', alignItems: 'center', gap: 12,
  },
  mascotCircle: {
    width: 48, height: 48, borderRadius: '50%', flexShrink: 0,
    background: 'linear-gradient(135deg,#f59e0b,#f97316)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 24, boxShadow: '0 4px 14px rgba(249,115,22,0.4)',
  },
  bubble: {
    background: 'rgba(255,255,255,0.96)', color: '#1a0b3d',
    borderRadius: '14px 14px 14px 4px', padding: '8px 14px',
    fontSize: 13, fontWeight: 600, fontFamily: 'Nunito, sans-serif',
    boxShadow: '0 3px 12px rgba(0,0,0,0.2)',
  },
  subtitle: {
    fontSize: 13, color: 'rgba(255,255,255,0.7)', textAlign: 'center',
    maxWidth: 460, lineHeight: 1.6,
  },
  journeyBox: {
    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 16, padding: '14px 20px', width: '100%', maxWidth: 560,
  },
  journeyLabel: {
    textAlign: 'center', color: '#fbbf24', fontFamily: 'Nunito, sans-serif',
    fontWeight: 800, fontSize: 10, letterSpacing: 1.5, marginBottom: 10,
  },
  journeyGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4,
  },
  journeyItem: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
    fontSize: 10, color: 'rgba(255,255,255,0.6)', textAlign: 'center',
  },
  journeyIcon: {
    width: 32, height: 32, borderRadius: '50%',
    background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
  },
  cta: {
    background: 'linear-gradient(135deg,#f59e0b,#f97316)', color: '#1a0b3d',
    fontWeight: 800, fontFamily: 'Nunito, sans-serif', border: 'none',
    borderRadius: 14, padding: '14px 48px', fontSize: '1rem', cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(249,115,22,0.45)', transition: 'transform .15s',
    minHeight: 44,
  },
  featureGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10,
    width: '100%', maxWidth: 500,
  },
  featureCard: {
    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 12, padding: '10px 8px', textAlign: 'center',
  },
};

const JOURNEY = [
  { icon: '🔮', label: 'Wonder',   sub: 'Spark curiosity' },
  { icon: '📖', label: 'Story',    sub: 'Hear the tale' },
  { icon: '✏️', label: 'Simulate', sub: 'Explore & discover' },
  { icon: '🎮', label: 'Play',     sub: 'Test your skills' },
  { icon: '📋', label: 'Reflect',  sub: 'What did you learn?' },
];

const FEATURES = [
  { icon: '🏦', label: 'Borrowing a Ten' },
  { icon: '🧱', label: '4 Simulations' },
  { icon: '⛰️', label: '3 Game Worlds' },
];

export default function IntroScreen({ onStart }) {
  const navigate = useNavigate();
  const handleStart = () => { if (onStart) onStart(); navigate('/wonder'); };

  return (
    <main role="main" className="phase-enter" style={S.shell}>
      {/* Badge */}
      <div style={S.badge}>✨ Singapore MOE Curriculum · Grade 2</div>

      {/* Title */}
      <h1 style={S.title}>
        Subtraction with <span style={{ color: '#fbbf24' }}>Regrouping</span>
      </h1>

      {/* Mascot */}
      <div style={S.mascotRow}>
        <div style={S.mascotCircle}>🦊</div>
        <div style={S.bubble}>Ready to master subtraction? Let's go! 🌟</div>
      </div>

      {/* Subtitle */}
      <p style={S.subtitle}>
        Join Zara the fox and discover how breaking a ten makes subtraction possible — through stories, simulations, and exciting games!
      </p>

      {/* Journey box */}
      <div style={S.journeyBox}>
        <p style={S.journeyLabel}>YOUR LEARNING JOURNEY</p>
        <div style={S.journeyGrid}>
          {JOURNEY.map((j, i) => (
            <React.Fragment key={j.label}>
              <div style={S.journeyItem}>
                <div style={S.journeyIcon}>{j.icon}</div>
                <strong style={{ color: '#fff', fontSize: 11 }}>{j.label}</strong>
                <span>{j.sub}</span>
              </div>
              {i < JOURNEY.length - 1 && (
                <div style={{ display: 'none' }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* CTA */}
      <button style={S.cta} onClick={handleStart}
        onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
        onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
      >
        🚀 Begin Your Journey!
      </button>

      {/* Feature cards */}
      <div style={S.featureGrid}>
        {FEATURES.map(f => (
          <div key={f.label} style={S.featureCard}>
            <div style={{ fontSize: 24, marginBottom: 4 }}>{f.icon}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>{f.label}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
