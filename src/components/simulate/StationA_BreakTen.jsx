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
      play(audioNeedMoreOnes());
      return;
    }
    setBreaking(true);
    setTimeout(() => {
      setTens(t => t - 1);
      setOnes(o => o + 10);
      setBreaking(false);
      play(audioBreakTen());
    }, 650);
  };

  const removeOne = (idx) => {
    if (ones <= 0 || removingIdx !== -1) return;
    setRemovingIdx(idx);
    setTimeout(() => {
      setOnes(o => o - 1);
      setRemovingIdx(-1);
      play(audioRemoveOne());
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div>
        <p style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.25rem', color: '#fbbf24', marginBottom: 4 }}>
          🧱 Break a Ten to Subtract
        </p>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', fontFamily: 'Nunito,sans-serif', fontWeight: 600 }}>
          Click a ten-rod to break it into 10 ones. Then click ones to remove them!
        </p>
      </div>

      <div style={{ background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.3)', borderRadius: 12, padding: '10px 16px', fontSize: 14, color: '#fbbf24', fontFamily: 'Nunito,sans-serif', fontWeight: 800, display: 'flex', gap: 10 }}>
        💡 Break a ten when ones are not enough!
      </div>

      <div style={{ display: 'flex', gap: 20, alignItems: 'center', flex: 1 }}>
        {/* Value circle */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <div style={{ width: 96, height: 96, borderRadius: '50%', border: '4px solid #fbbf24', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(251,191,36,0.1)' }}>
            <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '2.2rem', color: '#fbbf24', lineHeight: 1 }}>{total}</span>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)', textAlign: 'center', marginTop: 2, fontFamily: 'Nunito,sans-serif', fontWeight: 700 }}>{WORDS[total]}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 20, flex: 1, justifyContent: 'center', alignItems: 'flex-start' }}>
          {/* Tens */}
          <div>
            <p style={{ textAlign: 'center', fontSize: 13, color: '#fbbf24', marginBottom: 8, fontFamily: 'Nunito,sans-serif', fontWeight: 900 }}>TENS ({tens})</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: 180 }}>
              {Array.from({ length: tens }, (_, i) => (
                <button key={i} onClick={breakTen} aria-label="Break ten-rod"
                  className={breaking && i === tens - 1 ? 'breaking' : ''}
                  style={{ width: 36, height: 76, background: 'linear-gradient(180deg,#f97316,#ffc107)', borderRadius: 8, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 3, padding: 4, alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(255,255,255,0.3)', boxShadow: '0 4px 12px rgba(249,115,22,0.4)', minHeight: 50 }}>
                  {Array.from({ length: 10 }, (_, j) => <div key={j} style={{ width: 24, height: 4, background: 'rgba(255,255,255,0.6)', borderRadius: 1 }} />)}
                </button>
              ))}
              {tens === 0 && <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic', fontFamily: 'Nunito,sans-serif' }}>None left</p>}
            </div>
          </div>

          {/* Ones */}
          <div>
            <p style={{ textAlign: 'center', fontSize: 13, color: '#4ade80', marginBottom: 8, fontFamily: 'Nunito,sans-serif', fontWeight: 900 }}>ONES ({ones})</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, justifyContent: 'center', maxWidth: 220 }}>
              {Array.from({ length: ones }, (_, i) => (
                <button key={i} onClick={() => removeOne(i)} aria-label="Remove one"
                  className={removingIdx === i ? 'removing' : ''}
                  style={{ width: 40, height: 40, borderRadius: 10, background: '#fbbf24', border: '2px solid rgba(255,255,255,0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: 16, color: '#1a0b3d', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                  1
                </button>
              ))}
              {ones === 0 && <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic', fontFamily: 'Nunito,sans-serif' }}>None left</p>}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexShrink: 0 }}>
        <button onClick={reset} style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 12, padding: '10px 22px', cursor: 'pointer', minHeight: 44, fontSize: '0.95rem' }}>
          ↺ Reset
        </button>
        <button onClick={nextPreset} style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 800, fontFamily: 'Nunito,sans-serif', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 12, padding: '10px 22px', cursor: 'pointer', minHeight: 44, fontSize: '0.95rem' }}>
          Next Number →
        </button>
      </div>
    </div>
  );
}
