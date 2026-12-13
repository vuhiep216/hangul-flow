import type {
  BatchimNeutralizationDrill,
  ConversationPhrase,
  CourseLessonMeta,
  DialoguePair,
  PitchAccentRule,
  PronunciationRule,
} from '../types/hangul';

export const COURSE_LESSONS: CourseLessonMeta[] = [
  {
    lessonNumber: 1,
    titleKr: '한글 입문 · 한글',
    titleVi: 'Bài 1: Tổng quan Bảng chữ cái Hangul',
    durationLabel: '8 phút 31 giây',
    summary:
      'Nguồn gốc chữ Hàn của Vua Sejong (훈민정음), nguyên lý Thiên (ㆍ) · Địa (ㅡ) · Nhân (ㅣ), quy tắc viết nét (trên → dưới, trái → phải) và toàn cảnh 40 chữ cái + 11 phụ âm cuối ghép.',
    highlights: [
      'Triết lý 3 nét gốc: 하늘 Trời (ㆍ) · 땅 Đất (ㅡ) · 사람 Con người (ㅣ)',
      'Bức tranh tổng thể: 10 nguyên âm đơn + 11 nguyên âm ghép + 14 phụ âm đơn + 5 phụ âm căng',
      'Giới thiệu 11 phụ âm cuối ghép (겹받침) chỉ đứng dưới chân âm tiết',
    ],
    targetSection: 'basic_vowel',
  },
  {
    lessonNumber: 2,
    titleKr: '모음과 자음',
    titleVi: 'Bài 2: Nguyên âm (21) & Phụ âm (19)',
    durationLabel: '25 phút 10 giây',
    summary:
      'Chi tiết khẩu hình miệng 21 nguyên âm & 19 phụ âm theo 3 bậc (Thường – Bật hơi – Căng), quy tắc ghép khối với ㅇ câm, ma trận luyện đọc 19 × 8 = 152 âm tiết và 18 từ vựng đầu tiên.',
    highlights: [
      'Quy tắc +1 nét = thêm âm đệm y-, bộ 3 đồng âm 왜 · 외 · 웨 = "uê"',
      'Bài test bàn tay / tờ giấy 3–5 cm cho 4 âm bật hơi (ㅋ, ㅌ, ㅍ, ㅊ)',
      'Ma trận 19 phụ âm × 8 nguyên âm = 152 âm tiết & 18 từ vựng hình ảnh',
    ],
    targetSection: 'basic_consonant',
    practiceFilter: 'confusables',
  },
  {
    lessonNumber: 3,
    titleKr: '억양 규칙 (1)',
    titleVi: 'Bài 3: Quy tắc đọc trọng âm (1) — Huyền & Ngang',
    durationLabel: '6 phút 04 giây',
    summary:
      'Bí quyết lên xuống giọng tự nhiên chuẩn Seoul cho từ mở (chưa có patchim tắc) dựa theo phụ âm đầu tiên của từ.',
    highlights: [
      'Quy tắc Huyền – Ngang: 8 phụ âm đầu thường (ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ ㅈ)',
      'Quy tắc Ngang – Ngang: 11 phụ âm bật hơi, căng và ㅅ, ㅎ (ㅅ ㅊ ㅋ ㅌ ㅍ ㅎ ㅆ ㅉ ㄲ ㅃ ㄸ)',
      '17 từ vựng thực hành ngữ điệu Seoul (가게, 나비, 라디오, 오빠, 커피, 짜장면...)',
    ],
    targetSection: 'pitch_rules',
    practiceFilter: 'pitch_accent',
  },
  {
    lessonNumber: 4,
    titleKr: '받침',
    titleVi: 'Bài 4: Phụ âm cuối (Batchim / Patchim)',
    durationLabel: '13 phút 21 giây',
    summary:
      'Quy tắc quy gọn 16 phụ âm cuối đơn/đôi về đúng 7 âm đại diện [-k, -n, -t, -l, -m, -p, -ng], bài tập trung hòa âm tắc và lưu ý sống còn phân biệt âm cuối -l (ㄹ) với -n (ㄴ).',
    highlights: [
      '7 nhóm âm cuối đại diện & lưu ý 3 phụ âm căng ㄸ, ㅃ, ㅉ không bao giờ làm Batchim',
      'Cảnh báo người Việt: Batchim ㄹ phải uốn cong lưỡi (-l), tránh đọc thành -n (말 ≠ 만, 물 ≠ 문)',
      'Luyện 19 từ thẻ hình + lưu ý đặc biệt 좋다 → [조타]',
    ],
    targetSection: 'batchim',
    practiceFilter: 'batchim_words',
  },
  {
    lessonNumber: 5,
    titleKr: '억양 규칙 (2)',
    titleVi: 'Bài 5: Quy tắc đọc trọng âm (2) — Nặng & Sắc',
    durationLabel: '6 phút 12 giây',
    summary:
      'Cách đặt trọng âm tự nhiên cho từ có âm tiết đầu mang Patchim nhóm tắc (/k, t, p/) kèm hiện tượng căng nhẹ phụ âm đầu âm tiết sau.',
    highlights: [
      'Quy tắc Nặng – Ngang: Phụ âm đầu thường + Patchim nhóm tắc (겁쟁이, 덥다, 목수, 옆집...)',
      'Quy tắc Sắc – Ngang: Phụ âm đầu bật hơi / căng / ㅅ / ㅎ + Patchim nhóm tắc (꽃집, 찾다, 떡국, 짝사랑...)',
      '18 từ vựng thực hành phân biệt độ dứt khoát của Patchim tắc',
    ],
    targetSection: 'pitch_rules',
    practiceFilter: 'pitch_accent',
  },
  {
    lessonNumber: 6,
    titleKr: '기본 발음 규칙',
    titleVi: 'Bài 6: 9 Quy tắc phát âm & Biến âm cơ bản',
    durationLabel: '43 phút 40 giây',
    summary:
      'Tổng hợp trọn bộ 9 quy tắc nối âm & biến âm cốt lõi trong tiếng Hàn với 21 công thức chi tiết, 88 từ/cụm từ mẫu và danh sách lỗi đọc sai kinh điển cần tránh.',
    highlights: [
      'Nối âm (đơn & đôi) · ㅎ câm · 4 cách đọc 의 · Nhũ âm hóa (ㄴ+ㄹ → ㄹ+ㄹ)',
      'Trọng âm hóa · Bật hơi hóa · 6 công thức Biến âm mũi (감사합니다 → [감사함니다])',
      'Vòm âm hóa (같이 → [가치]) · Thêm ㄴ/ㄹ trong từ ghép (서울역 → [서울력])',
    ],
    targetSection: 'pronunciation_rules',
    practiceFilter: 'pronunciation_rules',
  },
  {
    lessonNumber: 7,
    titleKr: '인사말',
    titleVi: 'Bài 7: Chào hỏi & Giới thiệu bản thân',
    durationLabel: '12 phút 15 giây',
    summary:
      '4 câu tự giới thiệu bản thân đầu tiên, cách phân biệt đuôi -예요 / -이에요, văn hóa cúi chào và 4 cặp hội thoại chào hỏi – tạm biệt – cảm ơn – xin lỗi.',
    highlights: [
      'Tự giới thiệu: 안녕하세요 · 저는 ...예요/이에요 · 저는 베트남 사람이에요 · 만나서 반가워요',
      'Phân biệt sống còn: 안녕히 가세요 (chào người đi) vs 안녕히 계세요 (chào người ở lại)',
      'Cặp thân mật & trang trọng: 고마워요 / 감사합니다 · 미안해요 / 죄송합니다',
    ],
    targetSection: 'conversations',
    practiceFilter: 'greetings_classroom',
  },
  {
    lessonNumber: 8,
    titleKr: '교실용어',
    titleVi: 'Bài 8: 18 Câu giao tiếp dùng trong lớp học',
    durationLabel: '5 phút 20 giây',
    summary:
      '18 mệnh lệnh của giáo viên (đuôi -(으)세요 = "Hãy...") và các cặp phản hồi đối lập thông dụng nhất để sẵn sàng bước vào Sơ cấp 1 (초급 1).',
    highlights: [
      'Mệnh lệnh lớp học: 보세요 · 들으세요 · 읽으세요 · 쓰세요 · 따라하세요 · 쉬세요',
      'Cặp đối lập: 네 / 아니요 (khác 아니에요!) · 있어요 / 없어요 · 같아요 / 달라요 · 맞아요 / 틀려요 · 알아요 / 몰라요',
      'Ứng dụng tổng hợp nối âm, ㅎ câm, tách patchim đôi và trọng âm trong câu thực tế',
    ],
    targetSection: 'conversations',
    practiceFilter: 'greetings_classroom',
  },
];

