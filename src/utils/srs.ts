import type { HangulLetter, MasteryLevel, PracticeFilter, SrsCardState } from '../types/hangul';

const DAY_MS = 24 * 60 * 60 * 1000;

export function createInitialCard(letterId: string, now = Date.now()): SrsCardState {
  return {
    letterId,
    interval: 0,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewAt: now,
    correctCount: 0,
    wrongCount: 0,
  };
}

// Quality: 1 = Again (forgot), 3 = Hard, 4 = Good, 5 = Easy
export type ReviewQuality = 1 | 3 | 4 | 5;

export function reviewCard(
  card: SrsCardState,
  quality: ReviewQuality,
  now = Date.now()
): SrsCardState {
  let { interval, easeFactor, repetitions, correctCount, wrongCount } = card;

  if (quality < 3) {
    repetitions = 0;
    interval = 0; // Due immediately in this session / today
    wrongCount += 1;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    return {
      ...card,
      interval,
      easeFactor,
      repetitions,
      nextReviewAt: now + 30 * 1000, // 30 seconds later for immediate reinforcement
      correctCount,
      wrongCount,
      lastReviewedAt: now,
    };
  }

  correctCount += 1;
  if (repetitions === 0) {
    interval = quality === 5 ? 2 : 1;
  } else if (repetitions === 1) {
    interval = quality === 5 ? 5 : 3;
  } else {
    const mult = quality === 5 ? easeFactor * 1.25 : quality === 3 ? easeFactor * 0.8 : easeFactor;
    interval = Math.max(1, Math.round(interval * mult));
  }
  repetitions += 1;

  const qDiff = 5 - quality;
  easeFactor = Math.max(1.3, easeFactor + (0.1 - qDiff * (0.08 + qDiff * 0.02)));

  return {
    ...card,
    interval,
    easeFactor,
    repetitions,
    nextReviewAt: now + interval * DAY_MS,
    correctCount,
    wrongCount,
    lastReviewedAt: now,
  };
}

export function getMasteryLevel(card?: SrsCardState): MasteryLevel {
  if (!card || (card.correctCount === 0 && card.wrongCount === 0)) {
    return 'new';
  }
  if (card.repetitions >= 4 && card.interval >= 6) {
    return 'mastered';
  }
  if (card.repetitions >= 2 && card.correctCount > card.wrongCount) {
    return 'familiar';
  }
  return 'learning';
}

export function filterLettersForPractice(
  letters: HangulLetter[],
  filter: PracticeFilter
): HangulLetter[] {
  switch (filter) {
    case 'vowels':
      return letters.filter(
        (l) => l.category === 'basic_vowel' || l.category === 'compound_vowel'
      );
    case 'consonants':
      return letters.filter(
        (l) => l.category === 'basic_consonant' || l.category === 'double_consonant'
      );
    case 'confusables':
      return letters.filter((l) =>
        ['eo', 'a', 'o', 'u', 'ae', 'e', 'giyeok', 'kieuk', 'ssanggiyeok', 'digeut', 'tieut', 'ssangdigeut', 'bieup', 'pieup', 'ssangbieup', 'jieut', 'chieut', 'ssangjieut', 'siot', 'ssangsiot', 'hieut', 'ieung', 'mieum'].includes(
          l.id
        )
      );
    case 'handwriting':
      return letters.filter((l) => l.variants.length >= 2);
    default:
      return letters;
  }
}

export function getPrioritizedLetters(
  letters: HangulLetter[],
  cards: Record<string, SrsCardState>,
  filter: PracticeFilter,
  now = Date.now()
): HangulLetter[] {
  const pool = filterLettersForPractice(letters, filter);
  return [...pool].sort((a, b) => {
    const ca = cards[a.id];
    const cb = cards[b.id];

    const scorePriority = (c?: SrsCardState) => {
      if (!c) return 500; // New items get medium-high priority
      const dueBonus = c.nextReviewAt <= now ? 1000 : 0;
      const errorPenalty = (c.wrongCount - c.correctCount * 0.4) * 120;
      const masteryPenalty = -c.repetitions * 40;
      return dueBonus + errorPenalty + masteryPenalty;
    };

    return scorePriority(cb) - scorePriority(ca);
  });
}
