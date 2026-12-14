import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Volume2,
  Turtle,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  XCircle,
  Keyboard,
} from 'lucide-react';
import { HANGUL_LETTERS } from '../../data/hangulLetters';
import { BEGINNER_WORDS } from '../../data/batchimAndWords';
import {
  CLASSROOM_EXPRESSIONS,
  PITCH_ACCENT_RULES,
  PRONUNCIATION_RULES,
} from '../../data/starterCourse';
import type {
  HangulLetter,
  PracticeFilter,
  PracticeQuestionType,
  SrsCardState,
} from '../../types/hangul';
import { filterLettersForPractice } from '../../utils/srs';
import {
  createPracticeHistory,
  pickNextPracticeLetter,
  pickNonRepeatingFromPool,
  type PracticeHistoryState,
} from '../../utils/practiceQueue';
import { playAudioKey, playKoreanText } from '../../utils/audioEngine';
import {
  BASIC_CONSONANTS_14,
  BASIC_VOWELS_10,
  composeHangul,
  decomposeHangul,
} from '../../utils/hangul';
import { WritingCanvas } from '../write/WritingCanvas';
import type { StrokeEvaluationResult } from '../../utils/strokeEvaluator';

interface PracticeViewProps {
  cards: Record<string, SrsCardState>;
  initialFilter?: PracticeFilter;
  onRecordAnswer: (letterId: string, correct: boolean) => void;
  onRecordQuizAttempt?: (correct: boolean) => void;
}

interface PracticeOption {
  id: string;
  label: string;
  sub?: string;
  isHandwritingFont?: boolean;
}

interface PracticeQuestion {
  id: string;
  type: PracticeQuestionType;
  targetLetter?: HangulLetter;
  promptTitle: string;
  promptSubtitle?: string;
  audioKey?: string;
  audioFallbackText?: string;
  displayChar?: string;
  displayFontClass?: string;
  displayVariantLabel?: string;
  displayVariantSvgD?: string[];
  options?: PracticeOption[];
  correctOptionId?: string;
  // For syllable_build
  syllableTarget?: { initial: string; medial: string; final: string; composed: string };
  initialChoices?: string[];
  medialChoices?: string[];
  explanation: string;
}

const FILTER_OPTIONS: { id: PracticeFilter; label: string }[] = [
  { id: 'smart', label: 'Thông minh (SRS)' },
  { id: 'handwriting', label: 'Thử thách Viết tay' },
  { id: 'confusables', label: 'Cặp dễ nhầm' },
  { id: 'vowels', label: 'Nguyên âm' },
  { id: 'consonants', label: 'Phụ âm' },
  { id: 'batchim_words', label: 'Từ vựng & Batchim' },
  { id: 'pitch_accent', label: 'Trọng âm Seoul (Bài 3 & 5)' },
  { id: 'pronunciation_rules', label: '9 Quy tắc biến âm (Bài 6)' },
  { id: 'greetings_classroom', label: 'Chào hỏi & Lớp học (Bài 7–8)' },
];

const SITUATIONAL_GREETING_QUESTIONS = [
  {
    prompt: 'Bạn đến nhà cô giáo chơi và chuẩn bị ra về (cô ở lại trong nhà). Bạn chào cô thế nào?',
    correct: '안녕히 계세요.',
    distractors: ['안녕히 가세요.', '괜찮아요.', '아니에요.'],
    explanation:
      'Người RA VỀ nói với người Ở LẠI là "안녕히 계세요." [안녕히 게세요] ("Ở lại bình an nhé"). Nếu nói 가세요 là bảo cô đi ra ngoài đấy!',
  },
  {
    prompt: 'Khách hàng rời cửa hàng của bạn đi về, bạn (nhân viên ở lại) chào khách thế nào?',
    correct: '안녕히 가세요.',
    distractors: ['안녕히 계세요.', '고마워요.', '미안해요.'],
    explanation:
      'Người Ở LẠI chào người RA VỀ là "안녕히 가세요." ("Đi bình an nhé"). Nếu cả hai cùng ra về cũng đều nói câu này.',
  },
  {
    prompt: 'Cách nói "Cảm ơn" trang trọng (dùng trong công sở, với bề trên/khách hàng) là câu nào?',
    correct: '감사합니다.',
    distractors: ['고마워요.', '죄송합니다.', '아니에요.'],
    explanation:
      '감사합니다 [감사함니다] là dạng trang trọng của lời cảm ơn (ㅂ gặp ㄴ biến âm thành ㅁ). 고마워요 dùng thân mật lịch sự hằng ngày.',
  },
  {
    prompt: 'Khi ai đó nói cảm ơn bạn ("고마워요."), bạn đáp lại "Không có gì" bằng câu nào?',
    correct: '아니에요.',
    distractors: ['아니요.', '괜찮아요.', '미안해요.'],
    explanation:
      'Đáp lại lời cảm ơn là "아니에요." ("Không có gì / Không phải đâu ạ"). Lưu ý phân biệt với "아니요" (= Không / No).',
  },
  {
    prompt: 'Khi ai đó lỡ dẫm vào chân bạn và nói "미안해요.", bạn đáp lại "Không sao đâu" thế nào?',
    correct: '괜찮아요.',
    distractors: ['아니에요.', '좋아요.', '고마워요.'],
    explanation:
      '"괜찮아요." đọc là [괜차나요] (Patchim đôi ㄶ gặp 아: ㅎ câm, nối ㄴ) nghĩa là "Không sao đâu".',
  },
  {
    prompt: 'Điền đuôi đúng cho câu tự giới thiệu tên có Batchim: "저는 란___." (Tôi là Lan)',
    correct: '이에요',
    distractors: ['예요', '하세요', '가세요'],
    explanation:
      'Tên "란" kết thúc bằng Batchim ㄴ nên phải đi với "-이에요" → "저는 란이에요." [저는 라니에요]. (Không Batchim mới dùng -예요).',
  },
];