export const HANGUL_COSMIC_ELEMENTS = [
  {
    symbol: 'ㆍ',
    modernForm: 'Nét gạch ngắn (ㅏ, ㅓ, ㅗ, ㅜ)',
    korean: '하늘 (天)',
    vietnamese: 'Trời (Thiên)',
    description: 'Bầu trời tròn đầy — trong chữ hiện đại biến thành nét gạch ngắn gắn vào trục dọc hoặc ngang.',
  },
  {
    symbol: 'ㅡ',
    modernForm: 'Nguyên âm ㅡ (ư)',
    korean: '땅 (地)',
    vietnamese: 'Đất (Địa)',
    description: 'Mặt đất nằm ngang bằng phẳng — tạo nền cho nhóm nguyên âm ngang (ㅗ, ㅛ, ㅜ, ㅠ, ㅡ).',
  },
  {
    symbol: 'ㅣ',
    modernForm: 'Nguyên âm ㅣ (i)',
    korean: '사람 (人)',
    vietnamese: 'Con người (Nhân)',
    description: 'Dáng con người đứng thẳng giữa trời và đất — tạo trục cho nhóm nguyên âm dọc (ㅏ, ㅑ, ㅓ, ㅕ, ㅣ).',
  },
];

export interface DoubleBatchimItem {
  jamo: string;
  components: string;
  standaloneRep: string;
  liaisonRule: string;
  exampleWord: string;
  standaloneReading: string;
  liaisonExample: string;
  liaisonReading: string;
  meaningVi: string;
}

export const DOUBLE_BATCHIM_11: DoubleBatchimItem[] = [
  {
    jamo: 'ㄳ',
    components: 'ㄱ + ㅅ',
    standaloneRep: '[ㄱ] (-k)',
    liaisonRule: 'Giữ ㄱ, nối ㅅ (đọc căng ㅆ)',
    exampleWord: '몫',
    standaloneReading: '[목]',
    liaisonExample: '몫이',
    liaisonReading: '[목씨]',
    meaningVi: 'phần chia',
  },
  {
    jamo: 'ㄵ',
    components: 'ㄴ + ㅈ',
    standaloneRep: '[ㄴ] (-n)',
    liaisonRule: 'Giữ ㄴ, nối ㅈ sang nguyên âm sau',
    exampleWord: '앉다',
    standaloneReading: '[안따]',
    liaisonExample: '앉아요',
    liaisonReading: '[안자요]',
    meaningVi: 'ngồi',
  },
  {
    jamo: 'ㄶ',
    components: 'ㄴ + ㅎ',
    standaloneRep: '[ㄴ] (-n)',
    liaisonRule: 'ㅎ bị câm khi gặp ㅇ; hoặc bật hơi ㄱ/ㄷ/ㅈ → ㅋ/ㅌ/ㅊ',
    exampleWord: '많다',
    standaloneReading: '[만타]',
    liaisonExample: '많아요',
    liaisonReading: '[마나요]',
    meaningVi: 'nhiều',
  },
  {
    jamo: 'ㄺ',
    components: 'ㄹ + ㄱ',
    standaloneRep: '[ㄱ] (-k)',
    liaisonRule: 'Giữ ㄹ ở âm trước, nối ㄱ sang nguyên âm sau',
    exampleWord: '읽다',
    standaloneReading: '[익따]',
    liaisonExample: '읽어요',
    liaisonReading: '[일거요]',
    meaningVi: 'đọc',
  },
  {
    jamo: 'ㄻ',
    components: 'ㄹ + ㅁ',
    standaloneRep: '[ㅁ] (-m)',
    liaisonRule: 'Giữ ㄹ ở âm trước, nối ㅁ sang nguyên âm sau',
    exampleWord: '삶',
    standaloneReading: '[삼]',
    liaisonExample: '삶아요',
    liaisonReading: '[살마요]',
    meaningVi: 'cuộc sống / luộc',
  },
  {
    jamo: 'ㄼ',
    components: 'ㄹ + ㅂ',
    standaloneRep: '[ㄹ] (-l) (riêng 밟다 đọc [밥따])',
    liaisonRule: 'Giữ ㄹ ở âm trước, nối ㅂ sang nguyên âm sau',
    exampleWord: '넓다',
    standaloneReading: '[널따]',
    liaisonExample: '넓어요',
    liaisonReading: '[널버요]',
    meaningVi: 'rộng',
  },
  {
    jamo: 'ㄽ',
    components: 'ㄹ + ㅅ',
    standaloneRep: '[ㄹ] (-l)',
    liaisonRule: 'Giữ ㄹ, nối ㅅ (đọc căng ㅆ)',
    exampleWord: '외곬',
    standaloneReading: '[외골]',
    liaisonExample: '외곬으로',
    liaisonReading: '[외골쓰로]',
    meaningVi: 'một chiều / chuyên tâm',
  },
  {
    jamo: 'ㄾ',
    components: 'ㄹ + ㅌ',
    standaloneRep: '[ㄹ] (-l)',
    liaisonRule: 'Giữ ㄹ, nối ㅌ (nếu gặp 이 thì vòm hóa thành 치)',
    exampleWord: '핥다',
    standaloneReading: '[할따]',
    liaisonExample: '핥아요',
    liaisonReading: '[할타요]',
    meaningVi: 'liếm',
  },
  {
    jamo: 'ㄿ',
    components: 'ㄹ + ㅍ',
    standaloneRep: '[ㅂ] (-p)',
    liaisonRule: 'Giữ ㄹ, nối ㅍ sang nguyên âm sau',
    exampleWord: '읊다',
    standaloneReading: '[읍따]',
    liaisonExample: '읊어요',
    liaisonReading: '[을퍼요]',
    meaningVi: 'ngâm thơ',
  },
  {
    jamo: 'ㅀ',
    components: 'ㄹ + ㅎ',
    standaloneRep: '[ㄹ] (-l)',
    liaisonRule: 'ㅎ bị câm khi gặp ㅇ (nối ㄹ sang); gặp ㄱ/ㄷ/ㅈ → ㅋ/ㅌ/ㅊ',
    exampleWord: '앓다',
    standaloneReading: '[알타]',
    liaisonExample: '잃어요',
    liaisonReading: '[이러요]',
    meaningVi: 'đau ốm / bị mất',
  },
  {
    jamo: 'ㅄ',
    components: 'ㅂ + ㅅ',
    standaloneRep: '[ㅂ] (-p)',
    liaisonRule: 'Giữ ㅂ ở âm trước, nối ㅅ sang thành âm căng ㅆ',
    exampleWord: '없다',
    standaloneReading: '[업따]',
    liaisonExample: '없어요',
    liaisonReading: '[업써요]',
    meaningVi: 'không có',
  },
];

export const BATCHIM_NEUTRALIZATION_DRILLS: BatchimNeutralizationDrill[] = [
  {
    id: 'neut_k',
    repSound: '[-k] → [악]',
    unifiedSyllable: '악',
    viReading: 'ác (ngậm họng, không bật hơi)',
    pairs: [
      { open: '아가 (nhẹ)', closed: '악' },
      { open: '아카 (bật hơi)', closed: '앜' },
      { open: '아까 (căng)', closed: '앆' },
    ],
    explanation:
      'Khi đứng đầu âm tiết, 가 · 카 · 까 phát âm khác hẳn nhau. Nhưng khi lùi xuống làm Batchim (악, 앜, 앆), cả 3 đều chặn hơi ở cuống họng và đọc giống hệt nhau là [악]!',
  },
  {
    id: 'neut_p',
    repSound: '[-p] → [압]',
    unifiedSyllable: '압',
    viReading: 'áp (mím chặt hai môi, không bật gió)',
    pairs: [
      { open: '아바 (nhẹ)', closed: '압' },
      { open: '아파 (bật hơi)', closed: '앞' },
    ],
    explanation:
      '아바 và 아파 khác nhau ở luồng hơi bật ra, nhưng khi xuống vị trí Batchim (압, 앞), cả hai đều mím môi ngắt hơi đọc giống hệt nhau là [압] (lưu ý ㅃ không bao giờ làm Batchim).',
  },
  {
    id: 'neut_t',
    repSound: '[-t] → [앋]',
    unifiedSyllable: '앋',
    viReading: 'át (đầu lưỡi chạm chân răng trên chặn hơi)',
    pairs: [
      { open: '아다', closed: '앋' },
      { open: '아타', closed: '앝' },
      { open: '아사', closed: '앗' },
      { open: '아싸', closed: '았' },
      { open: '아자', closed: '앚' },
      { open: '아차', closed: '앛' },
    ],
    explanation:
      'Nhóm đông nhất! Dù mặt chữ viết là ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ (hay ㅎ độc lập trong 히읗), khi đứng cuối âm tiết không xì hơi hay bật hơi mà đều quy hết về âm đóng [앋].',
  },
];

