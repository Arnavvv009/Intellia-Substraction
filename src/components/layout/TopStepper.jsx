import React from 'react';
import { useNavigate } from 'react-router-dom';

const PHASES = [
  { id: 'wonder',   icon: '🔮', label: 'Wonder',   path: '/wonder'   },
  { id: 'story',    icon: '📖', label: 'Story',    path: '/story'    },
  { id: 'simulate', icon: '✏️', label: 'Simulate', path: '/simulate' },
  { id: 'play',     icon: '🎮', label: 'Play',     path: '/play'     },
  { id: 'reflect',  icon: '📋', label: 'Reflect',  path: '/reflect'  },
];

export default function TopStepper({ currentPhase, completedPhases }) {
  const navigate = useNavigate();

  return (
    <nav
      aria-label="Learning phases"
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(12px)',
        borderRadius: 50, padding: '8px 20px',
        margin: '10px auto 0', maxWidth: 620,
        width: 'fit-content', gap: 0,
      }}
    >
      {PHASES.map((p, i) => {
        const done   = completedPhases.includes(p.id);
        const active = currentPhase === p.id;
        // Clickable only if already completed (go back), not if active or future
        const clickable = done && !active;

        return (
          <React.Fragment key={p.id}>
            <button
              onClick={() => clickable && navigate(p.path)}
              aria-current={active ? 'step' : undefined}
              aria-label={`${p.label}${done ? ' (completed)' : active ? ' (current)' : ' (locked)'}`}
              style={{
                display: 'flex', alignItems: 'center', gap: 5,
                background: 'none', border: 'none', padding: '2px 4px',
                cursor: clickable ? 'pointer' : 'default',
                borderRadius: 8,
                transition: 'opacity .15s',
                opacity: (!done && !active) ? 0.45 : 1,
              }}
              title={clickable ? `Go back to ${p.label}` : p.label}
            >
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12,
                background: done ? '#22c55e' : active ? '#fbbf24' : 'rgba(255,255,255,0.12)',
                color: active ? '#1a0b3d' : '#fff',
                transition: 'all .25s', flexShrink: 0,
                boxShadow: active ? '0 0 0 3px rgba(251,191,36,0.3)' : 'none',
              }}>
                {done ? '✓' : p.icon}
              </div>
              <span className="stepper-label" style={{
                fontSize: 11, fontFamily: 'Nunito, sans-serif', fontWeight: 700,
                color: done ? '#22c55e' : active ? '#fbbf24' : 'rgba(255,255,255,0.45)',
                whiteSpace: 'nowrap',
              }}>{p.label}</span>
            </button>

            {i < PHASES.length - 1 && (
              <div style={{
                width: 18, height: 2, margin: '0 2px', borderRadius: 1, flexShrink: 0,
                background: done ? '#22c55e' : 'rgba(255,255,255,0.13)',
              }} />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