const HANDWRITING_FONTS = ['font-kr-pen', 'font-kr-casual'] as const;

const ALL_BASIC_SYLLABLES = BASIC_CONSONANTS_14.flatMap((c, cIdx) =>
  BASIC_VOWELS_10.map((v, vIdx) => ({
    c,
    v,
    cIdx,
    vIdx,
    composed: composeHangul(c, v) ?? '가',
  }))
);

function pickDistractors(
  target: HangulLetter,
  pool: HangulLetter[],
  count: number
): HangulLetter[] {
  const result: HangulLetter[] = [];
  const used = new Set<string>([target.id]);

  // Prioritize confusable letters first for sharper training
  if (target.confusableWith) {
    for (const cid of target.confusableWith) {
      if (result.length >= count) break;
      const found = HANGUL_LETTERS.find((l) => l.id === cid);
      if (found && !used.has(found.id)) {
        result.push(found);
        used.add(found.id);
      }
    }
  }

  const sameCat = pool
    .filter((l) => !used.has(l.id) && l.category === target.category)
    .sort(() => Math.random() - 0.5);
  for (const l of sameCat) {
    if (result.length >= count) break;
    result.push(l);
    used.add(l.id);
  }

  const rest = HANGUL_LETTERS.filter((l) => !used.has(l.id)).sort(
    () => Math.random() - 0.5
  );
  for (const l of rest) {
    if (result.length >= count) break;
    result.push(l);
    used.add(l.id);
  }
  return result;
}

