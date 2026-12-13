import React, { useMemo, useState } from 'react';
import { Volume2, Layers, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';
import { HANGUL_LETTERS, LETTER_BY_ID } from '../../data/hangulLetters';
import { BATCHIM_GROUPS, BEGINNER_WORDS, CONSONANT_TRIPLES } from '../../data/batchimAndWords';
import {
  BATCHIM_NEUTRALIZATION_DRILLS,
  DOUBLE_BATCHIM_11,
} from '../../data/starterCourse';
import type {
  HangulLetter,
  LearnSectionId,
  LetterCategory,
  PracticeFilter,
  SrsCardState,
  WritingVariantId,
} from '../../types/hangul';
import { getMasteryLevel } from '../../utils/srs';
import { playAudioKey, playKoreanText } from '../../utils/audioEngine';
import { CharacterDetailModal } from './CharacterDetailModal';
import { CourseRoadmapSection } from './CourseRoadmapSection';
import { PitchRulesSection } from './PitchRulesSection';
import { PronunciationRulesSection } from './PronunciationRulesSection';
import { ConversationsSection } from './ConversationsSection';

interface LearnViewProps {
  cards: Record<string, SrsCardState>;
  completedLessons?: number[];
  onToggleLessonComplete?: (lessonNumber: number) => void;
  onStartPractice?: (filter: PracticeFilter) => void;
  onOpenWrite: (letterId: string, variantId: WritingVariantId) => void;
}

const SECTIONS: { id: LearnSectionId; title: string; count: string }[] = [
  { id: 'course_map', title: 'Lộ trình 8 Bài', count: '8' },
  { id: 'basic_vowel', title: '1. Nguyên âm cơ bản', count: '10' },
  { id: 'basic_consonant', title: '2. Phụ âm cơ bản', count: '14' },
  { id: 'double_consonant', title: '3. Phụ âm căng', count: '5' },
  { id: 'compound_vowel', title: '4. Nguyên âm ghép', count: '11' },
  { id: 'batchim', title: '5. Batchim (Âm cuối)', count: '7+11' },
  { id: 'pitch_rules', title: '6. Trọng âm Seoul', count: '4' },
  { id: 'pronunciation_rules', title: '7. 9 Quy tắc biến âm', count: '9' },
  { id: 'conversations', title: '8. Chào hỏi & Lớp học', count: '22+' },
  { id: 'words', title: '9. Kho từ vựng', count: String(BEGINNER_WORDS.length) },
];

const LETTER_CATEGORIES = new Set<string>([
  'basic_vowel',
  'basic_consonant',
  'double_consonant',
  'compound_vowel',
]);

export const LearnView: React.FC<LearnViewProps> = ({
  cards,
  completedLessons = [],
  onToggleLessonComplete,
  onStartPractice,
  onOpenWrite,
}) => {
  const [section, setSection] = useState<LearnSectionId>('basic_vowel');
  const [selectedLetterId, setSelectedLetterId] = useState<string | null>(null);
  const [previewHandwriting, setPreviewHandwriting] = useState(false);

  const filteredLetters = useMemo(() => {
    if (!LETTER_CATEGORIES.has(section)) return [];
    return HANGUL_LETTERS.filter((l) => l.category === (section as LetterCategory));
  }, [section]);

  const selectedLetter: HangulLetter | null = selectedLetterId
    ? LETTER_BY_ID[selectedLetterId] ?? null
    : null;

  const selectedIndex = selectedLetter
    ? HANGUL_LETTERS.findIndex((l) => l.id === selectedLetter.id)
    : -1;

  const masteryBadgeColor = (letterId: string) => {
    const level = getMasteryLevel(cards[letterId]);
    switch (level) {
      case 'mastered':
        return 'bg-emerald-500';
      case 'familiar':
        return 'bg-sky-500';
      case 'learning':
        return 'bg-amber-400';
      default:
        return 'bg-stone-300 dark:bg-slate-600';
    }
  };

  return (
    <div className="space-y-5">
      {/* Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-[#1E3A5F] dark:text-sky-300">
            Lộ Trình Học Bảng Chữ Cái Hangul
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Chạm vào chữ cái để nghe phát âm, xem khẩu hình và so sánh kiểu{' '}
            <strong className="text-[#D9483B]">đánh máy vs viết tay</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPreviewHandwriting((v) => !v)}
          className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
            previewHandwriting
              ? 'bg-[#D9483B] text-white border-[#D9483B]'
              : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          {previewHandwriting ? 'Đang xem font Viết tay' : 'Xem thẻ bằng font Viết tay'}
        </button>
      </div>

      {/* Section tabs */}
      <div className="flex overflow-x-auto gap-2 pb-1 no-scrollbar">
        {SECTIONS.map((s) => {
          const active = section === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSection(s.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                active
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] dark:bg-sky-600 dark:border-sky-600 shadow-xs'
                  : 'bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800'
              }`}
            >
              <span>{s.title}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-stone-100 dark:bg-slate-800 text-slate-500'
                }`}
              >
                {s.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Letter Grid */}
      {LETTER_CATEGORIES.has(section) && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filteredLetters.map((letter) => {
              const hasMulti = letter.variants.length > 1;
              const isMastered = getMasteryLevel(cards[letter.id]) === 'mastered';
              return (
                <div
                  key={letter.id}
                  onClick={() => setSelectedLetterId(letter.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedLetterId(letter.id);
                    }
                  }}
                  className="group relative bg-white dark:bg-slate-900 rounded-2xl p-3.5 border border-stone-200/80 dark:border-slate-800 hover:border-[#1E3A5F] dark:hover:border-sky-500 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${masteryBadgeColor(letter.id)}`}
                      title="Mức độ thành thạo"
                    />
                    <div className="flex items-center gap-1">
                      {hasMulti && (
                        <span
                          className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-rose-50 text-[#D9483B] dark:bg-rose-950/60 dark:text-rose-300"
                          title="Chữ này có nhiều cách viết khác nhau giữa đánh máy và viết tay"
                        >
                          <Layers className="w-2.5 h-2.5" />
                          {letter.variants.length} kiểu
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          void playAudioKey(letter.audioSoundKey, 1.0, letter.nameKr);
                        }}
                        aria-label={`Nghe phát âm ${letter.char}`}
                        className="p-1.5 rounded-lg bg-stone-100 dark:bg-slate-800 text-[#1E3A5F] dark:text-sky-300 hover:bg-[#1E3A5F] hover:text-white transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="my-2 text-center">
                    <div
                      className={`${
                        previewHandwriting ? 'font-kr-pen text-6xl' : 'font-kr-sans text-5xl'
                      } font-bold text-[#1E3A5F] dark:text-sky-300 leading-tight transition-transform group-hover:scale-105`}
                    >
                      {letter.char}
                    </div>
                  </div>

                  <div className="text-center space-y-0.5">
                    <div className="inline-flex items-center justify-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/60 text-xs font-bold text-amber-900 dark:text-amber-300">
                      <span>Đọc: {letter.viApproxShort}</span>
                      {isMastered && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {letter.nameKr} · [{letter.romanization}]
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3-Tier Consonant Comparison table when viewing double_consonant */}
          {section === 'double_consonant' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800">
              <h3 className="font-bold text-base text-[#1E3A5F] dark:text-sky-300 mb-3">
                Bảng Phân Biệt 3 Bậc Phụ Âm (Thường – Bật Hơi – Căng)
              </h3>
              <div className="space-y-2.5">
                {CONSONANT_TRIPLES.map((row) => {
                  const items = [
                    { char: row.base, label: 'Thường' },
                    { char: row.aspirated, label: 'Bật hơi' },
                    { char: row.tense, label: 'Căng' },
                  ];
                  return (
                    <div
                      key={row.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-stone-50 dark:bg-slate-800/60 border border-stone-200/60 dark:border-slate-700"
                    >
                      <div className="flex items-center gap-2">
                        {items.map((it) => {
                          const found = HANGUL_LETTERS.find((l) => l.char === it.char);
                          return (
                            <button
                              key={it.label}
                              type="button"
                              disabled={!found}
                              onClick={() =>
                                found &&
                                void playAudioKey(found.audioSoundKey, 1.0, found.nameKr)
                              }
                              className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 flex items-center gap-1.5 hover:border-[#1E3A5F] disabled:opacity-40 cursor-pointer"
                            >
                              <span className="font-kr-sans text-xl font-bold text-[#1E3A5F] dark:text-sky-300">
                                {it.char}
                              </span>
                              <span className="text-[10px] text-slate-500">{it.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 sm:text-right">
                        {row.tip}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Course Roadmap (8 Lessons + Origin) */}
      {section === 'course_map' && (
        <CourseRoadmapSection
          completedLessons={completedLessons}
          onToggleLessonComplete={onToggleLessonComplete}
          onSelectSection={(target) => setSection(target)}
          onStartPractice={onStartPractice}
        />
      )}

      {/* Batchim Section */}
      {section === 'batchim' && (
        <div className="space-y-5">
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-4 text-sm text-amber-900 dark:text-amber-200 space-y-1.5">
            <div>
              <strong>Batchim (받침)</strong> là phụ âm đứng ở <strong>dưới đáy</strong> âm tiết.
              Dù có tới 27 hình thức viết khác nhau (16 đơn + 11 đôi) nhưng khi đọc độc lập chỉ quy về{' '}
              <strong>7 âm đại diện [-k, -n, -t, -l, -m, -p, -ng]</strong>!
            </div>
            <div className="text-xs flex items-center gap-1.5 text-amber-800 dark:text-amber-300">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>
                Lưu ý: 3 phụ âm căng <strong className="font-kr-sans">ㄸ, ㅃ, ㅉ</strong>{' '}
                <strong>KHÔNG BAO GIỜ</strong> đứng làm Batchim trong tiếng Hàn.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {BATCHIM_GROUPS.map((b) => (
              <div
                key={b.id}
                className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-xl bg-[#1E3A5F] text-white font-kr-sans font-bold text-lg">
                      {b.repSound}
                    </span>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {b.repName} ({b.romanization})
                      </h4>
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {b.members.map((m) => (
                          <span
                            key={m}
                            className="font-kr-sans text-xs px-1.5 py-0.5 rounded bg-stone-100 dark:bg-slate-800 font-semibold"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {b.vietnameseTip}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      void playAudioKey(b.exampleAudioKey, 1.0, b.exampleSyllable)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 text-xs font-semibold hover:bg-[#1E3A5F] hover:text-white transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Âm mẫu: <span className="font-kr-sans text-sm">{b.exampleSyllable}</span>
                    <span className="text-amber-700 dark:text-amber-300">
                      ("{b.exampleSyllableVi}")
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void playAudioKey(b.exampleWordAudioKey, 1.0, b.exampleWord)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span className="font-kr-sans text-sm">{b.exampleWord}</span>
                    <span>
                      ("{b.exampleWordVi}" · [{b.exampleWordReading}]) — {b.exampleWordMeaning}
                    </span>
                  </button>
                </div>

                {b.extraWords && b.extraWords.length > 0 && (
                  <div className="pt-2 border-t border-stone-100 dark:border-slate-800 space-y-1.5">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Từ luyện đọc thêm (Bài 4):
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {b.extraWords.map((ew) => (
                        <button
                          key={ew.word}
                          type="button"
                          onClick={() => void playKoreanText(ew.word, 1.0)}
                          title={ew.note ?? ew.viReading}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF7F2] dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-xs hover:border-[#1E3A5F] cursor-pointer"
                        >
                          <Volume2 className="w-3 h-3 text-[#1E3A5F] dark:text-sky-400" />
                          <span className="font-kr-sans font-bold">{ew.word}</span>
                          <span className="font-kr-sans text-[#D9483B] dark:text-rose-400">
                            {ew.phonetic}
                          </span>
                          <span className="text-emerald-700 dark:text-emerald-400">
                            {ew.meaningVi}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Neutralization Drills (Bài 4 Slides 3 & 4) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 space-y-3.5">
            <div>
              <h3 className="font-bold text-base text-[#1E3A5F] dark:text-sky-300">
                Bài Tập Trung Hòa Âm Cuối (Bài 4)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Khi đi với nguyên âm, các phụ âm khác nhau đọc khác hẳn; nhưng khi lùi xuống làm Batchim thì đồng loạt chặn hơi giống hệt nhau!
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {BATCHIM_NEUTRALIZATION_DRILLS.map((drill) => (
                <div
                  key={drill.id}
                  className="rounded-xl bg-[#FAF7F2] dark:bg-slate-800/60 border border-stone-200/70 dark:border-slate-700 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-kr-sans font-bold text-sm text-[#1E3A5F] dark:text-sky-300">
                      {drill.repSound}
                    </span>
                    <button
                      type="button"
                      onClick={() => void playKoreanText(drill.unifiedSyllable, 1.0)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" /> [{drill.unifiedSyllable}]
                    </button>
                  </div>
                  <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                    "{drill.viReading}"
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {drill.pairs.map((p) => (
                      <span
                        key={p.closed}
                        className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 font-kr-sans text-xs"
                      >
                        {p.open} → <strong>{p.closed}</strong>
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {drill.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 11 Double Batchims (겹받침 11개) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 space-y-3.5">
            <div>
              <h3 className="font-bold text-base text-[#1E3A5F] dark:text-sky-300">
                11 Phụ Âm Cuối Đôi — 겹받침 (Bài 1, 6 & 8)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Chỉ xuất hiện dưới đáy âm tiết. Khi đứng trước nguyên âm (ㅇ câm), giữ lại phụ âm thứ nhất và nối phụ âm thứ hai sang âm sau!
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {DOUBLE_BATCHIM_11.map((db) => (
                <div
                  key={db.jamo}
                  className="rounded-xl bg-[#FAF7F2] dark:bg-slate-800/60 border border-stone-200/70 dark:border-slate-700 p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-9 h-9 rounded-lg bg-[#1E3A5F] text-white font-kr-sans text-xl font-bold flex items-center justify-center">
                        {db.jamo}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white font-kr-sans">
                          {db.components} → {db.standaloneRep}
                        </div>
                        <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                          VD: {db.exampleWord} ({db.meaningVi})
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    {db.liaisonRule}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => void playKoreanText(db.exampleWord, 1.0)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-[11px] font-kr-sans cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" /> {db.exampleWord} {db.standaloneReading}
                    </button>
                    <button
                      type="button"
                      onClick={() => void playKoreanText(db.liaisonExample, 1.0)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-[11px] font-kr-sans text-[#D9483B] dark:text-rose-300 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" /> {db.liaisonExample} {db.liaisonReading}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Pitch Rules Section (Lessons 3 & 5) */}
      {section === 'pitch_rules' && (
        <PitchRulesSection onStartPractice={onStartPractice} />
      )}

      {/* 9 Pronunciation Rules Section (Lesson 6) */}
      {section === 'pronunciation_rules' && (
        <PronunciationRulesSection onStartPractice={onStartPractice} />
      )}

      {/* Greetings & Classroom Expressions Section (Lessons 7 & 8) */}
      {section === 'conversations' && (
        <ConversationsSection onStartPractice={onStartPractice} />
      )}

      {/* Beginner Words Section */}
      {section === 'words' && (
        <div className="space-y-4">
          {[1, 2, 3].map((tier) => {
            const tierWords = BEGINNER_WORDS.filter((w) => w.tier === tier);
            const tierTitle =
              tier === 1
                ? 'Bậc 1: Nguyên âm & Phụ âm cơ bản (Bài 2–3)'
                : tier === 2
                  ? 'Bậc 2: Nguyên âm ghép, Âm bật hơi & Căng (Bài 2–3)'
                  : 'Bậc 3: Có Batchim, Biến âm & Giao tiếp cơ bản (Bài 4–8)';
            return (
              <div key={tier} className="space-y-2.5">
                <h3 className="font-bold text-sm text-[#1E3A5F] dark:text-sky-300">
                  {tierTitle} ({tierWords.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {tierWords.map((w) => {
                    const playWord = (rate: number) =>
                      w.audioKey
                        ? void playAudioKey(w.audioKey, rate, w.word)
                        : void playKoreanText(w.word, rate);
                    return (
                      <div
                        key={w.id}
                        className="bg-white dark:bg-slate-900 rounded-2xl p-3.5 border border-stone-200/80 dark:border-slate-800 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-1.5 flex-wrap">
                            <span
                              className={`${
                                previewHandwriting ? 'font-kr-pen text-2xl' : 'font-kr-sans text-xl'
                              } font-bold text-slate-900 dark:text-white`}
                            >
                              {w.word}
                            </span>
                            {w.phoneticKr && (
                              <span className="font-kr-sans text-xs font-bold text-[#D9483B] dark:text-rose-400">
                                {w.phoneticKr}
                              </span>
                            )}
                            <span className="text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 px-1.5 py-0.5 rounded-md">
                              "{w.viReading}"
                            </span>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              [{w.romanization}]
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                              {w.meaningVi}
                            </p>
                            {w.lessonNumber && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 dark:bg-slate-800 text-slate-500">
                                Bài {w.lessonNumber}
                              </span>
                            )}
                          </div>
                          {w.note && (
                            <p className="text-[11px] text-amber-700 dark:text-amber-300 mt-0.5">
                              {w.note}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => playWord(1.0)}
                            aria-label={`Nghe từ ${w.word}`}
                            className="p-2 rounded-xl bg-stone-100 dark:bg-slate-800 text-[#1E3A5F] dark:text-sky-300 hover:bg-[#1E3A5F] hover:text-white transition-colors cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => playWord(0.7)}
                            title="Nghe chậm 0.7x"
                            className="px-2 py-1.5 rounded-xl border border-stone-200 dark:border-slate-700 text-[11px] font-semibold hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            0.7x
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {selectedLetter && (
        <CharacterDetailModal
          letter={selectedLetter}
          letterMap={LETTER_BY_ID}
          onClose={() => setSelectedLetterId(null)}
          onOpenWrite={(letterId, variantId) => {
            setSelectedLetterId(null);
            onOpenWrite(letterId, variantId);
          }}
          onSelectLetterById={(id) => setSelectedLetterId(id)}
          onPrev={
            selectedIndex > 0
              ? () => setSelectedLetterId(HANGUL_LETTERS[selectedIndex - 1].id)
              : undefined
          }
          onNext={
            selectedIndex >= 0 && selectedIndex < HANGUL_LETTERS.length - 1
              ? () => setSelectedLetterId(HANGUL_LETTERS[selectedIndex + 1].id)
              : undefined
          }
        />
      )}
    </div>
  );
};
