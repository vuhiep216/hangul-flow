import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

const execFileAsync = promisify(execFile);

const ROOT = path.resolve(import.meta.dirname, '..');
const AUDIO_DIR = path.join(ROOT, 'public', 'audio');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'audioManifest.ts');

const VOWELS = [
  { id: 'a', spoken: '아' },
  { id: 'ya', spoken: '야' },
  { id: 'eo', spoken: '어' },
  { id: 'yeo', spoken: '여' },
  { id: 'o', spoken: '오' },
  { id: 'yo', spoken: '요' },
  { id: 'u', spoken: '우' },
  { id: 'yu', spoken: '유' },
  { id: 'eu', spoken: '으' },
  { id: 'i', spoken: '이' },
  { id: 'ae', spoken: '애' },
  { id: 'e', spoken: '에' },
  { id: 'yae', spoken: '얘' },
  { id: 'ye', spoken: '예' },
  { id: 'wa', spoken: '와' },
  { id: 'wae', spoken: '왜' },
  { id: 'oe', spoken: '외' },
  { id: 'wo', spoken: '워' },
  { id: 'we', spoken: '웨' },
  { id: 'wi', spoken: '위' },
  { id: 'ui', spoken: '의' },
];

const CONSONANTS = [
  { id: 'giyeok', sound: '가', name: '기역' },
  { id: 'nieun', sound: '나', name: '니은' },
  { id: 'digeut', sound: '다', name: '디귿' },
  { id: 'rieul', sound: '라', name: '리을' },
  { id: 'mieum', sound: '마', name: '미음' },
  { id: 'bieup', sound: '바', name: '비읍' },
  { id: 'siot', sound: '사', name: '시옷' },
  { id: 'ieung', sound: '아', name: '이응' },
  { id: 'jieut', sound: '자', name: '지읒' },
  { id: 'chieut', sound: '차', name: '치읓' },
  { id: 'kieuk', sound: '카', name: '키읔' },
  { id: 'tieut', sound: '타', name: '티읕' },
  { id: 'pieup', sound: '파', name: '피읖' },
  { id: 'hieut', sound: '하', name: '히읗' },
  { id: 'ssanggiyeok', sound: '까', name: '쌍기역' },
  { id: 'ssangdigeut', sound: '따', name: '쌍디귿' },
  { id: 'ssangbieup', sound: '빠', name: '쌍비읍' },
  { id: 'ssangsiot', sound: '싸', name: '쌍시옷' },
  { id: 'ssangjieut', sound: '짜', name: '쌍지읒' },
];

// 14 basic consonants in Hangul Unicode Initial order
const BASIC_INITIAL_INDICES = [0, 2, 3, 5, 6, 7, 9, 11, 12, 14, 15, 16, 17, 18];
// 10 basic vowels in Hangul Unicode Medial order
const BASIC_MEDIAL_INDICES = [0, 2, 4, 6, 8, 12, 13, 17, 18, 20];

const BATCHIM = [
  { key: 'bat_k', rel: 'batchim/bat_k.m4a', spoken: '악' },
  { key: 'bat_n', rel: 'batchim/bat_n.m4a', spoken: '안' },
  { key: 'bat_t', rel: 'batchim/bat_t.m4a', spoken: '앋' },
  { key: 'bat_l', rel: 'batchim/bat_l.m4a', spoken: '알' },
  { key: 'bat_m', rel: 'batchim/bat_m.m4a', spoken: '암' },
  { key: 'bat_p', rel: 'batchim/bat_p.m4a', spoken: '압' },
  { key: 'bat_ng', rel: 'batchim/bat_ng.m4a', spoken: '앙' },
  { key: 'bat_word_chaek', rel: 'batchim/bat_word_chaek.m4a', spoken: '책' },
  { key: 'bat_word_san', rel: 'batchim/bat_word_san.m4a', spoken: '산' },
  { key: 'bat_word_kkot', rel: 'batchim/bat_word_kkot.m4a', spoken: '꽃' },
  { key: 'bat_word_mul', rel: 'batchim/bat_word_mul.m4a', spoken: '물' },
  { key: 'bat_word_bam', rel: 'batchim/bat_word_bam.m4a', spoken: '밤' },
  { key: 'bat_word_bap', rel: 'batchim/bat_word_bap.m4a', spoken: '밥' },
  { key: 'bat_word_bang', rel: 'batchim/bat_word_bang.m4a', spoken: '방' },
];

