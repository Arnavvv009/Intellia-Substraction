import React from 'react';

export default function GameOverScreen({ correctCount, questionsAnswered, onRetry, onWorldSelect }) {
  return (
    <div className="phase-enter" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: 'calc(100vh - 60px)', gap: 16, padding: '20px', textAlign: 'center',
      position: 'relative', zIndex: 1,
    }}>
      <div style={{ fontSize: 60 }}>😟</div>
      <h2 style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.7rem', color: '#fbbf24' }}>No more hearts!</h2>
      <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.6)' }}>
        You got {correctCount} out of {questionsAnswered} — keep practising!
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button onClick={onRetry} style={{ background: 'linear-gradient(135deg,#f59e0b,#f97316)', color: '#1a0b3d', fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: 'none', borderRadius: 12, padding: '12px 28px', cursor: 'pointer', minHeight: 44 }}>🔄 Try Again</button>
        <button onClick={onWorldSelect} style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', fontWeight: 700, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 12, padding: '12px 28px', cursor: 'pointer', minHeight: 44 }}>World Select</button>
      </div>
    </div>
  );
}
