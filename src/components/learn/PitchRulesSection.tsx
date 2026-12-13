import React, { useState } from 'react';
import { Volume2, Turtle, Eye, EyeOff, Dumbbell, Sparkles } from 'lucide-react';
import { PITCH_ACCENT_RULES } from '../../data/starterCourse';
import type { PracticeFilter } from '../../types/hangul';
import { playKoreanText } from '../../utils/audioEngine';

interface PitchRulesSectionProps {
  onStartPractice?: (filter: PracticeFilter) => void;
}

export const PitchRulesSection: React.FC<PitchRulesSectionProps> = ({
  onStartPractice,
}) => {
  const [hidePhoneticHints, setHidePhoneticHints] = useState(false);

  return (
    <div className="space-y-5">
      {/* Header + 2x2 Matrix Cheat Sheet */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#1E3A5F] dark:text-sky-300">
              4 Quy Tắc Trọng Âm Chuẩn Seoul (Bài 3 & Bài 5)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Lên xuống giọng tự nhiên theo phụ âm đầu của âm tiết thứ 1 và loại Batchim đi kèm.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHidePhoneticHints((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                hidePhoneticHints
                  ? 'bg-[#D9483B] text-white border-[#D9483B]'
                  : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {hidePhoneticHints ? (
                <>
                  <Eye className="w-3.5 h-3.5" /> Hiện lại phiên âm bồi
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5" /> Che phiên âm bồi (Tự đọc Hangul)
                </>
              )}
            </button>

            {onStartPractice && (
              <button
                type="button"
                onClick={() => onStartPractice('pitch_accent')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162c49] dark:bg-sky-600 cursor-pointer"
              >
                <Dumbbell className="w-3.5 h-3.5" /> Luyện trắc nghiệm Trọng âm
              </button>
            )}
          </div>
        </div>

        {/* 2x2 Summary Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse min-w-[480px]">
            <thead>
              <tr className="bg-stone-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300">
                <th className="p-2.5 text-left border border-stone-200 dark:border-slate-700">
                  Nhóm phụ âm đầu âm tiết 1
                </th>
                <th className="p-2.5 text-left border border-stone-200 dark:border-slate-700">
                  Không có Batchim tắc (Bài 3)
                </th>
                <th className="p-2.5 text-left border border-stone-200 dark:border-slate-700">
                  Có Batchim tắc -k, -t, -p (Bài 5)
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2.5 border border-stone-200 dark:border-slate-700 font-semibold">
                  8 Phụ âm thường:{' '}
                  <span className="font-kr-sans text-sm text-[#1E3A5F] dark:text-sky-300">
                    ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ ㅈ
                  </span>
                </td>
                <td className="p-2.5 border border-stone-200 dark:border-slate-700 bg-sky-50/50 dark:bg-sky-950/20">
                  <strong className="text-[#1E3A5F] dark:text-sky-300">Huyền – Ngang</strong> (\ —)
                  <div className="text-[11px] text-slate-500 mt-0.5">가게 (Cà kê), 나비 (Nà bi)</div>
                </td>
                <td className="p-2.5 border border-stone-200 dark:border-slate-700 bg-amber-50/50 dark:bg-amber-950/20">
                  <strong className="text-amber-800 dark:text-amber-300">Nặng – Ngang</strong> (. —)
                  <div className="text-[11px] text-slate-500 mt-0.5">덥다 (Tọp tà), 목수 (Mộc su)</div>
                </td>
              </tr>
              <tr>
                <td className="p-2.5 border border-stone-200 dark:border-slate-700 font-semibold">
                  11 Âm bật hơi / căng / ㅅ·ㅎ:{' '}
                  <span className="font-kr-sans text-sm text-[#D9483B] dark:text-rose-400">
                    ㅅ ㅊ ㅋ ㅌ ㅍ ㅎ ㅆ ㅉ ㄲ ㅃ ㄸ
                  </span>
                </td>
                <td className="p-2.5 border border-stone-200 dark:border-slate-700 bg-rose-50/40 dark:bg-rose-950/20">
                  <strong className="text-[#D9483B] dark:text-rose-300">Ngang – Ngang</strong> (— —)
                  <div className="text-[11px] text-slate-500 mt-0.5">커피 (Kho phi), 소리 (Sô ri)</div>
                </td>
                <td className="p-2.5 border border-stone-200 dark:border-slate-700 bg-emerald-50/50 dark:bg-emerald-950/20">
                  <strong className="text-emerald-800 dark:text-emerald-300">Sắc – Ngang</strong> (/ —)
                  <div className="text-[11px] text-slate-500 mt-0.5">꽃집 (Cót jip), 찾다 (Chát tà)</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 4 Detailed Rule Cards */}
      <div className="space-y-4">
        {PITCH_ACCENT_RULES.map((rule) => (
          <div
            key={rule.id}
            className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bold text-base text-[#1E3A5F] dark:text-sky-300">
                  {rule.title}
                </h4>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
                  {rule.badge}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {rule.batchimCondition}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-500 mr-1">Phụ âm đầu:</span>
              {rule.consonants.map((c) => (
                <span
                  key={c}
                  className="px-2 py-0.5 rounded-lg bg-stone-100 dark:bg-slate-800 font-kr-sans text-sm font-bold text-[#1E3A5F] dark:text-sky-300"
                >
                  {c}
                </span>
              ))}
            </div>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {rule.summary}
            </p>

            <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <span>{rule.tip}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {rule.examples.map((ex) => (
                <div
                  key={ex.word}
                  className="rounded-xl bg-[#FAF7F2] dark:bg-slate-800/60 border border-stone-200/70 dark:border-slate-700 p-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-kr-sans text-lg font-bold text-slate-900 dark:text-white">
                        {ex.word}
                      </span>
                      <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                        {ex.contour}
                      </span>
                      {!hidePhoneticHints && (
                        <span className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                          "{ex.slideReading}"
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400 mt-0.5">
                      {ex.meaningVi}
                    </div>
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
                      className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-[#1E3A5F] dark:text-sky-300 hover:bg-[#1E3A5F] hover:text-white transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void playKoreanText(ex.word, 0.7)}
                      title="Nghe chậm 0.7x"
                      className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-slate-800 cursor-pointer"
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
};
