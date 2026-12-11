import React, { useEffect, useState } from 'react';
import {
  X,
  Volume2,
  Turtle,
  PenTool,
  AlertTriangle,
  Sparkles,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { HangulLetter, WritingVariantId } from '../../types/hangul';
import { StrokeAnimator } from '../write/StrokeAnimator';
import { playAudioKey, playKoreanText } from '../../utils/audioEngine';

interface CharacterDetailModalProps {
  letter: HangulLetter;
  onClose: () => void;
  onOpenWrite: (letterId: string, variantId: WritingVariantId) => void;
  onPrev?: () => void;
  onNext?: () => void;
  onSelectLetterById?: (letterId: string) => void;
  letterMap: Record<string, HangulLetter>;
}

const FONT_SAMPLES = [
  {
    id: 'sans',
    label: 'Đánh máy (Gothic)',
    sub: 'App, Web, Báo chí',
    className: 'font-kr-sans',
  },
  {
    id: 'serif',
    label: 'Sách in (Myeongjo)',
    sub: 'Sách, Văn bản',
    className: 'font-kr-serif',
  },
  {
    id: 'pen',
    label: 'Viết tay nét bút',
    sub: 'Ghi chú, Thiệp',
    className: 'font-kr-pen',
  },
  {
    id: 'casual',
    label: 'Viết tay tự nhiên',
    sub: 'Chữ đời thường',
    className: 'font-kr-casual',
  },
];

export const CharacterDetailModal: React.FC<CharacterDetailModalProps> = ({
  letter,
  onClose,
  onOpenWrite,
  onPrev,
  onNext,
  onSelectLetterById,
  letterMap,
}) => {
  const [variantIdx, setVariantIdx] = useState(0);

  useEffect(() => {
    setVariantIdx(0);
    // Auto play pronunciation lightly or stay ready on click; let's keep manual/explicit + keyboard Space
  }, [letter.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onPrev, onNext]);

  const activeVariant = letter.variants[variantIdx] ?? letter.variants[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto bg-[#FAF7F2] dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-stone-200 dark:border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#FAF7F2]/95 dark:bg-slate-900/95 backdrop-blur-md px-5 py-3.5 border-b border-stone-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-[#1E3A5F] text-white flex items-center justify-center font-kr-sans text-2xl font-bold">
              {letter.char}
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-bold text-lg text-slate-900 dark:text-white">
                  {letter.nameKr} ({letter.nameVi})
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-300">
                  Đọc Việt: {letter.viApproxShort}
                </span>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-stone-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  [{letter.romanization}]
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {letter.variants.length > 1
                  ? `${letter.variants.length} cách viết (đánh máy & viết tay)`
                  : '1 cách viết chuẩn'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Chữ trước"
                className="p-2 rounded-xl hover:bg-stone-200/70 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Chữ tiếp theo"
                className="p-2 rounded-xl hover:bg-stone-200/70 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="p-2 rounded-xl hover:bg-stone-200/70 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* Audio controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void playAudioKey(letter.audioSoundKey, 1.0, letter.nameKr)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162b47] dark:bg-sky-600 shadow-xs cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              Nghe âm đọc
            </button>
            <button
              type="button"
              onClick={() => void playAudioKey(letter.audioSoundKey, 0.7, letter.nameKr)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-sm font-medium hover:bg-stone-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <Turtle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Nghe chậm 0.7x
            </button>
            {letter.audioNameKey && (
              <button
                type="button"
                onClick={() => void playAudioKey(letter.audioNameKey!, 1.0, letter.nameKr)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-sm font-medium hover:bg-stone-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#D9483B]" />
                Tên chữ: {letter.nameKr}
              </button>
            )}
          </div>

          {/* Writing variants + Stroke Animation */}
          <div className="bg-white dark:bg-slate-800/70 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-700">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <PenTool className="w-4 h-4 text-[#1E3A5F] dark:text-sky-400" />
                Các cách viết & Thứ tự nét ({activeVariant.strokes.length} nét)
              </h3>
              {letter.variants.length > 1 && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-[#D9483B] dark:bg-rose-950/60 dark:text-rose-300">
                  Có {letter.variants.length} kiểu viết khác nhau!
                </span>
              )}
            </div>

            {/* Variant switcher */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {letter.variants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVariantIdx(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    idx === variantIdx
                      ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] dark:bg-sky-600 dark:border-sky-600 shadow-xs'
                      : 'bg-stone-50 dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-stone-100'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <StrokeAnimator
                strokes={activeVariant.strokes}
                size={185}
                activeLabel={activeVariant.badge}
              />

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-stone-50 dark:bg-slate-900/80 border border-stone-200/60 dark:border-slate-700 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <div className="font-semibold text-slate-900 dark:text-white mb-1">
                    {activeVariant.label}
                  </div>
                  {activeVariant.description}
                </div>

                {activeVariant.watchOutTip && (
                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-xs leading-relaxed text-amber-900 dark:text-amber-200 flex gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <span>{activeVariant.watchOutTip}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onOpenWrite(letter.id, activeVariant.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D9483B] text-white text-sm font-semibold hover:bg-[#c53d31] transition-colors shadow-xs cursor-pointer"
                >
                  <PenTool className="w-4 h-4" />
                  Tập viết kiểu này ngay →
                </button>
              </div>
            </div>
          </div>

          {/* 4-Font Real Typography Comparison */}
          <div className="bg-white dark:bg-slate-800/70 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-700">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2.5">
              So sánh 4 kiểu chữ thực tế (Đánh máy vs Viết tay)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {FONT_SAMPLES.map((f) => (
                <div
                  key={f.id}
                  className="rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200/70 dark:border-slate-700 p-3 flex flex-col items-center text-center"
                >
                  <span
                    className={`${f.className} text-5xl leading-none py-2 text-[#1E3A5F] dark:text-sky-300`}
                  >
                    {letter.char}
                  </span>
                  <span className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {f.label}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    {f.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pronunciation & Memory Aids */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white dark:bg-slate-800/70 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-700 space-y-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Cách phát âm
              </h4>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {letter.vietnameseApprox}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Khẩu hình:</strong> {letter.mouthGuide}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800/70 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-700 space-y-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Mẹo nhớ nhanh
              </h4>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {letter.mnemonic}
              </p>
              {letter.confusableWith && letter.confusableWith.length > 0 && (
                <div className="pt-1 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Dễ nhầm với:
                  </span>
                  {letter.confusableWith.map((cid) => {
                    const target = letterMap[cid];
                    if (!target) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => onSelectLetterById?.(cid)}
                        className="px-2 py-0.5 rounded-lg bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 font-kr-sans text-sm font-bold hover:border-[#1E3A5F] cursor-pointer"
                      >
                        {target.char}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Example syllables */}
          <div className="bg-white dark:bg-slate-800/70 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-700">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
              Âm tiết & Từ mẫu (Bấm để nghe)
            </h4>
            <div className="flex flex-wrap gap-2">
              {letter.exampleSyllables.map((ex, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => void playKoreanText(ex.text, 1.0)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 hover:border-[#1E3A5F] transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#1E3A5F] dark:text-sky-400" />
                  <span className="font-kr-sans text-lg font-bold">{ex.text}</span>
                  {ex.viReading && (
                    <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
                      "{ex.viReading}"
                    </span>
                  )}
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    [{ex.reading}]
                  </span>
                  {ex.meaning && (
                    <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      — {ex.meaning}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
