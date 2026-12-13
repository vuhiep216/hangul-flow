import React, { useMemo, useState } from 'react';
import { Volume2, Turtle, Search, AlertCircle, Dumbbell, Sparkles } from 'lucide-react';
import { PRONUNCIATION_RULES } from '../../data/starterCourse';
import type { PracticeFilter } from '../../types/hangul';
import { playKoreanText } from '../../utils/audioEngine';

interface PronunciationRulesSectionProps {
  onStartPractice?: (filter: PracticeFilter) => void;
}

const PRIORITY_BADGE = {
  core: {
    label: 'Cốt lõi (Gặp hằng ngày)',
    cls: 'bg-rose-100 text-[#D9483B] dark:bg-rose-950/60 dark:text-rose-300',
  },
  important: {
    label: 'Quan trọng',
    cls: 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300',
  },
  advanced: {
    label: 'Mở rộng (Từ ghép)',
    cls: 'bg-stone-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  },
} as const;

export const PronunciationRulesSection: React.FC<PronunciationRulesSectionProps> = ({
  onStartPractice,
}) => {
  const [selectedRuleNum, setSelectedRuleNum] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');

  const filteredRules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRONUNCIATION_RULES.filter((r) =>
      selectedRuleNum === 'all' ? true : r.number === selectedRuleNum
    )
      .map((rule) => {
        if (!q) return rule;
        const matchingSubRules = rule.subRules
          .map((sub) => ({
            ...sub,
            examples: sub.examples.filter(
              (ex) =>
                ex.word.toLowerCase().includes(q) ||
                ex.phonetic.toLowerCase().includes(q) ||
                ex.meaningVi.toLowerCase().includes(q)
            ),
          }))
          .filter(
            (sub) =>
              sub.examples.length > 0 ||
              sub.formula.toLowerCase().includes(q)
          );
        const matchesMeta =
          rule.titleVi.toLowerCase().includes(q) ||
          rule.titleKr.toLowerCase().includes(q) ||
          rule.summary.toLowerCase().includes(q);
        if (matchesMeta && matchingSubRules.length === 0) return rule;
        return { ...rule, subRules: matchingSubRules };
      })
      .filter((r) => r.subRules.length > 0);
  }, [selectedRuleNum, query]);

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#1E3A5F] dark:text-sky-300">
              기본 발음 규칙 — 9 Quy Tắc Phát Âm & Biến Âm Cơ Bản (Bài 6)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              21 công thức chi tiết cùng 88 ví dụ thực tế và những lỗi đọc sai kinh điển cần tránh.
            </p>
          </div>
          {onStartPractice && (
            <button
              type="button"
              onClick={() => onStartPractice('pronunciation_rules')}
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D9483B] text-white text-xs font-semibold hover:bg-[#c53d31] cursor-pointer"
            >
              <Dumbbell className="w-3.5 h-3.5" /> Luyện 9 Quy tắc biến âm
            </button>
          )}
        </div>

        {/* Search + Rule Filter Pills */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm từ mẫu hoặc quy tắc (vd: 축하, 같이, Nối âm, cảm ơn...)"
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-xs focus:outline-none focus:border-[#1E3A5F]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedRuleNum('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
              selectedRuleNum === 'all'
                ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] dark:bg-sky-600 dark:border-sky-600'
                : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Tất cả (9)
          </button>
          {PRONUNCIATION_RULES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedRuleNum(r.number)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                selectedRuleNum === r.number
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] dark:bg-sky-600 dark:border-sky-600'
                  : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {r.number}. {r.titleVi}
            </button>
          ))}
        </div>
      </div>

      {/* Rules List */}
      <div className="space-y-4">
        {filteredRules.map((rule) => {
          const badge = PRIORITY_BADGE[rule.priority];
          return (
            <div
              key={rule.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="w-8 h-8 rounded-xl bg-[#1E3A5F] text-white font-bold text-sm flex items-center justify-center">
                    {rule.number}
                  </span>
                  <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                    {rule.titleVi}
                  </h4>
                  <span className="font-kr-sans text-sm font-semibold text-slate-500 dark:text-slate-400">
                    ({rule.titleKr})
                  </span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${badge.cls}`}>
                  {badge.label}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {rule.summary}
              </p>

              <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                <span>{rule.teacherTip}</span>
              </div>

              <div className="space-y-4">
                {rule.subRules.map((sub) => (
                  <div
                    key={sub.id}
                    className="rounded-xl bg-[#FAF7F2] dark:bg-slate-800/50 border border-stone-200/70 dark:border-slate-700 p-3.5 space-y-2.5"
                  >
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-[#1E3A5F] dark:text-sky-300 font-kr-sans">
                        {sub.formula}
                      </div>
                      {sub.explanation && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                          {sub.explanation}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {sub.examples.map((ex) => (
                        <div
                          key={`${sub.id}-${ex.word}`}
                          className="bg-white dark:bg-slate-900 rounded-xl p-2.5 border border-stone-200/70 dark:border-slate-700 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="flex items-baseline gap-1.5 flex-wrap">
                              <span className="font-kr-sans text-base font-bold text-slate-900 dark:text-white">
                                {ex.word}
                              </span>
                              <span className="text-xs font-bold text-[#D9483B] dark:text-rose-400 font-kr-sans">
                                → {ex.phonetic}
                              </span>
                            </div>
                            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                              {ex.meaningVi}
                            </div>
                            {ex.wrongReading && (
                              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-0.5">
                                <AlertCircle className="w-3 h-3 shrink-0" />
                                ❌ Không đọc {ex.wrongReading}
                              </div>
                            )}
                            {ex.note && (
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                {ex.note}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => void playKoreanText(ex.word, 1.0)}
                              aria-label={`Nghe ${ex.word}`}
                              className="p-1.5 rounded-lg bg-stone-100 dark:bg-slate-800 text-[#1E3A5F] dark:text-sky-300 hover:bg-[#1E3A5F] hover:text-white transition-colors cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void playKoreanText(ex.word, 0.7)}
                              title="Nghe chậm 0.7x"
                              className="p-1.5 rounded-lg bg-stone-100 dark:bg-slate-800 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-slate-700 cursor-pointer"
                            >
                              <Turtle className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
