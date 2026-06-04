import React, { useState } from 'react';
import { STATION_A_PRESETS } from '../../data/simulateProblems.js';
import { play } from '../../utils/audio.js';
import { audioBreakTen, audioRemoveOne, audioNeedMoreOnes } from '../../utils/narration.js';

const WORDS = ['zero','one','two','three','four','five','six','seven','eight','nine','ten',
  'eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen',
  'twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five','twenty-six',
  'twenty-seven','twenty-eight','twenty-nine','thirty','thirty-one','thirty-two','thirty-three',
  'thirty-four','thirty-five','thirty-six','thirty-seven','thirty-eight','thirty-nine','forty',
  'forty-one','forty-two','forty-three','forty-four','forty-five','forty-six','forty-seven',
  'forty-eight','forty-nine','fifty','fifty-one','fifty-two','fifty-three','fifty-four',
  'fifty-five','fifty-six','fifty-seven','fifty-eight','fifty-nine','sixty','sixty-one',
  'sixty-two','sixty-three','sixty-four','sixty-five','sixty-six','sixty-seven','sixty-eight',
  'sixty-nine','seventy','seventy-one','seventy-two','seventy-three','seventy-four','seventy-five',
  'seventy-six','seventy-seven','seventy-eight','seventy-nine','eighty','eighty-one','eighty-two',
  'eighty-three','eighty-four','eighty-five','eighty-six','eighty-seven','eighty-eight',
  'eighty-nine','ninety','ninety-one','ninety-two','ninety-three','ninety-four','ninety-five',
  'ninety-six','ninety-seven','ninety-eight','ninety-nine','one hundred'];

export default function StationA_BreakTen() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [tens, setTens]           = useState(STATION_A_PRESETS[0].tens);
  const [ones, setOnes]           = useState(STATION_A_PRESETS[0].ones);
  const [breaking, setBreaking]   = useState(false);
  const [removingIdx, setRemovingIdx] = useState(-1);

  const total = tens * 10 + ones;

  const breakTen = () => {
    if (breaking) return;
    if (tens <= 0) {
      play(audioNeedMoreOnes());   // "Not enough ones! Break a ten first" — repurposed
      return;
    }
    setBreaking(true);
    setTimeout(() => {
      setTens(t => t - 1);
      setOnes(o => o + 10);
      setBreaking(false);
      play(audioBreakTen());       // "Great! You broke a ten into 10 ones!"
    }, 650);
  };

  const removeOne = (idx) => {
    if (ones <= 0 || removingIdx !== -1) return;
    setRemovingIdx(idx);
    setTimeout(() => {
      setOnes(o => o - 1);
      setRemovingIdx(-1);
      play(audioRemoveOne());      // "One removed!"
    }, 300);
  };

  const reset = () => {
    const p = STATION_A_PRESETS[presetIdx % STATION_A_PRESETS.length];
    setTens(p.tens); setOnes(p.ones); setBreaking(false); setRemovingIdx(-1);
  };

  const nextPreset = () => {
    const next = (presetIdx + 1) % STATION_A_PRESETS.length;
    setPresetIdx(next);
    const p = STATION_A_PRESETS[next];
    setTens(p.tens); setOnes(p.ones); setBreaking(false); setRemovingIdx(-1);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
      <div>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1rem', color: '#fbbf24', marginBottom: 3 }}>
          🧱 Break a Ten to Subtract
        </p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
          Click a ten-rod to break it into 10 ones. Then click ones to remove them!
        </p>
      </div>

      <div style={{ background: 'rgba(251,191,36,0.09)', border: '1px solid rgba(251,191,36,0.25)', borderRadius: 10, padding: '7px 12px', fontSize: 12, color: 'rgba(255,255,255,0.85)', display: 'flex', gap: 8 }}>
        💡 Break a ten when ones are not enough!
      </div>

      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flex: 1 }}>
        {/* Value circle */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', border: '3px solid #fbbf24', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.8rem', color: '#fbbf24', lineHeight: 1 }}>{total}</span>
            <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.6)', textAlign: 'center', marginTop: 1 }}>{WORDS[total]}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16, flex: 1, justifyContent: 'center' }}>
          {/* Tens */}
          <div>
            <p style={{ textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.65)', marginBottom: 6, fontFamily: 'Nunito,sans-serif', fontWeight: 800 }}>TENS</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', maxWidth: 160 }}>
              {Array.from({ length: tens }, (_, i) => (
                <button key={i} onClick={breakTen} aria-label="Break ten-rod"
                  className={breaking && i === tens - 1 ? 'breaking' : ''}
                  style={{ width: 32, height: 68, background: 'linear-gradient(180deg,#f97316,#ffc107)', borderRadius: 7, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 2, padding: 3, alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(255,255,255,0.2)', boxShadow: '0 3px 10px rgba(249,115,22,0.35)', minHeight: 44 }}>
                  {Array.from({ length: 10 }, (_, j) => <div key={j} style={{ width: 22, height: 4, background: 'rgba(255,255,255,0.45)', borderRadius: 1 }} />)}
                </button>
              ))}
              {tens === 0 && <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>None</p>}
            </div>
          </div>

          {/* Ones */}
          <div>
            <p style={{ textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.65)', marginBottom: 6, fontFamily: 'Nunito,sans-serif', fontWeight: 800 }}>ONES ({ones})</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, justifyContent: 'center', maxWidth: 200 }}>
              {Array.from({ length: ones }, (_, i) => (
                <button key={i} onClick={() => removeOne(i)} aria-label="Remove one"
                  className={removingIdx === i ? 'removing' : ''}
                  style={{ width: 36, height: 36, borderRadius: 8, background: '#fbbf24', border: '2px solid rgba(255,255,255,0.3)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: 14, color: '#1a0b3d' }}>
                  1
                </button>
              ))}
              {ones === 0 && <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>None</p>}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexShrink: 0 }}>
        <button onClick={reset} style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', fontWeight: 700, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 10, padding: '8px 18px', cursor: 'pointer', minHeight: 38, fontSize: '0.85rem' }}>
          ↺ Reset
        </button>
        <button onClick={nextPreset} style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', fontWeight: 700, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 10, padding: '8px 18px', cursor: 'pointer', minHeight: 38, fontSize: '0.85rem' }}>
          Next Number →
        </button>
      </div>
    </div>
  );
}
