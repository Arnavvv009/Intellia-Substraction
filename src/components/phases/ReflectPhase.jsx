import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNarration } from '../../hooks/useNarration.js';
import { reflectNarration } from '../../utils/narration.js';
import AudioButton from '../shared/AudioButton.jsx';

const LEARNED = [
  'When the ones digit is too small to subtract from, I break a ten into 10 ones.',
  'After borrowing, the tens digit decreases by 1, and the ones digit increases by 10.',
  'I can always check my answer by adding the result back to the number I subtracted!',
];

export default function ReflectPhase({ totalStars, questionsAnswered, worldsCleared, totalCorrect }) {
  const navigate = useNavigate();
  const { replay } = useNarration(reflectNarration);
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
      minHeight: 'calc(100vh - 60px)', padding: '14px 20px',
      maxWidth: 600, margin: '0 auto', width: '100%',
      gap: 12, justifyContent: 'center', position: 'relative', zIndex: 1,
    }}>
      {/* Mascot */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#f59e0b,#f97316)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>🦊</div>
        <div style={{ background: 'rgba(255,255,255,0.96)', color: '#1a0b3d', borderRadius: '14px 14px 14px 4px', padding: '8px 14px', fontSize: 13, fontWeight: 600, fontFamily: 'Nunito, sans-serif' }}>
          Amazing work today! You're a subtraction star! 🌟
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, width: '100%' }}>
        {stats.map(s => (
          <div key={s.lbl} style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '10px 6px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.4rem', color: '#fbbf24' }}>{s.num}</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* Badge */}
      <div style={{ background: 'linear-gradient(135deg,rgba(168,85,247,0.22),rgba(59,130,246,0.22))', border: '1px solid rgba(168,85,247,0.35)', borderRadius: 16, padding: '14px 20px', textAlign: 'center', width: '100%' }}>
        <span style={{ fontSize: 40, display: 'block', marginBottom: 4 }}>🦊</span>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '0.95rem', color: '#fbbf24' }}>
          Subtraction Star! I can regroup to subtract! 🏆
        </p>
      </div>

      {/* Learned cards */}
      <div style={{ width: '100%' }}>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 800, color: '#fbbf24', fontSize: '0.9rem', marginBottom: 8 }}>I learned that…</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {LEARNED.map((text, i) => (
            <div key={i} style={{ background: 'rgba(30,13,74,0.85)', border: '1px solid rgba(168,85,247,0.2)', borderRadius: 12, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.82rem', lineHeight: 1.5 }}>
              <div style={{ width: 24, height: 24, borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(135deg,#fbbf24,#f97316)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Nunito,sans-serif', fontWeight: 900, color: '#1a0b3d', fontSize: 11 }}>{i + 1}</div>
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* Check tip */}
      <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 10, padding: '9px 14px', fontSize: 12, color: '#86efac', textAlign: 'center', fontFamily: 'Nunito,sans-serif', fontWeight: 700, width: '100%' }}>
        🔄 Check: 25 + 27 = 52 ✓ — Subtraction and addition are opposites!
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', width: '100%' }}>
        <button onClick={() => navigate('/play')} style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', fontWeight: 700, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 12, padding: '11px 28px', cursor: 'pointer', minHeight: 44, fontSize: '0.9rem' }}>
          🔄 Play Again
        </button>
        <button onClick={() => navigate('/')} style={{ background: 'linear-gradient(135deg,#f59e0b,#f97316)', color: '#1a0b3d', fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: 'none', borderRadius: 12, padding: '11px 28px', cursor: 'pointer', minHeight: 44, fontSize: '0.9rem' }}>
          🏠 Back to Grade 2 Maths
        </button>
      </div>

      <AudioButton onReplay={replay} />
    </main>
  );
}
