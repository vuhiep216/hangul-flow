import type { StrokePath, WritingVariant } from '../types/hangul';

// Helper to translate & scale a path horizontally for double consonants (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ)
function shiftX(strokes: StrokePath[], dx: number, scaleX = 0.52): StrokePath[] {
  return strokes.map((s) => {
    const tokens = s.d.trim().split(/\s+/);
    const out: string[] = [];
    let expectX = true;
    for (const tok of tokens) {
      if (/^[MLQCZ]$/i.test(tok)) {
        out.push(tok);
        expectX = true;
      } else {
        const n = Number(tok);
        if (Number.isFinite(n)) {
          out.push(expectX ? (n * scaleX + dx).toFixed(1) : String(n));
          expectX = !expectX;
        } else {
          out.push(tok);
        }
      }
    }
    return {
      d: out.join(' '),
      startPoint: [
        Number((s.startPoint[0] * scaleX + dx).toFixed(1)),
        s.startPoint[1],
      ],
      directionHint: s.directionHint,
    };
  });
}

// === VOWELS ===
const A_PRINT: StrokePath[] = [
  { d: 'M 40 16 L 40 84', startPoint: [40, 16], directionHint: 'Nét sổ thẳng từ trên xuống dưới' },
  { d: 'M 40 48 L 72 48', startPoint: [40, 48], directionHint: 'Nét ngang ngắn từ giữa thân sang phải' },
];
const A_HAND: StrokePath[] = [
  { d: 'M 40 16 Q 39 50 40 84', startPoint: [40, 16], directionHint: 'Nét sổ thẳng hơi mềm từ trên xuống' },
  { d: 'M 40 49 Q 56 46 72 44', startPoint: [40, 49], directionHint: 'Nét ngang viết tay hơi hất nhẹ lên phải' },
];

const YA_PRINT: StrokePath[] = [
  { d: 'M 40 16 L 40 84', startPoint: [40, 16], directionHint: 'Nét sổ thẳng từ trên xuống' },
  { d: 'M 40 38 L 70 38', startPoint: [40, 38], directionHint: 'Nét ngang trên sang phải' },
  { d: 'M 40 58 L 70 58', startPoint: [40, 58], directionHint: 'Nét ngang dưới sang phải' },
];
const YA_HAND: StrokePath[] = [
  { d: 'M 40 16 L 40 84', startPoint: [40, 16], directionHint: 'Nét sổ thẳng từ trên xuống' },
  { d: 'M 40 39 Q 55 36 70 34', startPoint: [40, 39], directionHint: 'Nét ngang trên hất nhẹ' },
  { d: 'M 40 59 Q 55 56 70 54', startPoint: [40, 59], directionHint: 'Nét ngang dưới hất nhẹ' },
];

const EO_PRINT: StrokePath[] = [
  { d: 'M 26 48 L 58 48', startPoint: [26, 48], directionHint: 'Nét ngang ngắn từ trái vào giữa' },
  { d: 'M 58 16 L 58 84', startPoint: [58, 16], directionHint: 'Nét sổ thẳng từ trên xuống' },
];
const EO_HAND: StrokePath[] = [
  { d: 'M 26 46 Q 42 49 58 50', startPoint: [26, 46], directionHint: 'Nét ngang hơi nghiêng nhẹ vào thân dọc' },
  { d: 'M 58 16 Q 59 50 58 84', startPoint: [58, 16], directionHint: 'Nét sổ thẳng từ trên xuống' },
];

const YEO_PRINT: StrokePath[] = [
  { d: 'M 28 38 L 58 38', startPoint: [28, 38], directionHint: 'Nét ngang trên sang phải' },
  { d: 'M 28 58 L 58 58', startPoint: [28, 58], directionHint: 'Nét ngang dưới sang phải' },
  { d: 'M 58 16 L 58 84', startPoint: [58, 16], directionHint: 'Nét sổ thẳng từ trên xuống' },
];
const YEO_HAND: StrokePath[] = [
  { d: 'M 28 36 Q 43 39 58 40', startPoint: [28, 36], directionHint: 'Nét ngang trên hơi chúi nhẹ' },
  { d: 'M 28 56 Q 43 59 58 60', startPoint: [28, 56], directionHint: 'Nét ngang dưới hơi chúi nhẹ' },
  { d: 'M 58 16 L 58 84', startPoint: [58, 16], directionHint: 'Nét sổ thẳng từ trên xuống' },
];

const O_PRINT: StrokePath[] = [
  { d: 'M 50 28 L 50 62', startPoint: [50, 28], directionHint: 'Nét sổ ngắn giữa trên xuống' },
  { d: 'M 16 62 L 84 62', startPoint: [16, 62], directionHint: 'Nét ngang dài từ trái sang phải' },
];
const O_HAND: StrokePath[] = [
  { d: 'M 48 28 Q 50 45 50 62', startPoint: [48, 28], directionHint: 'Nét sổ ngắn hơi cong nhẹ' },
  { d: 'M 16 63 Q 50 60 84 62', startPoint: [16, 63], directionHint: 'Nét ngang dài lướt tự nhiên' },
];

