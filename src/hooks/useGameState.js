import { useReducer, useCallback } from 'react';
import { buildSession } from '../utils/questionEngine.js';
import { calcStars, calcMultiplier } from '../utils/scoring.js';

const INITIAL = {
  worldId: null,
  questions: [],
  currentIndex: 0,
  hearts: 3,
  stars: 0,
  streak: 0,
  multiplier: 1,
  hintsUsed: 0,
  phase: 'idle',        // 'idle' | 'question' | 'feedback' | 'gameover' | 'complete'
  lastAnswerCorrect: null,
  selectedAnswer: null,
  fillInput: '',
  correctCount: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case 'START_WORLD': {
      const questions = buildSession(action.worldId);
      return {
        ...INITIAL,
        worldId: action.worldId,
        questions,
        phase: 'question',
      };
    }

    case 'ANSWER': {
      const { correct } = action;
      const newStreak = correct ? state.streak + 1 : 0;
      const mult      = calcMultiplier(newStreak);
      const earned    = calcStars(correct, newStreak, state.hintsUsed);
      const hearts    = correct ? state.hearts : state.hearts - 1;

      if (!correct && hearts <= 0) {
        return {
          ...state,
          hearts: 0,
          streak: 0,
          multiplier: 1,
          lastAnswerCorrect: false,
          phase: 'gameover',
        };
      }

      return {
        ...state,
        hearts,
        stars: state.stars + earned,
        streak: newStreak,
        multiplier: mult,
        lastAnswerCorrect: correct,
        correctCount: correct ? state.correctCount + 1 : state.correctCount,
        phase: 'feedback',
      };
    }

    case 'NEXT_QUESTION': {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.questions.length) {
        return { ...state, currentIndex: nextIndex, phase: 'complete' };
      }
      return {
        ...state,
        currentIndex: nextIndex,
        phase: 'question',
        selectedAnswer: null,
        fillInput: '',
        hintsUsed: 0,
        lastAnswerCorrect: null,
      };
    }

    case 'SET_FILL_INPUT':
      return { ...state, fillInput: action.value };

    case 'SET_SELECTED':
      return { ...state, selectedAnswer: action.value };

    case 'RESET':
      return INITIAL;

    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(reducer, INITIAL);

  const startWorld    = useCallback((id) => dispatch({ type: 'START_WORLD', worldId: id }), []);
  const submitAnswer  = useCallback((correct) => dispatch({ type: 'ANSWER', correct }), []);
  const nextQuestion  = useCallback(() => dispatch({ type: 'NEXT_QUESTION' }), []);
  const setFillInput  = useCallback((v) => dispatch({ type: 'SET_FILL_INPUT', value: v }), []);
  const setSelected   = useCallback((v) => dispatch({ type: 'SET_SELECTED', value: v }), []);
  const reset         = useCallback(() => dispatch({ type: 'RESET' }), []);

  return { state, startWorld, submitAnswer, nextQuestion, setFillInput, setSelected, reset };
}
