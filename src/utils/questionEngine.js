// ── Seeded PRNG ──────────────────────────────────────────────────────────────
export function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle(arr, rng) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Distractor generator ─────────────────────────────────────────────────────
export function makeDistractors(a, b, answer) {
  const d = new Set();

  d.add(answer + 1);
  d.add(answer - 1);

  // Forgot to regroup
  const wrongOnes = (a % 10) - (b % 10);
  if (wrongOnes < 0) d.add(answer + 10 + wrongOnes * 2);

  // Swapped tens/ones of result
  const tens = Math.floor(answer / 10);
  const ones = answer % 10;
  if (ones * 10 + tens !== answer) d.add(ones * 10 + tens);

  // Added instead of subtracted
  d.add(a + b > 99 ? answer + 2 : a + b);

  // Tens error
  d.add(answer + 10);

  return [...d]
    .filter(x => x !== answer && x > 0 && x < 100 && x !== a && x !== b)
    .slice(0, 3);
}

// ── World 1 pool ─────────────────────────────────────────────────────────────
export function buildWorld1Pool() {
  const pool = [];
  for (let a = 11; a <= 99; a++) {
    for (let b = 2; b <= 9; b++) {
      if ((a % 10) < b && (a - b) >= 0) {
        pool.push({ a, b, answer: a - b });
      }
    }
  }
  return pool;
}

// ── World 2 pool ─────────────────────────────────────────────────────────────
export function buildWorld2Pool() {
  const pool = [];
  for (let a = 20; a <= 99; a++) {
    for (let b = 10; b <= 89; b++) {
      if (a > b && (a % 10) < (b % 10) && (a - b) >= 1) {
        pool.push({ a, b, answer: a - b });
      }
    }
  }
  return pool;
}

// ── World 3 hand-crafted pool ─────────────────────────────────────────────────
const W3_MISSING = [
  { a: 52, c: 27, b: 25 },
  { a: 71, c: 34, b: 37 },
  { a: 63, c: 28, b: 35 },
  { a: 84, c: 47, b: 37 },
  { a: 45, c: 18, b: 27 },
  { a: 92, c: 55, b: 37 },
  { a: 60, c: 33, b: 27 },
];

const W3_STORIES = [
  { q: 'Mei had 64 hair clips. She gave 38 to her sister. How many does she have left?',       a: 64, b: 38, ans: 26 },
  { q: 'There were 72 students in the hall. 45 went home. How many students stayed?',          a: 72, b: 45, ans: 27 },
  { q: 'Emma saved 81 cents. She spent 46 cents on a drink. How much is left?',                a: 81, b: 46, ans: 35 },
  { q: 'A bookshelf had 53 books. Wei Ming borrowed 27. How many books are on the shelf now?', a: 53, b: 27, ans: 26 },
  { q: 'Priya had 90 stickers. She used 43 to decorate her notebook. How many are left?',      a: 90, b: 43, ans: 47 },
  { q: 'There were 61 mangoes in a crate. The shopkeeper sold 34. How many are left?',         a: 61, b: 34, ans: 27 },
];

const W3_TF = [
  { a: 52, b: 27, shown: 25, correct: true  },
  { a: 71, b: 34, shown: 47, correct: false },
  { a: 63, b: 28, shown: 35, correct: true  },
  { a: 84, b: 47, shown: 47, correct: false },
  { a: 45, b: 28, shown: 17, correct: true  },
  { a: 92, b: 55, shown: 47, correct: false },
];

// ── Explanation builders ──────────────────────────────────────────────────────
function buildExplanation(a, b) {
  const oA = a % 10, tA = Math.floor(a / 10);
  const oB = b % 10, tB = Math.floor(b / 10);
  const ans = a - b;
  if (oB === 0) {
    return `Ones: ${oA} − ${oB} = ${oA}. Tens: ${tA} − ${tB} = ${tA - tB}. Answer: ${ans}.`;
  }
  return `Ones: ${oA} < ${oB}, so borrow! ${oA + 10} − ${oB} = ${oA + 10 - oB}. Tens: ${tA - 1} − ${tB} = ${tA - 1 - tB}. Answer: ${ans}.`;
}

// ── Session builder ───────────────────────────────────────────────────────────
const W1_FULL = buildWorld1Pool();
const W2_FULL = buildWorld2Pool();