export const PITCH_ACCENT_RULES: PitchAccentRule[] = [
  {
    id: 'huyen_ngang',
    lessonNumber: 3,
    title: '1. Quy tắc Huyền – Ngang (Bài 3)',
    badge: 'Âm đầu trầm (\\ —)',
    consonants: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅇ', 'ㅈ'],
    batchimCondition: 'Âm tiết đầu KHÔNG có Patchim nhóm tắc (k, t, p)',
    summary:
      'Khi từ bắt đầu bằng 1 trong 8 phụ âm thường (ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ, ㅈ), hạ trầm âm tiết đầu tiên như dấu Huyền (\\), tất cả các âm tiết phía sau đi ngang (—).',
    tip: 'Phụ âm thường (ㄱ, ㄷ, ㅂ, ㅈ) đứng giữa hai nguyên âm sẽ mềm và hữu thanh hóa nhẹ (ví dụ 모자 đọc nhẹ "Mò ja" chứ không gắt "Mô cha"). Khi luyện hãy che phần chữ bồi tiếng Việt đi!',
    examples: [
      { word: '가게', slideReading: 'Cà kê', contour: '\\ —', meaningVi: 'cửa hàng / tiệm tạp hóa', note: 'Âm đầu ㄱ trầm nhẹ, âm hai rõ "gê/kê"' },
      { word: '나비', slideReading: 'Nà bi', contour: '\\ —', meaningVi: 'con bướm' },
      { word: '다리', slideReading: 'Tà ri', contour: '\\ —', meaningVi: 'cái chân / cây cầu', note: '1 từ mang 2 nghĩa phổ biến' },
      { word: '라디오', slideReading: 'Rà đi ô', contour: '\\ — —', meaningVi: 'đài radio', note: 'Từ 3 âm tiết: Huyền – Ngang – Ngang' },
      { word: '모자', slideReading: 'Mò ja', contour: '\\ —', meaningVi: 'cái mũ / cái nón', note: 'ㅈ giữa từ đọc mềm nhẹ' },
      { word: '비누', slideReading: 'Bì nu', contour: '\\ —', meaningVi: 'xà phòng / cục xà bông' },
      { word: '오빠', slideReading: 'Ồ pa', contour: '\\ —', meaningVi: 'anh trai (em gái gọi)', note: '오 bắt đầu bằng ㅇ → Huyền, 빠 căng dứt khoát' },
      { word: '주스', slideReading: 'Chù sư', contour: '\\ —', meaningVi: 'nước ép hoa quả' },
    ],
  },
  {
    id: 'ngang_ngang',
    lessonNumber: 3,
    title: '2. Quy tắc Ngang – Ngang (Bài 3)',
    badge: 'Âm đầu cao đều (— —)',
    consonants: ['ㅅ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ', 'ㅆ', 'ㅉ', 'ㄲ', 'ㅃ', 'ㄸ'],
    batchimCondition: 'Âm tiết đầu KHÔNG có Patchim nhóm tắc (k, t, p)',
    summary:
      'Khi từ bắt đầu bằng 1 trong 11 phụ âm bật hơi (ㅊ, ㅋ, ㅌ, ㅍ), phụ âm căng (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ) hoặc ㅅ, ㅎ: giữ tông giọng cao đều như dấu Ngang (— —) xuyên suốt cả từ.',
    tip: 'Mẹo nhớ không cần học vẹt: Các âm bật hơi & âm căng cần lực đẩy gió hoặc nén thanh quản cao — nếu ép dấu huyền vào ("khò phi", "sồ ri") sẽ mất hết độ bật hơi/căng và nghe rất gượng!',
    examples: [
      { word: '소리', slideReading: 'Sô ri', contour: '— —', meaningVi: 'âm thanh / tiếng động', note: 'Không đọc "Sồ ri"' },
      { word: '최신', slideReading: 'Chuê sin', contour: '— —', meaningVi: 'mới nhất / tân tiến nhất' },
      { word: '커피', slideReading: 'Kho phi', contour: '— —', meaningVi: 'cà phê', note: 'Cả ㅋ và ㅍ đều bật hơi mạnh' },
      { word: '테니스', slideReading: 'Thê ni sư', contour: '— — —', meaningVi: 'môn quần vợt (tennis)' },
      { word: '파리', slideReading: 'Pha ri', contour: '— —', meaningVi: 'con ruồi / thủ đô Paris' },
      { word: '하루', slideReading: 'Ha ru', contour: '— —', meaningVi: 'một ngày' },
      { word: '쑤언', slideReading: 'Xu-on', contour: '— —', meaningVi: 'tên riêng "Xuân"', note: 'Dùng phụ âm căng ㅆ ghi âm X tiếng Việt' },
      { word: '짜장면', slideReading: 'Jja jang myon', contour: '— — —', meaningVi: 'mì tương đen Hàn Quốc' },
      { word: '깨소금', slideReading: 'Ke sô kưm', contour: '— — —', meaningVi: 'muối vừng / muối mè' },
    ],
  },
  {
    id: 'nang_ngang',
    lessonNumber: 5,
    title: '3. Quy tắc Nặng – Ngang (Bài 5)',
    badge: 'Trầm dứt khoát (. —)',
    consonants: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅇ', 'ㅈ'],
    batchimCondition: 'Âm tiết đầu CÓ Patchim nhóm tắc (-k, -t, -p: ㄱ/ㄲ/ㅋ, ㄷ/ㅌ/ㅅ/ㅆ/ㅈ/ㅊ/ㅎ, ㅂ/ㅍ)',
    summary:
      'Khi âm tiết đầu bắt đầu bằng 8 phụ âm thường VÀ kết thúc bằng Patchim nhóm tắc (-k, -t, -p), hạ giọng dứt khoát ở âm đầu như dấu Nặng, các âm tiết sau đi ngang.',
    tip: 'Lưu ý liên kết sang Bài 6: Do âm đầu kết thúc bằng Patchim tắc (-k, -t, -p), phụ âm thường ở đầu âm tiết thứ hai (ㄱ, ㄷ, ㅂ, ㅅ, ㅈ) sẽ tự động đọc CĂNG hơn!',
    examples: [
      { word: '겁쟁이', slideReading: 'Cọp cheng i', contour: '. — —', meaningVi: 'kẻ nhát gan', note: 'Nặng – Ngang – Ngang; 쟁 căng nhẹ' },
      { word: '덥다', slideReading: 'Tọp tà', contour: '. —', meaningVi: 'nóng (thời tiết)' },
      { word: '맞다', slideReading: 'Mạt tà', contour: '. —', meaningVi: 'đúng', note: 'Patchim ㅈ đọc đóng thành -t' },
      { word: '목수', slideReading: 'Mộc su', contour: '. —', meaningVi: 'thợ mộc', note: '수 tự động căng thành [쑤]' },
      { word: '악기', slideReading: 'Ạc ki', contour: '. —', meaningVi: 'nhạc cụ', note: '기 căng thành [끼]' },
      { word: '높다', slideReading: 'Nộp tà', contour: '. —', meaningVi: 'cao', note: 'Patchim ㅍ đọc đóng thành -p' },
      { word: '낙지', slideReading: 'Nạc ji', contour: '. —', meaningVi: 'bạch tuộc nhỏ', note: '지 căng thành [찌]' },
      { word: '옆집', slideReading: 'Yọp jip', contour: '. —', meaningVi: 'nhà bên cạnh / hàng xóm' },
      { word: '각자', slideReading: 'Cạc ja', contour: '. —', meaningVi: 'mỗi người', note: '자 căng thành [짜]' },
    ],
  },
  {
    id: 'sac_ngang',
    lessonNumber: 5,
    title: '4. Quy tắc Sắc – Ngang (Bài 5)',
    badge: 'Cao dứt khoát (/ —)',
    consonants: ['ㅅ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ', 'ㅆ', 'ㅉ', 'ㄲ', 'ㄸ', 'ㅃ'],
    batchimCondition: 'Âm tiết đầu CÓ Patchim nhóm tắc (-k, -t, -p: ㄱ/ㄲ/ㅋ, ㄷ/ㅌ/ㅅ/ㅆ/ㅈ/ㅊ/ㅎ, ㅂ/ㅍ)',
    summary:
      'Khi âm tiết đầu bắt đầu bằng 11 phụ âm bật hơi / căng / ㅅ / ㅎ VÀ kết thúc bằng Patchim nhóm tắc (-k, -t, -p), đẩy cao tông giọng âm đầu như dấu Sắc, các âm sau đi ngang.',
    tip: 'Phân biệt kỹ: Nếu âm đầu là phụ âm căng (꽃집, 씻다, 떡국, 짝사랑) thì nâng tông cao + nén thanh quản KHÔNG bật gió; nếu là phụ âm bật hơi (찾다, 춥다) thì vừa nâng tông dấu Sắc vừa bật gió mạnh!',
    examples: [
      { word: '꽃집', slideReading: 'Cót jip', contour: '/ —', meaningVi: 'tiệm hoa / cửa hàng hoa', note: '[꼳찝] — âm căng ㄲ + 집 căng thành 찝' },
      { word: '씻다', slideReading: 'Sít tà', contour: '/ —', meaningVi: 'rửa (tay, mặt...)' },
      { word: '떴다', slideReading: 'Tót tà', contour: '/ —', meaningVi: 'mọc lên / nổi lên' },
      { word: '찾다', slideReading: 'Chát tà', contour: '/ —', meaningVi: 'tìm / tìm kiếm', note: 'ㅊ bật hơi mạnh' },
      { word: '춥다', slideReading: 'Chúp tà', contour: '/ —', meaningVi: 'lạnh (trái nghĩa với 덥다)', note: 'ㅊ bật hơi mạnh' },
      { word: '햇반', slideReading: 'Hét ban', contour: '/ —', meaningVi: 'cơm hộp ăn liền' },
      { word: '떡국', slideReading: 'Tók cúc', contour: '/ —', meaningVi: 'canh bánh gạo Tết Hàn Quốc' },
      { word: '짝사랑', slideReading: 'Jják sa rang', contour: '/ — —', meaningVi: 'tình yêu đơn phương', note: 'Sắc – Ngang – Ngang' },
      { word: '숙주', slideReading: 'Súk ju', contour: '/ —', meaningVi: 'giá đỗ' },
    ],
  },
];

