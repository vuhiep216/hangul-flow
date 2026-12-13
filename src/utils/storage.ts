import type { SrsCardState, UserProgressData } from '../types/hangul';

const STORAGE_KEY = 'hangulflow_v1';

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultProgress(): UserProgressData {
  return {
    version: 1,
    cards: {},
    completedLessons: [],
    streak: 0,
    lastStudyDate: null,
    totalReviews: 0,
    totalCorrect: 0,
    theme: 'light',
  };
}

function sanitizeCompletedLessons(raw: unknown): number[] {
  if (!Array.isArray(raw)) return [];
  const valid = raw
    .map((n) => Number(n))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 8);
  return Array.from(new Set(valid)).sort((a, b) => a - b);
}

export function loadProgress(): UserProgressData {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgressData>;
    if (!parsed || typeof parsed !== 'object') return createDefaultProgress();
    return {
      version: 1,
      cards: parsed.cards && typeof parsed.cards === 'object' ? parsed.cards : {},
      completedLessons: sanitizeCompletedLessons(parsed.completedLessons),
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
      totalReviews: typeof parsed.totalReviews === 'number' ? parsed.totalReviews : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(data: UserProgressData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota errors gracefully
  }
}

export function updateStreakOnStudy(
  data: UserProgressData,
  now = new Date()
): UserProgressData {
  const today = getTodayKey(now);
  if (data.lastStudyDate === today) {
    return data;
  }
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = getTodayKey(yesterday);

  const nextStreak = data.lastStudyDate === yesterdayKey ? data.streak + 1 : 1;
  return {
    ...data,
    streak: nextStreak,
    lastStudyDate: today,
  };
}

export function exportProgressJson(data: UserProgressData): string {
  return JSON.stringify(data, null, 2);
}

export function importProgressJson(raw: string): UserProgressData {
  const parsed = JSON.parse(raw) as Partial<UserProgressData>;
  if (!parsed || parsed.version !== 1 || typeof parsed.cards !== 'object' || !parsed.cards) {
    throw new Error('File sao lưu không hợp lệ hoặc sai định dạng HangulFlow.');
  }
  const sanitizedCards: Record<string, SrsCardState> = {};
  for (const [key, val] of Object.entries(parsed.cards)) {
    if (val && typeof val === 'object' && typeof val.letterId === 'string') {
      sanitizedCards[key] = {
        letterId: val.letterId,
        interval: Number(val.interval) || 0,
        easeFactor: Number(val.easeFactor) || 2.5,
        repetitions: Number(val.repetitions) || 0,
        nextReviewAt: Number(val.nextReviewAt) || Date.now(),
        correctCount: Number(val.correctCount) || 0,
        wrongCount: Number(val.wrongCount) || 0,
        lastReviewedAt: val.lastReviewedAt ? Number(val.lastReviewedAt) : undefined,
      };
    }
  }
  return {
    version: 1,
    cards: sanitizedCards,
    completedLessons: sanitizeCompletedLessons(parsed.completedLessons),
    streak: Number(parsed.streak) || 0,
    lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
    totalReviews: Number(parsed.totalReviews) || 0,
    totalCorrect: Number(parsed.totalCorrect) || 0,
    theme: parsed.theme === 'dark' ? 'dark' : 'light',
  };
}
