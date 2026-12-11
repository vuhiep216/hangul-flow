import React, { useMemo, useState } from 'react';
import { Volume2, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { HANGUL_LETTERS, LETTER_BY_ID } from '../../data/hangulLetters';
import { BATCHIM_GROUPS, BEGINNER_WORDS, CONSONANT_TRIPLES } from '../../data/batchimAndWords';
import type { HangulLetter, LetterCategory, SrsCardState, WritingVariantId } from '../../types/hangul';
import { getMasteryLevel } from '../../utils/srs';
import { playAudioKey } from '../../utils/audioEngine';
import { CharacterDetailModal } from './CharacterDetailModal';

interface LearnViewProps {
  cards: Record<string, SrsCardState>;
  onOpenWrite: (letterId: string, variantId: WritingVariantId) => void;
}

type LearnSection =
  | 'basic_vowel'
  | 'basic_consonant'
  | 'double_consonant'
  | 'compound_vowel'
  | 'batchim'
  | 'words';

const SECTIONS: { id: LearnSection; title: string; count: string }[] = [
  { id: 'basic_vowel', title: '1. Nguyên âm cơ bản', count: '10' },
  { id: 'basic_consonant', title: '2. Phụ âm cơ bản', count: '14' },
  { id: 'double_consonant', title: '3. Phụ âm căng', count: '5' },
  { id: 'compound_vowel', title: '4. Nguyên âm ghép', count: '11' },
  { id: 'batchim', title: '5. Batchim (Âm cuối)', count: '7' },
  { id: 'words', title: '6. Từ mẫu vỡ lòng', count: '40' },
];

export const LearnView: React.FC<LearnViewProps> = ({ cards, onOpenWrite }) => {
  const [section, setSection] = useState<LearnSection>('basic_vowel');
  const [selectedLetterId, setSelectedLetterId] = useState<string | null>(null);
  const [previewHandwriting, setPreviewHandwriting] = useState(false);

  const filteredLetters = useMemo(() => {
    if (section === 'batchim' || section === 'words') return [];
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
      {section !== 'batchim' && section !== 'words' && (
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

      {/* Batchim Section */}
      {section === 'batchim' && (
        <div className="space-y-4">
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-4 text-sm text-amber-900 dark:text-amber-200">
            <strong>Batchim (받침)</strong> là phụ âm đứng ở <strong>dưới đáy</strong> âm tiết.
            Dù có tới 27 hình thức viết khác nhau nhưng khi phát âm chỉ quy về{' '}
            <strong>7 âm đại diện</strong> dưới đây!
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
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Beginner Words Section */}
      {section === 'words' && (
        <div className="space-y-4">
          {[1, 2, 3].map((tier) => {
            const tierWords = BEGINNER_WORDS.filter((w) => w.tier === tier);
            const tierTitle =
              tier === 1
                ? 'Bậc 1: Nguyên âm & Phụ âm cơ bản (Không Batchim)'
                : tier === 2
                  ? 'Bậc 2: Nguyên âm ghép & Phụ âm bật hơi'
                  : 'Bậc 3: Có Batchim & Câu giao tiếp cơ bản';
            return (
              <div key={tier} className="space-y-2.5">
                <h3 className="font-bold text-sm text-[#1E3A5F] dark:text-sky-300">
                  {tierTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {tierWords.map((w) => (
                    <div
                      key={w.id}
                      className="bg-white dark:bg-slate-900 rounded-2xl p-3.5 border border-stone-200/80 dark:border-slate-800 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span
                            className={`${
                              previewHandwriting ? 'font-kr-pen text-2xl' : 'font-kr-sans text-xl'
                            } font-bold text-slate-900 dark:text-white`}
                          >
                            {w.word}
                          </span>
                          <span className="text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 px-1.5 py-0.5 rounded-md">
                            "{w.viReading}"
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            [{w.romanization}]
                          </span>
                        </div>
                        <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 mt-1">
                          {w.meaningVi}
                        </p>
                        {w.note && (
                          <p className="text-[11px] text-amber-700 dark:text-amber-300 mt-0.5">
                            {w.note}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => void playAudioKey(w.audioKey, 1.0, w.word)}
                          aria-label={`Nghe từ ${w.word}`}
                          className="p-2 rounded-xl bg-stone-100 dark:bg-slate-800 text-[#1E3A5F] dark:text-sky-300 hover:bg-[#1E3A5F] hover:text-white transition-colors cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void playAudioKey(w.audioKey, 0.7, w.word)}
                          title="Nghe chậm 0.7x"
                          className="px-2 py-1.5 rounded-xl border border-stone-200 dark:border-slate-700 text-[11px] font-semibold hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          0.7x
                        </button>
                      </div>
                    </div>
                  ))}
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
