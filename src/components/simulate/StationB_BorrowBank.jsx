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
    if (nextS < msgs.length) {
      play(audioBorrowStep(msgs[nextS]));
    }
    if (nextS === 5) {
      setTimeout(() => play(audioBorrowDone()), 2000);
    }
  };

  const reset    = () => { setStep(0); setFlying(false); };
  const nextPair = () => { setPairIdx(i => i + 1); setStep(0); setFlying(false); };

  const Box = ({ val, hl, borrowed }) => (
    <div style={{
      width: 62, height: 62, borderRadius: 12,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: `2px dashed ${borrowed ? '#4ade80' : hl ? 'rgba(168,85,247,0.7)' : 'rgba(255,255,255,0.2)'}`,
      background: borrowed ? 'rgba(34,197,94,0.22)' : hl ? 'rgba(168,85,247,0.28)' : 'rgba(255,255,255,0.06)',
      fontSize: '2rem', fontFamily: 'Nunito,sans-serif', fontWeight: 900, transition: 'all .35s', color: '#fff',
    }}>{val}</div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.25rem', color: '#fbbf24', marginBottom: 4 }}>
          🏦 Borrow from the Tens!
        </p>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', fontFamily: 'Nunito,sans-serif', fontWeight: 600 }}>
          Watch step-by-step how borrowing works.
        </p>
      </div>

      <div style={{ background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.3)', borderRadius: 14, padding: '12px 18px', fontSize: 15, color: '#fbbf24', fontFamily: 'Nunito,sans-serif', fontWeight: 800, flexShrink: 0 }}>
        {msgs[step]}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', flex: 1, alignItems: 'center' }}>
        <div>
          {/* Borrow badge */}
          <div style={{ height: 38, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <div style={{ width: 62 }} />
            {step >= 2 ? (
              <div className={flying ? 'borrow-fly' : ''}
                style={{ width: 34, height: 34, background: 'rgba(168,85,247,0.35)', border: '2px solid rgba(168,85,247,0.6)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.15rem', color: '#d8b4fe' }}>
                1
              </div>
            ) : <div style={{ width: 34 }} />}
            <div style={{ width: 62 }} />
          </div>

          {/* Minuend */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 13, color: '#fbbf24', width: 20, textAlign: 'right', fontFamily: 'Nunito,sans-serif', fontWeight: 900 }}>T</span>
            <Box val={step >= 3 ? borrowedTens : tensA} hl={step === 0 || step === 4} borrowed={step >= 3} />
            <div style={{ width: 10 }} />
            <Box val={step >= 3 ? borrowedOnes : onesA} hl={step >= 1 && step <= 2} borrowed={step >= 3} />
          </div>

          {/* Subtrahend */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 20, color: 'rgba(255,255,255,0.7)', width: 20, textAlign: 'right', fontFamily: 'Nunito,sans-serif', fontWeight: 900 }}>−</span>
            <Box val={tensB || ''} hl={step >= 4} borrowed={false} />
            <div style={{ width: 10 }} />
            <Box val={onesB} hl={step >= 1 && step <= 2} borrowed={false} />
          </div>

          {/* Result */}
          {step >= 3 && (
            <>
              <div style={{ height: 3, background: 'rgba(255,255,255,0.5)', margin: '4px 0 4px 28px', borderRadius: 2, width: 144 }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 20 }} />
                <Box val={step >= 5 ? borrowedTens - tensB : ''} hl={false} borrowed={step >= 5} />
                <div style={{ width: 10 }} />
                <Box val={borrowedOnes - onesB} hl={false} borrowed />
              </div>
            </>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexShrink: 0 }}>
        {step < 5 && (
          <button onClick={nextStep} style={{ background: '#f5b800', color: '#1a0b3d', fontWeight: 900, fontFamily: 'Nunito,sans-serif', border: 'none', borderRadius: 12, padding: '10px 24px', cursor: 'pointer', minHeight: 44, fontSize: '0.98rem' }}>
            Next Step →
          </button>
        )}
        {step === 5 && (
          <button onClick={nextPair} style={{ background: '#f5b800', color: '#1a0b3d', fontWeight: 900, fontFamily: 'Nunito,sans-serif', border: 'none', borderRadius: 12, padding: '10px 24px', cursor: 'pointer', minHeight: 44, fontSize: '0.98rem' }}>
            Try Another →
          </button>
        )}
        <button onClick={reset} style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 12, padding: '10px 22px', cursor: 'pointer', minHeight: 44, fontSize: '0.95rem' }}>
          ↺ Reset
        </button>
      </div>
    </div>
  );
}
