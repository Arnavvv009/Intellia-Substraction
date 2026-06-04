import React, { useState, useEffect, useRef } from 'react';
import { play } from '../../utils/audio.js';
import { audioNeedBorrow, audioNoBorrow } from '../../utils/narration.js';

const MINUEND_OPTIONS = [52, 63, 74, 81, 90, 42, 53, 61, 75, 84];

export default function StationC_Slider() {
  const [minuend, setMinuend]  = useState(63);
  const [sliderVal, setSlider] = useState(8);
  const prevBorrowRef = useRef(null);  // track previous borrow state to avoid repeated audio

  const bTens = 2;
  const b = bTens * 10 + sliderVal;
  const needsBorrow   = (minuend % 10) < sliderVal;
  const result        = minuend - b;
  const onesA         = minuend % 10;
  const tensA         = Math.floor(minuend / 10);
  const effectiveOnes = needsBorrow ? onesA + 10 - sliderVal : onesA - sliderVal;
  const effectiveTens = needsBorrow ? tensA - 1 - bTens : tensA - bTens;

  // Play audio when borrow state changes (not on first render)
  useEffect(() => {
    if (prevBorrowRef.current === null) {
      prevBorrowRef.current = needsBorrow;
      return;
    }
    if (prevBorrowRef.current !== needsBorrow) {
      prevBorrowRef.current = needsBorrow;
      if (needsBorrow) {
        play(audioNeedBorrow());   // "Borrowing is needed here!"
      } else {
        play(audioNoBorrow());     // "No borrowing needed this time!"
      }
    }
  }, [needsBorrow]);

  const handleNewNumber = () => {
    const next = MINUEND_OPTIONS[Math.floor(Math.random() * MINUEND_OPTIONS.length)];
    prevBorrowRef.current = null;  // reset so audio plays on first slider move
    setMinuend(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
      <div>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1rem', color: '#fbbf24', marginBottom: 3 }}>
          📉 Place Value Slider
        </p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
          Drag the slider — watch the regrouping update live!
        </p>
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'flex-end', flexShrink: 0 }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginBottom: 3 }}>MINUEND</p>
          <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '2.4rem', color: '#fbbf24' }}>{minuend}</span>
        </div>
        <span style={{ fontFamily: 'Nunito,sans-serif', fontSize: '2rem', fontWeight: 900, color: 'rgba(255,255,255,0.5)', paddingBottom: 4 }}>−</span>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginBottom: 3 }}>SUBTRAHEND</p>
          <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '2.4rem', color: '#c4b5fd' }}>
            {bTens}<span style={{ color: needsBorrow ? '#f87171' : '#86efac' }}>{sliderVal}</span>
          </span>
        </div>
      </div>

      <div style={{ flexShrink: 0 }}>
        <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: 4 }}>
          Ones digit: <strong style={{ color: '#c4b5fd' }}>{sliderVal}</strong>
        </label>
        <input type="range" min={0} max={9} value={sliderVal}
          onChange={e => setSlider(Number(e.target.value))}
          aria-label="Ones digit of subtrahend" />
      </div>

      <div style={{ background: 'rgba(0,0,0,0.22)', borderRadius: 12, padding: '12px 14px', fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: '0.9rem', textAlign: 'center', flex: 1 }}>
        {needsBorrow ? (
          <>
            <p style={{ color: '#f87171', marginBottom: 4 }}>⚠️ {onesA} &lt; {sliderVal} — borrow needed!</p>
            <p style={{ marginBottom: 2 }}>Ones: <span style={{ color: '#86efac' }}>{onesA + 10}</span> − {sliderVal} = <strong>{effectiveOnes}</strong></p>
            <p>Tens: <span style={{ color: '#86efac' }}>{tensA - 1}</span> − {bTens} = <strong>{effectiveTens}</strong></p>
          </>
        ) : (
          <>
            <p style={{ color: '#86efac', marginBottom: 4 }}>✅ {onesA} ≥ {sliderVal} — no borrowing!</p>
            <p style={{ marginBottom: 2 }}>Ones: {onesA} − {sliderVal} = <strong>{effectiveOnes}</strong></p>
            <p>Tens: {tensA} − {bTens} = <strong>{effectiveTens}</strong></p>
          </>
        )}
        <p style={{ fontSize: '1.2rem', marginTop: 8, color: '#fbbf24' }}>
          {minuend} − {b} = {result >= 0 ? result : '?'}
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>
        <div style={{ flex: 1, background: needsBorrow ? 'rgba(239,68,68,0.1)' : 'rgba(34,197,94,0.1)', border: `1px solid ${needsBorrow ? 'rgba(239,68,68,0.3)' : 'rgba(34,197,94,0.3)'}`, color: needsBorrow ? '#fca5a5' : '#86efac', borderRadius: 9, padding: '7px 10px', fontSize: 12, fontFamily: 'Nunito,sans-serif', fontWeight: 700, textAlign: 'center' }}>
          {needsBorrow ? '🔴 Regrouping required!' : '🟢 No regrouping needed!'}
        </div>
        <button onClick={handleNewNumber} style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', fontWeight: 700, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 9, padding: '7px 14px', cursor: 'pointer', minHeight: 36, fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
          New Number
        </button>
      </div>
    </div>
  );
}
