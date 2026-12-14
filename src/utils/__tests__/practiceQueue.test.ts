import { describe, it, expect } from 'vitest';
import { HANGUL_LETTERS } from '../../data/hangulLetters';
import { filterLettersForPractice, createInitialCard, reviewCard } from '../srs';
import {
  createPracticeHistory,
  pickNextPracticeLetter,
  pickNonRepeatingFromPool,
} from '../practiceQueue';
import type { SrsCardState } from '../../types/hangul';

describe('practiceQueue anti-repeat selection', () => {
  it('picks 12 consecutive distinct letters on smart pool without getting stuck in first 6', () => {
    let history = createPracticeHistory();
    const cards: Record<string, SrsCardState> = {};
    const pickedIds: string[] = [];

    for (let i = 0; i < 12; i++) {
      const { letter, nextHistory } = pickNextPracticeLetter(
        HANGUL_LETTERS,
        cards,
        history
      );
      pickedIds.push(letter.id);
      history = nextHistory;
    }

    expect(new Set(pickedIds).size).toBe(12);
    const firstSixIds = new Set(HANGUL_LETTERS.slice(0, 6).map((l) => l.id));
    expect(pickedIds.some((id) => !firstSixIds.has(id))).toBe(true);
  });

  it('picks 10 consecutive distinct letters in handwriting mode even when some are marked wrong', () => {
    const handPool = filterLettersForPractice(HANGUL_LETTERS, 'handwriting');
    expect(handPool.length).toBeGreaterThanOrEqual(10);

    const now = Date.now();
    const cards: Record<string, SrsCardState> = {
      hieut: reviewCard(createInitialCard('hieut', now), 1, now),
      jieut: reviewCard(createInitialCard('jieut', now), 1, now),
    };

    let history = createPracticeHistory();
    const pickedIds: string[] = [];

    for (let i = 0; i < 10; i++) {
      const { letter, nextHistory } = pickNextPracticeLetter(
        handPool,
        cards,
        history,
        { isBlindWrite: true, now: now + 60_000 }
      );
      pickedIds.push(letter.id);
      history = nextHistory;
    }

    expect(new Set(pickedIds).size).toBe(10);
  });

  it('visits all items in a pool before repeating and never repeats across cycle boundary', () => {
    const items = ['A', 'B', 'C', 'D', 'E', 'F'];
    let history = createPracticeHistory();
    const firstCycle: string[] = [];

    for (let i = 0; i < items.length; i++) {
      const res = pickNonRepeatingFromPool('test_pool', items, (x) => x, history);
      firstCycle.push(res.item);
      history = res.nextHistory;
    }

    expect(new Set(firstCycle).size).toBe(items.length);

    // 7th pick starts a new cycle and must NOT equal the 6th pick
    const nextRes = pickNonRepeatingFromPool('test_pool', items, (x) => x, history);
    expect(nextRes.item).not.toBe(firstCycle[firstCycle.length - 1]);
  });
});
