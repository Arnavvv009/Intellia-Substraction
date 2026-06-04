/**
 * Narration Scripts — Subtraction with Regrouping, Grade 2 Math
 * All strings are byte-for-byte identical to their audioMap keys.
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

// ── Phase 3: Simulate — station intro narrations (play on tab open) ──────────
export function simulateStationANarration() {
  return [
    instruct('Station A! Click a ten-rod to break it into 10 ones.'),
    think('Try breaking a ten and see what happens!'),
  ];
}
export function simulateStationBNarration() {
  return [
    instruct('Station B! Watch how borrowing works step by step.'),
    cheer('Click Next Step to see the borrowing in action!'),
  ];
}
export function simulateStationCNarration() {
  return [
    instruct('Station C! Drag the slider and watch the calculation change.'),
    think('See when borrowing is needed and when it is not!'),
  ];
}
export function simulateStationDNarration() {
  return [
    instruct('Station D! Look carefully at the subtraction.'),
    ask('Is the answer correct, or is there a mistake?'),
  ];
}

// ── Phase 3: Simulate — action audio (play when user does something) ─────────
export function audioBreakTen()       { return [celebrate('Great! You broke a ten into 10 ones!')]; }
export function audioRemoveOne()      { return [say('One removed!')]; }
export function audioNeedMoreOnes()   { return [emphasize("Not enough ones! Break a ten first.")]; }
export function audioBorrowStep(msg)  { return [instruct(msg)]; }
export function audioBorrowDone()     { return [celebrate('Borrowing complete! Great work!')]; }
export function audioNeedBorrow()     { return [emphasize('Borrowing is needed here!')]; }
export function audioNoBorrow()       { return [cheer('No borrowing needed this time!')]; }
export function audioSpotCorrect()    { return [celebrate("That's right! The answer is correct.")]; }
export function audioSpotWrong()      { return [cheer("Good catch! There is a mistake in that answer.")]; }
export function audioSpotUserWrong()  { return [say("Not quite! Check the answer again carefully.")]; }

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
