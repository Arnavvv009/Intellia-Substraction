import { describe, it, expect } from 'vitest';
import {
  buildWorld1Pool,
  buildWorld2Pool,
  buildSession,
  makeDistractors,
  mulberry32,
  seededShuffle,
} from '../utils/questionEngine.js';

describe('World 1 pool', () => {
  const pool = buildWorld1Pool();

  it('generates at least 36 unique questions', () => {
    expect(pool.length).toBeGreaterThanOrEqual(36);
  });

  it('all questions require regrouping: (a%10) < b', () => {
    pool.forEach(q => {
      expect(q.a % 10).toBeLessThan(q.b);
    });
  });

  it('all answers are correct: a - b === answer', () => {
    pool.forEach(q => {
      expect(q.answer).toBe(q.a - q.b);
    });
  });

  it('all answers are non-negative', () => {
    pool.forEach(q => {
      expect(q.answer).toBeGreaterThanOrEqual(0);
    });
  });
});

describe('World 2 pool', () => {
  const pool = buildWorld2Pool();

  it('generates at least 45 unique questions', () => {
    expect(pool.length).toBeGreaterThanOrEqual(45);
  });

  it('all require regrouping: (a%10) < (b%10)', () => {
    pool.forEach(q => {
      expect(q.a % 10).toBeLessThan(q.b % 10);
    });
  });

  it('all results >= 1', () => {
    pool.forEach(q => {
      expect(q.answer).toBeGreaterThanOrEqual(1);
    });
  });
});

describe('Session builder', () => {
  it('returns exactly 8 questions per session for world 1', () => {
    const session = buildSession(1);
    expect(session).toHaveLength(8);
  });

  it('returns exactly 8 questions per session for world 2', () => {
    const session = buildSession(2);
    expect(session).toHaveLength(8);
  });

  it('returns exactly 8 questions per session for world 3', () => {
    const session = buildSession(3);
    expect(session).toHaveLength(8);
  });

  it('no duplicate ids within a single session', () => {
    const session = buildSession(1);
    const ids = session.map(q => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('all world 1 questions require regrouping', () => {
    const session = buildSession(1);
    session.forEach(q => {
      expect(q.requiresRegrouping).toBe(true);
    });
  });
});

describe('Distractor generator', () => {
  it('returns 3 distractors per question', () => {
    const d = makeDistractors(52, 27, 25);
    expect(d).toHaveLength(3);
  });

  it('no distractor equals the correct answer', () => {
    const answer = 25;
    const d = makeDistractors(52, 27, answer);
    d.forEach(x => expect(x).not.toBe(answer));
  });

  it('all distractors are positive integers < 100', () => {
    const d = makeDistractors(52, 27, 25);
    d.forEach(x => {
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(100);
      expect(Number.isInteger(x)).toBe(true);
    });
  });
});

describe('Seeded PRNG', () => {
  it('same seed produces same sequence', () => {
    const rng1 = mulberry32(12345);
    const rng2 = mulberry32(12345);
    for (let i = 0; i < 10; i++) {
      expect(rng1()).toBe(rng2());
    }
  });

  it('different seeds produce different sequences', () => {
    const rng1 = mulberry32(111);
    const rng2 = mulberry32(222);
    const vals1 = Array.from({ length: 5 }, () => rng1());
    const vals2 = Array.from({ length: 5 }, () => rng2());
    expect(vals1).not.toEqual(vals2);
  });
});
