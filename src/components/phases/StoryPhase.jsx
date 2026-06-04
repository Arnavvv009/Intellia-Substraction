import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STORY_SLIDES } from '../../data/storySlides.js';
import { STORY_NARRATIONS } from '../../utils/narration.js';
import { useNarration } from '../../hooks/useNarration.js';
import ProgressDots from '../shared/ProgressDots.jsx';
import AudioButton from '../shared/AudioButton.jsx';

function Slide({ slide, onNext, onBack, isFirst, isLast, slideIdx }) {
  const { replay } = useNarration(STORY_NARRATIONS[slideIdx]);
  const pct = ((slideIdx + 1) / STORY_SLIDES.length) * 100;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100%', gap: 14,
    }}>
      {/* Progress bar */}
      <div style={{ height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3, flexShrink: 0 }}>
        <div style={{ height: '100%', width: `${pct}%`, background: '#f5b800', borderRadius: 3, transition: 'width .4s' }} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Slide {slideIdx + 1} of {STORY_SLIDES.length}</span>
        <ProgressDots total={STORY_SLIDES.length} current={slideIdx} />
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{Math.round(pct)}%</span>
      </div>

      {/* Card */}
      <div style={{
        background: 'rgba(36,26,90,0.92)', border: '1px solid rgba(168,130,255,0.2)',
        borderRadius: 24, padding: '24px 28px', flex: 1, display: 'flex', flexDirection: 'column', gap: 16, overflow: 'hidden',
      }}>
        {/* Illustration — actual story image */}
        <div style={{
          borderRadius: 16, flex: '0 0 220px', overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.08)', flexShrink: 0,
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

        <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.38rem', color: '#fbbf24', flexShrink: 0 }}>
          {slide.title}
        </h2>
        <p style={{ lineHeight: 1.7, fontSize: '1rem', color: 'rgba(255,255,255,0.9)', flexShrink: 0 }}>
          {slide.text}
        </p>
        <div style={{
          background: 'rgba(36,26,90,0.75)', border: '1px solid rgba(251,191,36,0.25)',
          borderRadius: 14, padding: '13px 18px', textAlign: 'center',
          fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: '#fbbf24', fontSize: '1.05rem', flexShrink: 0,
        }}>
          {slide.highlight}
        </div>

        {/* Mascot tip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          <div style={{
            width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
            background: '#f5b800',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
          }}>🦊</div>
          <div style={{
            background: 'rgba(255,255,255,0.95)', color: '#1a0b3d',
            borderRadius: '14px 14px 14px 4px', padding: '10px 16px',
            fontSize: 14, fontWeight: 600, fontFamily: 'Nunito, sans-serif', lineHeight: 1.4,
          }}>{slide.tip}</div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <button onClick={onBack} disabled={isFirst} style={{
          visibility: isFirst ? 'hidden' : 'visible',
          background: 'rgba(255,255,255,0.08)', color: '#fff',
          fontWeight: 700, fontFamily: 'Nunito, sans-serif',
          border: '1px solid rgba(255,255,255,0.18)', borderRadius: 14,
          padding: '13px 28px', fontSize: '1rem', cursor: 'pointer', minHeight: 48,
        }}>← Back</button>

        <button onClick={onNext} style={{
          background: isLast ? '#f5b800' : 'rgba(255,255,255,0.08)',
          color: isLast ? '#1a0b3d' : '#fff', fontWeight: 800, fontFamily: 'Nunito, sans-serif',
          border: isLast ? 'none' : '1px solid rgba(255,255,255,0.18)',
          borderRadius: 14, padding: '13px 28px', fontSize: '1rem', cursor: 'pointer', minHeight: 48,
        }}>{isLast ? 'Start Simulating! →' : 'Next →'}</button>
      </div>

      <AudioButton onReplay={replay} />
    </div>
  );
}

export default function StoryPhase({ onComplete }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const navigate = useNavigate();

  return (
    <main role="main" className="phase-enter" style={{
      display: 'flex', flexDirection: 'column',
      minHeight: 'calc(100vh - 60px)', padding: '12px 20px 12px',
      maxWidth: 640, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1,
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
