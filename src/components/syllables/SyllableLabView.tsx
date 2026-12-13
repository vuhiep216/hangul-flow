import React, { useMemo, useState } from 'react';
import { Volume2, Turtle, Sparkles } from 'lucide-react';
import {
  BASIC_CONSONANTS_14,
  BASIC_VOWELS_10,
  COMMON_BATCHIM_CONSONANTS,
  INITIAL_CONSONANTS,
  MEDIAL_VOWELS,
  composeHangul,
  getSyllableLayout,
  romanizeSyllable,
  vietnameseSyllableApprox,
} from '../../utils/hangul';
import { playAudioKey, playKoreanText } from '../../utils/audioEngine';

const LAYOUT_LABELS: Record<string, string> = {
  horizontal: 'Khối Ngang: Phụ âm (trái) + Nguyên âm (phải)',
  vertical: 'Khối Dọc: Phụ âm (trên) + Nguyên âm (dưới)',
  complex: 'Khối Ôm: Phụ âm + Nguyên âm ghép L',
  horizontal_bat: 'Khối Ngang + Batchim ở đáy',
  vertical_bat: 'Khối Dọc + Batchim ở đáy',
  complex_bat: 'Khối Ôm + Batchim ở đáy',
};

const LESSON2_CONSONANTS_19 = [
  'ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ',
  'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
  'ㄲ', 'ㄸ', 'ㅃ', 'ㅆ', 'ㅉ',
] as const;

const LESSON2_VOWELS_8 = ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ', 'ㅐ', 'ㅔ'] as const;

const DOUBLE_BATCHIM_LIST = [
  'ㄳ', 'ㄵ', 'ㄶ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅄ',
] as const;

