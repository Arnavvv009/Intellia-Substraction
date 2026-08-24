import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNarration } from '../../hooks/useNarration.js';
import { reflectNarration } from '../../utils/narration.js';

const LEARNED = [
  'When the ones digit is too small to subtract from, I break a ten into 10 ones.',
  'After borrowing, the tens digit decreases by 1, and the ones digit increases by 10.',
  'I can always check my answer by adding the result back to the number I subtracted!',
];

export default function ReflectPhase({ totalStars, questionsAnswered, worldsCleared, totalCorrect }) {
  const navigate = useNavigate();
  useNarration(reflectNarration);
  const accuracy = questionsAnswered > 0 ? Math.round((totalCorrect / questionsAnswered) * 100) : 0;

  const stats = [
    { num: totalStars,        lbl: 'Total Stars'       },
    { num: questionsAnswered, lbl: 'Questions'          },
    { num: worldsCleared,     lbl: 'Worlds Cleared'     },
    { num: `${accuracy}%`,   lbl: 'Accuracy'           },
  ];

  return (
    <main role="main" className="phase-enter" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      minHeight: 'calc(100vh - 70px)', padding: '16px 20px 24px',
      maxWidth: 680, margin: '0 auto', width: '100%',
      gap: 16, justifyContent: 'center', position: 'relative', zIndex: 1,
    }}>
      {/* Mascot */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#f5b800', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0, boxShadow: '0 4px 14px rgba(245,184,0,0.4)' }}>🦊</div>
        <div style={{ background: 'rgba(255,255,255,0.96)', color: '#1a0b3d', borderRadius: '16px 16px 16px 4px', padding: '10px 18px', fontSize: 15, fontWeight: 700, fontFamily: 'Nunito, sans-serif', boxShadow: '0 4px 14px rgba(0,0,0,0.2)' }}>
          Amazing work today! You're a subtraction star! 🌟
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, width: '100%' }}>
        {stats.map(s => (
          <div key={s.lbl} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 16, padding: '12px 8px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.6rem', color: '#fbbf24' }}>{s.num}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2, fontFamily: 'Nunito,sans-serif', fontWeight: 700 }}>{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* Badge */}
      <div style={{ background: 'linear-gradient(135deg,rgba(168,85,247,0.25),rgba(59,130,246,0.25))', border: '1px solid rgba(168,85,247,0.4)', borderRadius: 20, padding: '18px 24px', textAlign: 'center', width: '100%' }}>
        <span style={{ fontSize: 44, display: 'block', marginBottom: 6 }}>🦊</span>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.15rem', color: '#fbbf24' }}>
          Subtraction Star! I can regroup to subtract! 🏆
        </p>
      </div>

      {/* Learned cards */}
      <div style={{ width: '100%' }}>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, color: '#fbbf24', fontSize: '1.1rem', marginBottom: 10 }}>I learned that…</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {LEARNED.map((text, i) => (
            <div key={i} style={{ background: 'rgba(36,26,90,0.88)', border: '1px solid rgba(168,85,247,0.25)', borderRadius: 14, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, fontSize: '0.98rem', lineHeight: 1.5, fontFamily: 'Nunito,sans-serif', fontWeight: 600, color: 'rgba(255,255,255,0.95)' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(135deg,#fbbf24,#f97316)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Nunito,sans-serif', fontWeight: 900, color: '#1a0b3d', fontSize: 13 }}>{i + 1}</div>
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* Check tip */}
      <div style={{ background: 'rgba(34,197,94,0.14)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 14, padding: '12px 18px', fontSize: 14, color: '#86efac', textAlign: 'center', fontFamily: 'Nunito,sans-serif', fontWeight: 800, width: '100%' }}>
        🔄 Check: 25 + 27 = 52 ✓ — Subtraction and addition are opposites!
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', width: '100%', marginTop: 4 }}>
        <button onClick={() => navigate('/play')} style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 14, padding: '13px 32px', cursor: 'pointer', minHeight: 48, fontSize: '1rem' }}>
          🔄 Practice Again
        </button>
        <button onClick={() => navigate('/')} style={{ background: '#f5b800', color: '#1a0b3d', fontWeight: 900, fontFamily: 'Nunito,sans-serif', border: 'none', borderRadius: 14, padding: '13px 32px', cursor: 'pointer', minHeight: 48, fontSize: '1rem', boxShadow: '0 4px 20px rgba(245,184,0,0.4)' }}>
          🏠 Back to Grade 3 Maths
        </button>
      </div>
    </main>
  );
}
