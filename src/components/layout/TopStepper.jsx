import React from 'react';
import { useNavigate } from 'react-router-dom';

const PHASES = [
  { id: 'wonder',   icon: '🔮', label: 'Wonder',   path: '/wonder',   num: '01' },
  { id: 'story',    icon: '📖', label: 'Story',    path: '/story',    num: '02' },
  { id: 'simulate', icon: '✏️', label: 'Simulate', path: '/simulate', num: '03' },
  { id: 'play',     icon: '🎮', label: 'Play',     path: '/play',     num: '04' },
  { id: 'reflect',  icon: '📋', label: 'Reflect',  path: '/reflect',  num: '05' },
];

export default function TopStepper({ currentPhase, completedPhases }) {
  const navigate = useNavigate();

  return (
    <nav aria-label="Learning phases" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(15,10,40,0.75)', backdropFilter: 'blur(16px)',
      borderRadius: 50, padding: '6px 8px',
      margin: '10px auto 0',
      width: 'fit-content', maxWidth: 680,
      border: '1px solid rgba(255,255,255,0.08)',
      gap: 2,
    }}>
      {PHASES.map((p) => {
        const done   = completedPhases.includes(p.id);
        const active = currentPhase === p.id;
        const clickable = done && !active;

        return (
          <button
            key={p.id}
            onClick={() => clickable && navigate(p.path)}
            aria-current={active ? 'step' : undefined}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: active ? 'rgba(255,255,255,0.15)' : 'none',
              border: active ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent',
              borderRadius: 50, padding: '6px 14px',
              cursor: clickable ? 'pointer' : 'default',
              transition: 'all .2s',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{
              fontSize: 10, fontFamily: 'Nunito, sans-serif', fontWeight: 700,
              color: done ? '#22c55e' : active ? '#f5b800' : 'rgba(255,255,255,0.4)',
            }}>{p.num}</span>
            <span style={{ fontSize: 13 }}>{p.icon}</span>
            <span className="stepper-label" style={{
              fontSize: 12, fontFamily: 'Nunito, sans-serif', fontWeight: 700,
              color: done ? '#22c55e' : active ? '#f5b800' : 'rgba(255,255,255,0.5)',
            }}>{p.label}</span>
            {done && <span style={{ fontSize: 10, color: '#22c55e' }}>✓</span>}
          </button>
        );
      })}
    </nav>
  );
}