export const PRONUNCIATION_RULES: PronunciationRule[] = [
  {
    id: 'rule_1_liaison',
    number: 1,
    titleVi: 'Nối âm',
    titleKr: '연음화',
    priority: 'core',
    summary:
      'Khi âm tiết trước có phụ âm cuối (Patchim) và âm tiết ngay sau bắt đầu bằng ㅇ câm, đẩy phụ âm cuối sang thay vào vị trí ㅇ câm của âm tiết sau.',
    teacherTip:
      'Cẩn thận phân biệt ㅇ thật và ㅇ câm: ㅇ nằm ở DƯỚI làm Patchim là âm "-ng" thật nên KHÔNG nối đi đâu cả; chỉ nối khi chữ ㅇ đứng ĐẦU âm tiết phía sau (ㅇ câm). Với Patchim đôi, giữ phụ âm thứ 1 ở lại và nối phụ âm thứ 2 sang âm sau!',
    subRules: [
      {
        id: 'r1_1',
        formula: '1. Phụ âm cuối đơn + ㅇ câm → Đẩy thẳng Patchim sang âm tiết sau',
        explanation: 'Trả phụ âm cuối về đúng âm gốc khi nối (ví dụ 것은 nối ㅅ thành [거슨], không đọc [거든]). Riêng ㅎ theo Quy tắc 2 (ㅎ câm).',
        examples: [
          { word: '음악', phonetic: '[으막]', meaningVi: 'âm nhạc', note: 'ㅁ nối sang 악 → 막' },
          { word: '단어', phonetic: '[다너]', meaningVi: 'từ vựng', note: 'ㄴ nối sang 어 → 너' },
          { word: '발음', phonetic: '[바름]', meaningVi: 'phát âm', note: 'ㄹ nối sang 음 → 름' },
          { word: '독일', phonetic: '[도길]', meaningVi: 'nước Đức', note: 'ㄱ nối sang 일 → 길' },
          { word: '이것은', phonetic: '[이거슨]', meaningVi: 'cái này', note: 'ㅅ nối sang 은 → 슨 (trả về âm ㅅ gốc)' },
          { word: '한국어', phonetic: '[한구거]', meaningVi: 'tiếng Hàn', note: 'ㄱ nối sang 어 → 거' },
          { word: '베트남어', phonetic: '[베트나머]', meaningVi: 'tiếng Việt', note: 'ㅁ nối sang 어 → 머' },
        ],
      },
      {
        id: 'r1_2',
        formula: '2. Phụ âm cuối đôi + ㅇ câm → Giữ phụ âm 1, nối phụ âm 2 sang âm sau',
        explanation: 'Tách đôi cặp Patchim: chữ bên trái ở lại làm âm cuối, chữ bên phải bay sang thế chỗ ㅇ câm.',
        examples: [
          { word: '읽어요', phonetic: '[일거요]', meaningVi: 'đọc', note: 'ㄺ: giữ ㄹ (일), nối ㄱ (거)' },
          { word: '삶아요', phonetic: '[살마요]', meaningVi: 'luộc', note: 'ㄻ: giữ ㄹ (살), nối ㅁ (마)' },
          { word: '앉아요', phonetic: '[안자요]', meaningVi: 'ngồi', note: 'ㄵ: giữ ㄴ (안), nối ㅈ (자)' },
          { word: '붉은색', phonetic: '[불근색]', meaningVi: 'màu đỏ', note: 'ㄺ: giữ ㄹ (불), nối ㄱ (근)' },
          { word: '밝아요', phonetic: '[발가요]', meaningVi: 'sáng sủa', note: 'ㄺ: giữ ㄹ (발), nối ㄱ (가)' },
          { word: '맑아요', phonetic: '[말가요]', meaningVi: 'trong lành', note: 'ㄺ: giữ ㄹ (말), nối ㄱ (가)' },
        ],
      },
    ],
  },
  {
    id: 'rule_2_silent_h',
    number: 2,
    titleVi: 'ㅎ câm',
    titleKr: 'ㅎ 탈락',
    priority: 'core',
    summary:
      'Phụ âm ㅎ là âm họng rất nhẹ nên khi gặp ㅇ câm ở sau (hoặc đi ngay sau Patchim ㄹ), âm ㅎ bị triệt tiêu (câm hoàn toàn).',
    teacherTip:
      'Tuyệt đối KHÔNG nối ㅎ sang nguyên âm sau: 좋아요 phải đọc [조아요], KHÔNG ĐƯỢC đọc [조하요] ❌! Với Patchim đôi ㄶ, ㅀ gặp ㅇ câm thì bỏ ㅎ rồi nối ㄴ hoặc ㄹ sang.',
    subRules: [
      {
        id: 'r2_1',
        formula: '1. ㅎ (hoặc ㄶ, ㅀ) + ㅇ câm → ㅎ bị câm hoàn toàn',
        examples: [
          { word: '좋아요', phonetic: '[조아요]', meaningVi: 'tốt / thích', wrongReading: '[조하요]', note: 'ㅎ biến mất, không nối thành 하' },
          { word: '넣어요', phonetic: '[너어요]', meaningVi: 'cho vào / bỏ vào', note: 'ㅎ biến mất' },
          { word: '많아요', phonetic: '[마나요]', meaningVi: 'nhiều', note: 'ㄶ: bỏ ㅎ, nối ㄴ sang 아 → 마나요' },
          { word: '괜찮아요', phonetic: '[괜차나요]', meaningVi: 'không sao', note: 'ㄶ: bỏ ㅎ, nối ㄴ sang 아 → 괜차나요' },
          { word: '잃어요', phonetic: '[이러요]', meaningVi: 'bị mất', note: 'ㅀ: bỏ ㅎ, nối ㄹ sang 어 → 이러요' },
        ],
      },
      {
        id: 'r2_2',
        formula: '2. Patchim ㄹ + ㅎ → ㅎ bị câm, nối ㄹ sang nguyên âm sau',
        examples: [
          { word: '잘해요', phonetic: '[자래요]', meaningVi: 'giỏi / làm tốt', note: 'ㅎ câm, nối ㄹ sang 애 → 래' },
          { word: '일해요', phonetic: '[이래요]', meaningVi: 'làm việc', note: 'ㅎ câm, nối ㄹ sang 애 → 래' },
          { word: '스물 한 살', phonetic: '[스무란살]', meaningVi: '21 tuổi', note: 'Đọc luyến giữa 스물 + 한 → 스무란' },
          { word: '철학', phonetic: '[처락]', meaningVi: 'triết học', note: 'ㅎ câm, nối ㄹ sang 악 → 락' },
        ],
      },
    ],
  },
  {
    id: 'rule_3_ui',
    number: 3,
    titleVi: 'Phát âm 의',
    titleKr: '의 발음',
    priority: 'important',
    summary:
      'Nguyên âm ghép ㅢ có 4 cách phát âm khác nhau tùy thuộc vào vị trí đứng trong từ, phụ âm đi kèm và chức năng ngữ pháp sở hữu.',
    teacherTip:
      'Nhớ nhanh: Đứng đầu = giữ nguyên "ưi" · Đứng từ âm tiết thứ 2 trở đi = giản lược thành "i" · Mang nghĩa sở hữu ("của") = đọc thành "ê" · Ghép sau phụ âm (희, 띄, 씌) = bắt buộc đọc là "i"!',
    subRules: [
      {
        id: 'r3_1',
        formula: '1. 의 → [의] (ưi) khi đứng đầu từ',
        examples: [
          { word: '의사', phonetic: '[의사]', meaningVi: 'bác sĩ' },
          { word: '의자', phonetic: '[의자]', meaningVi: 'cái ghế' },
          { word: '의미', phonetic: '[의미]', meaningVi: 'ý nghĩa' },
          { word: '의견', phonetic: '[의견]', meaningVi: 'ý kiến' },
          { word: '의무', phonetic: '[의무]', meaningVi: 'nghĩa vụ' },
          { word: '의복', phonetic: '[의복]', meaningVi: 'y phục' },
        ],
      },
      {
        id: 'r3_2',
        formula: '2. 의 → [이] (i) khi đứng từ âm tiết thứ 2 trở đi',
        examples: [
          { word: '주의', phonetic: '[주이]', meaningVi: 'chú ý' },
          { word: '동의', phonetic: '[동이]', meaningVi: 'đồng ý' },
          { word: '회의', phonetic: '[회이]', meaningVi: 'cuộc họp', note: '회 đọc là "huê" + 의 đọc là "i"' },
          { word: '강의', phonetic: '[강이]', meaningVi: 'bài giảng' },
          { word: '거의', phonetic: '[거이]', meaningVi: 'gần như' },
        ],
      },
      {
        id: 'r3_3',
        formula: '3. 의 → [에] (ê) khi là tiểu từ sở hữu ("của")',
        examples: [
          { word: '우리의 책', phonetic: '[우리에책]', meaningVi: 'sách của chúng ta' },
          { word: '나의 친구', phonetic: '[나에친구]', meaningVi: 'bạn của tôi' },
          { word: '마이의 가방', phonetic: '[마이에가방]', meaningVi: 'túi của Mai', note: '이 trong tên Mai giữ nguyên "i", 의 sở hữu đọc là "ê"' },
        ],
      },
      {
        id: 'r3_4',
        formula: '4. Phụ âm + ㅢ → bắt buộc đọc là [이] (i)',
        examples: [
          { word: '희망', phonetic: '[히망]', meaningVi: 'hi vọng', wrongReading: '[희망 / hưi-mang]' },
          { word: '희생', phonetic: '[히생]', meaningVi: 'hi sinh' },
          { word: '띄우다', phonetic: '[띠우다]', meaningVi: 'thả nổi' },
          { word: '씌우다', phonetic: '[씨우다]', meaningVi: 'che lại / đội lên' },
        ],
      },
    ],
  },
  {
    id: 'rule_4_liquidization',
    number: 4,
    titleVi: 'Nhũ âm hóa',
    titleKr: '유음화',
    priority: 'core',
    summary:
      'Khi ㄴ và ㄹ đứng cạnh nhau (bất kể ㄴ trước ㄹ hay ㄹ trước ㄴ), âm ㄴ bị đồng hóa hoàn toàn theo ㄹ thành ㄹ + ㄹ và đọc cong lưỡi âm "l".',
    teacherTip:
      'Nếu cố đọc rời "sin-ra" hay "han-ra-san" lưỡi sẽ rất sượng; đồng hóa cả hai thành âm "l" cao lưỡi ([실라], [할라산], [열락]) giúp đọc trơn tru như người bản xứ.',
    subRules: [
      {
        id: 'r4_1',
        formula: '1. ㄴ + ㄹ = ㄹ + ㄹ (đọc cong lưỡi là l)',
        examples: [
          { word: '한라산', phonetic: '[할라산]', meaningVi: 'Núi Halla (đảo Jeju)' },
          { word: '신라', phonetic: '[실라]', meaningVi: 'Nước Silla (vương triều cổ)' },
          { word: '연락', phonetic: '[열락]', meaningVi: 'liên lạc', note: 'Từ vựng giao tiếp cực kỳ phổ biến' },
        ],
      },
      {
        id: 'r4_2',
        formula: '2. ㄹ + ㄴ = ㄹ + ㄹ (đọc cong lưỡi là l)',
        examples: [
          { word: '달님', phonetic: '[달림]', meaningVi: 'ông trăng' },
          { word: '별님', phonetic: '[별림]', meaningVi: 'ông sao' },
          { word: '칼날', phonetic: '[칼랄]', meaningVi: 'lưỡi dao' },
        ],
      },
    ],
  },
  {
    id: 'rule_5_tensification',
    number: 5,
    titleVi: 'Trọng âm hóa (Căng âm)',
    titleKr: '경음화',
    priority: 'core',
    summary:
      'Sau các Patchim nhóm âm tắc (/k, t, p/), 5 phụ âm thường ㄱ, ㄷ, ㅂ, ㅅ, ㅈ tự động bật căng thành ㄲ, ㄸ, ㅃ, ㅆ, ㅉ. Ngoài ra ㄹ + ㄱ trong đuôi ngữ pháp tương lai cũng căng thành ㄲ.',
    teacherTip:
      '(ㄱ, ㄷ, ㅂ) ở vế đầu đại diện cho toàn bộ họ Patchim phát âm về [-k, -t, -p] (gồm cả ㅊ trong 꽃집 → [꼳찝]). Công thức 2 (ㄹ + ㄱ → ㄲ) xuất hiện suốt đời trong đuôi tương lai -(으)ㄹ게요 và -(으)ㄹ 거예요!',
    subRules: [
      {
        id: 'r5_1',
        formula: '1. Patchim [ㄱ, ㄷ, ㅂ] + (ㄱ, ㄷ, ㅂ, ㅅ, ㅈ) = ㄲ, ㄸ, ㅃ, ㅆ, ㅉ',
        examples: [
          { word: '식당', phonetic: '[식땅]', meaningVi: 'nhà hàng', note: 'ㄱ + ㄷ → ㄸ' },
          { word: '꽃집', phonetic: '[꼳찝]', meaningVi: 'cửa hàng hoa', note: 'ㅊ([ㄷ]) + ㅈ → ㅉ' },
          { word: '학생', phonetic: '[학쌩]', meaningVi: 'học sinh / sinh viên', note: 'ㄱ + ㅅ → ㅆ' },
          { word: '밥솥', phonetic: '[밥쏫]', meaningVi: 'nồi cơm', note: 'ㅂ + ㅅ → ㅆ, ㅌ đóng thành [ㄷ]' },
        ],
      },
      {
        id: 'r5_2',
        formula: '2. Đuôi định ngữ / tương lai ㄹ + ㄱ → ㄲ',
        examples: [
          { word: '할게요', phonetic: '[할께요]', meaningVi: 'sẽ làm', note: 'Đuôi hứa hẹn -(으)ㄹ게요' },
          { word: '살 거예요', phonetic: '[살꺼예요]', meaningVi: 'sẽ sống / sẽ mua', note: 'Đuôi tương lai -(으)ㄹ 거예요' },
        ],
      },
    ],
  },
  {
    id: 'rule_6_aspiration',
    number: 6,
    titleVi: 'Bật hơi hóa',
    titleKr: '격음화',
    priority: 'core',
    summary:
      'Khi 4 phụ âm ㄱ, ㄷ, ㅂ, ㅈ (cùng nhóm Patchim quy về ㄷ như ㅅ) gặp ㅎ — bất kể ㅎ đứng trước hay đứng sau — hai âm hòa làm một thành phụ âm bật hơi ㅋ, ㅌ, ㅍ, ㅊ.',
    teacherTip:
      'Công thức cộng âm cực dễ nhớ: ㄱ+ㅎ=ㅋ · ㄷ(ㅅ)+ㅎ=ㅌ · ㅂ+ㅎ=ㅍ · ㅈ+ㅎ=ㅊ (chiều ngược lại ㅎ+ㄱ/ㄷ/ㅂ/ㅈ kết quả y hệt, ví dụ 좋다 → [조타], 축하 → [추카]).',
    subRules: [
      {
        id: 'r6_1',
        formula: '1. (ㄱ, ㄷ, ㅂ, ㅈ, ㅅ) + ㅎ = ㅋ, ㅌ, ㅍ, ㅊ',
        examples: [
          { word: '북한', phonetic: '[부칸]', meaningVi: 'Bắc Hàn (Triều Tiên)', note: 'ㄱ + ㅎ → ㅋ' },
          { word: '백화점', phonetic: '[배콰점]', meaningVi: 'Trung tâm thương mại', note: 'ㄱ + ㅎ + ㅘ → 콰' },
          { word: '축하', phonetic: '[추카]', meaningVi: 'chúc mừng', note: 'ㄱ + ㅎ → ㅋ' },
          { word: '맏형', phonetic: '[마텽]', meaningVi: 'Anh cả', note: 'ㄷ + ㅎ → ㅌ' },
          { word: '입학', phonetic: '[이팍]', meaningVi: 'Nhập học', note: 'ㅂ + ㅎ → ㅍ' },
          { word: '얹히다', phonetic: '[언치다]', meaningVi: 'được đặt lên / chất lên', note: 'ㄵ: giữ ㄴ, ㅈ + ㅎ → ㅊ' },
        ],
      },
      {
        id: 'r6_2',
        formula: '2. ㅎ (hoặc ㅀ, ㄶ) + (ㄱ, ㄷ, ㅂ, ㅈ) = ㅋ, ㅌ, ㅍ, ㅊ',
        examples: [
          { word: '앓고', phonetic: '[알코]', meaningVi: 'đau / ốm và... (앓다 + -고)', note: 'ㅀ: giữ ㄹ, ㅎ + ㄱ → ㅋ' },
          { word: '앓던', phonetic: '[알턴]', meaningVi: 'từng bị đau ốm (앓다 + -던)', note: 'ㅀ: giữ ㄹ, ㅎ + ㄷ → ㅌ' },
          { word: '앓지', phonetic: '[알치]', meaningVi: 'đau / ốm (앓다 + -지)', note: 'ㅀ: giữ ㄹ, ㅎ + ㅈ → ㅊ' },
          { word: '놓지', phonetic: '[노치]', meaningVi: 'đặt / buông (놓다 + -지)', note: 'ㅎ + ㅈ → ㅊ' },
        ],
      },
    ],
  },
  {
    id: 'rule_7_nasalization',
    number: 7,
    titleVi: 'Biến âm (Mũi âm hóa)',
    titleKr: '비음화',
    priority: 'core',
    summary:
      'Khi 3 nhóm âm tắc đại diện [ㅂ, ㄷ, ㄱ] gặp âm mũi (ㅁ, ㄴ) hoặc âm ㄹ, chúng biến đổi thành 3 âm mũi tương ứng [ㅁ, ㄴ, ㅇ] để câu đọc mềm mượt.',
    teacherTip:
      'Mẹo nhớ logic không cần học vẹt công thức 5 & 6 (ㅂ+ㄹ = ㅁ+ㄴ, ㄱ+ㄹ = ㅇ+ㄴ): Bước 1 đổi ㄹ thành ㄴ; Bước 2 áp dụng lại công thức 1 & 3 (ㅂ→ㅁ, ㄱ→ㅇ)! Đây cũng là lý do mọi đuôi kính ngữ -ㅂ니다 (감사합니다, 입니다) luôn đọc là [-ㅁ니다]!',
    subRules: [
      {
        id: 'r7_1',
        formula: '1. Patchim [ㅂ] + (ㅁ / ㄴ) → ㅂ biến thành ㅁ',
        examples: [
          { word: '십만', phonetic: '[심만]', meaningVi: '100 nghìn (10 vạn)' },
          { word: '업무', phonetic: '[엄무]', meaningVi: 'công việc / nghiệp vụ' },
          { word: '굽네', phonetic: '[굼네]', meaningVi: 'Gà nướng Goobne' },
          { word: '감사합니다', phonetic: '[감사함니다]', meaningVi: 'cảm ơn (trang trọng)', note: 'Đuôi -ㅂ니다 luôn đọc là [-ㅁ니다]' },
        ],
      },
      {
        id: 'r7_2',
        formula: '2. Patchim [ㄷ] (ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ) + (ㅁ / ㄴ) → biến thành ㄴ',
        examples: [
          { word: '듣는', phonetic: '[든는]', meaningVi: 'nghe (định ngữ)', note: 'ㄷ + ㄴ → ㄴ + ㄴ' },
          { word: '콧물', phonetic: '[콘물]', meaningVi: 'nước mũi', note: 'ㅅ([ㄷ]) + ㅁ → ㄴ + ㅁ' },
          { word: '있는', phonetic: '[인는]', meaningVi: 'có (định ngữ)', note: 'ㅆ([ㄷ]) + ㄴ → ㄴ + ㄴ' },
          { word: '빛나다', phonetic: '[빈나다]', meaningVi: 'tỏa sáng', note: 'ㅊ([ㄷ]) + ㄴ → ㄴ + ㄴ' },
          { word: '끝나다', phonetic: '[끈나다]', meaningVi: 'kết thúc', note: 'ㅌ([ㄷ]) + ㄴ → ㄴ + ㄴ' },
        ],
      },
      {
        id: 'r7_3',
        formula: '3. Patchim [ㄱ] + (ㅁ / ㄴ) → ㄱ biến thành ㅇ (-ng)',
        examples: [
          { word: '한국말', phonetic: '[한궁말]', meaningVi: 'tiếng Hàn (lời nói)' },
          { word: '백만', phonetic: '[뱅만]', meaningVi: '1 triệu (100 vạn)' },
          { word: '작년', phonetic: '[장년]', meaningVi: 'năm ngoái' },
        ],
      },
      {
        id: 'r7_4',
        formula: '4. (ㅁ / ㅇ) + ㄹ → ㄹ biến thành ㄴ',
        examples: [
          { word: '음료수', phonetic: '[음뇨수]', meaningVi: 'nước ngọt / đồ uống' },
          { word: '심리', phonetic: '[심니]', meaningVi: 'tâm lý' },
          { word: '종류', phonetic: '[종뉴]', meaningVi: 'chủng loại' },
          { word: '정리', phonetic: '[정니]', meaningVi: 'sắp xếp / dọn dẹp' },
        ],
      },
      {
        id: 'r7_5',
        formula: '5. ㅂ + ㄹ = ㅁ + ㄴ (biến âm kép cả hai vế)',
        examples: [
          { word: '컵라면', phonetic: '[컴나면]', meaningVi: 'mỳ hộp / mỳ ly' },
          { word: '밥량', phonetic: '[밤냥]', meaningVi: 'lượng cơm' },
        ],
      },
      {
        id: 'r7_6',
        formula: '6. ㄱ + ㄹ = ㅇ + ㄴ (biến âm kép cả hai vế)',
        examples: [
          { word: '대학로', phonetic: '[대항노]', meaningVi: 'Đường Đại học (khu Daehak-ro)' },
          { word: '곡류', phonetic: '[공뉴]', meaningVi: 'loại ngũ cốc' },
          { word: '독립', phonetic: '[동닙]', meaningVi: 'độc lập' },
        ],
      },
    ],
  },
  {
    id: 'rule_8_palatalization',
    number: 8,
    titleVi: 'Vòm âm hóa',
    titleKr: '구개음화',
    priority: 'important',
    summary:
      'Khi Patchim ㄷ hoặc ㅌ đứng ngay trước hậu tố / tiểu từ 이, KHÔNG nối âm thành 디/티 mà biến thẳng thành 지, 치.',
    teacherTip:
      'Chỉ vòm âm hóa khi đi trước nguyên âm 이 (ví dụ 같이 → [가치] ❌[가티], 굳이 → [구지] ❌[구디]). Còn nếu đi trước nguyên âm khác như 같아요 (Bài 8) thì vẫn nối âm bình thường là [가타요]!',
    subRules: [
      {
        id: 'r8_1',
        formula: '1. Patchim ㄷ, ㅌ + 이 = 지, 치',
        examples: [
          { word: '굳이', phonetic: '[구지]', meaningVi: 'nhất thiết / cứ phải', wrongReading: '[구디]' },
          { word: '해돋이', phonetic: '[해도지]', meaningVi: 'mặt trời mọc (bình minh)', wrongReading: '[해도디]' },
          { word: '같이', phonetic: '[가치]', meaningVi: 'cùng nhau', wrongReading: '[가티]' },
          { word: '끝이', phonetic: '[끄치]', meaningVi: 'kết thúc (끝 + tiểu từ 이)' },
          { word: '밭이', phonetic: '[바치]', meaningVi: 'ruộng (밭 + tiểu từ 이)' },
        ],
      },
    ],
  },
  {
    id: 'rule_9_n_l_insertion',
    number: 9,
    titleVi: 'Thêm ㄴ / ㄹ',
    titleKr: 'ㄴ/ㄹ 첨가',
    priority: 'advanced',
    summary:
      'Trong từ ghép, khi từ trước có Patchim và từ sau bắt đầu bằng ㅇ câm đi với nhóm nguyên âm (이, 야, 여, 요, 유), âm ㅇ câm biến thành ㄴ (hoặc thành ㄹ nếu Patchim trước là ㄹ).',
    teacherTip:
      'Đây là quy tắc nâng cao (chủ yếu áp dụng trong từ ghép như 서울역, 알약, 식용유, 담요, 한여름). Bạn chỉ cần nhận diện qua các từ thông dụng bên dưới, còn hằng ngày hãy ưu tiên nắm thật chắc Quy tắc 1 → 8!',
    subRules: [
      {
        id: 'r9_1',
        formula: '1. Từ ghép có Patchim (khác ㄹ) + (이/야/여/요/유) → ㅇ biến thành ㄴ',
        examples: [
          { word: '금융', phonetic: '[금늉]', meaningVi: 'tài chính' },
          { word: '식용유', phonetic: '[시굥뉴]', meaningVi: 'dầu ăn', note: '식용 nối thành 시굥 + 유 thêm ㄴ → 뉴' },
          { word: '담요', phonetic: '[담뇨]', meaningVi: 'chăn (mền)', wrongReading: '[다묘]' },
          { word: '한여름', phonetic: '[한녀름]', meaningVi: 'giữa hè' },
          { word: '야금야금', phonetic: '[야금냐금]', meaningVi: 'từng chút một' },
        ],
      },
      {
        id: 'r9_2',
        formula: '2. Từ ghép có Patchim ㄹ + (이/야/여/요/유) → ㅇ biến thành ㄹ',
        examples: [
          { word: '서울역', phonetic: '[서울력]', meaningVi: 'Ga Seoul' },
          { word: '알약', phonetic: '[알략]', meaningVi: 'thuốc viên', wrongReading: '[아략]' },
          { word: '물엿', phonetic: '[물렷]', meaningVi: 'mạch nha' },
          { word: '휘발유', phonetic: '[휘발류]', meaningVi: 'xăng dầu' },
        ],
      },
    ],
  },
];