const YO_PRINT: StrokePath[] = [
  { d: 'M 38 28 L 38 62', startPoint: [38, 28], directionHint: 'Nét sổ trái từ trên xuống' },
  { d: 'M 62 28 L 62 62', startPoint: [62, 28], directionHint: 'Nét sổ phải từ trên xuống' },
  { d: 'M 16 62 L 84 62', startPoint: [16, 62], directionHint: 'Nét ngang dài từ trái sang phải' },
];

const U_PRINT: StrokePath[] = [
  { d: 'M 16 38 L 84 38', startPoint: [16, 38], directionHint: 'Nét ngang dài từ trái sang phải' },
  { d: 'M 50 38 L 50 74', startPoint: [50, 38], directionHint: 'Nét sổ ngắn từ giữa xuống' },
];
const U_HAND: StrokePath[] = [
  { d: 'M 16 39 Q 50 36 84 38', startPoint: [16, 39], directionHint: 'Nét ngang dài lướt nhẹ' },
  { d: 'M 50 38 Q 49 56 48 74', startPoint: [50, 38], directionHint: 'Nét sổ ngắn hơi thu nhẹ' },
];

const YU_PRINT: StrokePath[] = [
  { d: 'M 16 38 L 84 38', startPoint: [16, 38], directionHint: 'Nét ngang dài từ trái sang phải' },
  { d: 'M 38 38 L 38 74', startPoint: [38, 38], directionHint: 'Nét sổ trái xuống dưới' },
  { d: 'M 62 38 L 62 74', startPoint: [62, 38], directionHint: 'Nét sổ phải xuống dưới' },
];

const EU_PRINT: StrokePath[] = [
  { d: 'M 16 50 L 84 50', startPoint: [16, 50], directionHint: 'Một nét ngang thẳng từ trái sang phải' },
];

const I_PRINT: StrokePath[] = [
  { d: 'M 50 16 L 50 84', startPoint: [50, 16], directionHint: 'Một nét sổ thẳng từ trên xuống dưới' },
];

// === CONSONANTS ===
const GIYEOK_PRINT: StrokePath[] = [
  { d: 'M 24 26 L 74 26 L 74 78', startPoint: [24, 26], directionHint: 'Một nét liền: ngang sang phải rồi gập vuông xuống' },
];
const GIYEOK_HAND: StrokePath[] = [
  { d: 'M 24 26 L 74 26 Q 74 56 54 78', startPoint: [24, 26], directionHint: 'Kiểu viết tay / sách in: ngang rồi sổ cong mềm sang trái' },
];

const NIEUN_PRINT: StrokePath[] = [
  { d: 'M 26 24 L 26 74 L 78 74', startPoint: [26, 24], directionHint: 'Một nét liền: sổ từ trên xuống rồi gập ngang sang phải' },
];

const DIGEUT_PRINT: StrokePath[] = [
  { d: 'M 26 24 L 74 24', startPoint: [26, 24], directionHint: 'Nét 1: ngang trên từ trái sang phải' },
  { d: 'M 26 24 L 26 74 L 76 74', startPoint: [26, 24], directionHint: 'Nét 2: từ đầu trái sổ xuống rồi gập ngang sang phải' },
];

const RIEUL_PRINT: StrokePath[] = [
  { d: 'M 26 22 L 74 22 L 74 48', startPoint: [26, 22], directionHint: 'Nét 1: viết chữ ㄱ ở nửa trên' },
  { d: 'M 26 48 L 74 48', startPoint: [26, 48], directionHint: 'Nét 2: nét ngang nối ở giữa' },
  { d: 'M 26 48 L 26 76 L 76 76', startPoint: [26, 48], directionHint: 'Nét 3: viết chữ ㄴ ở nửa dưới' },
];
const RIEUL_HAND: StrokePath[] = [
  { d: 'M 26 22 L 74 22 L 26 50 L 74 50 L 26 76 L 76 76', startPoint: [26, 22], directionHint: 'Viết tay nhanh: lượn liền mạch giống chữ Z/số 2 rồi kéo đáy' },
];

const MIEUM_PRINT: StrokePath[] = [
  { d: 'M 26 24 L 26 76', startPoint: [26, 24], directionHint: 'Nét 1: cạnh dọc bên trái từ trên xuống' },
  { d: 'M 26 24 L 74 24 L 74 76', startPoint: [26, 24], directionHint: 'Nét 2: ngang trên rồi gập xuống cạnh phải' },
  { d: 'M 26 76 L 74 76', startPoint: [26, 76], directionHint: 'Nét 3: đóng cạnh đáy từ trái sang phải' },
];
const MIEUM_HAND: StrokePath[] = [
  { d: 'M 28 25 Q 25 50 28 75', startPoint: [28, 25], directionHint: 'Nét 1: sổ trái hơi bo nhẹ' },
  { d: 'M 28 25 L 72 25 Q 74 52 70 74 Q 48 76 28 75', startPoint: [28, 25], directionHint: 'Nét 2: vòng liền trên-phải-đáy (nhớ giữ góc vuông kẻo nhầm ㅇ)' },
];

