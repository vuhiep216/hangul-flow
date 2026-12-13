import React, { useRef, useState } from 'react';
import {
  Flame,
  CheckCircle2,
  Target,
  WifiOff,
  Download,
  Upload,
  RotateCcw,
  Smartphone,
  Monitor,
  Dumbbell,
} from 'lucide-react';
import { HANGUL_LETTERS } from '../../data/hangulLetters';
import { COURSE_LESSONS } from '../../data/starterCourse';
import type { MasteryLevel, PracticeFilter, UserProgressData } from '../../types/hangul';
import { getMasteryLevel } from '../../utils/srs';
import { exportProgressJson, importProgressJson } from '../../utils/storage';

interface ProgressViewProps {
  progress: UserProgressData;
  isOnline: boolean;
  offlineReady: boolean;
  canInstall: boolean;
  onPromptInstall: () => void;
  onImportProgress: (next: UserProgressData) => void;
  onResetProgress: () => void;
  onToggleLessonComplete?: (lessonNumber: number) => void;
  onStartPractice: (filter: PracticeFilter) => void;
}

const LEVEL_STYLES: Record<MasteryLevel, string> = {
  new: 'bg-stone-100 text-stone-600 border-stone-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
  learning:
    'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  familiar:
    'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  mastered:
    'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
};

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  isOnline,
  offlineReady,
  canInstall,
  onPromptInstall,
  onImportProgress,
  onResetProgress,
  onToggleLessonComplete,
  onStartPractice,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const completedLessonsSet = new Set(progress.completedLessons ?? []);

  const counts = HANGUL_LETTERS.reduce(
    (acc, l) => {
      const lvl = getMasteryLevel(progress.cards[l.id]);
      acc[lvl] += 1;
      return acc;
    },
    { new: 0, learning: 0, familiar: 0, mastered: 0 } as Record<MasteryLevel, number>
  );

  const accuracy =
    progress.totalReviews > 0
      ? Math.round((progress.totalCorrect / progress.totalReviews) * 100)
      : 0;

  const handleExport = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hangulflow-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Đã tải file sao lưu tiến độ JSON!');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = importProgressJson(text);
      onImportProgress(imported);
      setStatusMessage('Khôi phục tiến độ thành công!');
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : 'Không đọc được file sao lưu.'
      );
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-5">
      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Flame className="w-4 h-4 text-amber-500" /> Chuỗi ngày học
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {progress.streak} ngày
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Đã thành thạo
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {counts.mastered} / {HANGUL_LETTERS.length}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Target className="w-4 h-4 text-sky-500" /> Độ chính xác
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {accuracy}%
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Dumbbell className="w-4 h-4 text-[#D9483B]" /> Tổng lượt luyện
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {progress.totalReviews}
          </div>
        </div>
      </div>

      {/* 40-letter Mastery Heatmap */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-base text-[#1E3A5F] dark:text-sky-300">
              Bản Đồ Thành Thạo 40 Chữ Cái Hangul
            </h3>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-slate-600" /> Chưa học ({counts.new})
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Đang học ({counts.learning})
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Khá quen ({counts.familiar})
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Thành thạo ({counts.mastered})
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStartPractice('smart')}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#172e4c] dark:bg-sky-600 cursor-pointer"
          >
            <Dumbbell className="w-3.5 h-3.5" /> Luyện ngay chữ còn yếu
          </button>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
          {HANGUL_LETTERS.map((l) => {
            const lvl = getMasteryLevel(progress.cards[l.id]);
            const card = progress.cards[l.id];
            return (
              <div
                key={l.id}
                title={`${l.char} [${l.romanization}] — Đúng: ${card?.correctCount ?? 0}, Sai: ${card?.wrongCount ?? 0}`}
                className={`rounded-xl p-2 border text-center ${LEVEL_STYLES[lvl]}`}
              >
                <div className="font-kr-sans text-xl font-bold leading-none">
                  {l.char}
                </div>
                <div className="text-[10px] font-semibold mt-1 opacity-80">
                  {l.romanization}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 8-Lesson Starter Course Progress */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-base text-[#1E3A5F] dark:text-sky-300">
              Tiến Độ Khóa Nhập Môn (8 Bài Giảng)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {completedLessonsSet.size} / {COURSE_LESSONS.length} bài đã đánh dấu hoàn thành (chạm vào bài để cập nhật)
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onStartPractice('pitch_accent')}
              className="px-2.5 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 text-xs font-semibold hover:bg-[#1E3A5F] hover:text-white cursor-pointer"
            >
              Luyện Trọng âm
            </button>
            <button
              type="button"
              onClick={() => onStartPractice('pronunciation_rules')}
              className="px-2.5 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 text-xs font-semibold hover:bg-[#1E3A5F] hover:text-white cursor-pointer"
            >
              Luyện 9 Quy tắc biến âm
            </button>
            <button
              type="button"
              onClick={() => onStartPractice('greetings_classroom')}
              className="px-2.5 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 text-xs font-semibold hover:bg-[#1E3A5F] hover:text-white cursor-pointer"
            >
              Luyện Chào hỏi & Lớp học
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {COURSE_LESSONS.map((lesson) => {
            const done = completedLessonsSet.has(lesson.lessonNumber);
            return (
              <button
                key={lesson.lessonNumber}
                type="button"
                onClick={() => onToggleLessonComplete?.(lesson.lessonNumber)}
                className={`rounded-xl p-2.5 border text-left transition-colors cursor-pointer ${
                  done
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200'
                    : 'bg-stone-50 border-stone-200 text-slate-700 dark:bg-slate-800/70 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span>Bài {lesson.lessonNumber}</span>
                  <span>{done ? '✓ Xong' : 'Chưa xong'}</span>
                </div>
                <div className="font-kr-sans text-xs font-semibold truncate mt-0.5">
                  {lesson.titleKr}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Offline & Cross-Device Install Center */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-[#1E3A5F] dark:text-sky-300 flex items-center gap-2">
              <WifiOff className="w-4 h-4 shrink-0" /> Trạng Thái Offline & Cài App
            </h3>
            <span
              className={`shrink-0 whitespace-nowrap text-xs font-semibold px-2.5 py-1 rounded-full ${
                offlineReady
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-stone-100 text-stone-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {offlineReady
                ? 'Đã lưu Offline 100% ✓'
                : isOnline
                  ? 'Đang tải bộ nhớ đệm...'
                  : 'Đang dùng Offline'}
            </span>
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-300 space-y-2 leading-relaxed">
            <div className="flex items-start gap-2">
              <Smartphone className="w-4 h-4 text-[#D9483B] shrink-0 mt-0.5" />
              <div>
                <strong>Trên iPhone / iPad (Safari):</strong> Mở app qua link HTTPS → bấm nút{' '}
                <strong>Chia sẻ (Share)</strong> → chọn{' '}
                <strong>"Thêm vào Màn hình chính" (Add to Home Screen)</strong> để dùng toàn màn hình và nghe phát âm không cần mạng.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Monitor className="w-4 h-4 text-[#1E3A5F] dark:text-sky-400 shrink-0 mt-0.5" />
              <div>
                <strong>Trên Windows / Mac / Android (Chrome/Edge):</strong> Bấm biểu tượng{' '}
                <strong>Cài đặt ứng dụng</strong> trên thanh địa chỉ hoặc bấm nút bên dưới.
              </div>
            </div>
          </div>

          {canInstall && (
            <button
              type="button"
              onClick={onPromptInstall}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#D9483B] text-white text-xs font-semibold hover:bg-[#c53d31] cursor-pointer"
            >
              <Download className="w-4 h-4" /> Cài HangulFlow về thiết bị này
            </button>
          )}
        </div>

        {/* Backup / Sync JSON */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 space-y-3">
          <h3 className="font-bold text-base text-[#1E3A5F] dark:text-sky-300">
            Sao Lưu & Chuyển Tiến Độ Giữa Các Máy
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Dữ liệu học được lưu an toàn ngay trên trình duyệt của thiết bị (không cần đăng nhập).
            Bạn có thể xuất file JSON để chuyển tiến độ từ máy tính sang điện thoại hoặc ngược lại.
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-slate-800 text-xs font-semibold hover:bg-[#1E3A5F] hover:text-white transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Xuất sao lưu (.json)
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-semibold hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" /> Nhập file sao lưu
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <div className="pt-2 border-t border-stone-200/70 dark:border-slate-800">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Đặt lại toàn bộ tiến độ
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-rose-600 font-semibold">Bạn chắc chắn muốn xóa?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    setStatusMessage('Đã đặt lại toàn bộ tiến độ về ban đầu.');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold cursor-pointer"
                >
                  Xác nhận xóa
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded-lg border border-stone-200 dark:border-slate-700 cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>

          {statusMessage && (
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {statusMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
