import {
  CHOICES_MAX,
  CHOICES_MIN,
  MEGA_SENA_MAX,
  MEGA_SENA_MIN,
  MEGA_SENA_VALUE,
} from "./constants";
import { binomial } from "./math.functions";

// Two games repeat a 6-number combination exactly when they share 6 or more
// numbers. So, if no pair of games shares more than 5, nothing is paid twice.
const MAX_SHARED = CHOICES_MIN - 1;

// PENALTY[s] is the cost of picking a number from a game that already shares `s`
// numbers with the one being built. It grows fast, so overlaps are spread thin.
const BLOCKED = 1e12;
const PENALTY = Array.from({ length: CHOICES_MAX + 1 }, (_, shared) =>
  shared < MAX_SHARED ? 4 ** shared : BLOCKED
);

// How many times we try to fit a game of some size before moving to a smaller one.
const ATTEMPTS = 200;

// Keeps the page responsive. It is only reached with fixed numbers and very high
// values, when just tiny games still fit.
export const MAX_GAMES = 15000;

/**
 * Tries to build one game that shares at most 5 numbers with every other game.
 * Returns null if it reaches a dead end.
 */
const buildGame = (size, fixedNumbers, games, gamesByNumber) => {
  const shared = new Uint8Array(games.length);
  const penalties = new Float64Array(MEGA_SENA_MAX + 1);
  const picked = new Set();

  for (let n = MEGA_SENA_MIN; n <= MEGA_SENA_MAX; n++) {
    penalties[n] = gamesByNumber[n].length * PENALTY[0];
  }

  const pick = (number) => {
    picked.add(number);
    for (const g of gamesByNumber[number]) {
      const increase = PENALTY[shared[g] + 1] - PENALTY[shared[g]];
      shared[g]++;
      if (increase > 0) {
        for (const n of games[g]) {
          penalties[n] += increase;
        }
      }
    }
  };

  fixedNumbers.forEach(pick);

  while (picked.size < size) {
    let best = null;
    let bestPenalty = BLOCKED;
    let ties = 0;

    for (let n = MEGA_SENA_MIN; n <= MEGA_SENA_MAX; n++) {
      if (picked.has(n) || penalties[n] > bestPenalty) {
        continue;
      }
      if (penalties[n] < bestPenalty) {
        best = n;
        bestPenalty = penalties[n];
        ties = 1;
      } else if (best !== null && Math.random() * ++ties < 1) {
        // Every tied number has the same chance of being picked
        best = n;
      }
    }

    if (best === null) {
      return null;
    }
    pick(best);
  }

  return [...picked].sort((a, b) => a - b);
};

/**
 * Goes through every 6-number game that has the fixed numbers and returns up to
 * `limit` of them that are not covered yet. The random search can miss these
 * when there is almost no room left.
 */
const findUncoveredGames = (fixedNumbers, games, limit) => {
  const found = [];
  const sets = games.map((game) => new Set(game));

  // `covering` has the games that contain every number picked so far
  const search = (start, picked, covering) => {
    if (picked.length === CHOICES_MIN) {
      if (covering.length === 0) {
        found.push([...picked].sort((a, b) => a - b));
      }
      return;
    }
    for (let n = start; n <= MEGA_SENA_MAX && found.length < limit; n++) {
      if (!fixedNumbers.includes(n)) {
        search(
          n + 1,
          [...picked, n],
          covering.filter((set) => set.has(n))
        );
      }
    }
  };

  search(MEGA_SENA_MIN, fixedNumbers, sets);
  return found;
};

/**
 * Generates games for the given value without repeating any 6-number combination.
 * Every combination costs the same, whatever the game size, so not repeating
 * is what gives the most combinations for the money. We use the largest games
 * that fit to keep the list short.
 *
 * With fixed numbers there may not be enough different games to use the whole
 * value. In that case we spend less instead of repeating.
 */
export const generateBets = (value, fixedNumbers = []) => {
  let remaining = Math.floor(value / MEGA_SENA_VALUE);

  const games = [];
  const gamesByNumber = Array.from({ length: MEGA_SENA_MAX + 1 }, () => []);

  for (let size = CHOICES_MAX; size >= CHOICES_MIN; size--) {
    const combinations = binomial(size, CHOICES_MIN);
    let failures = 0;

    while (
      remaining >= combinations &&
      failures < ATTEMPTS &&
      games.length < MAX_GAMES
    ) {
      const game = buildGame(size, fixedNumbers, games, gamesByNumber);
      if (game === null) {
        failures++;
        continue;
      }
      failures = 0;
      game.forEach((n) => gamesByNumber[n].push(games.length));
      games.push(game);
      remaining -= combinations;
    }
  }

  const limit = Math.min(remaining, MAX_GAMES - games.length);
  if (limit > 0) {
    games.push(...findUncoveredGames(fixedNumbers, games, limit));
  }

  return games.map((choices) => {
    const distinctBets = binomial(choices.length, CHOICES_MIN);
    return { choices, distinctBets, cost: distinctBets * MEGA_SENA_VALUE };
  });
};
