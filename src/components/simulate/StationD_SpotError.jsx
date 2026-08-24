import React, { useState } from 'react';
import { STATION_D_PROBLEMS } from '../../data/simulateProblems.js';
import { play } from '../../utils/audio.js';
import { audioSpotCorrect, audioSpotWrong, audioSpotUserWrong } from '../../utils/narration.js';

export default function StationD_SpotError() {
  const [probIdx, setProbIdx] = useState(0);
  const [answer, setAnswer]   = useState(null);

  const prob = STATION_D_PROBLEMS[probIdx % STATION_D_PROBLEMS.length];
  const { a, b, shown, correct } = prob;
  const userRight = answer !== null && answer === correct;

  const handleAnswer = (val) => {
    if (answer !== null) return;
    setAnswer(val);
    const userCorrect = val === correct;
    if (userCorrect) {
      if (correct) {
        play(audioSpotCorrect());
      } else {
        play(audioSpotWrong());
      }
    } else {
      play(audioSpotUserWrong());
    }
  };

  const next = () => { setProbIdx(i => i + 1); setAnswer(null); };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.25rem', color: '#fbbf24', marginBottom: 4 }}>
          🔍 Spot the Error!
        </p>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', fontFamily: 'Nunito,sans-serif', fontWeight: 600 }}>
          Is this subtraction correct or is there a mistake?
        </p>
      </div>

      <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', textAlign: 'center', fontFamily: 'Nunito,sans-serif', fontWeight: 700 }}>
        Problem {(probIdx % STATION_D_PROBLEMS.length) + 1} of {STATION_D_PROBLEMS.length}
      </p>

      <div style={{
        background: 'rgba(36,26,90,0.85)', border: '1px solid rgba(168,130,255,0.25)',
        borderRadius: 18, padding: '24px', textAlign: 'center', flex: 1,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12,
      }}>
        <div style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '2.6rem', color: '#fff' }}>
          {a} − {b} = <span style={{ color: answer === null ? '#fff' : (correct ? '#4ade80' : '#f87171') }}>{shown}</span>
        </div>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', fontFamily: 'Nunito,sans-serif', fontWeight: 700 }}>Is this subtraction correct?</p>
      </div>

      <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexShrink: 0 }}>
        <button onClick={() => handleAnswer(true)} disabled={answer !== null}
          style={{ flex: 1, maxWidth: 180, padding: '14px 12px', borderRadius: 14, fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.1rem', cursor: answer !== null ? 'default' : 'pointer', border: 'none', background: answer !== null && answer !== true ? 'rgba(34,197,94,0.3)' : '#22c55e', color: '#fff', minHeight: 50, opacity: answer !== null && answer !== true ? 0.45 : 1, transition: 'all .2s' }}>
          ✅ Correct
        </button>
        <button onClick={() => handleAnswer(false)} disabled={answer !== null}
          style={{ flex: 1, maxWidth: 180, padding: '14px 12px', borderRadius: 14, fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.1rem', cursor: answer !== null ? 'default' : 'pointer', border: 'none', background: answer !== null && answer !== false ? 'rgba(239,68,68,0.3)' : '#ef4444', color: '#fff', minHeight: 50, opacity: answer !== null && answer !== false ? 0.45 : 1, transition: 'all .2s' }}>
          ❌ Mistake
        </button>
      </div>

      {answer !== null && (
        <div style={{ background: userRight ? 'rgba(34,197,94,0.18)' : 'rgba(239,68,68,0.18)', border: `1px solid ${userRight ? 'rgba(34,197,94,0.4)' : 'rgba(239,68,68,0.4)'}`, borderRadius: 14, padding: '12px 16px', textAlign: 'center' }}>
          <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.05rem', color: userRight ? '#4ade80' : '#f87171', marginBottom: 4 }}>
            {userRight ? (correct ? "🎉 That's right! It's correct." : "🎉 Good catch! There's a mistake.") : '❌ Not quite!'}
          </p>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: 'Nunito,sans-serif', fontWeight: 700 }}>
            {correct ? `${a} − ${b} = ${a - b} ✓` : `Mistake! ${a} − ${b} = ${a - b}, not ${shown}.`}
          </p>
          <button onClick={next} style={{ marginTop: 10, background: 'rgba(255,255,255,0.12)', color: '#fff', fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 10, padding: '9px 22px', cursor: 'pointer', minHeight: 40, fontSize: '0.95rem' }}>
            Next Problem →
          </button>
        </div>
      )}
    </div>
  );
}
