export const WORLDS = [
  {
    id: 1,
    key: 'world1',
    name: 'Marble Meadow',
    icon: '🔵',
    range: '2-digit − 1-digit with regrouping',
    description: 'e.g. 32 − 5, 41 − 7',
    bonusXP: 50,
    unlockThreshold: 4, // correct answers needed to unlock next world
  },
  {
    id: 2,
    key: 'world2',
    name: 'Jungle Jumble',
    icon: '🌿',
    range: '2-digit − 2-digit with regrouping',
    description: 'e.g. 63 − 28, 75 − 49',
    bonusXP: 100,
    unlockThreshold: 4,
  },
  {
    id: 3,
    key: 'world3',
    name: 'Mystery Mountain',
    icon: '⛰️',
    range: 'Missing numbers, stories & more!',
    description: 'Mixed challenge problems',
    bonusXP: 150,
    unlockThreshold: 0,
  },
];

export const INITIAL_WORLD_PROGRESS = {
  world1: { unlocked: true,  cleared: false, bestScore: null },
  world2: { unlocked: false, cleared: false, bestScore: null },
  world3: { unlocked: false, cleared: false, bestScore: null },
};