const BIEUP_PRINT: StrokePath[] = [
  { d: 'M 28 20 L 28 78', startPoint: [28, 20], directionHint: 'Nét 1: cạnh dọc bên trái' },
  { d: 'M 72 20 L 72 78', startPoint: [72, 20], directionHint: 'Nét 2: cạnh dọc bên phải' },
  { d: 'M 28 48 L 72 48', startPoint: [28, 48], directionHint: 'Nét 3: ngang ở giữa' },
  { d: 'M 28 78 L 72 78', startPoint: [28, 78], directionHint: 'Nét 4: ngang đóng đáy' },
];
const BIEUP_HAND: StrokePath[] = [
  { d: 'M 26 22 L 32 76', startPoint: [26, 22], directionHint: 'Nét 1: sổ trái hơi chụm vào' },
  { d: 'M 74 22 L 68 76', startPoint: [74, 22], directionHint: 'Nét 2: sổ phải hơi chụm vào' },
  { d: 'M 29 48 L 71 48', startPoint: [29, 48], directionHint: 'Nét 3: ngang giữa' },
  { d: 'M 32 76 Q 50 79 68 76', startPoint: [32, 76], directionHint: 'Nét 4: đáy cong nhẹ tự nhiên' },
];

const SIOT_PRINT: StrokePath[] = [
  { d: 'M 50 20 Q 42 52 22 78', startPoint: [50, 20], directionHint: 'Nét 1: từ đỉnh chéo cong sang trái' },
  { d: 'M 50 40 Q 62 60 78 78', startPoint: [50, 40], directionHint: 'Nét 2: từ thân giữa chéo sang phải' },
];
const SIOT_HAND: StrokePath[] = [
  { d: 'M 54 20 Q 48 52 20 78', startPoint: [54, 20], directionHint: 'Nét 1: vuốt dài cong mềm sang trái giống chữ 人' },
  { d: 'M 43 48 Q 62 64 80 78', startPoint: [43, 48], directionHint: 'Nét 2: đặt ở lưng giữa nét 1 rồi chéo xuống phải' },
];

const IEUNG_PRINT: StrokePath[] = [
  {
    d: 'M 50 22 C 30 22 22 36 22 50 C 22 66 32 78 50 78 C 68 78 78 66 78 50 C 78 36 70 22 50 22',
    startPoint: [50, 22],
    directionHint: 'Một vòng tròn khép kín từ đỉnh vòng ngược chiều kim đồng hồ',
  },
];

const JIEUT_PRINT: StrokePath[] = [
  { d: 'M 24 26 L 76 26', startPoint: [24, 26], directionHint: 'Nét 1: ngang trên từ trái sang phải' },
  { d: 'M 50 26 Q 42 54 22 78', startPoint: [50, 26], directionHint: 'Nét 2: từ giữa nét ngang chéo xuống trái' },
  { d: 'M 50 44 Q 64 62 78 78', startPoint: [50, 44], directionHint: 'Nét 3: từ thân chéo xuống phải' },
];
const JIEUT_HAND_COMMON: StrokePath[] = [
  { d: 'M 24 26 L 74 26 Q 50 56 22 78', startPoint: [24, 26], directionHint: 'Nét 1: viết liền ngang trên rồi kéo chéo xuống trái (giống số 7)' },
  { d: 'M 49 48 Q 64 64 78 78', startPoint: [49, 48], directionHint: 'Nét 2: từ giữa thân xiên xuống phải' },
];
const JIEUT_HAND_SPLIT: StrokePath[] = [
  { d: 'M 26 26 L 74 26', startPoint: [26, 26], directionHint: 'Nét 1: nét mũ ngang trên hơi tách nhẹ' },
  { d: 'M 52 30 Q 44 56 22 78', startPoint: [52, 30], directionHint: 'Nét 2: chân trái cong giống chữ ㅅ' },
  { d: 'M 45 50 Q 64 64 78 78', startPoint: [45, 50], directionHint: 'Nét 3: chân phải tách từ thân trái' },
];