const WORDS = [
  { key: 'w_ai', spoken: '아이' },
  { key: 'w_uyu', spoken: '우유' },
  { key: 'w_oi', spoken: '오이' },
  { key: 'w_eomeoni', spoken: '어머니' },
  { key: 'w_abeoji', spoken: '아버지' },
  { key: 'w_namu', spoken: '나무' },
  { key: 'w_banana', spoken: '바나나' },
  { key: 'w_moja', spoken: '모자' },
  { key: 'w_bada', spoken: '바다' },
  { key: 'w_beoseu', spoken: '버스' },
  { key: 'w_gogi', spoken: '고기' },
  { key: 'w_keopi', spoken: '커피' },
  { key: 'w_juseu', spoken: '주스' },
  { key: 'w_podo', spoken: '포도' },
  { key: 'w_chima', spoken: '치마' },
  { key: 'w_sagwa', spoken: '사과' },
  { key: 'w_kamera', spoken: '카메라' },
  { key: 'w_piano', spoken: '피아노' },
  { key: 'w_doseogwan', spoken: '도서관' },
  { key: 'w_sigye', spoken: '시계' },
  { key: 'w_tomato', spoken: '토마토' },
  { key: 'w_gabang', spoken: '가방' },
  { key: 'w_hanguk', spoken: '한국' },
  { key: 'w_gimchi', spoken: '김치' },
  { key: 'w_sarang', spoken: '사랑' },
  { key: 'w_haksaeng', spoken: '학생' },
  { key: 'w_chingu', spoken: '친구' },
  { key: 'w_mul', spoken: '물' },
  { key: 'w_bap', spoken: '밥' },
  { key: 'w_chaek', spoken: '책' },
  { key: 'w_san', spoken: '산' },
  { key: 'w_kkot', spoken: '꽃' },
  { key: 'w_bam', spoken: '밤' },
  { key: 'w_bang', spoken: '방' },
  { key: 'w_annyeonghaseyo', spoken: '안녕하세요' },
  { key: 'w_gamsahamnida', spoken: '감사합니다' },
  { key: 'w_joesonghamnida', spoken: '죄송합니다' },
  { key: 'w_joayo', spoken: '좋아요' },
  { key: 'w_masisseoyo', spoken: '맛있어요' },
  { key: 'w_bangawoyo', spoken: '반가워요' },
  // Extra handy single syllables for examples
  { key: 'ex_han', spoken: '한' },
  { key: 'ex_gae', spoken: '개' },
  { key: 'ex_ne', spoken: '네' },
  { key: 'ex_ye', spoken: '예' },
  { key: 'ex_gwa', spoken: '과' },
  { key: 'ex_mwo', spoken: '뭐' },
  { key: 'ex_jip', spoken: '집' },
  { key: 'ex_gang', spoken: '강' },
  { key: 'ex_kkum', spoken: '꿈' },
  { key: 'ex_ppang', spoken: '빵' },
  { key: 'ex_byeol', spoken: '별' },
  { key: 'ex_nun', spoken: '눈' },
  { key: 'ex_ttal', spoken: '딸' },
  { key: 'ex_jjam', spoken: '짬' },
  { key: 'ex_ssal', spoken: '쌀' },
];

