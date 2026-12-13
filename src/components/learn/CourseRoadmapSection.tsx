import React from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  Dumbbell,
  Compass,
  PenLine,
} from 'lucide-react';
import {
  COURSE_LESSONS,
  HANGUL_COSMIC_ELEMENTS,
} from '../../data/starterCourse';
import type { LearnSectionId, PracticeFilter } from '../../types/hangul';

interface CourseRoadmapSectionProps {
  completedLessons: number[];
  onToggleLessonComplete?: (lessonNumber: number) => void;
  onSelectSection: (section: LearnSectionId) => void;
  onStartPractice?: (filter: PracticeFilter) => void;
}

export const CourseRoadmapSection: React.FC<CourseRoadmapSectionProps> = ({
  completedLessons,
  onToggleLessonComplete,
  onSelectSection,
  onStartPractice,
}) => {
  const completedSet = new Set(completedLessons);
  const doneCount = COURSE_LESSONS.filter((l) =>
    completedSet.has(l.lessonNumber)
  ).length;
  const pct = Math.round((doneCount / COURSE_LESSONS.length) * 100);

  return (
    <div className="space-y-5">
      {/* Lesson 1 Origin & Philosophy Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D9483B] uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 shrink-0" /> Bài 1 · Nguyên lý sáng tạo chữ Hangul (훈민정음)
            </div>
            <h3 className="text-lg font-bold text-[#1E3A5F] dark:text-sky-300 mt-0.5">
              Triết lý Thiên (ㆍ) · Địa (ㅡ) · Nhân (ㅣ) của Vua Sejong
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Mọi nguyên âm tiếng Hàn đều được ghép từ 3 nét hình học đơn giản và ghép vần như tiếng Việt.
            </p>
          </div>
          <div className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs font-semibold text-amber-900 dark:text-amber-200">
            <PenLine className="w-3.5 h-3.5" />
            Viết từ trên xuống dưới · trái sang phải
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {HANGUL_COSMIC_ELEMENTS.map((el) => (
            <div
              key={el.symbol}
              className="rounded-xl bg-[#FAF7F2] dark:bg-slate-800/70 border border-stone-200/70 dark:border-slate-700 p-3.5 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl bg-[#1E3A5F] text-white font-kr-sans text-2xl font-bold flex items-center justify-center">
                  {el.symbol}
                </span>
                <div className="text-right">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {el.vietnamese}
                  </div>
                  <div className="text-xs font-kr-sans text-slate-500 dark:text-slate-400">
                    {el.korean}
                  </div>
                </div>
              </div>
              <div className="text-[11px] font-semibold text-[#D9483B] dark:text-rose-400">
                {el.modernForm}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {el.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 8-Lesson Roadmap Header */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-[#1E3A5F] dark:text-sky-300">
              Lộ Trình Khóa Tiếng Hàn Nhập Môn (8 Bài Giảng)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Học tuần tự từ bảng chữ cái đến trọng âm Seoul, 9 quy tắc biến âm và giao tiếp lớp học.
            </p>
          </div>
          <div className="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shrink-0">
            Hoàn thành: {doneCount} / {COURSE_LESSONS.length} bài ({pct}%)
          </div>
        </div>

        <div className="w-full h-2 rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* 8 Lesson Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {COURSE_LESSONS.map((lesson) => {
          const isDone = completedSet.has(lesson.lessonNumber);
          return (
            <div
              key={lesson.lessonNumber}
              className={`rounded-2xl p-4 border transition-all flex flex-col justify-between space-y-3 ${
                isDone
                  ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/70'
                  : 'bg-white dark:bg-slate-900 border-stone-200/80 dark:border-slate-800'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#1E3A5F] text-white dark:bg-sky-600">
                        {lesson.titleKr}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                        <Clock className="w-3 h-3" /> {lesson.durationLabel}
                      </span>
                    </div>
                    <h4 className="font-bold text-base text-slate-900 dark:text-white mt-1.5">
                      {lesson.titleVi}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleLessonComplete?.(lesson.lessonNumber)}
                    aria-label={`Đánh dấu hoàn thành ${lesson.titleVi}`}
                    className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      isDone
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã học
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5" /> Đánh dấu
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lesson.summary}
                </p>

                <ul className="space-y-1">
                  {lesson.highlights.map((h, idx) => (
                    <li
                      key={idx}
                      className="text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-1.5"
                    >
                      <span className="text-[#D9483B] font-bold">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-200/60 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onSelectSection(lesson.targetSection)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162c49] dark:bg-sky-600 cursor-pointer"
                >
                  Mở học phần <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {lesson.practiceFilter && onStartPractice && (
                  <button
                    type="button"
                    onClick={() => onStartPractice(lesson.practiceFilter!)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-stone-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    <Dumbbell className="w-3.5 h-3.5 text-[#D9483B]" /> Luyện tập
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