const CHIEUT_PRINT: StrokePath[] = [
  { d: 'M 38 18 L 62 18', startPoint: [38, 18], directionHint: 'Nét 1: nét ngang ngắn trên cùng' },
  { d: 'M 24 34 L 76 34', startPoint: [24, 34], directionHint: 'Nét 2: nét ngang dài' },
  { d: 'M 50 34 Q 42 58 22 80', startPoint: [50, 34], directionHint: 'Nét 3: chân chéo xuống trái' },
  { d: 'M 50 50 Q 64 66 78 80', startPoint: [50, 50], directionHint: 'Nét 4: chân chéo xuống phải' },
];
const CHIEUT_HAND_VERTICAL: StrokePath[] = [
  { d: 'M 50 14 L 50 28', startPoint: [50, 14], directionHint: 'Nét 1: nét sổ dọc ngắn trên đỉnh (rất phổ biến khi viết tay)' },
  { d: 'M 24 32 L 74 32 Q 50 58 22 80', startPoint: [24, 32], directionHint: 'Nét 2: ngang + chéo trái liền nét như số 7' },
  { d: 'M 49 52 Q 64 66 78 80', startPoint: [49, 52], directionHint: 'Nét 3: chân chéo phải' },
];
const CHIEUT_HAND_DOT: StrokePath[] = [
  { d: 'M 44 16 L 54 27', startPoint: [44, 16], directionHint: 'Nét 1: dấu chấm xiên ngắn trên đỉnh' },
  { d: 'M 24 32 L 74 32 Q 50 58 22 80', startPoint: [24, 32], directionHint: 'Nét 2: ngang + chéo trái liền nét' },
  { d: 'M 49 52 Q 64 66 78 80', startPoint: [49, 52], directionHint: 'Nét 3: chân chéo phải' },
];

const KIEUK_PRINT: StrokePath[] = [
  { d: 'M 24 26 L 74 26 L 74 78', startPoint: [24, 26], directionHint: 'Nét 1: viết khung ㄱ ngoài' },
  { d: 'M 24 52 L 74 52', startPoint: [24, 52], directionHint: 'Nét 2: thêm nét ngang ở giữa' },
];
const KIEUK_HAND: StrokePath[] = [
  { d: 'M 24 26 L 74 26 Q 74 56 54 78', startPoint: [24, 26], directionHint: 'Nét 1: viết khung ㄱ nét sổ cong mềm' },
  { d: 'M 24 50 L 70 46', startPoint: [24, 50], directionHint: 'Nét 2: nét ngang giữa hơi chếch nhẹ' },
];

const TIEUT_PRINT: StrokePath[] = [
  { d: 'M 26 24 L 74 24', startPoint: [26, 24], directionHint: 'Nét 1: ngang trên' },
  { d: 'M 26 50 L 68 50', startPoint: [26, 50], directionHint: 'Nét 2: ngang giữa' },
  { d: 'M 26 24 L 26 76 L 76 76', startPoint: [26, 24], directionHint: 'Nét 3: sổ trái xuống rồi gập đáy' },
];

const PIEUP_PRINT: StrokePath[] = [
  { d: 'M 24 26 L 76 26', startPoint: [24, 26], directionHint: 'Nét 1: ngang trên cùng' },
  { d: 'M 38 26 L 38 74', startPoint: [38, 26], directionHint: 'Nét 2: trụ dọc trái' },
  { d: 'M 62 26 L 62 74', startPoint: [62, 26], directionHint: 'Nét 3: trụ dọc phải' },
  { d: 'M 22 74 L 78 74', startPoint: [22, 74], directionHint: 'Nét 4: ngang đáy' },
];

const HIEUT_PRINT: StrokePath[] = [
  { d: 'M 38 18 L 62 18', startPoint: [38, 18], directionHint: 'Nét 1: nét ngang ngắn trên cùng' },
  { d: 'M 22 32 L 78 32', startPoint: [22, 32], directionHint: 'Nét 2: nét ngang dài ở dưới' },
  {
    d: 'M 50 42 C 34 42 26 52 26 62 C 26 73 36 82 50 82 C 64 82 74 73 74 62 C 74 52 66 42 50 42',
    startPoint: [50, 42],
    directionHint: 'Nét 3: vòng tròn khép kín phía dưới',
  },
];
const HIEUT_HAND_VERTICAL: StrokePath[] = [
  { d: 'M 50 14 L 50 29', startPoint: [50, 14], directionHint: 'Nét 1: nét dọc ngắn dựng đứng (phổ biến nhất khi viết tay)' },
  { d: 'M 22 32 L 78 32', startPoint: [22, 32], directionHint: 'Nét 2: nét ngang dài' },
  {
    d: 'M 50 42 C 34 42 26 52 26 62 C 26 73 36 82 50 82 C 64 82 74 73 74 62 C 74 52 66 42 50 42',
    startPoint: [50, 42],
    directionHint: 'Nét 3: vòng tròn phía dưới',
  },
];
const HIEUT_HAND_FAST: StrokePath[] = [
  { d: 'M 43 16 L 54 27', startPoint: [43, 16], directionHint: 'Nét 1: nét chấm xiên nhỏ' },
  { d: 'M 22 32 L 78 32', startPoint: [22, 32], directionHint: 'Nét 2: nét ngang dài' },
  {
    d: 'M 50 42 C 34 42 26 52 26 62 C 26 73 36 82 50 82 C 64 82 74 73 74 62 C 74 52 66 42 50 42',
    startPoint: [50, 42],
    directionHint: 'Nét 3: vòng tròn khép kín',
  },
];

