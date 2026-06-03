import { describe, it, expect } from 'vitest';
import { calcMultiplier, calcStars } from '../utils/scoring.js';

describe('Streak multiplier', () => {
  it('starts at 1x', () => {
    expect(calcMultiplier(0)).toBe(1);
    expect(calcMultiplier(1)).toBe(1);
    expect(calcMultiplier(2)).toBe(1);
  });

  it('reaches 2x at streak 3', () => {
    expect(calcMultiplier(3)).toBe(2);
    expect(calcMultiplier(4)).toBe(2);
  });

  it('reaches 3x at streak 5', () => {
    expect(calcMultiplier(5)).toBe(3);
    expect(calcMultiplier(10)).toBe(3);
  });
});

describe('Star calculation', () => {
  it('correct answer with no hints gives 10 stars at 1x', () => {
    expect(calcStars(true, 1, 0)).toBe(10);
  });

  it('correct answer at 2x streak gives 20 stars', () => {
    expect(calcStars(true, 3, 0)).toBe(20);
  });

  it('correct answer at 3x streak gives 30 stars', () => {
    expect(calcStars(true, 5, 0)).toBe(30);
  });

  it('incorrect answer gives 0 stars', () => {
    expect(calcStars(false, 5, 0)).toBe(0);
  });

  it('correct with hint gives 5 stars at 1x', () => {
    expect(calcStars(true, 1, 1)).toBe(5);
  });
});
