import React from 'react';
import { getStarRating } from '../../utils/scoring.js';

export default function WorldCompleteScreen({ correctCount, total, stars, worldId, hasNextWorld, onNextWorld, onWorldSelect, onReflect }) {
  const rating = getStarRating(correctCount, total);
  const starStr = '⭐'.repeat(rating) + '☆'.repeat(3 - rating);

  return (
    <div className="phase-container" style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center', padding: '40px 20px' }}>
      <div style={{ fontSize: '3rem', marginBottom: 12 }}>{starStr}</div>
      <h2 style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.95rem', color: '#fbbf24', marginBottom: 8 }}>
        World Complete! 🎉
      </h2>
      <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.65)', marginBottom: 22 }}>
        You scored {correctCount}/{total} and earned {stars} ⭐
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, maxWidth: 380, margin: '0 auto 22px' }}>
        {[
          { num: `${correctCount}/${total}`, lbl: 'Correct' },
          { num: stars, lbl: 'Stars' },
        ].map(s => (
          <div key={s.lbl} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.11)', borderRadius: 16, padding: 16, textAlign: 'center' }}>
            <div style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.75rem', color: '#fbbf24' }}>{s.num}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>{s.lbl}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <button
          onClick={onWorldSelect}
          style={{
            background: 'rgba(255,255,255,0.09)', color: '#fff',
            fontWeight: 700, fontFamily: 'Nunito,sans-serif',
            border: '1px solid rgba(255,255,255,0.2)', borderRadius: 14,
            padding: '14px 32px', cursor: 'pointer', minHeight: 44,
          }}
        >
          ← World Select
        </button>

        {hasNextWorld ? (
          <button
            onClick={onNextWorld}
            style={{
              background: 'linear-gradient(135deg,#f59e0b,#f97316)', color: '#1a0b3d',
              fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: 'none',
              borderRadius: 14, padding: '14px 32px', cursor: 'pointer', minHeight: 44,
            }}
          >
            Next World →
          </button>
        ) : (
          <button
            onClick={onReflect}
            style={{
              background: 'linear-gradient(135deg,#f59e0b,#f97316)', color: '#1a0b3d',
              fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: 'none',
              borderRadius: 14, padding: '14px 32px', cursor: 'pointer', minHeight: 44,
            }}
          >
            Finish! 🦊
          </button>
        )}
      </div>
    </div>
  );
}
