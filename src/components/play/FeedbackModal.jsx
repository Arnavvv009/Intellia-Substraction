import React, { useEffect, useRef } from 'react';
import { play, stop, getAudioUrl } from '../../utils/audio.js';
import { playCorrectNarration, playIncorrectNarration } from '../../utils/narration.js';

export default function FeedbackModal({ correct, explanation, onNext, xp }) {
  const hasPlayedRef = useRef(false);

  // Play voice feedback once when modal appears
  useEffect(() => {
    // Guard against React 18 strict-mode double-fire
    if (hasPlayedRef.current) return;
    hasPlayedRef.current = true;

    const segments = correct ? playCorrectNarration() : playIncorrectNarration();
    play(segments);

    // Pre-fetch the explanation audio via API so it's cached if needed later
    // (no-op if already in cache)
    // No stop() on cleanup — let audio finish naturally.
    // The next play() call will cancel this one automatically.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-advance after 2.5s on correct answers
  useEffect(() => {
    if (correct) {
      const t = setTimeout(onNext, 2500);
      return () => clearTimeout(t);
    }
  }, [correct, onNext]);

  return (
    <div
      onClick={onNext}
      role="dialog"
      aria-live="polite"
      aria-label={correct ? 'Correct answer feedback' : 'Incorrect answer feedback'}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.67)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 50, animation: 'fadeIn .2s ease',
      }}
    >
      <div
        className="feedback-card"
        style={{
          borderRadius: 24, padding: '38px 46px', textAlign: 'center',
          maxWidth: 420, width: '90%',
          background: correct
            ? 'linear-gradient(135deg,#16a34a,#15803d)'
            : 'linear-gradient(135deg,#dc2626,#b91c1c)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ fontSize: 52, marginBottom: 12 }}>{correct ? '🎉' : '😟'}</div>
        <h2 style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.78rem', marginBottom: 8 }}>
          {correct ? 'Correct! 🎉' : 'Not quite!'}
        </h2>
        <p style={{ fontSize: '0.93rem', opacity: 0.9, lineHeight: 1.55, marginBottom: 22 }}>
          {explanation}
        </p>
        <button
          onClick={onNext}
          style={{
            width: '100%', background: '#f5b800',
            color: '#1a0b3d', fontWeight: 800, fontFamily: 'Nunito,sans-serif',
            border: 'none', borderRadius: 14, padding: '16px 40px',
            fontSize: '1.05rem', cursor: 'pointer', minHeight: 44,
          }}
        >
          Next →
        </button>
      </div>

      {correct && xp > 0 && (
        <div
          className="xp-toast"
          style={{
            position: 'fixed', top: 82, right: 24, zIndex: 100,
            background: '#fbbf24', color: '#1a0b3d',
            fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.1rem',
            padding: '8px 20px', borderRadius: 24,
          }}
        >
          +{xp} ⭐
        </div>
      )}
    </div>
  );
}