function buildQuestion(
  filter: PracticeFilter,
  cards: Record<string, SrsCardState>,
  stepCount: number,
  history: PracticeHistoryState
): { question: PracticeQuestion; nextHistory: PracticeHistoryState } {
  // Batchim & Words mode
  if (filter === 'batchim_words') {
    const { item: word, nextHistory } = pickNonRepeatingFromPool(
      'batchim_words',
      BEGINNER_WORDS,
      (w) => w.id,
      history
    );
    const distractors = BEGINNER_WORDS.filter((w) => w.id !== word.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const askAudio = stepCount % 2 === 0;
    const options: PracticeOption[] = [word, ...distractors]
      .sort(() => Math.random() - 0.5)
      .map((w) => ({
        id: w.id,
        label: askAudio ? w.word : `${w.meaningVi} [${w.romanization}]`,
        sub: askAudio ? w.meaningVi : w.phoneticKr,
      }));
    return {
      question: {
        id: `q-${Date.now()}-${stepCount}`,
        type: askAudio ? 'audio_to_char' : 'print_to_reading',
        promptTitle: askAudio
          ? 'Nghe từ vựng và chọn đúng chữ Hàn:'
          : 'Từ tiếng Hàn này đọc và hiểu là gì?',
        audioKey: word.audioKey,
        audioFallbackText: word.word,
        displayChar: askAudio ? undefined : word.word,
        displayFontClass: stepCount % 3 === 0 ? 'font-kr-pen' : 'font-kr-sans',
        options,
        correctOptionId: word.id,
        explanation: `${word.word}${word.phoneticKr ? ` ${word.phoneticKr}` : ''} (đọc: "${word.viReading}" · [${word.romanization}]) nghĩa là "${word.meaningVi}"${
          word.note ? ` (${word.note})` : ''
        }.`,
      },
      nextHistory,
    };
  }

  // Pitch Accent Rules (Lessons 3 & 5)
  if (filter === 'pitch_accent') {
    const allItems = PITCH_ACCENT_RULES.flatMap((rule) =>
      rule.examples.map((ex) => ({ rule, ex }))
    );
    const { item: picked, nextHistory } = pickNonRepeatingFromPool(
      'pitch_accent',
      allItems,
      (x) => `${x.rule.id}:${x.ex.word}`,
      history
    );
    const options: PracticeOption[] = PITCH_ACCENT_RULES.map((r) => ({
      id: r.id,
      label: r.title.replace(/^\d+\.\s*/, ''),
      sub: `${r.badge} · Bài ${r.lessonNumber}`,
    }));
    return {
      question: {
        id: `q-${Date.now()}-${stepCount}`,
        type: 'pitch_accent_quiz',
        promptTitle: `Từ "${picked.ex.word}" (${picked.ex.meaningVi}) đọc theo quy tắc trọng âm nào?`,
        promptSubtitle: 'Dựa vào phụ âm đầu của âm tiết 1 và xem có Batchim tắc (-k, -t, -p) hay không',
        audioFallbackText: picked.ex.word,
        displayChar: picked.ex.word,
        displayFontClass: 'font-kr-sans',
        options,
        correctOptionId: picked.rule.id,
        explanation: `${picked.ex.word} đọc "${picked.ex.slideReading}" (${picked.ex.contour}) theo ${picked.rule.title}. ${picked.rule.summary}`,
      },
      nextHistory,
    };
  }

  // 9 Pronunciation Rules (Lesson 6)
  if (filter === 'pronunciation_rules') {
    const allItems = PRONUNCIATION_RULES.flatMap((rule) =>
      rule.subRules.flatMap((sub) =>
        sub.examples.map((ex) => ({ rule, sub, ex }))
      )
    );
    const { item: picked, nextHistory } = pickNonRepeatingFromPool(
      'pronunciation_rules',
      allItems,
      (x) => `${x.rule.id}:${x.ex.word}`,
      history
    );
    const rawDistractors = new Set<string>();
    if (picked.ex.wrongReading && picked.ex.wrongReading !== picked.ex.phonetic) {
      rawDistractors.add(picked.ex.wrongReading);
    }
    const literal = `[${picked.ex.word}]`;
    if (literal !== picked.ex.phonetic) {
      rawDistractors.add(literal);
    }
    const otherPhonetics = allItems
      .filter((x) => x.ex.phonetic !== picked.ex.phonetic)
      .sort(() => Math.random() - 0.5);
    for (const item of otherPhonetics) {
      if (rawDistractors.size >= 3) break;
      if (item.ex.word.length === picked.ex.word.length || rawDistractors.size >= 2) {
        rawDistractors.add(item.ex.phonetic);
      }
    }
    const distractors = Array.from(rawDistractors).slice(0, 3);
    const options: PracticeOption[] = [
      { id: picked.ex.phonetic, label: picked.ex.phonetic },
      ...distractors.map((d, i) => ({
        id: `d_${i}_${d}`,
        label: d,
      })),
    ].sort(() => Math.random() - 0.5);

    return {
      question: {
        id: `q-${Date.now()}-${stepCount}`,
        type: 'pronunciation_rule_quiz',
        promptTitle: `Áp dụng Quy tắc phát âm Bài 6, từ "${picked.ex.word}" (${picked.ex.meaningVi}) đọc chuẩn là gì?`,
        promptSubtitle: `Gợi ý: Quy tắc ${picked.rule.number} (${picked.rule.titleVi})`,
        audioFallbackText: picked.ex.word,
        displayChar: picked.ex.word,
        displayFontClass: 'font-kr-sans',
        options,
        correctOptionId: picked.ex.phonetic,
        explanation: `${picked.ex.word} → ${picked.ex.phonetic} (${picked.ex.meaningVi}). Quy tắc ${picked.rule.number}: ${picked.sub.formula}.${
          picked.ex.note ? ` (${picked.ex.note})` : ''
        }`,
      },
      nextHistory,
    };
  }

  // Greetings & Classroom Expressions (Lessons 7 & 8)
  if (filter === 'greetings_classroom') {
    const allClassItems = CLASSROOM_EXPRESSIONS.flatMap((g) => g.items);
    if (stepCount % 2 === 0) {
      const { item: q, nextHistory } = pickNonRepeatingFromPool(
        'greetings_situational',
        SITUATIONAL_GREETING_QUESTIONS,
        (x) => x.prompt,
        history
      );
      const options: PracticeOption[] = [
        { id: q.correct, label: q.correct },
        ...q.distractors.map((d) => ({ id: d, label: d })),
      ].sort(() => Math.random() - 0.5);
      return {
        question: {
          id: `q-${Date.now()}-${stepCount}`,
          type: 'conversation_quiz',
          promptTitle: q.prompt,
          promptSubtitle: 'Giao tiếp nhập môn (Bài 7)',
          audioFallbackText: q.correct,
          options,
          correctOptionId: q.correct,
          explanation: q.explanation,
        },
        nextHistory,
      };
    }

    const { item, nextHistory } = pickNonRepeatingFromPool(
      'greetings_classroom_items',
      allClassItems,
      (x) => x.id,
      history
    );
    const distractors = allClassItems
      .filter((x) => x.id !== item.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options: PracticeOption[] = [item, ...distractors]
      .sort(() => Math.random() - 0.5)
      .map((x) => ({
        id: x.id,
        label: x.meaningVi,
        sub: x.phonetic,
      }));
    return {
      question: {
        id: `q-${Date.now()}-${stepCount}`,
        type: 'conversation_quiz',
        promptTitle: 'Câu dùng trong lớp học này có nghĩa là gì?',
        promptSubtitle: 'Từ vựng lớp học 교실용어 (Bài 8)',
        audioFallbackText: item.korean,
        displayChar: item.korean,
        displayFontClass: 'font-kr-sans',
        options,
        correctOptionId: item.id,
        explanation: `${item.korean} ${item.phonetic} (${item.viApprox}) nghĩa là "${item.meaningVi}". ${item.usageNote}`,
      },
      nextHistory,
    };
  }

  const pool = filterLettersForPractice(HANGUL_LETTERS, filter);

  // Rotate question types
  const types: PracticeQuestionType[] =
    filter === 'handwriting'
      ? ['handwriting_to_char', 'blind_write', 'handwriting_to_char', 'audio_to_char']
      : ['audio_to_char', 'print_to_reading', 'handwriting_to_char', 'syllable_build', 'blind_write'];
  const qType = types[stepCount % types.length];

  if (qType === 'syllable_build') {
    const { item: sylPick, nextHistory } = pickNonRepeatingFromPool(
      'syllable_build',
      ALL_BASIC_SYLLABLES,
      (s) => s.composed,
      history
    );
    const { c, v, cIdx, vIdx, composed } = sylPick;
    const cChoices = Array.from(
      new Set([
        c,
        ...BASIC_CONSONANTS_14.filter((x) => x !== c)
          .sort(() => Math.random() - 0.5)
          .slice(0, 5),
      ])
    ).sort(() => Math.random() - 0.5);
    const vChoices = Array.from(
      new Set([
        v,
        ...BASIC_VOWELS_10.filter((x) => x !== v)
          .sort(() => Math.random() - 0.5)
          .slice(0, 5),
      ])
    ).sort(() => Math.random() - 0.5);

    return {
      question: {
        id: `q-${Date.now()}-${stepCount}`,
        type: 'syllable_build',
        targetLetter: HANGUL_LETTERS.find((l) => l.char === c) ?? pool[0],
        promptTitle: 'Nghe âm tiết và ghép đúng Phụ âm + Nguyên âm:',
        audioKey: `syl_${cIdx}_${vIdx}`,
        audioFallbackText: composed,
        syllableTarget: { initial: c, medial: v, final: '', composed },
        initialChoices: cChoices,
        medialChoices: vChoices,
        explanation: `Âm "${composed}" được ghép từ phụ âm ${c} + nguyên âm ${v}.`,
      },
      nextHistory,
    };
  }

  if (qType === 'blind_write') {
    const { letter: target, nextHistory } = pickNextPracticeLetter(
      pool,
      cards,
      history,
      { isBlindWrite: true }
    );
    const handVariant =
      target.variants.find((v) => v.id !== 'print') ?? target.variants[0];
    return {
      question: {
        id: `q-${Date.now()}-${stepCount}`,
        type: 'blind_write',
        targetLetter: target,
        promptTitle: `Nghe âm "${target.viApproxShort}" [${target.romanization}] và tự viết lại chữ Hangul:`,
        promptSubtitle:
          target.variants.length > 1
            ? `Chấm nét khắt khe (đủ nét, đúng thứ tự & chiều bút) · Hỗ trợ cả kiểu chuẩn và ${handVariant.label.toLowerCase()}`
            : 'Chấm nét khắt khe (đủ nét, đúng thứ tự & chiều bút)',
        audioKey: target.audioSoundKey,
        audioFallbackText: target.nameKr,
        explanation: `Chữ cần viết là "${target.char}" (đọc: "${target.viApproxShort}" · [${target.romanization}]). ${target.mnemonic}`,
      },
      nextHistory,
    };
  }

  if (qType === 'handwriting_to_char') {
    const handPoolInFilter = pool.filter((l) => l.variants.length > 1);
    const effectiveHandPool =
      handPoolInFilter.length > 0
        ? handPoolInFilter
        : HANGUL_LETTERS.filter((l) => l.variants.length > 1);
    const { letter: hwTarget, nextHistory } = pickNextPracticeLetter(
      effectiveHandPool,
      cards,
      history
    );
    const hwVariant =
      hwTarget.variants.find((v) => v.id !== 'print') ?? hwTarget.variants[0];
    const distractors = pickDistractors(hwTarget, HANGUL_LETTERS, 3);
    const fontClass = HANDWRITING_FONTS[stepCount % HANDWRITING_FONTS.length];
    const useSvgVariant = stepCount % 2 === 0 && hwVariant.id !== 'print';

    const options = [hwTarget, ...distractors]
      .sort(() => Math.random() - 0.5)
      .map((l) => ({
        id: l.id,
        label: l.char,
        sub: `[${l.romanization}]`,
      }));

    return {
      question: {
        id: `q-${Date.now()}-${stepCount}`,
        type: 'handwriting_to_char',
        targetLetter: hwTarget,
        promptTitle: 'Nhìn chữ VIẾT TAY này và chọn đúng chữ chuẩn đánh máy:',
        promptSubtitle: useSvgVariant
          ? `Kiểu: ${hwVariant.label}`
          : 'Kiểu font chữ viết tay thực tế',
        audioKey: hwTarget.audioSoundKey,
        audioFallbackText: hwTarget.nameKr,
        displayChar: hwTarget.char,
        displayFontClass: fontClass,
        displayVariantLabel: hwVariant.label,
        displayVariantSvgD: useSvgVariant
          ? hwVariant.strokes.map((s) => s.d)
          : undefined,
        options,
        correctOptionId: hwTarget.id,
        explanation: `Chữ viết tay đó chính là "${hwTarget.char}" [${hwTarget.romanization}]! ${hwVariant.description}`,
      },
      nextHistory,
    };
  }

  const { letter: target, nextHistory } = pickNextPracticeLetter(pool, cards, history);
  const distractors = pickDistractors(target, pool, 3);
  if (qType === 'print_to_reading') {
    const options = [target, ...distractors]
      .sort(() => Math.random() - 0.5)
      .map((l) => ({
        id: l.id,
        label: `"${l.viApproxShort}" · [${l.romanization}]`,
        sub: `${l.nameKr} (${l.nameVi})`,
      }));
    return {
      question: {
        id: `q-${Date.now()}-${stepCount}`,
        type: 'print_to_reading',
        targetLetter: target,
        promptTitle: 'Chữ Hangul này đọc theo tiếng Việt là gì?',
        audioKey: target.audioSoundKey,
        audioFallbackText: target.nameKr,
        displayChar: target.char,
        displayFontClass: 'font-kr-sans',
        options,
        correctOptionId: target.id,
        explanation: `${target.char} (${target.nameKr}) đọc kiểu Việt: "${target.viApproxShort}" [${target.romanization}] — ${target.vietnameseApprox}.`,
      },
      nextHistory,
    };
  }

  // Default: audio_to_char
  const options = [target, ...distractors]
    .sort(() => Math.random() - 0.5)
    .map((l) => ({
      id: l.id,
      label: l.char,
      sub: l.nameKr,
    }));
  return {
    question: {
      id: `q-${Date.now()}-${stepCount}`,
      type: 'audio_to_char',
      targetLetter: target,
      promptTitle: 'Nghe phát âm và chọn đúng chữ Hangul:',
      audioKey: target.audioSoundKey,
      audioFallbackText: target.nameKr,
      options,
      correctOptionId: target.id,
      explanation: `Âm bạn vừa nghe là "${target.char}" (đọc: "${target.viApproxShort}" · [${target.romanization}]). ${target.vietnameseApprox}.`,
    },
    nextHistory,
  };
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  cards,
  initialFilter = 'smart',
  onRecordAnswer,
  onRecordQuizAttempt,
}) => {
  const [filter, setFilter] = useState<PracticeFilter>(initialFilter);
  const [stepCount, setStepCount] = useState(0);
  const [sessionStats, setSessionStats] = useState({ total: 0, correct: 0 });
  const [qState, setQState] = useState(() =>
    buildQuestion(initialFilter, cards, 0, createPracticeHistory())
  );
  const question = qState.question;

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [pickedInitial, setPickedInitial] = useState<string | null>(null);
  const [pickedMedial, setPickedMedial] = useState<string | null>(null);
  const [writeEval, setWriteEval] = useState<StrokeEvaluationResult | null>(null);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const playPromptAudio = useCallback(
    (q: PracticeQuestion, rate = 1.0) => {
      if (q.audioKey) {
        void playAudioKey(q.audioKey, rate, q.audioFallbackText);
      } else if (q.audioFallbackText) {
        void playKoreanText(q.audioFallbackText, rate);
      }
    },
    []
  );

  const nextQuestion = useCallback(
    (overrideFilter?: PracticeFilter) => {
      const f = overrideFilter ?? filter;
      const nextStep = stepCount + 1;
      const next = buildQuestion(f, cards, nextStep, qState.nextHistory);
      setStepCount(nextStep);
      setQState(next);
      setSelectedOptionId(null);
      setPickedInitial(null);
      setPickedMedial(null);
      setWriteEval(null);
      setAnswered(false);
      setIsCorrect(false);
      if (
        next.question.type === 'audio_to_char' ||
        next.question.type === 'syllable_build' ||
        next.question.type === 'blind_write'
      ) {
        setTimeout(() => playPromptAudio(next.question, 1.0), 120);
      }
    },
    [filter, stepCount, cards, qState.nextHistory, playPromptAudio]
  );

  useEffect(() => {
    if (initialFilter !== filter) {
      setFilter(initialFilter);
      const next = buildQuestion(initialFilter, cards, 0, qState.nextHistory);
      setQState(next);
      setSelectedOptionId(null);
      setPickedInitial(null);
      setPickedMedial(null);
      setWriteEval(null);
      setAnswered(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFilter]);

  const submitMultipleChoice = useCallback(
    (optId: string) => {
      if (answered) return;
      const ok = optId === question.correctOptionId;
      setSelectedOptionId(optId);
      setAnswered(true);
      setIsCorrect(ok);
      setSessionStats((s) => ({
        total: s.total + 1,
        correct: s.correct + (ok ? 1 : 0),
      }));
      if (question.targetLetter) {
        onRecordAnswer(question.targetLetter.id, ok);
      } else {
        onRecordQuizAttempt?.(ok);
      }
      // Play audio confirmation on answer
      playPromptAudio(question, 1.0);
    },
    [answered, question, onRecordAnswer, onRecordQuizAttempt, playPromptAudio]
  );

  const submitSyllableBuild = () => {
    if (answered || !pickedInitial || !pickedMedial || !question.syllableTarget) return;
    const built = composeHangul(pickedInitial, pickedMedial) ?? '';
    const ok = built === question.syllableTarget.composed;
    setAnswered(true);
    setIsCorrect(ok);
    setSessionStats((s) => ({
      total: s.total + 1,
      correct: s.correct + (ok ? 1 : 0),
    }));
    const dec = decomposeHangul(question.syllableTarget.composed);
    if (dec) {
      const letter = HANGUL_LETTERS.find((l) => l.char === dec.initial);
      if (letter) onRecordAnswer(letter.id, ok);
    }
    playPromptAudio(question, 1.0);
  };

  const handleCanvasEvaluated = (res: StrokeEvaluationResult) => {
    setWriteEval(res);
    if (!answered) {
      const ok = res.score >= 74 && (res.grade === 'good' || res.grade === 'excellent');
      setAnswered(true);
      setIsCorrect(ok);
      setSessionStats((s) => ({
        total: s.total + 1,
        correct: s.correct + (ok ? 1 : 0),
      }));
      if (question.targetLetter) {
        onRecordAnswer(question.targetLetter.id, ok);
      }
    }
  };

  // Keyboard shortcuts for desktop users (1-4, Space, Enter)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        playPromptAudio(question, 1.0);
      } else if (e.key === 'Enter' && answered) {
        e.preventDefault();
        nextQuestion();
      } else if (!answered && question.options && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (question.options[idx]) {
          submitMultipleChoice(question.options[idx].id);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [answered, question, nextQuestion, playPromptAudio, submitMultipleChoice]);

  const builtPreview = useMemo(() => {
    if (!pickedInitial || !pickedMedial) return null;
    return composeHangul(pickedInitial, pickedMedial);
  }, [pickedInitial, pickedMedial]);

  return (
    <div className="space-y-5">
      {/* Header + Filter Chips */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#1E3A5F] dark:text-sky-300">
              Luyện Tập Liên Tục (SRS Thông Minh)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Chữ nào bạn hay nhầm sẽ tự động lặp lại nhiều hơn để nhớ chắc lâu dài.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              Phiên này: {sessionStats.correct}/{sessionStats.total} đúng
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFilter(f.id);
                nextQuestion(f.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                filter === f.id
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] dark:bg-sky-600 dark:border-sky-600'
                  : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-7 border border-stone-200/80 dark:border-slate-800 shadow-sm space-y-5 max-w-2xl mx-auto">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-[#D9483B]" />
            {question.type === 'handwriting_to_char'
              ? 'Nhận diện chữ viết tay'
              : question.type === 'syllable_build'
                ? 'Nghe & ghép âm tiết'
                : question.type === 'blind_write'
                  ? 'Thử thách tự viết'
                  : question.type === 'print_to_reading'
                    ? 'Đọc mặt chữ'
                    : question.type === 'pitch_accent_quiz'
                      ? 'Trọng âm chuẩn Seoul'
                      : question.type === 'pronunciation_rule_quiz'
                        ? 'Quy tắc phát âm & biến âm'
                        : question.type === 'conversation_quiz'
                          ? 'Chào hỏi & Giao tiếp lớp học'
                          : 'Luyện nghe chọn chữ'}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => playPromptAudio(question, 1.0)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#172e4c] dark:bg-sky-600 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> Nghe
            </button>
            <button
              type="button"
              onClick={() => playPromptAudio(question, 0.7)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-medium cursor-pointer"
              title="Nghe chậm 0.7x"
            >
              <Turtle className="w-3.5 h-3.5 text-emerald-600" /> 0.7x
            </button>
          </div>
        </div>

        <div className="text-center space-y-2">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            {question.promptTitle}
          </h3>
          {question.promptSubtitle && (
            <p className="text-xs text-[#D9483B] dark:text-rose-400 font-medium">
              {question.promptSubtitle}
            </p>
          )}
        </div>

        {/* Display Stimulus (for reading / handwriting questions) */}
        {(question.displayChar || question.displayVariantSvgD) && (
          <div className="flex justify-center">
            <div className="min-w-36 px-5 h-36 rounded-3xl bg-[#FAF7F2] dark:bg-slate-800 border-2 border-stone-200 dark:border-slate-700 flex items-center justify-center shadow-inner">
              {question.displayVariantSvgD ? (
                <svg viewBox="0 0 100 100" className="w-28 h-28">
                  {question.displayVariantSvgD.map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="6.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#1E3A5F] dark:text-sky-300"
                    />
                  ))}
                </svg>
              ) : (
                <span
                  className={`${
                    question.displayFontClass ?? 'font-kr-sans'
                  } ${
                    (question.displayChar?.length ?? 0) > 2
                      ? 'text-4xl sm:text-5xl'
                      : 'text-7xl'
                  } font-bold text-[#1E3A5F] dark:text-sky-300 select-none`}
                >
                  {question.displayChar}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Multiple Choice Options */}
        {question.options && (
          <div className="grid grid-cols-2 gap-3">
            {question.options.map((opt, idx) => {
              const isSelected = selectedOptionId === opt.id;
              const isAnswer = opt.id === question.correctOptionId;
              let cardStyle =
                'bg-stone-50 dark:bg-slate-800/80 border-stone-200 dark:border-slate-700 hover:border-[#1E3A5F] dark:hover:border-sky-500';
              if (answered) {
                if (isAnswer) {
                  cardStyle =
                    'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                } else if (isSelected) {
                  cardStyle =
                    'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200';
                } else {
                  cardStyle = 'opacity-50 bg-stone-50 dark:bg-slate-800/40 border-stone-200 dark:border-slate-800';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={answered}
                  onClick={() => submitMultipleChoice(opt.id)}
                  className={`relative rounded-2xl p-4 border-2 transition-all text-center cursor-pointer ${cardStyle}`}
                >
                  <span className="hidden sm:inline-block absolute top-2 left-2.5 text-[10px] font-bold text-slate-400">
                    {idx + 1}
                  </span>
                  <div
                    className={`${
                      question.type === 'print_to_reading' ||
                      question.type === 'pitch_accent_quiz' ||
                      question.type === 'pronunciation_rule_quiz' ||
                      question.type === 'conversation_quiz'
                        ? 'font-kr-sans text-base sm:text-lg font-bold'
                        : 'font-kr-sans text-3xl sm:text-4xl font-bold'
                    }`}
                  >
                    {opt.label}
                  </div>
                  {opt.sub && (
                    <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {opt.sub}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Syllable Build Mode */}
        {question.type === 'syllable_build' && question.syllableTarget && (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="w-20 h-20 rounded-2xl bg-[#FAF7F2] dark:bg-slate-800 border-2 border-dashed border-stone-300 dark:border-slate-600 flex items-center justify-center font-kr-sans text-4xl font-bold text-[#1E3A5F] dark:text-sky-300">
                {builtPreview ?? '?'}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                <div>Phụ âm: {pickedInitial ?? 'Chưa chọn'}</div>
                <div>Nguyên âm: {pickedMedial ?? 'Chưa chọn'}</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-sky-700 dark:text-sky-300">
                Chọn Phụ âm:
              </div>
              <div className="flex flex-wrap gap-2">
                {question.initialChoices?.map((c) => (
                  <button
                    key={c}
                    type="button"
                    disabled={answered}
                    onClick={() => setPickedInitial(c)}
                    className={`w-11 h-11 rounded-xl font-kr-sans text-xl font-bold border cursor-pointer ${
                      pickedInitial === c
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 pt-1">
                Chọn Nguyên âm:
              </div>
              <div className="flex flex-wrap gap-2">
                {question.medialChoices?.map((v) => (
                  <button
                    key={v}
                    type="button"
                    disabled={answered}
                    onClick={() => setPickedMedial(v)}
                    className={`w-11 h-11 rounded-xl font-kr-sans text-xl font-bold border cursor-pointer ${
                      pickedMedial === v
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-stone-50 dark:bg-slate-800 border-stone-200 dark:border-slate-700'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {!answered && (
              <button
                type="button"
                disabled={!pickedInitial || !pickedMedial}
                onClick={submitSyllableBuild}
                className="w-full py-2.5 rounded-xl bg-[#1E3A5F] text-white font-semibold text-sm disabled:opacity-40 cursor-pointer"
              >
                Kiểm tra ghép âm
              </button>
            )}
          </div>
        )}

        {/* Blind Write Mode */}
        {question.type === 'blind_write' && question.targetLetter && (
          <div className="flex flex-col items-center">
            <WritingCanvas
              strokes={question.targetLetter.variants[0].strokes}
              alternateStrokeSets={question.targetLetter.variants
                .slice(1)
                .map((v) => v.strokes)}
              size={220}
              guideMode="blind"
              showModeSelector={false}
              resetKey={question.id}
              onEvaluated={handleCanvasEvaluated}
            />
            {writeEval && writeEval.score < 55 && (
              <p className="mt-2 text-xs text-slate-500">
                Gợi ý: thử chuyển sang tab "Tập Viết" để luyện thêm nét nhé!
              </p>
            )}
          </div>
        )}

        {/* Answer Feedback & Next Button */}
        {answered && (
          <div
            className={`rounded-2xl p-4 border space-y-3 ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200'
                : 'bg-rose-50 border-rose-200 text-rose-950 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-200'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="text-xs sm:text-sm leading-relaxed">
                <div className="font-bold mb-0.5">
                  {isCorrect ? 'Chính xác!' : 'Chưa đúng rồi, ghi nhớ lại nhé:'}
                </div>
                {question.explanation}
              </div>
            </div>

            <button
              type="button"
              onClick={() => nextQuestion()}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162b47] dark:bg-sky-600 cursor-pointer"
            >
              Câu tiếp theo <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="hidden sm:flex items-center justify-center gap-3 text-[11px] text-slate-400">
          <Keyboard className="w-3.5 h-3.5" />
          <span>Phím tắt: [1-4] Chọn đáp án · [Space] Nghe lại · [Enter] Câu tiếp</span>
        </div>
      </div>
    </div>
  );
};
