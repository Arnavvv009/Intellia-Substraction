import React, { useState } from 'react';
import { STATION_B_PAIRS, getBorrowMessages } from '../../data/simulateProblems.js';
import { play } from '../../utils/audio.js';
import { audioBorrowStep, audioBorrowDone } from '../../utils/narration.js';

export default function StationB_BorrowBank() {
  const [pairIdx, setPairIdx] = useState(0);
  const [step, setStep]       = useState(0);
  const [flying, setFlying]   = useState(false);

  const pair = STATION_B_PAIRS[pairIdx % STATION_B_PAIRS.length];
  const { a, b } = pair;
  const onesA = a % 10, tensA = Math.floor(a / 10);
  const onesB = b % 10, tensB = Math.floor(b / 10);
  const borrowedOnes = onesA + 10;
  const borrowedTens = tensA - 1;
  const msgs = getBorrowMessages(a, b);

  const nextStep = () => {
    if (step >= 5) return;
    if (step === 2) { setFlying(true); setTimeout(() => setFlying(false), 700); }
    const nextS = step + 1;
    setStep(nextS);
    // Speak the message for the new step
    if (nextS < msgs.length) {
      play(audioBorrowStep(msgs[nextS]));
    }
    if (nextS === 5) {
      // slight delay to let the step message finish first
      setTimeout(() => play(audioBorrowDone()), 2000);
    }
  };

  const reset    = () => { setStep(0); setFlying(false); };
  const nextPair = () => { setPairIdx(i => i + 1); setStep(0); setFlying(false); };

  const Box = ({ val, hl, borrowed }) => (
    <div style={{
      width: 54, height: 54, borderRadius: 10,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: `2px solid ${borrowed ? '#22c55e' : hl ? 'rgba(168,85,247,0.5)' : 'rgba(255,255,255,0.14)'}`,
      background: borrowed ? 'rgba(34,197,94,0.18)' : hl ? 'rgba(168,85,247,0.22)' : 'rgba(255,255,255,0.04)',
      fontSize: '1.7rem', fontFamily: 'Nunito,sans-serif', fontWeight: 900, transition: 'all .35s',
    }}>{val}</div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
      <div>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1rem', color: '#fbbf24', marginBottom: 3 }}>
          🏦 Borrow from the Tens!
        </p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
          Watch step-by-step how borrowing works.
        </p>
      </div>

      <div style={{ background: 'rgba(251,191,36,0.09)', border: '1px solid rgba(251,191,36,0.22)', borderRadius: 10, padding: '8px 12px', fontSize: 13, color: '#fbbf24', fontFamily: 'Nunito,sans-serif', fontWeight: 700, flexShrink: 0 }}>
        {msgs[step]}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', flex: 1, alignItems: 'center' }}>
        <div>
          {/* Borrow badge */}
          <div style={{ height: 34, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 8, marginBottom: 2 }}>
            <div style={{ width: 54 }} />
            {step >= 2 ? (
              <div className={flying ? 'borrow-fly' : ''}
                style={{ width: 28, height: 28, background: 'rgba(168,85,247,0.3)', border: '2px solid rgba(168,85,247,0.5)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1rem', color: '#d8b4fe' }}>
                1
              </div>
            ) : <div style={{ width: 28 }} />}
            <div style={{ width: 54 }} />
          </div>

          {/* Minuend */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', width: 16, textAlign: 'right' }}>T</span>
            <Box val={step >= 3 ? borrowedTens : tensA} hl={step === 0 || step === 4} borrowed={step >= 3} />
            <div style={{ width: 8 }} />
            <Box val={step >= 3 ? borrowedOnes : onesA} hl={step >= 1 && step <= 2} borrowed={step >= 3} />
          </div>

          {/* Subtrahend */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', width: 16, textAlign: 'right' }}>−</span>
            <Box val={tensB || ''} hl={step >= 4} borrowed={false} />
            <div style={{ width: 8 }} />
            <Box val={onesB} hl={step >= 1 && step <= 2} borrowed={false} />
          </div>

          {/* Result */}
          {step >= 3 && (
            <>
              <div style={{ height: 2, background: 'rgba(255,255,255,0.4)', margin: '3px 0 3px 22px', borderRadius: 1, width: 126 }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 16 }} />
                <Box val={step >= 5 ? borrowedTens - tensB : ''} hl={false} borrowed={step >= 5} />
                <div style={{ width: 8 }} />
                <Box val={borrowedOnes - onesB} hl={false} borrowed />
              </div>
            </>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexShrink: 0 }}>
        {step < 5 && (
          <button onClick={nextStep} style={{ background: '#f5b800', color: '#1a0b3d', fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: 'none', borderRadius: 10, padding: '8px 18px', cursor: 'pointer', minHeight: 38, fontSize: '0.88rem' }}>
            Next Step →
          </button>
        )}
        {step === 5 && (
          <button onClick={nextPair} style={{ background: '#f5b800', color: '#1a0b3d', fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: 'none', borderRadius: 10, padding: '8px 18px', cursor: 'pointer', minHeight: 38, fontSize: '0.88rem' }}>
            Try Another →
          </button>
        )}
        <button onClick={reset} style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', fontWeight: 700, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 10, padding: '8px 18px', cursor: 'pointer', minHeight: 38, fontSize: '0.85rem' }}>
          ↺ Reset
        </button>
      </div>
    </div>
  );
}