function buildTasks() {
  const tasks = [];

  for (const v of VOWELS) {
    tasks.push({
      key: `v_${v.id}`,
      rel: `vowels/v_${v.id}.m4a`,
      spoken: v.spoken,
      textKey: v.spoken,
    });
  }

  for (const c of CONSONANTS) {
    tasks.push({
      key: `c_${c.id}_sound`,
      rel: `consonants/c_${c.id}_sound.m4a`,
      spoken: c.sound,
      textKey: c.sound,
    });
    tasks.push({
      key: `c_${c.id}_name`,
      rel: `consonants/c_${c.id}_name.m4a`,
      spoken: c.name,
      textKey: c.name,
    });
  }

  BASIC_INITIAL_INDICES.forEach((initialIdx, cIdx) => {
    BASIC_MEDIAL_INDICES.forEach((medialIdx, vIdx) => {
      const char = String.fromCharCode(0xac00 + initialIdx * 588 + medialIdx * 28);
      tasks.push({
        key: `syl_${cIdx}_${vIdx}`,
        rel: `syllables/syl_${cIdx}_${vIdx}.m4a`,
        spoken: char,
        textKey: char,
      });
    });
  });

  for (const b of BATCHIM) {
    tasks.push({
      key: b.key,
      rel: b.rel,
      spoken: b.spoken,
      textKey: b.spoken,
    });
  }

  for (const w of WORDS) {
    tasks.push({
      key: w.key,
      rel: `words/${w.key}.m4a`,
      spoken: w.spoken,
      textKey: w.spoken,
    });
  }

  return tasks;
}

async function generateClip(task, tmpDir) {
  const outPath = path.join(AUDIO_DIR, task.rel);
  await fs.mkdir(path.dirname(outPath), { recursive: true });

  // Skip if non-empty already exists
  try {
    const stat = await fs.stat(outPath);
    if (stat.size > 1500) {
      return false;
    }
  } catch {
    // file doesn't exist yet
  }

  const aiffPath = path.join(tmpDir, `${task.key}.aiff`);
  await execFileAsync('say', ['-v', 'Yuna', '-r', '165', '-o', aiffPath, task.spoken]);
  await execFileAsync('/usr/bin/afconvert', [
    '-f',
    'm4af',
    '-d',
    'aac',
    '-b',
    '48000',
    aiffPath,
    outPath,
  ]);
  await fs.unlink(aiffPath).catch(() => {});
  return true;
}

async function runPool(items, concurrency, fn) {
  let idx = 0;
  let generated = 0;
  async function worker() {
    while (idx < items.length) {
      const current = items[idx++];
      const created = await fn(current);
      if (created) generated++;
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return generated;
}

async function main() {
  const tasks = buildTasks();
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'hangulflow-audio-'));
  console.log(`Generating/verifying ${tasks.length} Korean audio files using macOS Yuna...`);

  try {
    const generated = await runPool(tasks, 6, (task) => generateClip(task, tmpDir));
    console.log(`Done! Newly generated: ${generated}, total clips: ${tasks.length}`);

    const keyMap = {};
    const textMap = {};
    for (const t of tasks) {
      const publicUrl = `/audio/${t.rel}`;
      keyMap[t.key] = publicUrl;
      if (!textMap[t.textKey]) {
        textMap[t.textKey] = publicUrl;
      }
    }

    const manifestSource = `// Auto-generated by scripts/generate-audio.mjs — do not edit manually
export const AUDIO_KEY_TO_PATH: Record<string, string> = ${JSON.stringify(keyMap, null, 2)};

export const TEXT_TO_AUDIO_PATH: Record<string, string> = ${JSON.stringify(textMap, null, 2)};
`;
    await fs.mkdir(path.dirname(MANIFEST_PATH), { recursive: true });
    await fs.writeFile(MANIFEST_PATH, manifestSource, 'utf8');
    console.log(`Wrote manifest to ${path.relative(ROOT, MANIFEST_PATH)}`);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