// === COMPOUND VOWELS ===
const AE_PRINT: StrokePath[] = [
  { d: 'M 32 16 L 32 84', startPoint: [32, 16], directionHint: 'Nét 1: sổ trái' },
  { d: 'M 32 48 L 56 48', startPoint: [32, 48], directionHint: 'Nét 2: ngang nối giữa' },
  { d: 'M 58 16 L 58 84', startPoint: [58, 16], directionHint: 'Nét 3: sổ phải' },
];
const E_PRINT: StrokePath[] = [
  { d: 'M 22 48 L 46 48', startPoint: [22, 48], directionHint: 'Nét 1: ngang trái vào' },
  { d: 'M 46 16 L 46 84', startPoint: [46, 16], directionHint: 'Nét 2: sổ giữa' },
  { d: 'M 66 16 L 66 84', startPoint: [66, 16], directionHint: 'Nét 3: sổ phải' },
];
const YAE_PRINT: StrokePath[] = [
  { d: 'M 32 16 L 32 84', startPoint: [32, 16], directionHint: 'Nét 1: sổ trái' },
  { d: 'M 32 38 L 56 38', startPoint: [32, 38], directionHint: 'Nét 2: ngang trên' },
  { d: 'M 32 58 L 56 58', startPoint: [32, 58], directionHint: 'Nét 3: ngang dưới' },
  { d: 'M 58 16 L 58 84', startPoint: [58, 16], directionHint: 'Nét 4: sổ phải' },
];
const YE_PRINT: StrokePath[] = [
  { d: 'M 22 38 L 46 38', startPoint: [22, 38], directionHint: 'Nét 1: ngang trên' },
  { d: 'M 22 58 L 46 58', startPoint: [22, 58], directionHint: 'Nét 2: ngang dưới' },
  { d: 'M 46 16 L 46 84', startPoint: [46, 16], directionHint: 'Nét 3: sổ giữa' },
  { d: 'M 66 16 L 66 84', startPoint: [66, 16], directionHint: 'Nét 4: sổ phải' },
];
const WA_PRINT: StrokePath[] = [
  { d: 'M 36 28 L 36 60', startPoint: [36, 28], directionHint: 'Nét 1: sổ ngắn của ㅗ' },
  { d: 'M 14 60 L 58 60', startPoint: [14, 60], directionHint: 'Nét 2: ngang của ㅗ' },
  { d: 'M 66 16 L 66 84', startPoint: [66, 16], directionHint: 'Nét 3: sổ dọc của ㅏ' },
  { d: 'M 66 48 L 86 48', startPoint: [66, 48], directionHint: 'Nét 4: ngang ngắn của ㅏ' },
];
const WAE_PRINT: StrokePath[] = [
  { d: 'M 32 28 L 32 60', startPoint: [32, 28], directionHint: 'Nét 1: sổ ngắn của ㅗ' },
  { d: 'M 14 60 L 52 60', startPoint: [14, 60], directionHint: 'Nét 2: ngang của ㅗ' },
  { d: 'M 58 16 L 58 84', startPoint: [58, 16], directionHint: 'Nét 3: sổ trái của ㅐ' },
  { d: 'M 58 48 L 76 48', startPoint: [58, 48], directionHint: 'Nét 4: ngang nối của ㅐ' },
  { d: 'M 78 16 L 78 84', startPoint: [78, 16], directionHint: 'Nét 5: sổ phải của ㅐ' },
];
const OE_PRINT: StrokePath[] = [
  { d: 'M 36 28 L 36 60', startPoint: [36, 28], directionHint: 'Nét 1: sổ ngắn của ㅗ' },
  { d: 'M 14 60 L 60 60', startPoint: [14, 60], directionHint: 'Nét 2: ngang của ㅗ' },
  { d: 'M 72 16 L 72 84', startPoint: [72, 16], directionHint: 'Nét 3: sổ thẳng của ㅣ' },
];
const WO_PRINT: StrokePath[] = [
  { d: 'M 14 38 L 58 38', startPoint: [14, 38], directionHint: 'Nét 1: ngang của ㅜ' },
  { d: 'M 36 38 L 36 74', startPoint: [36, 38], directionHint: 'Nét 2: sổ ngắn của ㅜ' },
  { d: 'M 52 50 L 70 50', startPoint: [52, 50], directionHint: 'Nét 3: ngang ngắn của ㅓ' },
  { d: 'M 70 16 L 70 84', startPoint: [70, 16], directionHint: 'Nét 4: sổ thẳng của ㅓ' },
];
const WE_PRINT: StrokePath[] = [
  { d: 'M 14 38 L 52 38', startPoint: [14, 38], directionHint: 'Nét 1: ngang của ㅜ' },
  { d: 'M 34 38 L 34 74', startPoint: [34, 38], directionHint: 'Nét 2: sổ ngắn của ㅜ' },
  { d: 'M 46 50 L 62 50', startPoint: [46, 50], directionHint: 'Nét 3: ngang ngắn của ㅔ' },
  { d: 'M 62 16 L 62 84', startPoint: [62, 16], directionHint: 'Nét 4: sổ giữa của ㅔ' },
  { d: 'M 80 16 L 80 84', startPoint: [80, 16], directionHint: 'Nét 5: sổ phải của ㅔ' },
];
const WI_PRINT: StrokePath[] = [
  { d: 'M 14 38 L 60 38', startPoint: [14, 38], directionHint: 'Nét 1: ngang của ㅜ' },
  { d: 'M 36 38 L 36 74', startPoint: [36, 38], directionHint: 'Nét 2: sổ ngắn của ㅜ' },
  { d: 'M 72 16 L 72 84', startPoint: [72, 16], directionHint: 'Nét 3: sổ thẳng của ㅣ' },
];
const UI_PRINT: StrokePath[] = [
  { d: 'M 14 50 L 62 50', startPoint: [14, 50], directionHint: 'Nét 1: ngang của ㅡ' },
  { d: 'M 74 16 L 74 84', startPoint: [74, 16], directionHint: 'Nét 2: sổ thẳng của ㅣ' },
];

