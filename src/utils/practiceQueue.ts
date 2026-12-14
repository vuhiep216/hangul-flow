import type { HangulLetter, SrsCardState } from '../types/hangul';

export interface PracticeHistoryState {
  recentLetterIds: string[];
  recentBlindWriteIds: string[];
  recentSyllables: string[];
  seenPoolKeys: Record<string, string[]>;
}

export function createPracticeHistory(): PracticeHistoryState {
  return {
    recentLetterIds: [],
    recentBlindWriteIds: [],
    recentSyllables: [],
    seenPoolKeys: {},
  };
}

function randomPick<T>(items: T[], rng: () => number): T {
  const idx = Math.min(items.length - 1, Math.floor(rng() * items.length));
  return items[idx];
}

export function pickNonRepeatingFromPool<T>(
  poolKey: string,
  items: T[],
  getId: (item: T) => string,
  history: PracticeHistoryState,
  rng: () => number = Math.random
): { item: T; nextHistory: PracticeHistoryState } {
  if (items.length === 0) {
    throw new Error(`Cannot pick from empty pool "${poolKey}"`);
  }
  if (items.length === 1) {
    return { item: items[0], nextHistory: history };
  }

  const prevSeen = history.seenPoolKeys[poolKey] ?? [];
  const lastSeenId = prevSeen[prevSeen.length - 1];
  const seenSet = new Set(prevSeen);

  let eligible = items.filter((item) => !seenSet.has(getId(item)));
  let nextSeenBase = prevSeen;

  if (eligible.length === 0) {
    // Pool exhausted: start a fresh cycle, excluding the immediately previous item
    eligible = items.filter((item) => getId(item) !== lastSeenId);
    if (eligible.length === 0) eligible = items;
    nextSeenBase = [];
  }

  const chosen = randomPick(eligible, rng);
  const chosenId = getId(chosen);

  return {
    item: chosen,
    nextHistory: {
      ...history,
      seenPoolKeys: {
        ...history.seenPoolKeys,
        [poolKey]: [...nextSeenBase, chosenId],
      },
    },
  };
}

export function pickNextPracticeLetter(
  pool: HangulLetter[],
  cards: Record<string, SrsCardState>,
  history: PracticeHistoryState,
  options: {
    isBlindWrite?: boolean;
    now?: number;
    rng?: () => number;
  } = {}
): { letter: HangulLetter; nextHistory: PracticeHistoryState } {
  if (pool.length === 0) {
    throw new Error('Cannot pick practice letter from empty pool');
  }
  const { isBlindWrite = false, now = Date.now(), rng = Math.random } = options;

  if (pool.length === 1) {
    const only = pool[0];
    return {
      letter: only,
      nextHistory: {
        ...history,
        recentLetterIds: [...history.recentLetterIds.slice(-39), only.id],
        recentBlindWriteIds: isBlindWrite
          ? [...history.recentBlindWriteIds.slice(-29), only.id]
          : history.recentBlindWriteIds,
      },
    };
  }

  const letterCooldown = Math.min(
    pool.length - 1,
    Math.max(6, Math.floor(pool.length * 0.65))
  );
  const recentLetters = new Set(history.recentLetterIds.slice(-letterCooldown));

  const blindCooldown = Math.min(pool.length - 1, 10);
  const recentBlind = isBlindWrite
    ? new Set(history.recentBlindWriteIds.slice(-blindCooldown))
    : new Set<string>();

  let eligible = pool.filter(
    (l) => !recentLetters.has(l.id) && !recentBlind.has(l.id)
  );

  // Graceful fallback if combined cooldowns leave nothing
  if (eligible.length === 0 && isBlindWrite) {
    eligible = pool.filter((l) => !recentBlind.has(l.id));
  }
  if (eligible.length === 0) {
    const lastId = history.recentLetterIds[history.recentLetterIds.length - 1];
    eligible = pool.filter((l) => l.id !== lastId);
  }
  if (eligible.length === 0) {
    eligible = pool;
  }

  // Group eligible items into SRS buckets without alphabetical bias
  const dueWeak: HangulLetter[] = [];
  const dueNormal: HangulLetter[] = [];
  const brandNew: HangulLetter[] = [];
  const later: HangulLetter[] = [];

  for (const letter of eligible) {
    const card = cards[letter.id];
    if (!card || (card.correctCount === 0 && card.wrongCount === 0)) {
      brandNew.push(letter);
    } else if (card.nextReviewAt <= now) {
      if (card.wrongCount > card.correctCount * 0.5) {
        dueWeak.push(letter);
      } else {
        dueNormal.push(letter);
      }
    } else {
      later.push(letter);
    }
  }

  let bucket: HangulLetter[];
  if (dueWeak.length > 0 && brandNew.length > 0 && rng() < 0.3) {
    // Mix in 30% fresh characters so missed items don't monopolize the session
    bucket = brandNew;
  } else if (dueWeak.length > 0) {
    bucket = dueWeak;
  } else if (dueNormal.length > 0) {
    bucket = dueNormal;
  } else if (brandNew.length > 0) {
    bucket = brandNew;
  } else {
    bucket = later;
  }

  const chosen = randomPick(bucket, rng);

  return {
    letter: chosen,
    nextHistory: {
      ...history,
      recentLetterIds: [...history.recentLetterIds.slice(-39), chosen.id],
      recentBlindWriteIds: isBlindWrite
        ? [...history.recentBlindWriteIds.slice(-29), chosen.id]
        : history.recentBlindWriteIds,
    },
  };
}