export const SELF_INTRO_SENTENCES: ConversationPhrase[] = [
  {
    id: 'intro_1',
    korean: '안녕하세요.',
    phonetic: '[안녕하세요]',
    pitchGuide: '\\안녕하세요',
    viApprox: 'Àn-nyong-ha-sê-yô',
    meaningVi: 'Xin chào.',
    usageNote: 'Lời chào lịch sự phổ thông dùng được với mọi đối tượng; kết hợp cúi đầu chào ~15°–45°.',
    register: 'polite',
  },
  {
    id: 'intro_2',
    korean: '저는 투이예요.',
    phonetic: '[저는 투이예요]',
    pitchGuide: '\\저는 투이예요',
    viApprox: 'Chò-nưn Thu-i-yê-yô',
    meaningVi: 'Tôi là Thúy.',
    usageNote: '저 (tôi - khiêm nhường) + 는 (trợ từ) + Tên + -예요 (dùng sau danh từ KHÔNG có Batchim, vd: 화예요, 수지예요). Nếu tên CÓ Batchim thì cộng -이에요 (vd: 란이에요 → [라니에요]).',
    register: 'polite',
  },
  {
    id: 'intro_3',
    korean: '저는 베트남 사람이에요.',
    phonetic: '[저는 베트남 사라미에요]',
    pitchGuide: '\\저는 \\베트남 사라미에요',
    viApprox: 'Chò-nưn Bề-thư-nam sa-ra-mi-ê-yô',
    meaningVi: 'Tôi là người Việt Nam.',
    usageNote: 'Trật tự ngược tiếng Việt: tên nước đứng trước chữ 사람 (người): 베트남 사람 = người Việt Nam. 사람 có Batchim ㅁ nên đi với -이에요 và nối âm thành [사라미에요].',
    register: 'polite',
  },
  {
    id: 'intro_4',
    korean: '만나서 반가워요.',
    phonetic: '[만나서 반가워요]',
    pitchGuide: '\\만나서 \\반가워요',
    viApprox: 'Màn-na-so bàn-ga-uơ-yô',
    meaningVi: 'Rất vui được gặp bạn.',
    usageNote: 'Câu kết chuẩn mực khi lần đầu làm quen (만나서 = gặp được + 반가워요 = rất vui mừng).',
    register: 'polite',
  },
];

