/**
 * Narration Scripts — Subtraction with Regrouping, Grade 2 Math
 *
 * Every string must be byte-for-byte identical to its audioMap key.
 * "Hmm\u2026 I wonder\u2026" uses Unicode ellipsis to match the pre-generated MP3.
 * All other apostrophes are straight U+0027.
 */
import { say, ask, cheer, emphasize, think, celebrate, instruct } from './audio.js';

// ── Phase 1: Wonder ──────────────────────────────────────────────────────────
export function wonderNarration() {
  return [
    think('Hmm\u2026 I wonder\u2026'),
    ask('Emma had 52 marbles and gave 27 away. How many does she have left?'),
    think("What if there aren't enough ones to subtract from?"),
    emphasize('We might need to break a ten!'),
  ];
}

// ── Phase 2: Story slides ────────────────────────────────────────────────────
export function storySlide1Narration() {
  return [
    say('Emma had 52 marbles arranged neatly: 5 tens and 2 ones.'),
    say('Her friend Mei asked for 27 marbles. Something tricky was about to happen!'),
    cheer("Let's write it out using Tens and Ones!"),
  ];
}

export function storySlide2Narration() {
  return [
    say('Emma looked at the Ones column: 2 ones take away 7 ones?'),
    emphasize('That is impossible! She needed more ones.'),
    cheer("When ones aren't enough, we borrow a ten from next door!"),
  ];
}

export function storySlide3Narration() {
  return [
    say('Emma opened one bundle of ten marbles.'),
    say('Now the tens column had 4 tens. And the ones column had 12 ones!'),
    celebrate('12 minus 7 equals 5. The ones problem is solved!'),
  ];
}

export function storySlide4Narration() {
  return [
    say('Now for the tens: 4 tens minus 2 tens equals 2 tens.'),
    celebrate('2 tens and 5 ones equals 25! 52 minus 27 equals 25.'),
    celebrate("You've learned subtraction with regrouping! Time to try it yourself!"),
  ];
}

export const STORY_NARRATIONS = [
  storySlide1Narration,
  storySlide2Narration,
  storySlide3Narration,
  storySlide4Narration,
];

// ── Phase 3: Simulate ────────────────────────────────────────────────────────
export function simulateStationANarration() {
  return [
    instruct('Click on a ten-rod to break it into 10 ones.'),
    think('What happens when you break a ten?'),
  ];
}

export function simulateStationBNarration() {
  return [
    instruct('Watch how we borrow a ten to make subtraction possible.'),
    cheer('The tens digit gets smaller by one, and the ones get bigger by ten!'),
  ];
}

// ── Phase 4: Play feedback ───────────────────────────────────────────────────
export function playCorrectNarration()   { return [celebrate('Correct!')]; }
export function playIncorrectNarration() { return [cheer("Not quite! Let's look again.")]; }

// ── Phase 5: Reflect ─────────────────────────────────────────────────────────
export function reflectNarration() {
  return [
    celebrate('Amazing work today!'),
    say('You learned that when the ones digit is too small, we break a ten into 10 ones.'),
    say('After borrowing, the tens digit decreases by 1 and the ones digit increases by 10.'),
    cheer('You can always check your answer by adding the result back! Well done!'),
  ];
}