export const STROKE_VARIANTS: Record<string, WritingVariant[]> = {
  a: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Nét ngang vuông góc 90° chuẩn với nét sổ thẳng.',
      strokes: A_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay tự nhiên',
      badge: 'Viết tay',
      description: 'Nét ngang phụ thường hơi hất nhẹ lên phải theo đà bút.',
      strokes: A_HAND,
    },
  ],
  ya: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Hai nét ngang ngắn song song, vuông góc với trục dọc.',
      strokes: YA_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay tự nhiên',
      badge: 'Viết tay',
      description: 'Hai nét phụ có thể hơi chếch lên nhẹ và dài ngắn tự nhiên.',
      strokes: YA_HAND,
    },
  ],
  eo: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Nét ngang nằm bên trái, chạm vuông góc vào trục sổ.',
      strokes: EO_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay tự nhiên',
      badge: 'Viết tay',
      description: 'Nét ngang hay hơi chúi nhẹ vào giữa thân dọc.',
      strokes: EO_HAND,
    },
  ],
  yeo: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Hai nét ngang song song bên trái chạm trục dọc.',
      strokes: YEO_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay tự nhiên',
      badge: 'Viết tay',
      description: 'Hai nét ngang hơi nghiêng nhẹ vào trục dọc.',
      strokes: YEO_HAND,
    },
  ],
  o: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Nét sổ ngắn dựng thẳng vuông góc trên nét ngang dài.',
      strokes: O_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay tự nhiên',
      badge: 'Viết tay',
      description: 'Nét sổ ngắn thường hơi nghiêng nhẹ, nét ngang lướt mềm.',
      strokes: O_HAND,
    },
  ],
  yo: [
    {
      id: 'print',
      label: 'Chuẩn chuẩn nét',
      badge: 'Chuẩn',
      description: 'Hai nét sổ ngắn đứng trên nét ngang dài.',
      strokes: YO_PRINT,
    },
  ],
  u: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Nét ngang dài trên cùng, nét sổ ngắn thẳng xuống ở giữa.',
      strokes: U_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay tự nhiên',
      badge: 'Viết tay',
      description: 'Nét ngang lướt nhẹ, nét sổ kéo gọn xuống dưới.',
      strokes: U_HAND,
    },
  ],
  yu: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Nét ngang dài trên cùng và hai nét sổ ngắn xuống dưới.',
      strokes: YU_PRINT,
    },
  ],
  eu: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Một nét ngang phẳng từ trái sang phải.',
      strokes: EU_PRINT,
    },
  ],
  i: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Một nét sổ thẳng đứng từ trên xuống dưới.',
      strokes: I_PRINT,
    },
  ],
  giyeok: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy (Gothic)',
      badge: 'Đánh máy',
      description: 'Góc vuông sắc nét: ngang sang phải rồi gập thẳng xuống.',
      strokes: GIYEOK_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay / Sách in (Myeongjo)',
      badge: 'Viết tay',
      description: 'Khi viết tay hoặc đọc sách chữ có chân, cạnh dọc thường uốn cong chéo nhẹ về bên trái.',
      strokes: GIYEOK_HAND,
    },
  ],
  nieun: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Sổ xuống rồi gập ngang sang phải trong 1 nét liền.',
      strokes: NIEUN_PRINT,
    },
  ],
  digeut: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Viết nét ngang trên trước, sau đó viết chữ ㄴ nối ở dưới.',
      strokes: DIGEUT_PRINT,
    },
  ],
  rieul: [
    {
      id: 'print',
      label: 'Chuẩn 3 nét vuông',
      badge: 'Đánh máy',
      description: 'Gồm ㄱ ở trên → nét ngang giữa → ㄴ ở dưới. Rất gọn và dễ nhìn khi mới học.',
      strokes: RIEUL_PRINT,
    },
    {
      id: 'handwriting_fast',
      label: 'Viết tay nhanh (liền nét)',
      badge: 'Viết tay',
      description: 'Người Hàn viết nhanh thường lượn 1 nét liền giống chữ Z hoặc số 2 rồi kéo đáy.',
      watchOutTip: 'Đừng viết quá tròn hoặc bỏ góc giữa kẻo giống chữ ㄹ bị mất nét.',
      strokes: RIEUL_HAND,
    },
  ],
  mieum: [
    {
      id: 'print',
      label: 'Chuẩn 3 nét vuông',
      badge: 'Đánh máy',
      description: 'Cạnh trái → trên+phải → đáy. Hình vuông ngay ngắn.',
      strokes: MIEUM_PRINT,
    },
    {
      id: 'handwriting_fast',
      label: 'Viết tay nhanh (2 nét)',
      badge: 'Viết tay',
      description: 'Thường viết cạnh trái rồi vòng một nét liên tục trên–phải–đáy.',
      watchOutTip: 'Cẩn thận! Nếu viết ㅁ quá nhanh và bo tròn các góc, nhìn rất dễ nhầm với chữ ㅇ.',
      strokes: MIEUM_HAND,
    },
  ],
  bieup: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: '4 nét thẳng vuông vức như hình chiếc cốc có ngăn giữa.',
      strokes: BIEUP_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay tự nhiên',
      badge: 'Viết tay',
      description: 'Hai cạnh dọc hơi thuôn chụm xuống đáy, nét đáy hơi vồng nhẹ.',
      strokes: BIEUP_HAND,
    },
  ],
  siot: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Hai nét đối xứng kiểu mái nhà chữ A (chân phải gắn vào giữa thân trái).',
      strokes: SIOT_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay / Sách in (kiểu 人)',
      badge: 'Viết tay',
      description: 'Nét trái uốn cong dài từ đỉnh, nét phải xuất phát ở lưng giữa nét trái tạo dáng như chữ 人.',
      strokes: SIOT_HAND,
    },
  ],
  ieung: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Vòng tròn khép kín vẽ ngược chiều kim đồng hồ từ đỉnh 12 giờ.',
      strokes: IEUNG_PRINT,
    },
  ],
  jieut: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy (3 nét)',
      badge: 'Đánh máy',
      description: 'Nét ngang trên cùng, rồi hai chân tách từ chính giữa nét ngang.',
      strokes: JIEUT_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay phổ biến (2 nét)',
      badge: 'Viết tay',
      description: 'Gộp nét ngang trên và chân trái thành 1 nét liền như số 7, rồi thêm chân phải. Người Hàn viết cách này rất nhiều!',
      strokes: JIEUT_HAND_COMMON,
    },
    {
      id: 'handwriting_fast',
      label: 'Kiểu sách in / tách nét',
      badge: 'Sách & Tay',
      description: 'Nét ngang trên và phần chữ ㅅ ở dưới hơi tách hoặc chạm nhẹ vào lưng nhau.',
      strokes: JIEUT_HAND_SPLIT,
    },
  ],
  chieut: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy (nét ngang trên)',
      badge: 'Đánh máy',
      description: 'Trên cùng là 1 nét ngang ngắn nằm song song với nét ngang dài của chữ ㅈ.',
      strokes: CHIEUT_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay phổ biến (nét dọc trên)',
      badge: 'Viết tay',
      description: 'Nét trên cùng dựng dọc ngắn (giống cái mũ) rồi viết ㅈ theo kiểu 2 nét liền.',
      watchOutTip: 'Trên bảng hiệu, chữ viết tay và cả nhiều font chữ, nét đỉnh của ㅊ và ㅎ thường là nét dọc hoặc xiên thay vì nét ngang!',
      strokes: CHIEUT_HAND_VERTICAL,
    },
    {
      id: 'handwriting_fast',
      label: 'Viết tay nét chấm xiên',
      badge: 'Viết tay nhanh',
      description: 'Nét đỉnh là dấu chấm xiên ngắn rồi viết tiếp ㅈ.',
      strokes: CHIEUT_HAND_DOT,
    },
  ],
  kieuk: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Chữ ㄱ góc vuông có thêm 1 nét ngang ở giữa.',
      strokes: KIEUK_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay / Sách in',
      badge: 'Viết tay',
      description: 'Cạnh dọc uốn cong nhẹ sang trái giống chữ ㄱ viết tay.',
      strokes: KIEUK_HAND,
    },
  ],
  tieut: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Viết 2 nét ngang trên và giữa trước, cuối cùng viết chữ ㄴ bao lấy.',
      strokes: TIEUT_PRINT,
    },
  ],
  pieup: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Ngang trên → 2 trụ dọc giữa → ngang đáy (giống số II La Mã).',
      strokes: PIEUP_PRINT,
    },
  ],
  hieut: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy (2 nét ngang)',
      badge: 'Đánh máy',
      description: 'Chữ trên máy tính hay hiển thị 2 nét ngang song song (ngắn trên, dài dưới) nằm trên vòng tròn.',
      strokes: HIEUT_PRINT,
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay phổ biến (nét dọc trên)',
      badge: 'Viết tay',
      description: 'Khi viết tay (và trên nhiều font sách/biển hiệu), nét trên cùng dựng DỌC như đội nón trên vòng tròn.',
      watchOutTip: 'Đây là chữ gây bỡ ngỡ nhất cho người mới học vì nhìn khác hẳn chữ đánh máy Gothic!',
      strokes: HIEUT_HAND_VERTICAL,
    },
    {
      id: 'handwriting_fast',
      label: 'Viết tay nhanh (chấm xiên)',
      badge: 'Viết tay nhanh',
      description: 'Nét đỉnh vẩy xiên ngắn nối xuống nét ngang rồi vẽ vòng tròn.',
      strokes: HIEUT_HAND_FAST,
    },
  ],
  ssanggiyeok: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Hai chữ ㄱ đứng sát nhau cạnh nhau.',
      strokes: [...shiftX(GIYEOK_PRINT, 4, 0.5), ...shiftX(GIYEOK_PRINT, 48, 0.5)],
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay / Sách in',
      badge: 'Viết tay',
      description: 'Hai chữ ㄱ viết tay uốn cong nhẹ đặt cạnh nhau.',
      strokes: [...shiftX(GIYEOK_HAND, 4, 0.5), ...shiftX(GIYEOK_HAND, 48, 0.5)],
    },
  ],
  ssangdigeut: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Hai chữ ㄷ viết gọn đặt sát cạnh nhau.',
      strokes: [...shiftX(DIGEUT_PRINT, 4, 0.5), ...shiftX(DIGEUT_PRINT, 48, 0.5)],
    },
  ],
  ssangbieup: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Hai chữ ㅂ thu hẹp bề ngang đứng sát cạnh nhau.',
      strokes: [...shiftX(BIEUP_PRINT, 3, 0.5), ...shiftX(BIEUP_PRINT, 47, 0.5)],
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay tự nhiên',
      badge: 'Viết tay',
      description: 'Hai chữ ㅂ dáng thuôn mềm cạnh nhau.',
      strokes: [...shiftX(BIEUP_HAND, 3, 0.5), ...shiftX(BIEUP_HAND, 47, 0.5)],
    },
  ],
  ssangsiot: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Hai chữ ㅅ đặt sát nhau.',
      strokes: [...shiftX(SIOT_PRINT, 4, 0.5), ...shiftX(SIOT_PRINT, 48, 0.5)],
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay kiểu 人',
      badge: 'Viết tay',
      description: 'Hai chữ ㅅ nét cong tự nhiên đứng cạnh nhau.',
      strokes: [...shiftX(SIOT_HAND, 4, 0.5), ...shiftX(SIOT_HAND, 48, 0.5)],
    },
  ],
  ssangjieut: [
    {
      id: 'print',
      label: 'Chuẩn đánh máy',
      badge: 'Đánh máy',
      description: 'Hai chữ ㅈ đứng sát nhau.',
      strokes: [...shiftX(JIEUT_PRINT, 4, 0.5), ...shiftX(JIEUT_PRINT, 48, 0.5)],
    },
    {
      id: 'handwriting_common',
      label: 'Viết tay phổ biến (mỗi bên 2 nét)',
      badge: 'Viết tay',
      description: 'Mỗi chữ ㅈ viết theo kiểu 2 nét liền giúp viết ㅉ nhanh gấp đôi.',
      strokes: [...shiftX(JIEUT_HAND_COMMON, 4, 0.5), ...shiftX(JIEUT_HAND_COMMON, 48, 0.5)],
    },
  ],
  ae: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Ghép ㅏ + ㅣ (3 nét).',
      strokes: AE_PRINT,
    },
  ],
  e: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Ghép ㅓ + ㅣ (3 nét).',
      strokes: E_PRINT,
    },
  ],
  yae: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Ghép ㅑ + ㅣ (4 nét).',
      strokes: YAE_PRINT,
    },
  ],
  ye: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Ghép ㅕ + ㅣ (4 nét).',
      strokes: YE_PRINT,
    },
  ],
  wa: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Viết ㅗ trước bên trái dưới, rồi viết ㅏ bên phải.',
      strokes: WA_PRINT,
    },
  ],
  wae: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Viết ㅗ trước, rồi viết ㅐ bên phải.',
      strokes: WAE_PRINT,
    },
  ],
  oe: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Viết ㅗ trước, rồi viết ㅣ thẳng bên phải.',
      strokes: OE_PRINT,
    },
  ],
  wo: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Viết ㅜ trước, rồi viết ㅓ bên phải.',
      strokes: WO_PRINT,
    },
  ],
  we: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Viết ㅜ trước, rồi viết ㅔ bên phải.',
      strokes: WE_PRINT,
    },
  ],
  wi: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Viết ㅜ trước, rồi viết ㅣ thẳng bên phải.',
      strokes: WI_PRINT,
    },
  ],
  ui: [
    {
      id: 'print',
      label: 'Chuẩn nét',
      badge: 'Chuẩn',
      description: 'Viết nét ngang ㅡ trước, sau đó nét sổ ㅣ bên phải.',
      strokes: UI_PRINT,
    },
  ],
};