export const SAMPLE_KOREAN_NAMES = [
  { nameKr: '투이', labelVi: 'Thúy (phiên âm 2 âm tiết)', hasBatchim: false },
  { nameKr: '화', labelVi: 'Hoa (không Batchim)', hasBatchim: false },
  { nameKr: '란', labelVi: 'Lan (có Batchim ㄴ)', hasBatchim: true },
  { nameKr: '수지', labelVi: 'Suji / Suzy (tên Hàn gợi ý)', hasBatchim: false },
  { nameKr: '민호', labelVi: 'Minho (tên Hàn gợi ý)', hasBatchim: false },
  { nameKr: '지연', labelVi: 'Jiyeon (có Batchim ㄴ)', hasBatchim: true },
];

export const GREETING_DIALOGUES: DialoguePair[] = [
  {
    id: 'dlg_hello',
    situation: '1. Chào hỏi thường ngày',
    speakerA: {
      role: 'Người chào trước (lên giọng nhẹ ↗)',
      korean: '안녕하세요?',
      phonetic: '[안녕하세요?]',
      meaningVi: 'Xin chào? (Bạn có bình an/khỏe không?)',
    },
    speakerB: {
      role: 'Người đáp lại (hạ/ngang giọng ↘)',
      korean: '안녕하세요.',
      phonetic: '[안녕하세요.]',
      meaningVi: 'Xin chào.',
    },
    culturalTip:
      '안녕 nghĩa gốc là "bình an". Khi chào người lớn/cấp trên nhớ cúi chào (~45°), tuyệt đối KHÔNG vẫy tay nói trống không "안녕" (chỉ dùng cho bạn bè bằng tuổi thân thiết hoặc em nhỏ).',
  },
  {
    id: 'dlg_goodbye',
    situation: '2. Chào tạm biệt (Đi vs Ở lại)',
    speakerA: {
      role: 'Người Ở LẠI nói với người ra về',
      korean: '안녕히 가세요.',
      phonetic: '[안녕히 가세요]',
      meaningVi: 'Tạm biệt (Đi bình an nhé).',
    },
    speakerB: {
      role: 'Người RA VỀ nói với người ở lại',
      korean: '안녕히 계세요.',
      phonetic: '[안녕히 게세요]',
      meaningVi: 'Tạm biệt (Ở lại bình an nhé).',
    },
    culturalTip:
      '가다 = đi → 가세요; 계시다 = ở lại → 계세요 (chữ 계 đọc là [게]). Nếu CẢ HAI cùng rời quán đi về nhà thì cả hai đều nói "안녕히 가세요." Đừng nhầm nói 가세요 với chủ nhà khi mình ra về nhé!',
  },
  {
    id: 'dlg_thanks',
    situation: '3. Cảm ơn & Đáp lại',
    speakerA: {
      role: 'Người cảm ơn (lịch sự thân mật)',
      korean: '고마워요.',
      phonetic: '[고마워요]',
      meaningVi: 'Cảm ơn.',
    },
    speakerB: {
      role: 'Người đáp lại',
      korean: '아니에요.',
      phonetic: '[아니에요]',
      meaningVi: 'Không có gì. (Không phải đâu ạ)',
    },
    formalAlternative: {
      korean: '감사합니다.',
      phonetic: '[감사함니다]',
      meaningVi: 'Cảm ơn (trang trọng — dùng trong công sở, với người lớn/khách hàng; ㅂ+ㄴ biến âm thành ㅁ+ㄴ)',
    },
    culturalTip:
      '고마워요 dùng rất tự nhiên hằng ngày; khi cần trang trọng hoặc nói với bề trên/đối tác thì dùng 감사합니다 [감사함니다].',
  },
  {
    id: 'dlg_sorry',
    situation: '4. Xin lỗi & Đáp lại',
    speakerA: {
      role: 'Người xin lỗi (lịch sự thân mật)',
      korean: '미안해요.',
      phonetic: '[미안해요]',
      meaningVi: 'Xin lỗi.',
    },
    speakerB: {
      role: 'Người đáp lại',
      korean: '괜찮아요.',
      phonetic: '[괜차나요]',
      meaningVi: 'Không sao đâu.',
    },
    formalAlternative: {
      korean: '죄송합니다.',
      phonetic: '[죄송함니다]',
      meaningVi: 'Xin lỗi (trang trọng — đi cặp với 감사합니다; ㅂ+ㄴ biến âm thành [함니다])',
    },
    culturalTip:
      'Trong 괜찮아요 có Patchim đôi ㄶ gặp 아: âm ㅎ bị câm, nối ㄴ sang 아 đọc là [괜차나요] (nhớ bật hơi chữ 차).',
  },
];

