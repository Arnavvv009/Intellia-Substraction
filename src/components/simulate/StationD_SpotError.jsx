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
      // User identified the problem correctly
      if (correct) {
        play(audioSpotCorrect());    // "That is right! The answer is correct."
      } else {
        play(audioSpotWrong());      // "Good catch! There is a mistake in that answer."
      }
    } else {
      play(audioSpotUserWrong());    // "Not quite! Check the answer again carefully."
    }
  };

  const next = () => { setProbIdx(i => i + 1); setAnswer(null); };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
      <div>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1rem', color: '#fbbf24', marginBottom: 3 }}>
          🔍 Spot the Error!
        </p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
          Is this subtraction correct or is there a mistake?
        </p>
      </div>

      <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textAlign: 'center' }}>
        Problem {(probIdx % STATION_D_PROBLEMS.length) + 1} of {STATION_D_PROBLEMS.length}
      </p>

      <div style={{
        background: 'rgba(36,26,90,0.75)', border: '1px solid rgba(168,130,255,0.2)',
        borderRadius: 14, padding: '20px', textAlign: 'center', flex: 1,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
      }}>
        <div style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '2.2rem', color: '#fff' }}>
          {a} − {b} = <span style={{ color: answer === null ? '#fff' : (correct ? '#4ade80' : '#f87171') }}>{shown}</span>
        </div>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>Is this subtraction correct?</p>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexShrink: 0 }}>
        <button onClick={() => handleAnswer(true)} disabled={answer !== null}
          style={{ flex: 1, maxWidth: 160, padding: '12px 8px', borderRadius: 12, fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: '0.95rem', cursor: answer !== null ? 'default' : 'pointer', border: 'none', background: answer !== null && answer !== true ? 'rgba(34,197,94,0.3)' : '#22c55e', color: '#fff', minHeight: 44, opacity: answer !== null && answer !== true ? 0.45 : 1, transition: 'all .2s' }}>
          ✅ Correct
        </button>
        <button onClick={() => handleAnswer(false)} disabled={answer !== null}
          style={{ flex: 1, maxWidth: 160, padding: '12px 8px', borderRadius: 12, fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: '0.95rem', cursor: answer !== null ? 'default' : 'pointer', border: 'none', background: answer !== null && answer !== false ? 'rgba(239,68,68,0.3)' : '#ef4444', color: '#fff', minHeight: 44, opacity: answer !== null && answer !== false ? 0.45 : 1, transition: 'all .2s' }}>
          ❌ Mistake
        </button>
      </div>

      {answer !== null && (
        <div style={{ background: userRight ? 'rgba(34,197,94,0.13)' : 'rgba(239,68,68,0.13)', border: `1px solid ${userRight ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`, borderRadius: 12, padding: '10px 14px', textAlign: 'center' }}>
          <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 800, color: userRight ? '#4ade80' : '#f87171', marginBottom: 3 }}>
            {userRight ? (correct ? "🎉 That's right! It's correct." : "🎉 Good catch! There's a mistake.") : '❌ Not quite!'}
          </p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
            {correct ? `${a} − ${b} = ${a - b} ✓` : `Mistake! ${a} − ${b} = ${a - b}, not ${shown}.`}
          </p>
          <button onClick={next} style={{ marginTop: 8, background: 'rgba(255,255,255,0.09)', color: '#fff', fontWeight: 700, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 9, padding: '7px 18px', cursor: 'pointer', minHeight: 36, fontSize: '0.85rem' }}>
            Next Problem →
          </button>
        </div>
      )}
    </div>
  );
}
