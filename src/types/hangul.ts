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

export interface BatchimExtraWord {
  word: string;
  phonetic: string;
  viReading: string;
  meaningVi: string;
  note?: string;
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
  extraWords?: BatchimExtraWord[];
}

export interface BatchimNeutralizationDrill {
  id: string;
  repSound: string;
  unifiedSyllable: string;
  viReading: string;
  pairs: { open: string; closed: string }[];
  explanation: string;
}

export interface ConsonantTriple {
  id: string;
  base: string;
  aspirated: string;
  tense: string;
  tip: string;
}

export type PitchPatternId =
  | 'huyen_ngang'
  | 'ngang_ngang'
  | 'nang_ngang'
  | 'sac_ngang';

export interface BeginnerWord {
  id: string;
  word: string;
  phoneticKr?: string;
  romanization: string;
  viReading: string;
  meaningVi: string;
  tier: 1 | 2 | 3;
  audioKey?: string;
  lessonNumber?: number;
  pitchPattern?: PitchPatternId;
  note?: string;
}

export interface PitchRuleExample {
  word: string;
  slideReading: string;
  contour: string;
  meaningVi: string;
  note?: string;
}

export interface PitchAccentRule {
  id: PitchPatternId;
  lessonNumber: 3 | 5;
  title: string;
  badge: string;
  consonants: string[];
  batchimCondition: string;
  summary: string;
  tip: string;
  examples: PitchRuleExample[];
}

export interface PronunciationRuleExample {
  word: string;
  phonetic: string;
  meaningVi: string;
  note?: string;
  wrongReading?: string;
}

export interface PronunciationSubRule {
  id: string;
  formula: string;
  explanation?: string;
  examples: PronunciationRuleExample[];
}

export interface PronunciationRule {
  id: string;
  number: number;
  titleVi: string;
  titleKr: string;
  priority: 'core' | 'important' | 'advanced';
  summary: string;
  teacherTip: string;
  subRules: PronunciationSubRule[];
}

export interface ConversationPhrase {
  id: string;
  korean: string;
  phonetic: string;
  pitchGuide: string;
  viApprox: string;
  meaningVi: string;
  usageNote: string;
  register?: 'polite' | 'formal' | 'command';
  antonymOf?: string;
}

export interface DialoguePair {
  id: string;
  situation: string;
  speakerA: {
    role: string;
    korean: string;
    phonetic: string;
    meaningVi: string;
  };
  speakerB: {
    role: string;
    korean: string;
    phonetic: string;
    meaningVi: string;
  };
  formalAlternative?: {
    korean: string;
    phonetic: string;
    meaningVi: string;
  };
  culturalTip: string;
}

export interface CourseLessonMeta {
  lessonNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  titleKr: string;
  titleVi: string;
  durationLabel: string;
  summary: string;
  highlights: string[];
  targetSection: LearnSectionId;
  practiceFilter?: PracticeFilter;
}

export type LearnSectionId =
  | 'course_map'
  | 'basic_vowel'
  | 'basic_consonant'
  | 'double_consonant'
  | 'compound_vowel'
  | 'batchim'
  | 'pitch_rules'
  | 'pronunciation_rules'
  | 'conversations'
  | 'words';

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
  completedLessons?: number[];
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
  | 'batchim_words'
  | 'pitch_accent'
  | 'pronunciation_rules'
  | 'greetings_classroom';

export type PracticeQuestionType =
  | 'audio_to_char'
  | 'print_to_reading'
  | 'handwriting_to_char'
  | 'syllable_build'
  | 'blind_write'
  | 'pronunciation_rule_quiz'
  | 'pitch_accent_quiz'
  | 'conversation_quiz';

export type AppTab = 'learn' | 'write' | 'syllables' | 'practice' | 'progress';
