import React, { useMemo, useState } from 'react';
import { Volume2, Turtle, MessageCircle, GraduationCap, Dumbbell, Sparkles } from 'lucide-react';
import {
  CLASSROOM_EXPRESSIONS,
  COURSE_CLOSING_MESSAGE,
  GREETING_DIALOGUES,
  SAMPLE_KOREAN_NAMES,
  SELF_INTRO_SENTENCES,
} from '../../data/starterCourse';
import type { PracticeFilter } from '../../types/hangul';
import { playKoreanText } from '../../utils/audioEngine';
import { decomposeHangul } from '../../utils/hangul';

interface ConversationsSectionProps {
  onStartPractice?: (filter: PracticeFilter) => void;
}

export const ConversationsSection: React.FC<ConversationsSectionProps> = ({
  onStartPractice,
}) => {
  const [nameInput, setNameInput] = useState('투이');

  const nameAnalysis = useMemo(() => {
    const trimmed = nameInput.trim() || '투이';
    const lastChar = trimmed[trimmed.length - 1] ?? '';
    const dec = decomposeHangul(lastChar);
    const hasBatchim = Boolean(dec && dec.final !== '');
    const ending = hasBatchim ? '이에요' : '예요';
    const sentence = `저는 ${trimmed}${ending}.`;
    return {
      trimmed,
      lastChar,
      dec,
      hasBatchim,
      ending,
      sentence,
    };
  }, [nameInput]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#1E3A5F] dark:text-sky-300">
            Chào Hỏi (인사말 — Bài 7) & Giao Tiếp Lớp Học (교실용어 — Bài 8)
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Thực hành 4 câu tự giới thiệu bản thân, hội thoại lịch sự – trang trọng và 18 câu dùng trong lớp học.
          </p>
        </div>
        {onStartPractice && (
          <button
            type="button"
            onClick={() => onStartPractice('greetings_classroom')}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D9483B] text-white text-xs font-semibold hover:bg-[#c53d31] cursor-pointer"
          >
            <Dumbbell className="w-3.5 h-3.5" /> Luyện Giao tiếp & Lớp học
          </button>
        )}
      </div>

      {/* Lesson 7 Part A: 4 Self-Intro Sentences + Interactive -예요/-이에요 Builder */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-[#1E3A5F] dark:text-sky-400" />
          <h4 className="font-bold text-base text-slate-900 dark:text-white">
            Bài 7 · Phần 1: 4 Câu Tự Giới Thiệu Bản Thân
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SELF_INTRO_SENTENCES.map((s, idx) => (
            <div
              key={s.id}
              className="rounded-xl bg-[#FAF7F2] dark:bg-slate-800/60 border border-stone-200/70 dark:border-slate-700 p-3.5 flex items-start justify-between gap-2"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#1E3A5F] text-white">
                    #{idx + 1}
                  </span>
                  <span className="font-kr-sans text-lg font-bold text-slate-900 dark:text-white">
                    {s.korean}
                  </span>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  Đọc: <strong className="font-kr-sans">{s.phonetic}</strong> · Ngữ điệu:{' '}
                  <span className="text-amber-800 dark:text-amber-300 font-semibold">
                    {s.pitchGuide} ({s.viApprox})
                  </span>
                </div>
                <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  {s.meaningVi}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {s.usageNote}
                </p>
              </div>
              <div className="flex flex-col gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => void playKoreanText(s.korean, 1.0)}
                  aria-label={`Nghe ${s.korean}`}
                  className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-[#1E3A5F] dark:text-sky-300 hover:bg-[#1E3A5F] hover:text-white cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void playKoreanText(s.korean, 0.7)}
                  title="Nghe chậm 0.7x"
                  className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-emerald-600 cursor-pointer"
                >
                  <Turtle className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Name & Copula Tester */}
        <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/70 p-4 space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E3A5F] dark:text-sky-300">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Thực hành ghép tên của bạn: -예요 (không Batchim) vs -이에요 (có Batchim)
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_KOREAN_NAMES.map((item) => (
              <button
                key={item.nameKr}
                type="button"
                onClick={() => setNameInput(item.nameKr)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                  nameInput === item.nameKr
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] dark:bg-sky-600'
                    : 'bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="font-kr-sans">{item.nameKr}</span> · {item.labelVi}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Nhập tên bằng Hangul (vd: 란, 화, 투이)"
              aria-label="Nhập tên bằng Hangul"
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-sm font-kr-sans font-bold w-full sm:w-56"
            />

            <div className="flex-1 flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-slate-900 rounded-xl px-3.5 py-2.5 border border-stone-200 dark:border-slate-700">
              <div>
                <div className="font-kr-sans text-lg font-bold text-[#1E3A5F] dark:text-sky-300">
                  {nameAnalysis.sentence}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {nameAnalysis.dec ? (
                    nameAnalysis.hasBatchim ? (
                      <span>
                        Chữ cuối <strong className="font-kr-sans">{nameAnalysis.lastChar}</strong> có
                        Batchim <strong className="font-kr-sans">{nameAnalysis.dec.final}</strong> →
                        dùng <strong>-이에요</strong> (nhớ nối âm!)
                      </span>
                    ) : (
                      <span>
                        Chữ cuối <strong className="font-kr-sans">{nameAnalysis.lastChar}</strong> không
                        có Batchim → dùng <strong>-예요</strong>
                      </span>
                    )
                  ) : (
                    <span>Hãy nhập tên tiếng Hàn (Hangul) để tự động chọn -예요 hoặc -이에요.</span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => void playKoreanText(nameAnalysis.sentence, 1.0)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162c49] dark:bg-sky-600 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe câu này
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lesson 7 Part B: 4 Situational Greeting Dialogues */}
      <div className="space-y-3">
        <h4 className="font-bold text-base text-[#1E3A5F] dark:text-sky-300">
          Bài 7 · Phần 2: 4 Tình Huống Chào Hỏi – Tạm Biệt – Cảm Ơn – Xin Lỗi
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {GREETING_DIALOGUES.map((dlg) => (
            <div
              key={dlg.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-800 space-y-3"
            >
              <div className="font-bold text-sm text-[#1E3A5F] dark:text-sky-300">
                {dlg.situation}
              </div>

              <div className="space-y-2">
                <div className="rounded-xl bg-[#FAF7F2] dark:bg-slate-800/70 p-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {dlg.speakerA.role}
                    </div>
                    <div className="font-kr-sans text-base font-bold text-slate-900 dark:text-white">
                      {dlg.speakerA.korean}{' '}
                      <span className="text-xs font-normal text-slate-500">{dlg.speakerA.phonetic}</span>
                    </div>
                    <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                      {dlg.speakerA.meaningVi}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void playKoreanText(dlg.speakerA.korean, 1.0)}
                    aria-label={`Nghe ${dlg.speakerA.korean}`}
                    className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-[#1E3A5F] dark:text-sky-300 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="rounded-xl bg-sky-50/60 dark:bg-sky-950/30 p-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {dlg.speakerB.role}
                    </div>
                    <div className="font-kr-sans text-base font-bold text-slate-900 dark:text-white">
                      {dlg.speakerB.korean}{' '}
                      <span className="text-xs font-normal text-slate-500">{dlg.speakerB.phonetic}</span>
                    </div>
                    <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                      {dlg.speakerB.meaningVi}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void playKoreanText(dlg.speakerB.korean, 1.0)}
                    aria-label={`Nghe ${dlg.speakerB.korean}`}
                    className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-[#1E3A5F] dark:text-sky-300 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {dlg.formalAlternative && (
                  <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50 p-2.5 flex items-center justify-between gap-2">
                    <div className="text-xs">
                      <span className="font-bold text-amber-900 dark:text-amber-300">
                        Dạng trang trọng:
                      </span>{' '}
                      <span className="font-kr-sans font-bold">{dlg.formalAlternative.korean}</span>{' '}
                      <span className="font-kr-sans text-[#D9483B]">{dlg.formalAlternative.phonetic}</span>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                        {dlg.formalAlternative.meaningVi}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void playKoreanText(dlg.formalAlternative!.korean, 1.0)}
                      aria-label={`Nghe ${dlg.formalAlternative.korean}`}
                      className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-[#1E3A5F] dark:text-sky-300 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                💡 {dlg.culturalTip}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Lesson 8: 18 Classroom Expressions */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#D9483B]" />
          <h4 className="font-bold text-base text-[#1E3A5F] dark:text-sky-300">
            Bài 8 · 교실용어: 18 Câu Giao Tiếp Trong Lớp Học
          </h4>
        </div>

        {CLASSROOM_EXPRESSIONS.map((group) => (
          <div
            key={group.groupTitle}
            className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 space-y-3"
          >
            <div>
              <h5 className="font-bold text-sm text-slate-900 dark:text-white">
                {group.groupTitle}
              </h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {group.groupNote}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {group.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#FAF7F2] dark:bg-slate-800/60 border border-stone-200/70 dark:border-slate-700 p-3 flex items-start justify-between gap-2"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="font-kr-sans text-lg font-bold text-slate-900 dark:text-white">
                        {item.korean}
                      </span>
                      <span className="font-kr-sans text-xs font-semibold text-[#D9483B] dark:text-rose-400">
                        {item.phonetic}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      {item.meaningVi}
                    </div>
                    <div className="text-[11px] text-amber-800 dark:text-amber-300">
                      Ngữ điệu: {item.pitchGuide} ({item.viApprox})
                    </div>
                    {item.antonymOf && (
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Trái nghĩa: <span className="font-kr-sans font-semibold">{item.antonymOf}</span>
                      </div>
                    )}
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {item.usageNote}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => void playKoreanText(item.korean, 1.0)}
                      aria-label={`Nghe ${item.korean}`}
                      className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-[#1E3A5F] dark:text-sky-300 hover:bg-[#1E3A5F] hover:text-white cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void playKoreanText(item.korean, 0.7)}
                      title="Nghe chậm 0.7x"
                      className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-emerald-600 cursor-pointer"
                    >
                      <Turtle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Closing Card */}
        <div className="rounded-2xl bg-[#1E3A5F] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-kr-sans text-xl font-bold">
              {COURSE_CLOSING_MESSAGE.korean}{' '}
              <span className="text-sm font-normal text-sky-200">
                {COURSE_CLOSING_MESSAGE.phonetic}
              </span>
            </div>
            <div className="text-xs sm:text-sm text-sky-100 mt-0.5">
              {COURSE_CLOSING_MESSAGE.meaningVi}
            </div>
          </div>
          <button
            type="button"
            onClick={() => void playKoreanText(COURSE_CLOSING_MESSAGE.korean, 1.0)}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#1E3A5F] text-xs font-bold hover:bg-sky-50 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" /> Nghe lời kết khóa
          </button>
        </div>
      </div>
    </div>
  );
};
