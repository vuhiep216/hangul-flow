import { describe, it, expect } from 'vitest';
import {
  createInitialCard,
  reviewCard,
  getMasteryLevel,
  getPrioritizedLetters,
} from '../srs';
import { HANGUL_LETTERS } from '../../data/hangulLetters';

describe('SRS spaced repetition', () => {
  it('progresses mastery and interval on repeated good reviews', () => {
    const now = 1_700_000_000_000;
    let card = createInitialCard('hieut', now);
    expect(getMasteryLevel(card)).toBe('new');

    card = reviewCard(card, 4, now);
    expect(card.repetitions).toBe(1);
    expect(card.interval).toBe(1);
    expect(getMasteryLevel(card)).toBe('learning');

    card = reviewCard(card, 4, now + 86_400_000);
    expect(card.repetitions).toBe(2);
    expect(card.interval).toBe(3);
    expect(getMasteryLevel(card)).toBe('familiar');

    card = reviewCard(card, 4, now + 4 * 86_400_000);
    card = reviewCard(card, 5, now + 12 * 86_400_000);
    expect(card.repetitions).toBe(4);
    expect(card.interval).toBeGreaterThanOrEqual(6);
    expect(getMasteryLevel(card)).toBe('mastered');
  });

  it('resets repetitions and brings card due quickly on wrong answer', () => {
    const now = 1_700_000_000_000;
    let card = createInitialCard('jieut', now);
    card = reviewCard(card, 4, now);
    card = reviewCard(card, 4, now);
    expect(card.repetitions).toBe(2);

    card = reviewCard(card, 1, now);
    expect(card.repetitions).toBe(0);
    expect(card.interval).toBe(0);
    expect(card.wrongCount).toBe(1);
    expect(card.nextReviewAt).toBeLessThanOrEqual(now + 60_000);
  });

  it('prioritizes due and high-error cards above mastered ones', () => {
    const now = 1_700_000_000_000;
    const weak = {
      ...createInitialCard('hieut', now),
      wrongCount: 4,
      nextReviewAt: now - 1000,
    };
    const strong = {
      ...createInitialCard('a', now),
      repetitions: 5,
      correctCount: 5,
      interval: 15,
      nextReviewAt: now + 10 * 86_400_000,
    };
    const sorted = getPrioritizedLetters(
      HANGUL_LETTERS,
      { hieut: weak, a: strong },
      'smart',
      now
    );
    expect(sorted[0].id).toBe('hieut');
    expect(sorted[sorted.length - 1].id).toBe('a');
  });
});
