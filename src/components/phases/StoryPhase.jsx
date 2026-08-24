import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STORY_SLIDES } from '../../data/storySlides.js';
import { STORY_NARRATIONS } from '../../utils/narration.js';
import { useNarration } from '../../hooks/useNarration.js';
import ProgressDots from '../shared/ProgressDots.jsx';

function Slide({ slide, onNext, onBack, isFirst, isLast, slideIdx }) {
  useNarration(STORY_NARRATIONS[slideIdx]);
  const pct = ((slideIdx + 1) / STORY_SLIDES.length) * 100;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100%', gap: 16,
    }}>
      {/* Progress bar */}
      <div style={{ height: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 4, flexShrink: 0 }}>
        <div style={{ height: '100%', width: `${pct}%`, background: '#f5b800', borderRadius: 4, transition: 'width .4s' }} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>Slide {slideIdx + 1} of {STORY_SLIDES.length}</span>
        <ProgressDots total={STORY_SLIDES.length} current={slideIdx} />
        <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>{Math.round(pct)}%</span>
      </div>

      {/* Card */}
      <div style={{
        background: 'rgba(36,26,90,0.92)', border: '1px solid rgba(168,130,255,0.25)',
        borderRadius: 24, padding: '28px 32px', flex: 1, display: 'flex', flexDirection: 'column', gap: 18, overflow: 'hidden',
        boxShadow: '0 10px 32px rgba(0,0,0,0.3)',
      }}>
        {/* Illustration — actual story image (enlarged) */}
        <div style={{
          borderRadius: 18, flex: '0 0 270px', overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.12)', flexShrink: 0,
          background: 'rgba(0,0,0,0.2)',
        }}>
          <img
            src={`${import.meta.env.BASE_URL}assets/images/story-slide-${slideIdx + 1}.png`}
            alt={slide.title}
            onError={e => { e.target.style.display = 'none'; }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
              display: 'block',
            }}
          />
        </div>

        <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.5rem', color: '#fbbf24', flexShrink: 0 }}>
          {slide.title}
        </h2>
        <p style={{ lineHeight: 1.7, fontSize: '1.15rem', color: 'rgba(255,255,255,0.95)', flexShrink: 0, fontFamily: 'Nunito, sans-serif', fontWeight: 600 }}>
          {slide.text}
        </p>
        <div style={{
          background: 'rgba(36,26,90,0.85)', border: '1px solid rgba(251,191,36,0.35)',
          borderRadius: 16, padding: '14px 20px', textAlign: 'center',
          fontFamily: 'Nunito, sans-serif', fontWeight: 900, color: '#fbbf24', fontSize: '1.15rem', flexShrink: 0,
        }}>
          {slide.highlight}
        </div>

        {/* Mascot tip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%', flexShrink: 0,
            background: '#f5b800',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
            boxShadow: '0 3px 10px rgba(0,0,0,0.25)',
          }}>🦊</div>
          <div style={{
            background: 'rgba(255,255,255,0.95)', color: '#1a0b3d',
            borderRadius: '16px 16px 16px 4px', padding: '12px 18px',
            fontSize: 15, fontWeight: 700, fontFamily: 'Nunito, sans-serif', lineHeight: 1.4,
          }}>{slide.tip}</div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexShrink: 0, marginTop: 4 }}>
        <button onClick={onBack} disabled={isFirst} style={{
          visibility: isFirst ? 'hidden' : 'visible',
          background: 'rgba(255,255,255,0.1)', color: '#fff',
          fontWeight: 800, fontFamily: 'Nunito, sans-serif',
          border: '1px solid rgba(255,255,255,0.25)', borderRadius: 16,
          padding: '14px 32px', fontSize: '1.1rem', cursor: 'pointer', minHeight: 52,
        }}>← Back</button>

        <button onClick={onNext} style={{
          background: isLast ? '#f5b800' : 'rgba(255,255,255,0.12)',
          color: isLast ? '#1a0b3d' : '#fff', fontWeight: 900, fontFamily: 'Nunito, sans-serif',
          border: isLast ? 'none' : '1px solid rgba(255,255,255,0.25)',
          borderRadius: 16, padding: '14px 36px', fontSize: '1.1rem', cursor: 'pointer', minHeight: 52,
          boxShadow: isLast ? '0 4px 20px rgba(245,184,0,0.4)' : 'none',
        }}>{isLast ? 'Start Simulating! →' : 'Next →'}</button>
      </div>
    </div>
  );
}

export default function StoryPhase({ onComplete }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const navigate = useNavigate();

  return (
    <main role="main" className="phase-enter" style={{
      display: 'flex', flexDirection: 'column',
      minHeight: 'calc(100vh - 70px)', padding: '16px 20px 20px',
      maxWidth: 720, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1,
    }}>
      <Slide
        key={slideIdx}
        slide={STORY_SLIDES[slideIdx]}
        slideIdx={slideIdx}
        onNext={() => slideIdx < STORY_SLIDES.length - 1 ? setSlideIdx(i => i + 1) : (onComplete?.('story'), navigate('/simulate'))}
        onBack={() => slideIdx > 0 && setSlideIdx(i => i - 1)}
        isFirst={slideIdx === 0}
        isLast={slideIdx === STORY_SLIDES.length - 1}
      />
    </main>
  );
}
