export const INITIAL_CONSONANTS = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
] as const;

export const MEDIAL_VOWELS = [
  'ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ',
  'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ',
] as const;

// 28 entries; index 0 means no final batchim
export const FINAL_CONSONANTS = [
  '', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ',
  'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
] as const;

export const BASIC_CONSONANTS_14 = [
  'ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ',
  'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
] as const;

export const BASIC_VOWELS_10 = [
  'ㅏ', 'ㅑ', 'ㅓ', 'ㅕ', 'ㅗ',
  'ㅛ', 'ㅜ', 'ㅠ', 'ㅡ', 'ㅣ',
] as const;

export const COMMON_BATCHIM_CONSONANTS = [
  '', 'ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ', 'ㄲ', 'ㅆ',
] as const;

const INITIAL_ROMAN: Record<string, string> = {
  ㄱ: 'g', ㄲ: 'kk', ㄴ: 'n', ㄷ: 'd', ㄸ: 'tt', ㄹ: 'r',
  ㅁ: 'm', ㅂ: 'b', ㅃ: 'pp', ㅅ: 's', ㅆ: 'ss', ㅇ: '',
  ㅈ: 'j', ㅉ: 'jj', ㅊ: 'ch', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 'h',
};

const MEDIAL_ROMAN: Record<string, string> = {
  ㅏ: 'a', ㅐ: 'ae', ㅑ: 'ya', ㅒ: 'yae', ㅓ: 'eo', ㅔ: 'e',
  ㅕ: 'yeo', ㅖ: 'ye', ㅗ: 'o', ㅘ: 'wa', ㅙ: 'wae', ㅚ: 'oe',
  ㅛ: 'yo', ㅜ: 'u', ㅝ: 'wo', ㅞ: 'we', ㅟ: 'wi', ㅠ: 'yu',
  ㅡ: 'eu', ㅢ: 'ui', ㅣ: 'i',
};

const FINAL_ROMAN: Record<string, string> = {
  '': '', ㄱ: 'k', ㄲ: 'k', ㄳ: 'k', ㄴ: 'n', ㄵ: 'n', ㄶ: 'n',
  ㄷ: 't', ㄹ: 'l', ㄺ: 'k', ㄻ: 'm', ㄼ: 'l', ㄽ: 'l', ㄾ: 'l',
  ㄿ: 'p', ㅀ: 'l', ㅁ: 'm', ㅂ: 'p', ㅄ: 'p', ㅅ: 't', ㅆ: 't',
  ㅇ: 'ng', ㅈ: 't', ㅊ: 't', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 't',
};

export function composeHangul(
  initial: string,
  medial: string,
  final = ''
): string | null {
  const iIdx = (INITIAL_CONSONANTS as readonly string[]).indexOf(initial);
  const mIdx = (MEDIAL_VOWELS as readonly string[]).indexOf(medial);
  const fIdx = (FINAL_CONSONANTS as readonly string[]).indexOf(final);
  if (iIdx < 0 || mIdx < 0 || fIdx < 0) return null;
  const code = 0xac00 + iIdx * 588 + mIdx * 28 + fIdx;
  return String.fromCharCode(code);
}

export function decomposeHangul(
  syllable: string
): { initial: string; medial: string; final: string } | null {
  if (!syllable || syllable.length === 0) return null;
  const code = syllable.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) return null;
  const offset = code - 0xac00;
  const iIdx = Math.floor(offset / 588);
  const mIdx = Math.floor((offset % 588) / 28);
  const fIdx = offset % 28;
  return {
    initial: INITIAL_CONSONANTS[iIdx],
    medial: MEDIAL_VOWELS[mIdx],
    final: FINAL_CONSONANTS[fIdx],
  };
}

export type SyllableLayoutType =
  | 'horizontal'     // Phụ âm trái + nguyên âm phải (가)
  | 'vertical'       // Phụ âm trên + nguyên âm dưới (고)
  | 'complex'        // Phụ âm ôm bởi nguyên âm ghép (과)
  | 'horizontal_bat' // 한
  | 'vertical_bat'   // 공
  | 'complex_bat';   // 관

const VERTICAL_MEDIALS = new Set(['ㅗ', 'ㅛ', 'ㅜ', 'ㅠ', 'ㅡ']);
const COMPLEX_MEDIALS = new Set(['ㅘ', 'ㅙ', 'ㅚ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅢ']);

export function getSyllableLayout(
  medial: string,
  hasFinal: boolean
): SyllableLayoutType {
  if (COMPLEX_MEDIALS.has(medial)) {
    return hasFinal ? 'complex_bat' : 'complex';
  }
  if (VERTICAL_MEDIALS.has(medial)) {
    return hasFinal ? 'vertical_bat' : 'vertical';
  }
  return hasFinal ? 'horizontal_bat' : 'horizontal';
}

export function romanizeSyllable(
  initial: string,
  medial: string,
  final = ''
): string {
  let i = INITIAL_ROMAN[initial] ?? '';
  const m = MEDIAL_ROMAN[medial] ?? '';
  const f = FINAL_ROMAN[final] ?? '';
  // Adjust siot + y/i palatalization hint
  if (initial === 'ㅅ' && ['i', 'ya', 'yeo', 'yo', 'yu'].includes(m)) {
    i = 'sh';
  }
  return `${i}${m}${f}`;
}
