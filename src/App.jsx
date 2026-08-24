import React, { useReducer, lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import ParticleBackground from './components/shared/ParticleBackground.jsx';
import TopStepper         from './components/layout/TopStepper.jsx';
import HomeButton         from './components/layout/HomeButton.jsx';
import AudioButton        from './components/shared/AudioButton.jsx';
import { INITIAL_WORLD_PROGRESS } from './data/worldConfig.js';

const IntroScreen   = lazy(() => import('./components/phases/IntroScreen.jsx'));
const WonderPhase   = lazy(() => import('./components/phases/WonderPhase.jsx'));
const StoryPhase    = lazy(() => import('./components/phases/StoryPhase.jsx'));
const SimulatePhase = lazy(() => import('./components/phases/SimulatePhase.jsx'));
const PlayPhase     = lazy(() => import('./components/phases/PlayPhase.jsx'));
const ReflectPhase  = lazy(() => import('./components/phases/ReflectPhase.jsx'));

const initialState = {
  currentPhase: 'intro',
  completedPhases: [],
  totalStars: 0,
  worldProgress: INITIAL_WORLD_PROGRESS,
  sessionStartTime: null,
  questionsAnswered: 0,
  correctTotal: 0,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADVANCE_PHASE':
      return {
        ...state,
        currentPhase: action.phase,
        completedPhases: state.completedPhases.includes(action.prev)
          ? state.completedPhases
          : [...state.completedPhases, action.prev],
        sessionStartTime: state.sessionStartTime ?? Date.now(),
      };
    case 'COMPLETE_PHASE':
      return {
        ...state,
        completedPhases: state.completedPhases.includes(action.phase)
          ? state.completedPhases
          : [...state.completedPhases, action.phase],
      };
    case 'WORLD_COMPLETE': {
      const { worldId, correctCount, starsEarned, totalAnswered } = action;
      const key  = `world${worldId}`;
      const next = `world${worldId + 1}`;
      const prev = state.worldProgress[key];
      const unlockNext = correctCount >= 4 && state.worldProgress[next] !== undefined;
      window.intellia?.track?.('world_completed', { world: worldId, score: correctCount, starsEarned });
      return {
        ...state,
        totalStars: state.totalStars + starsEarned,
        questionsAnswered: state.questionsAnswered + (totalAnswered ?? 0),
        correctTotal: state.correctTotal + (correctCount ?? 0),
        worldProgress: {
          ...state.worldProgress,
          [key]: { ...prev, cleared: true, bestScore: Math.max(correctCount, prev.bestScore ?? 0) },
          ...(unlockNext ? { [next]: { ...state.worldProgress[next], unlocked: true } } : {}),
        },
      };
    }
    case 'RESET':
      return { ...initialState, sessionStartTime: Date.now() };
    default:
      return state;
  }
}

export default function App() {
  const [appState, dispatch] = useReducer(appReducer, initialState);
  const navigate = useNavigate();
  const location = useLocation();
  const isIntro  = appState.currentPhase === 'intro';

  // Sync currentPhase label when route changes (e.g. stepper back-nav)
  useEffect(() => {
    const pathToPhase = {
      '/': 'intro',
      '/wonder': 'wonder',
      '/story': 'story',
      '/simulate': 'simulate',
      '/play': 'play',
      '/reflect': 'reflect',
    };

    let phase = pathToPhase[location.pathname];
    if (!phase && location.pathname.startsWith('/play/')) phase = 'play';

    // Only update the label — never re-add to completedPhases from here.
    // RESET already handles the home case cleanly.
    if (phase && phase !== appState.currentPhase && phase !== 'intro') {
      dispatch({ type: 'ADVANCE_PHASE', phase, prev: appState.currentPhase });
    }
    if (phase === 'intro' && appState.currentPhase !== 'intro') {
      // Already handled by RESET in handleHome — no-op here
    }
  }, [location.pathname]); // intentionally omit appState.currentPhase to avoid loop

  const handlePhaseComplete = (phase) => {
    dispatch({ type: 'COMPLETE_PHASE', phase });
    window.intellia?.track?.('phase_completed', { phase });
  };

  const handleWorldComplete = (worldId, correctCount, starsEarned, totalAnswered) => {
    dispatch({ type: 'WORLD_COMPLETE', worldId, correctCount, starsEarned, totalAnswered });
  };

  const handleHome = () => {
    dispatch({ type: 'RESET' });
    navigate('/');
  };

  const worldsCleared = Object.values(appState.worldProgress).filter(w => w.cleared).length;

  return (
    <div className="app-shell">
      <ParticleBackground />

      {/* Fixed header: stepper + home + mute */}
      {!isIntro && (
        <div style={{
          position: 'relative', zIndex: 20, flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          marginTop: 10, width: '100%', padding: '0 16px',
        }}>
          <HomeButton onHome={handleHome} />
          <TopStepper
            currentPhase={appState.currentPhase}
            completedPhases={appState.completedPhases}
          />
          <AudioButton />
        </div>
      )}

      {/* Scrollable phase content */}
      <div className="phase-content" style={{ position: 'relative', zIndex: 10 }}>
        <Suspense fallback={
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            height: '100vh', gap: 16, position: 'relative', zIndex: 10,
          }}>
            {/* Spinning fox */}
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: '#f5b800',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 32,
              animation: 'spinLoader 1s linear infinite',
            }}>🦊</div>
            <p style={{
              fontFamily: 'Nunito, sans-serif', fontWeight: 800,
              fontSize: '1rem', color: 'rgba(255,255,255,0.6)',
              letterSpacing: 1,
            }}>Loading…</p>
            <style>{`
              @keyframes spinLoader {
                0%   { transform: scale(1);    box-shadow: 0 0 0 0 rgba(249,115,22,0.4); }
                50%  { transform: scale(1.1);  box-shadow: 0 0 0 12px rgba(249,115,22,0); }
                100% { transform: scale(1);    box-shadow: 0 0 0 0 rgba(249,115,22,0); }
              }
            `}</style>
          </div>
        }>
          <Routes>
            <Route path="/" element={
              <IntroScreen onStart={() => dispatch({ type: 'ADVANCE_PHASE', phase: 'wonder', prev: 'intro' })} />
            } />
            <Route path="/wonder"   element={<WonderPhase   onComplete={handlePhaseComplete} />} />
            <Route path="/story"    element={<StoryPhase    onComplete={handlePhaseComplete} />} />
            <Route path="/simulate" element={<SimulatePhase onComplete={handlePhaseComplete} />} />
            <Route path="/play"     element={
              <PlayPhase worldProgress={appState.worldProgress} onWorldComplete={handleWorldComplete} onComplete={handlePhaseComplete} />
            } />
            <Route path="/play/:worldId" element={
              <PlayPhase worldProgress={appState.worldProgress} onWorldComplete={handleWorldComplete} onComplete={handlePhaseComplete} />
            } />
            <Route path="/reflect" element={
              <ReflectPhase totalStars={appState.totalStars} questionsAnswered={appState.questionsAnswered} worldsCleared={worldsCleared} totalCorrect={appState.correctTotal} />
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}
