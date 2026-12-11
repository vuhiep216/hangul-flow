export type LetterCategory =
  | 'basic_vowel'
  | 'basic_consonant'
  | 'double_consonant'
  | 'compound_vowel';

export interface StrokePath {
  d: string;
  startPoint: [number, number];
  directionHint?: string;
}

export type WritingVariantId =
  | 'print'
  | 'handwriting_common'
  | 'handwriting_fast'
  | 'serif';

export interface WritingVariant {
  id: WritingVariantId;
  label: string;
  badge: string;
  description: string;
  watchOutTip?: string;
  strokes: StrokePath[];
}

export interface ExampleSyllable {
  text: string;
  reading: string;
  viReading?: string;
  meaning?: string;
}

export interface HangulLetter {
  id: string;
  char: string;
  category: LetterCategory;
  nameKr: string;
  nameVi: string;
  romanization: string;
  viApproxShort: string;
  vietnameseApprox: string;
  mouthGuide: string;
  mnemonic: string;
  audioSoundKey: string;
  audioNameKey?: string;
  confusableWith?: string[];
  variants: WritingVariant[];
  exampleSyllables: ExampleSyllable[];
}

export interface BatchimGroup {
  id: string;
  repSound: string;
  repName: string;
  members: string[];
  romanization: string;
  vietnameseTip: string;
  exampleSyllable: string;
  exampleSyllableVi: string;
  exampleAudioKey: string;
  exampleWord: string;
  exampleWordReading: string;
  exampleWordVi: string;
  exampleWordMeaning: string;
  exampleWordAudioKey: string;
}

export interface ConsonantTriple {
  id: string;
  base: string;
  aspirated: string;
  tense: string;
  tip: string;
}

export interface BeginnerWord {
  id: string;
  word: string;
  romanization: string;
  viReading: string;
  meaningVi: string;
  tier: 1 | 2 | 3;
  audioKey: string;
  note?: string;
}

export type MasteryLevel = 'new' | 'learning' | 'familiar' | 'mastered';

export interface SrsCardState {
  letterId: string;
  interval: number; // days
  easeFactor: number;
  repetitions: number;
  nextReviewAt: number; // epoch ms
  correctCount: number;
  wrongCount: number;
  lastReviewedAt?: number;
}

export interface UserProgressData {
  version: 1;
  cards: Record<string, SrsCardState>;
  streak: number;
  lastStudyDate: string | null; // YYYY-MM-DD
  totalReviews: number;
  totalCorrect: number;
  theme: 'light' | 'dark';
}

export type PracticeFilter =
  | 'smart'
  | 'vowels'
  | 'consonants'
  | 'confusables'
  | 'handwriting'
  | 'batchim_words';

export type PracticeQuestionType =
  | 'audio_to_char'
  | 'print_to_reading'
  | 'handwriting_to_char'
  | 'syllable_build'
  | 'blind_write';

export type AppTab = 'learn' | 'write' | 'syllables' | 'practice' | 'progress';
