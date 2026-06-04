import React, { useCallback, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import WorldSelector       from '../play/WorldSelector.jsx';
import GameHUD             from '../play/GameHUD.jsx';
import QuestionCard        from '../play/QuestionCard.jsx';
import FeedbackModal       from '../play/FeedbackModal.jsx';
import GameOverScreen      from '../play/GameOverScreen.jsx';
import WorldCompleteScreen from '../play/WorldCompleteScreen.jsx';
import { useGameState }    from '../../hooks/useGameState.js';
import { WORLDS }          from '../../data/worldConfig.js';
import { calcStars }       from '../../utils/scoring.js';

const WORLD_NAMES = { 1: '🔵 Marble Meadow', 2: '🌿 Jungle Jumble', 3: '⛰️ Mystery Mountain' };

export default function PlayPhase({ worldProgress, onWorldComplete, onComplete }) {
  const navigate = useNavigate();
  const { state, startWorld, submitAnswer, nextQuestion, setFillInput, setSelected, reset } = useGameState();

  // ── Prevent calling onWorldComplete during render (causes infinite loop) ───
  // Use a ref + useEffect so it fires exactly once after phase becomes 'complete'
  const worldCompleteCalledRef = useRef(false);

  useEffect(() => {
    if (state.phase === 'complete' && !worldCompleteCalledRef.current) {
      worldCompleteCalledRef.current = true;
      if (onWorldComplete) {
        // totalAnswered = all 8 questions were answered
        onWorldComplete(state.worldId, state.correctCount, state.stars, state.questions.length);
      }
    }
    if (state.phase !== 'complete') {
      worldCompleteCalledRef.current = false;
    }
  }, [state.phase, state.worldId, state.correctCount, state.stars, state.questions.length, onWorldComplete]);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleSelectWorld = useCallback((id) => startWorld(id), [startWorld]);

  const handlePick = useCallback((opt) => {
    if (state.phase !== 'question') return;
    setSelected(opt);
    submitAnswer(opt === state.questions[state.currentIndex].answer);
  }, [state, setSelected, submitAnswer]);

  const handleTF = useCallback((val) => {
    if (state.phase !== 'question') return;
    submitAnswer(val === state.questions[state.currentIndex].answer);
  }, [state, submitAnswer]);

  const handleNumpad = useCallback((key) => {
    if (state.phase !== 'question') return;
    if (key === '⌫') {
      setFillInput(state.fillInput.slice(0, -1));
    } else if (key === '✓') {
      if (!state.fillInput) return;
      submitAnswer(parseInt(state.fillInput, 10) === state.questions[state.currentIndex].answer);
    } else {
      setFillInput((state.fillInput + key).slice(0, 3));
    }
  }, [state, setFillInput, submitAnswer]);

  const handleReflect = useCallback(() => {
    onComplete?.('play');
    navigate('/reflect');
  }, [onComplete, navigate]);

  // Next world: just start the new world — onWorldComplete already fired via useEffect
  const handleNextWorld = useCallback(() => {
    startWorld(state.worldId + 1);
  }, [startWorld, state.worldId]);

  // ── Screens ──────────────────────────────────────────────────────────────
  if (state.phase === 'idle') {
    return <WorldSelector worldProgress={worldProgress} onSelectWorld={handleSelectWorld} />;
  }

  if (state.phase === 'gameover') {
    return (
      <GameOverScreen
        correctCount={state.correctCount}
        questionsAnswered={state.currentIndex}
        onRetry={() => startWorld(state.worldId)}
        onWorldSelect={reset}
      />
    );
  }

  if (state.phase === 'complete') {
    const nextId  = state.worldId + 1;
    const hasNext = WORLDS.some(w => w.id === nextId) && worldProgress[`world${nextId}`]?.unlocked;
    return (
      <WorldCompleteScreen
        correctCount={state.correctCount}
        total={state.questions.length}
        stars={state.stars}
        worldId={state.worldId}
        hasNextWorld={hasNext}
        onNextWorld={handleNextWorld}
        onWorldSelect={reset}
        onReflect={handleReflect}
      />
    );
  }

  // ── Active question ───────────────────────────────────────────────────────
  const q  = state.questions[state.currentIndex];
  const xp = calcStars(true, state.streak, 0);

  return (
    <main role="main" className="phase-enter" style={{
      display: 'flex', flexDirection: 'column',
      minHeight: 'calc(100vh - 60px)', padding: '12px 20px',
      maxWidth: 640, margin: '0 auto', width: '100%',
      gap: 10, position: 'relative', zIndex: 1,
    }}>
      <GameHUD
        stars={state.stars}
        hearts={state.hearts}
        multiplier={state.multiplier}
        currentIndex={state.currentIndex}
        total={state.questions.length}
        worldName={WORLD_NAMES[state.worldId] ?? ''}
      />

      <QuestionCard
        question={q}
        fillInput={state.fillInput}
        onPick={handlePick}
        onNumpad={handleNumpad}
        onTF={handleTF}
        selectedAnswer={state.selectedAnswer}
        showResult={state.phase === 'feedback'}
      />

      {state.phase === 'feedback' && (
        <FeedbackModal
          correct={state.lastAnswerCorrect}
          explanation={q?.explanation ?? ''}
          onNext={nextQuestion}
          xp={state.lastAnswerCorrect ? xp : 0}
        />
      )}
    </main>
  );
}