export const CLASSROOM_EXPRESSIONS: {
  groupTitle: string;
  groupNote: string;
  items: ConversationPhrase[];
}[] = [
  {
    groupTitle: 'Phần 1: Mệnh lệnh của Giáo viên & Lời khen (Đuôi -(으)세요 = "Hãy...")',
    groupNote: 'Khi vào Sơ cấp 1 học với giáo viên bản xứ, thầy cô sẽ dùng liên tục 6 câu này trên lớp:',
    items: [
      {
        id: 'cls_1',
        korean: '보세요',
        phonetic: '[보세요]',
        pitchGuide: '\\보세요',
        viApprox: 'Pồ-sê-yô',
        meaningVi: 'Hãy xem / Hãy nhìn',
        usageNote: 'Từ gốc 보다 (xem/nhìn) + -세요.',
        register: 'command',
      },
      {
        id: 'cls_2',
        korean: '들으세요',
        phonetic: '[드르세요]',
        pitchGuide: '\\들으세요',
        viApprox: 'Từ-rư-sê-yô',
        meaningVi: 'Hãy nghe',
        usageNote: 'Từ gốc 듣다 (nghe); nối âm ㄹ sang 으 đọc là [드르세요].',
        register: 'command',
      },
      {
        id: 'cls_3',
        korean: '읽으세요',
        phonetic: '[일그세요]',
        pitchGuide: '\\읽으세요',
        viApprox: 'Ìl-kư-sê-yô',
        meaningVi: 'Hãy đọc',
        usageNote: 'Patchim đôi ㄺ + 으: giữ ㄹ (일), nối ㄱ sang 으 (그) → [일그세요].',
        register: 'command',
      },
      {
        id: 'cls_4',
        korean: '쓰세요',
        phonetic: '[쓰세요]',
        pitchGuide: '쓰세요 (Ngang)',
        viApprox: 'Xư-xê-yô',
        meaningVi: 'Hãy viết',
        usageNote: 'Bắt đầu bằng phụ âm căng ㅆ nên đọc tông cao ngang, sắc nét.',
        register: 'command',
      },
      {
        id: 'cls_5',
        korean: '따라하세요',
        phonetic: '[따라하세요]',
        pitchGuide: '따라하세요 (Ngang)',
        viApprox: 'Ta-ra-ha-sê-yô',
        meaningVi: 'Hãy đọc theo / làm theo',
        usageNote: 'Bắt đầu bằng phụ âm căng ㄸ → thanh ngang đều.',
        register: 'command',
      },
      {
        id: 'cls_6',
        korean: '좋아요',
        phonetic: '[조아요]',
        pitchGuide: '\\좋아요',
        viApprox: 'Chồ-a-yô',
        meaningVi: 'Tốt lắm / Thích',
        usageNote: 'Quy tắc ㅎ câm: ㅎ biến mất hoàn toàn → [조아요].',
        register: 'polite',
      },
    ],
  },
  {
    groupTitle: 'Phần 2: Phản hồi trong lớp — Các cặp từ đối lập (1)',
    groupNote: 'Chú ý phân biệt 아니요 (Không - No) với 아니에요 (Không phải / Không có gì ở Bài 7) và lưu ý nối âm 같아요!',
    items: [
      {
        id: 'cls_7',
        korean: '네',
        phonetic: '[네]',
        pitchGuide: '\\네',
        viApprox: 'Nề',
        meaningVi: 'Vâng / Dạ (Yes)',
        usageNote: 'Nếu lên giọng hỏi "네? ↗" lại mang nghĩa "Dạ? / Sao cơ ạ?".',
        antonymOf: '아니요',
      },
      {
        id: 'cls_8',
        korean: '아니요',
        phonetic: '[아니요]',
        pitchGuide: '\\아니요',
        viApprox: 'À-ni-yô',
        meaningVi: 'Không (No)',
        usageNote: 'Trái nghĩa với 네. Khác với 아니에요 ("Không có gì / Không phải đâu").',
        antonymOf: '네',
      },
      {
        id: 'cls_9',
        korean: '있어요',
        phonetic: '[이써요]',
        pitchGuide: '\\있어요',
        viApprox: 'Ì-xo-yô',
        meaningVi: 'Có (O)',
        usageNote: 'Nối Patchim căng ㅆ sang 어 → [이써요].',
        antonymOf: '없어요',
      },
      {
        id: 'cls_10',
        korean: '없어요',
        phonetic: '[업써요]',
        pitchGuide: '\\없어요',
        viApprox: 'Ọp-xo-yô',
        meaningVi: 'Không có (X)',
        usageNote: 'Tách Patchim đôi ㅄ: giữ ㅂ (업), nối ㅅ căng thành 써 → [업써요].',
        antonymOf: '있어요',
      },
      {
        id: 'cls_11',
        korean: '같아요',
        phonetic: '[가타요]',
        pitchGuide: '\\같아요',
        viApprox: 'Cà-tha-yô',
        meaningVi: 'Giống nhau',
        usageNote: 'Cảnh báo: ㅌ gặp 아 nối âm bình thường thành [가타요] (chỉ gặp 이 như 같이 mới biến thành [가치]).',
        antonymOf: '달라요',
      },
      {
        id: 'cls_12',
        korean: '달라요',
        phonetic: '[달라요]',
        pitchGuide: '\\달라요',
        viApprox: 'Tàl-la-yô',
        meaningVi: 'Khác nhau',
        usageNote: 'Hai chữ ㄹ gặp nhau đọc cong lưỡi âm "l" cao: [달라요].',
        antonymOf: '같아요',
      },
    ],
  },
  {
    groupTitle: 'Phần 3: Phản hồi & Hoạt động học tập — Cặp từ đối lập (2)',
    groupNote: 'Các câu trả lời Đúng/Sai, Biết/Không biết và hiệu lệnh học – nghỉ giải lao:',
    items: [
      {
        id: 'cls_13',
        korean: '맞아요',
        phonetic: '[마자요]',
        pitchGuide: '\\맞아요',
        viApprox: 'Mà-ja-yô',
        meaningVi: 'Đúng rồi',
        usageNote: 'Nối Patchim ㅈ sang 아 → [마자요].',
        antonymOf: '틀려요',
      },
      {
        id: 'cls_14',
        korean: '틀려요',
        phonetic: '[틀려요]',
        pitchGuide: '틀려요 (Ngang)',
        viApprox: 'Thưl-lyo-yô',
        meaningVi: 'Sai rồi',
        usageNote: 'Âm đầu ㅌ bật hơi (thanh ngang) + ㄹ+ㄹ đọc cong lưỡi "l".',
        antonymOf: '맞아요',
      },
      {
        id: 'cls_15',
        korean: '알아요',
        phonetic: '[아라요]',
        pitchGuide: '\\알아요',
        viApprox: 'À-ra-yô',
        meaningVi: 'Biết (Em biết ạ)',
        usageNote: 'Một chữ ㄹ nối giữa 2 nguyên âm đọc lướt thành "r": [아라요].',
        antonymOf: '몰라요',
      },
      {
        id: 'cls_16',
        korean: '몰라요',
        phonetic: '[몰라요]',
        pitchGuide: '\\몰라요',
        viApprox: 'Mồl-la-yô',
        meaningVi: 'Không biết',
        usageNote: 'Hai chữ ㄹ đi liền đọc cong lưỡi thành "l": [몰라요].',
        antonymOf: '알아요',
      },
      {
        id: 'cls_17',
        korean: '공부해요',
        phonetic: '[공부해요]',
        pitchGuide: '\\공부해요',
        viApprox: 'Cồng-bu-hê-yô',
        meaningVi: 'Học bài',
        usageNote: 'Danh động từ 공부하다 (học tập) chia đuôi lịch sự -해요.',
        register: 'polite',
      },
      {
        id: 'cls_18',
        korean: '쉬세요',
        phonetic: '[쉬세요]',
        pitchGuide: '\\쉬세요',
        viApprox: 'Suỳ-sê-yô',
        meaningVi: 'Hãy nghỉ giải lao / Hãy nghỉ ngơi',
        usageNote: '쉬다 (nghỉ ngơi) + -세요 (hãy).',
        register: 'command',
      },
    ],
  },
];

export const COURSE_CLOSING_MESSAGE = {
  korean: '초급 1에서 만나요.',
  phonetic: '[초급 이레서 만나요]',
  meaningVi: 'Hẹn gặp lại các bạn tại khóa Sơ cấp 1 nhé!',
};
