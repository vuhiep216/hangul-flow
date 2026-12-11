import { describe, it, expect } from 'vitest';
import {
  composeHangul,
  decomposeHangul,
  getSyllableLayout,
  romanizeSyllable,
  vietnameseSyllableApprox,
} from '../hangul';

describe('Hangul Unicode composition & decomposition', () => {
  it('composes CV and CVC syllables accurately', () => {
    expect(composeHangul('ㄱ', 'ㅏ')).toBe('가');
    expect(composeHangul('ㅎ', 'ㅏ', 'ㄴ')).toBe('한');
    expect(composeHangul('ㄱ', 'ㅘ')).toBe('과');
    expect(composeHangul('ㄱ', 'ㅘ', 'ㄴ')).toBe('관');
    expect(composeHangul('ㄲ', 'ㅜ', 'ㅁ')).toBe('꿈');
  });

  it('returns null for invalid jamo inputs', () => {
    expect(composeHangul('A', 'ㅏ')).toBeNull();
    expect(composeHangul('ㄱ', 'X')).toBeNull();
  });

  it('decomposes syllables symmetrically', () => {
    expect(decomposeHangul('한')).toEqual({
      initial: 'ㅎ',
      medial: 'ㅏ',
      final: 'ㄴ',
    });
    expect(decomposeHangul('가')).toEqual({
      initial: 'ㄱ',
      medial: 'ㅏ',
      final: '',
    });
    expect(decomposeHangul('a')).toBeNull();
  });

  it('classifies syllable layouts properly', () => {
    expect(getSyllableLayout('ㅏ', false)).toBe('horizontal');
    expect(getSyllableLayout('ㅏ', true)).toBe('horizontal_bat');
    expect(getSyllableLayout('ㅗ', false)).toBe('vertical');
    expect(getSyllableLayout('ㅗ', true)).toBe('vertical_bat');
    expect(getSyllableLayout('ㅘ', false)).toBe('complex');
    expect(getSyllableLayout('ㅘ', true)).toBe('complex_bat');
  });

  it('romanizes syllables cleanly', () => {
    expect(romanizeSyllable('ㅎ', 'ㅏ', 'ㄴ')).toBe('han');
    expect(romanizeSyllable('ㅇ', 'ㅏ')).toBe('a');
    expect(romanizeSyllable('ㅅ', 'ㅣ')).toBe('shi');
  });

  it('generates natural Vietnamese phonetic approximations', () => {
    expect(vietnameseSyllableApprox('ㅎ', 'ㅏ', 'ㄴ')).toBe('han');
    expect(vietnameseSyllableApprox('ㅇ', 'ㅓ')).toBe('o/ơ');
    expect(vietnameseSyllableApprox('ㅇ', 'ㅗ')).toBe('ô');
    expect(vietnameseSyllableApprox('ㅇ', 'ㅡ')).toBe('ư');
    expect(vietnameseSyllableApprox('ㄱ', 'ㅣ')).toBe('ki');
    expect(vietnameseSyllableApprox('ㄱ', 'ㅜ')).toBe('cu');
    expect(vietnameseSyllableApprox('ㅋ', 'ㅓ')).toBe('kho (bật hơi)');
    expect(vietnameseSyllableApprox('ㅋ', 'ㅓ', '', { compact: true })).toBe('kho');
  });
});
