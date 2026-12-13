import { useCallback, useEffect, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import type {
  AppTab,
  PracticeFilter,
  UserProgressData,
  WritingVariantId,
} from './types/hangul';
import {
  createDefaultProgress,
  loadProgress,
  saveProgress,
  updateStreakOnStudy,
} from './utils/storage';
import { createInitialCard, reviewCard } from './utils/srs';
import { AppShell } from './components/layout/AppShell';
import { LearnView } from './components/learn/LearnView';
import { WriteView } from './components/write/WriteView';
import { SyllableLabView } from './components/syllables/SyllableLabView';
import { PracticeView } from './components/practice/PracticeView';
import { ProgressView } from './components/progress/ProgressView';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('learn');
  const [progress, setProgress] = useState<UserProgressData>(() => loadProgress());
  const [writeTarget, setWriteTarget] = useState<{
    letterId: string;
    variantId: WritingVariantId;
  } | null>(null);
  const [practiceFilter, setPracticeFilter] = useState<PracticeFilter>('smart');
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [offlineReady, setOfflineReady] = useState<boolean>(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(
    null
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', progress.theme === 'dark');
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);

    try {
      registerSW({
        immediate: true,
        onOfflineReady() {
          setOfflineReady(true);
        },
      });
    } catch {
      // ignore in test/non-SW contexts
    }

    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(() => setOfflineReady(true))
        .catch(() => {});
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, []);

  const handleRecordAnswer = useCallback((letterId: string, correct: boolean) => {
    setProgress((prev) => {
      const base = updateStreakOnStudy(prev);
      const existing = base.cards[letterId] ?? createInitialCard(letterId);
      const updatedCard = reviewCard(existing, correct ? 4 : 1);
      return {
        ...base,
        cards: {
          ...base.cards,
          [letterId]: updatedCard,
        },
        totalReviews: base.totalReviews + 1,
        totalCorrect: base.totalCorrect + (correct ? 1 : 0),
      };
    });
  }, []);

  const handleRecordQuizAttempt = useCallback((correct: boolean) => {
    setProgress((prev) => {
      const base = updateStreakOnStudy(prev);
      return {
        ...base,
        totalReviews: base.totalReviews + 1,
        totalCorrect: base.totalCorrect + (correct ? 1 : 0),
      };
    });
  }, []);

  const handleToggleLessonComplete = useCallback((lessonNumber: number) => {
    setProgress((prev) => {
      const current = new Set(prev.completedLessons ?? []);
      if (current.has(lessonNumber)) {
        current.delete(lessonNumber);
      } else {
        current.add(lessonNumber);
      }
      return {
        ...prev,
        completedLessons: Array.from(current).sort((a, b) => a - b),
      };
    });
  }, []);

  const handleOpenWrite = useCallback(
    (letterId: string, variantId: WritingVariantId) => {
      setWriteTarget({ letterId, variantId });
      setActiveTab('write');
    },
    []
  );

  const handlePromptInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      streak={progress.streak}
      isOnline={isOnline}
      offlineReady={offlineReady}
      theme={progress.theme}
      onToggleTheme={() =>
        setProgress((p) => ({
          ...p,
          theme: p.theme === 'light' ? 'dark' : 'light',
        }))
      }
      canInstall={Boolean(installPrompt)}
      onPromptInstall={handlePromptInstall}
    >
      {activeTab === 'learn' && (
        <LearnView
          cards={progress.cards}
          completedLessons={progress.completedLessons ?? []}
          onToggleLessonComplete={handleToggleLessonComplete}
          onStartPractice={(filter) => {
            setPracticeFilter(filter);
            setActiveTab('practice');
          }}
          onOpenWrite={handleOpenWrite}
        />
      )}
      {activeTab === 'write' && (
        <WriteView
          initialLetterId={writeTarget?.letterId}
          initialVariantId={writeTarget?.variantId}
          onRecordPractice={handleRecordAnswer}
        />
      )}
      {activeTab === 'syllables' && <SyllableLabView />}
      {activeTab === 'practice' && (
        <PracticeView
          cards={progress.cards}
          initialFilter={practiceFilter}
          onRecordAnswer={handleRecordAnswer}
          onRecordQuizAttempt={handleRecordQuizAttempt}
        />
      )}
      {activeTab === 'progress' && (
        <ProgressView
          progress={progress}
          isOnline={isOnline}
          offlineReady={offlineReady}
          canInstall={Boolean(installPrompt)}
          onPromptInstall={handlePromptInstall}
          onImportProgress={(next) => setProgress(next)}
          onResetProgress={() => setProgress(createDefaultProgress())}
          onToggleLessonComplete={handleToggleLessonComplete}
          onStartPractice={(filter) => {
            setPracticeFilter(filter);
            setActiveTab('practice');
          }}
        />
      )}
    </AppShell>
  );
}

export default App;
