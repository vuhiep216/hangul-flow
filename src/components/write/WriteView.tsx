import React, { useEffect, useMemo, useState } from 'react';
import { Volume2, Turtle, ChevronLeft, ChevronRight, Layers, AlertTriangle } from 'lucide-react';
import { HANGUL_LETTERS, LETTER_BY_ID } from '../../data/hangulLetters';
import type { WritingVariantId } from '../../types/hangul';
import { StrokeAnimator } from './StrokeAnimator';
import { WritingCanvas } from './WritingCanvas';
import { playAudioKey } from '../../utils/audioEngine';
import type { StrokeEvaluationResult } from '../../utils/strokeEvaluator';

interface WriteViewProps {
  initialLetterId?: string | null;
  initialVariantId?: WritingVariantId | null;
  onRecordPractice: (letterId: string, correct: boolean) => void;
}

type WriteFilter = 'all' | 'multi_variant' | 'vowels' | 'consonants';

export const WriteView: React.FC<WriteViewProps> = ({
  initialLetterId,
  initialVariantId,
  onRecordPractice,
}) => {
  const [filter, setFilter] = useState<WriteFilter>('all');
  const [letterId, setLetterId] = useState<string>(initialLetterId ?? 'hieut');
  const [variantIdx, setVariantIdx] = useState<number>(0);

  useEffect(() => {
    if (initialLetterId && LETTER_BY_ID[initialLetterId]) {
      setFilter('all');
      setLetterId(initialLetterId);
      if (initialVariantId) {
        const idx = LETTER_BY_ID[initialLetterId].variants.findIndex(
          (v) => v.id === initialVariantId
        );
        setVariantIdx(idx >= 0 ? idx : 0);
      } else {
        setVariantIdx(0);
      }
    }
  }, [initialLetterId, initialVariantId]);

  const filteredList = useMemo(() => {
    switch (filter) {
      case 'multi_variant':
        return HANGUL_LETTERS.filter((l) => l.variants.length > 1);
      case 'vowels':
        return HANGUL_LETTERS.filter(
          (l) => l.category === 'basic_vowel' || l.category === 'compound_vowel'
        );
      case 'consonants':
        return HANGUL_LETTERS.filter(
          (l) => l.category === 'basic_consonant' || l.category === 'double_consonant'
        );
      default:
        return HANGUL_LETTERS;
    }
  }, [filter]);

  const currentLetter = LETTER_BY_ID[letterId] ?? HANGUL_LETTERS[0];
  const currentVariant = currentLetter.variants[variantIdx] ?? currentLetter.variants[0];
  const currentPos = filteredList.findIndex((l) => l.id === currentLetter.id);

  const selectLetter = (id: string) => {
    setLetterId(id);
    setVariantIdx(0);
  };

  const handleEvaluated = (res: StrokeEvaluationResult) => {
    if (res.score >= 74 && (res.grade === 'good' || res.grade === 'excellent')) {
      onRecordPractice(currentLetter.id, true);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#1E3A5F] dark:text-sky-300">
              Phòng Tập Viết Nét (Đánh Máy & Viết Tay)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Chọn chữ cái và kiểu viết bạn muốn luyện, xem hoạt ảnh rồi viết thử lên bảng.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'Tất cả (40)' },
                { id: 'multi_variant', label: 'Nhiều cách viết' },
                { id: 'vowels', label: 'Nguyên âm' },
                { id: 'consonants', label: 'Phụ âm' },
              ] as { id: WriteFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  const nextPool =
                    f.id === 'multi_variant'
                      ? HANGUL_LETTERS.filter((l) => l.variants.length > 1)
                      : f.id === 'vowels'
                        ? HANGUL_LETTERS.filter((l) => l.category.includes('vowel'))
                        : f.id === 'consonants'
                          ? HANGUL_LETTERS.filter((l) => l.category.includes('consonant'))
                          : HANGUL_LETTERS;
                  if (nextPool.length > 0 && !nextPool.some((l) => l.id === letterId)) {
                    selectLetter(nextPool[0].id);
                  }
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  filter === f.id
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] dark:bg-sky-600 dark:border-sky-600'
                    : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal letter picker */}
        <div className="mt-4 flex overflow-x-auto gap-1.5 pb-1.5">
          {filteredList.map((l) => {
            const active = l.id === currentLetter.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => selectLetter(l.id)}
                className={`relative shrink-0 w-11 h-11 rounded-xl font-kr-sans text-xl font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] dark:bg-sky-600 shadow-xs'
                    : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#1E3A5F]'
                }`}
              >
                {l.char}
                {l.variants.length > 1 && (
                  <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-[#D9483B]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-5">
        {/* Letter Header + Variant Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-stone-200/70 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-[#1E3A5F] text-white flex items-center justify-center font-kr-sans text-3xl font-bold">
              {currentLetter.char}
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  {currentLetter.nameKr} ({currentLetter.nameVi}) — [{currentLetter.romanization}]
                </h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-300">
                  Đọc Việt: {currentLetter.viApproxShort}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {currentLetter.vietnameseApprox}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() =>
                void playAudioKey(currentLetter.audioSoundKey, 1.0, currentLetter.nameKr)
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 text-xs font-semibold hover:bg-[#1E3A5F] hover:text-white transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> Phát âm
            </button>
            <button
              type="button"
              onClick={() =>
                void playAudioKey(currentLetter.audioSoundKey, 0.7, currentLetter.nameKr)
              }
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-medium cursor-pointer"
            >
              <Turtle className="w-3.5 h-3.5 text-emerald-600" /> 0.7x
            </button>
            <div className="flex items-center gap-1 ml-1">
              <button
                type="button"
                disabled={currentPos <= 0}
                onClick={() =>
                  currentPos > 0 && selectLetter(filteredList[currentPos - 1].id)
                }
                aria-label="Chữ trước"
                className="p-1.5 rounded-xl border border-stone-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={currentPos < 0 || currentPos >= filteredList.length - 1}
                onClick={() =>
                  currentPos >= 0 &&
                  currentPos < filteredList.length - 1 &&
                  selectLetter(filteredList[currentPos + 1].id)
                }
                aria-label="Chữ tiếp theo"
                className="p-1.5 rounded-xl border border-stone-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Variant Switcher */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-[#D9483B]" />
              Chọn kiểu nét muốn tập:
            </span>
            {currentLetter.variants.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVariantIdx(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  idx === variantIdx
                    ? 'bg-[#D9483B] text-white border-[#D9483B] shadow-xs'
                    : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {v.label} ({v.strokes.length} nét)
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400">
            {currentVariant.description}
          </p>
          {currentVariant.watchOutTip && (
            <div className="inline-flex items-start gap-1.5 text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 px-3 py-2 rounded-xl border border-amber-200 dark:border-amber-800">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{currentVariant.watchOutTip}</span>
            </div>
          )}
        </div>

        {/* Side-by-side Animator & Canvas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start pt-2">
          <div className="flex flex-col items-center p-4 rounded-2xl bg-stone-50/80 dark:bg-slate-800/40 border border-stone-200/70 dark:border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              1. Xem thứ tự nét mẫu
            </span>
            <StrokeAnimator
              strokes={currentVariant.strokes}
              size={220}
              activeLabel={currentVariant.badge}
            />
          </div>

          <div className="flex flex-col items-center p-4 rounded-2xl bg-stone-50/80 dark:bg-slate-800/40 border border-stone-200/70 dark:border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              2. Viết thử lên bảng
            </span>
            <WritingCanvas
              strokes={currentVariant.strokes}
              size={240}
              resetKey={`${currentLetter.id}-${currentVariant.id}`}
              onEvaluated={handleEvaluated}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