export function buildSession(worldId) {
  const seed = Date.now();
  const rng  = mulberry32(seed);

  if (worldId === 1) {
    return seededShuffle(W1_FULL, rng).slice(0, 8).map((q, i) => {
      const dist = makeDistractors(q.a, q.b, q.answer);
      while (dist.length < 3) dist.push(q.answer + (dist.length + 2) * 4);
      const opts = seededShuffle([q.answer, ...dist], mulberry32(seed + i));
      return {
        id: `w1_${q.a}_${q.b}`,
        world: 1,
        type: 'mcq',
        minuend: q.a,
        subtrahend: q.b,
        answer: q.answer,
        options: opts,
        question: `What is ${q.a} − ${q.b}?`,
        explanation: buildExplanation(q.a, q.b),
        requiresRegrouping: true,
      };
    });
  }

  if (worldId === 2) {
    const types = ['mcq', 'mcq', 'fill', 'mcq', 'tf', 'mcq', 'fill', 'mcq'];
    return seededShuffle(W2_FULL, rng).slice(0, 8).map((q, i) => {
      const dist = makeDistractors(q.a, q.b, q.answer);
      while (dist.length < 3) dist.push(q.answer + (dist.length + 2) * 3);
      const opts = seededShuffle([q.answer, ...dist], mulberry32(seed + i));
      const t = types[i];
      const exp = buildExplanation(q.a, q.b);

      if (t === 'tf') {
        const showWrong = Math.random() > 0.5;
        const shown = showWrong ? q.answer + 10 : q.answer;
        return {
          id: `w2_tf_${i}`,
          world: 2,
          type: 'tf',
          minuend: q.a,
          subtrahend: q.b,
          answer: !showWrong,
          options: [],
          question: `Is this correct?\n${q.a} − ${q.b} = ${shown}`,
          explanation: exp,
          requiresRegrouping: true,
        };
      }

      return {
        id: `w2_${q.a}_${q.b}_${i}`,
        world: 2,
        type: t,
        minuend: q.a,
        subtrahend: q.b,
        answer: q.answer,
        options: opts,
        question: `What is ${q.a} − ${q.b}?`,
        explanation: exp,
        requiresRegrouping: true,
      };
    });
  }

  if (worldId === 3) {
    const missingQs = W3_MISSING.map((q, i) => {
      const dist = makeDistractors(q.a, 0, q.b);
      while (dist.length < 3) dist.push(q.b + (dist.length + 2) * 5);
      const opts = seededShuffle([q.b, ...dist], mulberry32(seed + i));
      return {
        id: `w3_miss_${i}`,
        world: 3,
        type: 'missing',
        minuend: q.a,
        subtrahend: q.b,
        answer: q.b,
        options: opts,
        question: `${q.a} − ___ = ${q.c}`,
        explanation: `${q.a} − ${q.b} = ${q.c}. The missing number is ${q.b}.`,
        requiresRegrouping: true,
      };
    });

    const storyQs = W3_STORIES.map((q, i) => {
      const dist = makeDistractors(q.a, q.b, q.ans);
      while (dist.length < 3) dist.push(q.ans + (dist.length + 2) * 4);
      const opts = seededShuffle([q.ans, ...dist], mulberry32(seed + i + 10));
      return {
        id: `w3_story_${i}`,
        world: 3,
        type: 'story',
        minuend: q.a,
        subtrahend: q.b,
        answer: q.ans,
        options: opts,
        question: q.q,
        explanation: buildExplanation(q.a, q.b),
        requiresRegrouping: true,
      };
    });

    const tfQs = W3_TF.map((q, i) => {
      const exp = q.correct
        ? `${q.a} − ${q.b} = ${q.shown} ✓ Correct!`
        : `Not correct! ${q.a} − ${q.b} = ${q.a - q.b}, not ${q.shown}. Remember to borrow first.`;
      return {
        id: `w3_tf_${i}`,
        world: 3,
        type: 'tf',
        minuend: q.a,
        subtrahend: q.b,
        answer: q.correct,
        options: [],
        question: `Is this correct?\n${q.a} − ${q.b} = ${q.shown}`,
        explanation: exp,
        requiresRegrouping: true,
      };
    });

    const all = [...missingQs, ...storyQs, ...tfQs];
    return seededShuffle(all, rng).slice(0, 8);
  }

  return [];
}
