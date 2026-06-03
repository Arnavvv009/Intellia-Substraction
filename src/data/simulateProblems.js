// Station A — starting presets [tens, ones]
export const STATION_A_PRESETS = [
  { tens: 3, ones: 2 }, // 32
  { tens: 4, ones: 1 }, // 41
  { tens: 5, ones: 3 }, // 53
  { tens: 6, ones: 4 }, // 64
  { tens: 7, ones: 5 }, // 75
];

// Station B — borrowing pairs (all require regrouping)
export const STATION_B_PAIRS = [
  { a: 52, b: 27 }, // → 25
  { a: 63, b: 38 }, // → 25
  { a: 74, b: 46 }, // → 28
  { a: 81, b: 55 }, // → 26
  { a: 90, b: 63 }, // → 27
];

// Station B step messages
export function getBorrowMessages(a, b) {
  const onesA = a % 10;
  const tensA = Math.floor(a / 10);
  const onesB = b % 10;
  const tensB = Math.floor(b / 10);
  const borrowedOnes = onesA + 10;
  const borrowedTens = tensA - 1;
  const ans = a - b;

  return [
    `Let's subtract ${b} from ${a}.`,
    `Ones column: ${onesA} − ${onesB}. Can we do this?`,
    `${onesA} < ${onesB} — we can't! Let's borrow a ten!`,
    `Borrowed! Ones are now ${borrowedOnes}. ${borrowedOnes} − ${onesB} = ${borrowedOnes - onesB}.`,
    `Tens column: ${borrowedTens} − ${tensB} = ${borrowedTens - tensB}.`,
    `Done! ${a} − ${b} = ${ans} 🎉`,
  ];
}

// Station D — spot the error problems
export const STATION_D_PROBLEMS = [
  { a: 52, b: 27, shown: 25, correct: true  },
  { a: 71, b: 34, shown: 47, correct: false }, // should be 37
  { a: 63, b: 28, shown: 35, correct: true  },
  { a: 84, b: 47, shown: 47, correct: false }, // should be 37
  { a: 45, b: 28, shown: 17, correct: true  },
  { a: 92, b: 55, shown: 47, correct: false }, // should be 37
];
