import React, { useState, useEffect, useRef } from 'react';
import { play } from '../../utils/audio.js';
import { audioNeedBorrow, audioNoBorrow } from '../../utils/narration.js';

const MINUEND_OPTIONS = [52, 63, 74, 81, 90, 42, 53, 61, 75, 84];

export default function StationC_Slider() {
  const [minuend, setMinuend]  = useState(63);
  const [sliderVal, setSlider] = useState(8);
  const prevBorrowRef = useRef(null);

  const bTens = 2;
  const b = bTens * 10 + sliderVal;
  const needsBorrow   = (minuend % 10) < sliderVal;
  const result        = minuend - b;
  const onesA         = minuend % 10;
  const tensA         = Math.floor(minuend / 10);
  const effectiveOnes = needsBorrow ? onesA + 10 - sliderVal : onesA - sliderVal;
  const effectiveTens = needsBorrow ? tensA - 1 - bTens : tensA - bTens;

  useEffect(() => {
    if (prevBorrowRef.current === null) {
      prevBorrowRef.current = needsBorrow;
      return;
    }
    if (prevBorrowRef.current !== needsBorrow) {
      prevBorrowRef.current = needsBorrow;
      if (needsBorrow) {
        play(audioNeedBorrow());
      } else {
        play(audioNoBorrow());
      }
    }
  }, [needsBorrow]);

  const handleNewNumber = () => {
    const next = MINUEND_OPTIONS[Math.floor(Math.random() * MINUEND_OPTIONS.length)];
    prevBorrowRef.current = null;
    setMinuend(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.25rem', color: '#fbbf24', marginBottom: 4 }}>
          📉 Place Value Slider
        </p>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', fontFamily: 'Nunito,sans-serif', fontWeight: 600 }}>
          Drag the slider — watch the regrouping update live!
        </p>
      </div>

      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'flex-end', flexShrink: 0 }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 4, fontFamily: 'Nunito,sans-serif', fontWeight: 800 }}>MINUEND</p>
          <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '2.8rem', color: '#fbbf24' }}>{minuend}</span>
        </div>
        <span style={{ fontFamily: 'Nunito,sans-serif', fontSize: '2.4rem', fontWeight: 900, color: 'rgba(255,255,255,0.6)', paddingBottom: 6 }}>−</span>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 4, fontFamily: 'Nunito,sans-serif', fontWeight: 800 }}>SUBTRAHEND</p>
          <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '2.8rem', color: '#c4b5fd' }}>
            {bTens}<span style={{ color: needsBorrow ? '#f87171' : '#86efac' }}>{sliderVal}</span>
          </span>
        </div>
      </div>

      <div style={{ flexShrink: 0 }}>
        <label style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)', display: 'block', marginBottom: 6, fontFamily: 'Nunito,sans-serif', fontWeight: 700 }}>
          Ones digit: <strong style={{ color: '#c4b5fd', fontSize: '1.1rem' }}>{sliderVal}</strong>
        </label>
        <input type="range" min={0} max={9} value={sliderVal}
          onChange={e => setSlider(Number(e.target.value))}
          aria-label="Ones digit of subtrahend"
          style={{ height: 10 }} />
      </div>

      <div style={{ background: 'rgba(0,0,0,0.28)', borderRadius: 16, padding: '16px 18px', fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: '1rem', textAlign: 'center', flex: 1 }}>
        {needsBorrow ? (
          <>
            <p style={{ color: '#f87171', marginBottom: 6, fontSize: '1.1rem' }}>⚠️ {onesA} &lt; {sliderVal} — borrow needed!</p>
            <p style={{ marginBottom: 4 }}>Ones: <span style={{ color: '#86efac' }}>{onesA + 10}</span> − {sliderVal} = <strong>{effectiveOnes}</strong></p>
            <p>Tens: <span style={{ color: '#86efac' }}>{tensA - 1}</span> − {bTens} = <strong>{effectiveTens}</strong></p>
          </>
        ) : (
          <>
            <p style={{ color: '#86efac', marginBottom: 6, fontSize: '1.1rem' }}>✅ {onesA} ≥ {sliderVal} — no borrowing!</p>
            <p style={{ marginBottom: 4 }}>Ones: {onesA} − {sliderVal} = <strong>{effectiveOnes}</strong></p>
            <p>Tens: {tensA} − {bTens} = <strong>{effectiveTens}</strong></p>
          </>
        )}
        <p style={{ fontSize: '1.4rem', marginTop: 10, color: '#fbbf24', fontWeight: 900 }}>
          {minuend} − {b} = {result >= 0 ? result : '?'}
        </p>
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexShrink: 0 }}>
        <div style={{ flex: 1, background: needsBorrow ? 'rgba(239,68,68,0.15)' : 'rgba(34,197,94,0.15)', border: `1px solid ${needsBorrow ? 'rgba(239,68,68,0.4)' : 'rgba(34,197,94,0.4)'}`, color: needsBorrow ? '#fca5a5' : '#86efac', borderRadius: 12, padding: '9px 14px', fontSize: 14, fontFamily: 'Nunito,sans-serif', fontWeight: 800, textAlign: 'center' }}>
          {needsBorrow ? '🔴 Regrouping required!' : '🟢 No regrouping needed!'}
        </div>
        <button onClick={handleNewNumber} style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 12, padding: '9px 18px', cursor: 'pointer', minHeight: 40, fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
          New Number
        </button>
      </div>
    </div>
  );
}
