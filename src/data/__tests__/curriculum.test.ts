import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { HANGUL_LETTERS, LETTER_BY_ID } from '../hangulLetters';
import { BATCHIM_GROUPS, BEGINNER_WORDS } from '../batchimAndWords';
import {
  CLASSROOM_EXPRESSIONS,
  COURSE_LESSONS,
  DOUBLE_BATCHIM_11,
  GREETING_DIALOGUES,
  PITCH_ACCENT_RULES,
  PRONUNCIATION_RULES,
} from '../starterCourse';
import { AUDIO_KEY_TO_PATH } from '../audioManifest';
import { sampleSvgPath } from '../../utils/strokeEvaluator';

const rawPublicPath = decodeURIComponent(new URL('../../../public', import.meta.url).pathname);
const PUBLIC_DIR = /^\/[A-Za-z]:/.test(rawPublicPath) ? rawPublicPath.slice(1) : rawPublicPath;

describe('Curriculum & Offline Assets Integrity', () => {
  it('contains all 40 Hangul letters in exact category counts', () => {
    expect(HANGUL_LETTERS).toHaveLength(40);
    expect(HANGUL_LETTERS.filter((l) => l.category === 'basic_vowel')).toHaveLength(10);
    expect(HANGUL_LETTERS.filter((l) => l.category === 'basic_consonant')).toHaveLength(14);
    expect(HANGUL_LETTERS.filter((l) => l.category === 'double_consonant')).toHaveLength(5);
    expect(HANGUL_LETTERS.filter((l) => l.category === 'compound_vowel')).toHaveLength(11);
  });

  it('provides multiple writing variants for letters with print vs handwriting differences', () => {
    const multiIds = [
      'hieut',
      'jieut',
      'chieut',
      'rieul',
      'siot',
      'bieup',
      'mieum',
      'giyeok',
      'kieuk',
      'a',
      'eo',
    ];
    for (const id of multiIds) {
      expect(LETTER_BY_ID[id]).toBeDefined();
      expect(LETTER_BY_ID[id].variants.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('has valid non-empty SVG stroke paths for every variant of every letter', () => {
    for (const letter of HANGUL_LETTERS) {
      expect(letter.variants.length).toBeGreaterThanOrEqual(1);
      for (const variant of letter.variants) {
        expect(variant.strokes.length).toBeGreaterThanOrEqual(1);
        for (const stroke of variant.strokes) {
          const pts = sampleSvgPath(stroke.d, 10);
          expect(pts.length).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });

  it('resolves every audio key to a real non-empty .m4a file on disk', () => {
    const requiredKeys = new Set<string>();
    for (const l of HANGUL_LETTERS) {
      requiredKeys.add(l.audioSoundKey);
      if (l.audioNameKey) requiredKeys.add(l.audioNameKey);
    }
    for (const b of BATCHIM_GROUPS) {
      requiredKeys.add(b.exampleAudioKey);
      requiredKeys.add(b.exampleWordAudioKey);
    }
    for (const w of BEGINNER_WORDS) {
      if (w.audioKey) requiredKeys.add(w.audioKey);
    }

    for (const key of requiredKeys) {
      const rel = AUDIO_KEY_TO_PATH[key];
      expect(rel, `Missing manifest entry for ${key}`).toBeDefined();
      const diskPath = path.join(PUBLIC_DIR, rel.replace(/^\//, ''));
      expect(fs.existsSync(diskPath), `Missing audio file ${diskPath}`).toBe(true);
      const stat = fs.statSync(diskPath);
      expect(stat.size).toBeGreaterThan(1500);
    }

    // Ensure distinct audio files do not contain identical silent/stub payloads
    const sampleKeys = ['v_a', 'c_hieut_sound', 'w_annyeonghaseyo', 'bat_word_chaek', 'c_giyeok_name'];
    const samplePayloads = new Set(
      sampleKeys.map((k) => {
        const diskPath = path.join(PUBLIC_DIR, AUDIO_KEY_TO_PATH[k].replace(/^\//, ''));
        return Array.from(fs.readFileSync(diskPath)).join(',');
      })
    );
    expect(samplePayloads.size).toBe(sampleKeys.length);
  });

  it('contains complete 8-lesson starter course curriculum data', () => {
    expect(COURSE_LESSONS).toHaveLength(8);
    expect(COURSE_LESSONS.map((l) => l.lessonNumber)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);

    expect(DOUBLE_BATCHIM_11).toHaveLength(11);

    expect(PITCH_ACCENT_RULES).toHaveLength(4);
    const totalPitchExamples = PITCH_ACCENT_RULES.reduce((s, r) => s + r.examples.length, 0);
    expect(totalPitchExamples).toBe(35);

    expect(PRONUNCIATION_RULES).toHaveLength(9);
    const allPronExamples = PRONUNCIATION_RULES.flatMap((r) =>
      r.subRules.flatMap((sub) => sub.examples)
    );
    expect(allPronExamples.length).toBeGreaterThanOrEqual(85);
    for (const ex of allPronExamples) {
      expect(ex.phonetic.startsWith('[')).toBe(true);
      expect(ex.phonetic.endsWith(']')).toBe(true);
    }

    expect(GREETING_DIALOGUES).toHaveLength(4);
    const classroomCount = CLASSROOM_EXPRESSIONS.reduce((s, g) => s + g.items.length, 0);
    expect(classroomCount).toBe(18);
  });
});