export const SyllableLabView: React.FC = () => {
  const [initial, setInitial] = useState<string>('ㅎ');
  const [medial, setMedial] = useState<string>('ㅏ');
  const [final, setFinal] = useState<string>('ㄴ');
  const [showDoubleBatchim, setShowDoubleBatchim] = useState(false);
  const [matrixMode, setMatrixMode] = useState<'14x10' | '19x8'>('14x10');
  const [matrixHandwriting, setMatrixHandwriting] = useState(false);

  const composed = useMemo(
    () => composeHangul(initial, medial, final) ?? '한',
    [initial, medial, final]
  );
  const reading = useMemo(
    () => romanizeSyllable(initial, medial, final),
    [initial, medial, final]
  );
  const viReading = useMemo(
    () => vietnameseSyllableApprox(initial, medial, final),
    [initial, medial, final]
  );
  const layoutType = useMemo(
    () => getSyllableLayout(medial, final !== ''),
    [medial, final]
  );

  return (
    <div className="space-y-6">
      {/* Interactive 3-Part Syllable Builder */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-5">
        <div>
          <h2 className="text-xl font-bold text-[#1E3A5F] dark:text-sky-300">
            Phòng Ghép Vần & Khối Âm Tiết (CV / CVC)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Chọn Phụ âm đầu + Nguyên âm + Batchim (tuỳ chọn) để xem khối chữ ở cả dạng{' '}
            <strong>đánh máy</strong> và <strong>viết tay</strong>.
          </p>
        </div>

        {/* Preview Stage */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-[#FAF7F2] dark:bg-slate-800/60 rounded-2xl p-4 border border-stone-200/80 dark:border-slate-700">
          {/* Print & Handwriting side-by-side */}
          <div className="md:col-span-2 flex flex-wrap items-center justify-center gap-6">
            <div className="flex flex-col items-center">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Đánh máy (Gothic)
              </span>
              <div className="w-28 h-28 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 flex items-center justify-center font-kr-sans text-6xl font-bold text-[#1E3A5F] dark:text-sky-300 shadow-xs">
                {composed}
              </div>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D9483B] mb-1">
                Viết tay (Nét bút)
              </span>
              <div className="w-28 h-28 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 flex items-center justify-center font-kr-pen text-7xl text-[#D9483B] dark:text-rose-400 shadow-xs">
                {composed}
              </div>
            </div>

            <div className="flex flex-col items-center sm:items-start gap-2">
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                <span className="px-2 py-1 rounded-lg bg-sky-100 text-sky-900 dark:bg-sky-900/50 dark:text-sky-200 font-kr-sans">
                  {initial}
                </span>
                <span>+</span>
                <span className="px-2 py-1 rounded-lg bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200 font-kr-sans">
                  {medial}
                </span>
                {final && (
                  <>
                    <span>+</span>
                    <span className="px-2 py-1 rounded-lg bg-rose-100 text-rose-900 dark:bg-rose-900/50 dark:text-rose-200 font-kr-sans">
                      {final}
                    </span>
                  </>
                )}
                <span className="ml-1 text-slate-600 dark:text-slate-300">
                  = <strong>[{reading}]</strong>
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200 text-xs font-bold">
                Đọc kiểu Việt: "{viReading}"
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void playKoreanText(composed, 1.0)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#172e4c] dark:bg-sky-600 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Đọc âm "{composed}"
                </button>
                <button
                  type="button"
                  onClick={() => void playKoreanText(composed, 0.7)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-xs font-medium cursor-pointer"
                >
                  <Turtle className="w-3.5 h-3.5 text-emerald-600" /> 0.7x
                </button>
              </div>
            </div>
          </div>

          {/* Visual Block Layout Diagram */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-stone-200/70 dark:border-slate-700 flex flex-col items-center text-center">
            <span className="text-[11px] font-semibold text-slate-500 mb-2">
              Cấu trúc khối chữ
            </span>
            <div className="w-20 h-20 rounded-lg border border-dashed border-stone-300 dark:border-slate-600 p-1 flex flex-col gap-1 text-xs font-bold">
              {layoutType.startsWith('horizontal') && (
                <>
                  <div className="flex-1 flex gap-1">
                    <div className="flex-1 rounded bg-sky-100 dark:bg-sky-900/60 text-sky-900 dark:text-sky-200 flex items-center justify-center font-kr-sans">
                      {initial}
                    </div>
                    <div className="flex-1 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 flex items-center justify-center font-kr-sans">
                      {medial}
                    </div>
                  </div>
                  {final && (
                    <div className="h-6 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-900 dark:text-rose-200 flex items-center justify-center font-kr-sans">
                      {final}
                    </div>
                  )}
                </>
              )}
              {layoutType.startsWith('vertical') && (
                <>
                  <div className="flex-1 rounded bg-sky-100 dark:bg-sky-900/60 text-sky-900 dark:text-sky-200 flex items-center justify-center font-kr-sans">
                    {initial}
                  </div>
                  <div className="flex-1 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 flex items-center justify-center font-kr-sans">
                    {medial}
                  </div>
                  {final && (
                    <div className="flex-1 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-900 dark:text-rose-200 flex items-center justify-center font-kr-sans">
                      {final}
                    </div>
                  )}
                </>
              )}
              {layoutType.startsWith('complex') && (
                <>
                  <div className="flex-1 flex gap-1">
                    <div className="flex-1 rounded bg-sky-100 dark:bg-sky-900/60 text-sky-900 dark:text-sky-200 flex items-center justify-center font-kr-sans">
                      {initial}
                    </div>
                    <div className="flex-1 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 flex items-center justify-center font-kr-sans">
                      {medial}
                    </div>
                  </div>
                  {final && (
                    <div className="h-6 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-900 dark:text-rose-200 flex items-center justify-center font-kr-sans">
                      {final}
                    </div>
                  )}
                </>
              )}
            </div>
            <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-400">
              {LAYOUT_LABELS[layoutType]}
            </p>
          </div>
        </div>

        {/* Selectors */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-sky-800 dark:text-sky-300 mb-1.5">
              1. Phụ âm đầu (19)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {INITIAL_CONSONANTS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setInitial(c)}
                  className={`w-9 h-9 rounded-xl font-kr-sans text-lg font-bold border transition-all cursor-pointer ${
                    initial === c
                      ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                      : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 hover:border-sky-400'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-1.5">
              2. Nguyên âm giữa (21)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {MEDIAL_VOWELS.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setMedial(v)}
                  className={`w-9 h-9 rounded-xl font-kr-sans text-lg font-bold border transition-all cursor-pointer ${
                    medial === v
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 hover:border-emerald-400'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
              <label className="block text-xs font-bold text-rose-800 dark:text-rose-300">
                3. Phụ âm cuối — Batchim (tuỳ chọn)
              </label>
              <button
                type="button"
                onClick={() => setShowDoubleBatchim((v) => !v)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                  showDoubleBatchim
                    ? 'bg-[#D9483B] text-white border-[#D9483B]'
                    : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {showDoubleBatchim ? 'Ẩn 11 Batchim đôi' : '+ Hiện 11 Batchim đôi (겹받침)'}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {COMMON_BATCHIM_CONSONANTS.map((f) => (
                <button
                  key={f || 'none'}
                  type="button"
                  onClick={() => setFinal(f)}
                  className={`min-w-9 h-9 px-2 rounded-xl font-kr-sans text-base font-bold border transition-all cursor-pointer ${
                    final === f
                      ? 'bg-[#D9483B] text-white border-[#D9483B] shadow-xs'
                      : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 hover:border-rose-400'
                  }`}
                >
                  {f || 'Không'}
                </button>
              ))}
              {showDoubleBatchim &&
                DOUBLE_BATCHIM_LIST.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinal(f)}
                    className={`min-w-9 h-9 px-2 rounded-xl font-kr-sans text-base font-bold border transition-all cursor-pointer ${
                      final === f
                        ? 'bg-[#D9483B] text-white border-[#D9483B] shadow-xs'
                        : 'bg-rose-50/70 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-[#D9483B] dark:text-rose-300 hover:border-rose-500'
                    }`}
                    title="Batchim đôi (겹받침)"
                  >
                    {f}
                  </button>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Syllable Matrix: 14x10 Basic OR 19x8 Lesson 2 */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#1E3A5F] dark:text-sky-300">
              {matrixMode === '14x10'
                ? 'Bảng Ma Trận Ghép Vần Cơ Bản (14 × 10 = 140 Âm)'
                : 'Bảng Luyện Tập Toàn Diện Bài 2 (19 × 8 = 152 Âm)'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {matrixMode === '14x10'
                ? 'Chạm vào bất kỳ ô nào để nghe phát âm bản xứ ngay lập tức (100% offline).'
                : 'Đủ 19 phụ âm (Thường · Bật hơi · Căng) × 8 nguyên âm chính. Chú ý 시/씨 đọc cong lưỡi nhẹ ("shi/sshi").'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex rounded-xl bg-stone-100 dark:bg-slate-800 p-0.5 border border-stone-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setMatrixMode('14x10')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  matrixMode === '14x10'
                    ? 'bg-[#1E3A5F] text-white dark:bg-sky-600'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                14 × 10 Cơ bản
              </button>
              <button
                type="button"
                onClick={() => setMatrixMode('19x8')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  matrixMode === '19x8'
                    ? 'bg-[#1E3A5F] text-white dark:bg-sky-600'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                19 × 8 Bài 2
              </button>
            </div>
            <button
              type="button"
              onClick={() => setMatrixHandwriting((v) => !v)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                matrixHandwriting
                  ? 'bg-[#D9483B] text-white border-[#D9483B]'
                  : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {matrixHandwriting ? 'Đang xem kiểu Viết tay' : 'Chuyển bảng sang Viết tay'}
            </button>
          </div>
        </div>

        {matrixMode === '14x10' ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-center min-w-[540px]">
              <thead>
                <tr>
                  <th className="p-1.5 text-xs text-slate-400 border-b border-stone-200 dark:border-slate-700">
                    P/N
                  </th>
                  {BASIC_VOWELS_10.map((v) => (
                    <th
                      key={v}
                      className="p-1.5 font-kr-sans text-base font-bold text-emerald-700 dark:text-emerald-400 border-b border-stone-200 dark:border-slate-700"
                    >
                      {v}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BASIC_CONSONANTS_14.map((c, cIdx) => (
                  <tr
                    key={c}
                    className="border-b border-stone-100 dark:border-slate-800/80 last:border-b-0"
                  >
                    <th className="p-1.5 font-kr-sans text-base font-bold text-sky-800 dark:text-sky-300 bg-stone-50/70 dark:bg-slate-800/40">
                      {c}
                    </th>
                    {BASIC_VOWELS_10.map((v, vIdx) => {
                      const syl = composeHangul(c, v) ?? '';
                      const compactVi = vietnameseSyllableApprox(c, v, '', { compact: true });
                      return (
                        <td key={v} className="p-1">
                          <button
                            type="button"
                            onClick={() =>
                              void playAudioKey(`syl_${cIdx}_${vIdx}`, 1.0, syl)
                            }
                            className="w-full py-1.5 rounded-lg hover:bg-[#1E3A5F] hover:text-white dark:hover:bg-sky-600 transition-colors cursor-pointer group flex flex-col items-center leading-tight"
                          >
                            <span
                              className={
                                matrixHandwriting
                                  ? 'font-kr-pen text-xl'
                                  : 'font-kr-sans text-base font-semibold'
                              }
                            >
                              {syl}
                            </span>
                            <span className="text-[10px] text-slate-500 dark:text-slate-400 group-hover:text-sky-100 mt-0.5">
                              {compactVi}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 dark:bg-sky-900/50 dark:text-sky-200 font-semibold">
                Phụ âm thường (ㄱ–ㅈ): tông trầm nhẹ
              </span>
              <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200 font-semibold">
                Bật hơi + ㅎ (ㅊ ㅋ ㅌ ㅍ ㅎ): tông cao + bật gió
              </span>
              <span className="px-2 py-0.5 rounded-md bg-rose-100 text-[#D9483B] dark:bg-rose-950/60 dark:text-rose-300 font-semibold">
                Phụ âm căng (ㄲ ㄸ ㅃ ㅆ ㅉ): căng sắc, không gió
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-center min-w-[780px]">
                <thead>
                  <tr>
                    <th className="p-1.5 text-xs text-slate-400 border-b border-stone-200 dark:border-slate-700">
                      N / P
                    </th>
                    {LESSON2_CONSONANTS_19.map((c, idx) => {
                      const band =
                        idx < 9
                          ? 'text-sky-800 dark:text-sky-300 bg-sky-50/70 dark:bg-sky-950/30'
                          : idx < 14
                            ? 'text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30'
                            : 'text-[#D9483B] dark:text-rose-300 bg-rose-50/70 dark:bg-rose-950/30';
                      return (
                        <th
                          key={c}
                          className={`p-1.5 font-kr-sans text-sm font-bold border-b border-stone-200 dark:border-slate-700 ${band}`}
                        >
                          {c}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {LESSON2_VOWELS_8.map((v) => (
                    <tr
                      key={v}
                      className="border-b border-stone-100 dark:border-slate-800/80 last:border-b-0"
                    >
                      <th className="p-1.5 font-kr-sans text-base font-bold text-emerald-700 dark:text-emerald-400 bg-stone-50/70 dark:bg-slate-800/40">
                        {v}
                      </th>
                      {LESSON2_CONSONANTS_19.map((c) => {
                        const syl = composeHangul(c, v) ?? '';
                        return (
                          <td key={`${v}-${c}`} className="p-0.5">
                            <button
                              type="button"
                              onClick={() => void playKoreanText(syl, 1.0)}
                              className="w-full py-1.5 rounded-lg hover:bg-[#1E3A5F] hover:text-white dark:hover:bg-sky-600 transition-colors cursor-pointer"
                            >
                              <span
                                className={
                                  matrixHandwriting
                                    ? 'font-kr-pen text-lg'
                                    : 'font-kr-sans text-sm font-semibold'
                                }
                              >
                                {syl}
                              </span>
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
