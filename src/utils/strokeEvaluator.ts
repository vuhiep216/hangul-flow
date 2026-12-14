import type { StrokePath } from '../types/hangul';

export interface Point {
  x: number;
  y: number;
}

export interface StrokeEvaluationResult {
  score: number; // 0..100
  grade: 'excellent' | 'good' | 'fair' | 'retry';
  feedback: string;
  strokeFeedback: string;
  coverage: number;
  precision: number;
  issues: string[];
}

// Pure-TS SVG path parser & uniform sampler supporting M, L, Q, C, Z
export function sampleSvgPath(d: string, samplesPerSegment = 18): Point[] {
  const tokens = d.match(/[MLQCZmlqcz]|[-+]?(?:\d*\.\d+|\d+)/g) ?? [];
  const points: Point[] = [];
  let idx = 0;
  let cmd = '';
  let cur: Point = { x: 0, y: 0 };
  let start: Point = { x: 0, y: 0 };

  const nextNum = () => Number(tokens[idx++]);

  while (idx < tokens.length) {
    const tok = tokens[idx];
    if (/^[MLQCZmlqcz]$/.test(tok)) {
      cmd = tok;
      idx++;
      if (cmd === 'Z' || cmd === 'z') {
        for (let s = 1; s <= samplesPerSegment; s++) {
          const t = s / samplesPerSegment;
          points.push({
            x: cur.x + (start.x - cur.x) * t,
            y: cur.y + (start.y - cur.y) * t,
          });
        }
        cur = { ...start };
      }
      continue;
    }

    switch (cmd) {
      case 'M': {
        cur = { x: nextNum(), y: nextNum() };
        start = { ...cur };
        points.push({ ...cur });
        cmd = 'L';
        break;
      }
      case 'L': {
        const p1 = { x: nextNum(), y: nextNum() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          const t = s / samplesPerSegment;
          points.push({
            x: cur.x + (p1.x - cur.x) * t,
            y: cur.y + (p1.y - cur.y) * t,
          });
        }
        cur = p1;
        break;
      }
      case 'Q': {
        const cp = { x: nextNum(), y: nextNum() };
        const p1 = { x: nextNum(), y: nextNum() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          const t = s / samplesPerSegment;
          const inv = 1 - t;
          points.push({
            x: inv * inv * cur.x + 2 * inv * t * cp.x + t * t * p1.x,
            y: inv * inv * cur.y + 2 * inv * t * cp.y + t * t * p1.y,
          });
        }
        cur = p1;
        break;
      }
      case 'C': {
        const cp1 = { x: nextNum(), y: nextNum() };
        const cp2 = { x: nextNum(), y: nextNum() };
        const p1 = { x: nextNum(), y: nextNum() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          const t = s / samplesPerSegment;
          const inv = 1 - t;
          points.push({
            x:
              inv * inv * inv * cur.x +
              3 * inv * inv * t * cp1.x +
              3 * inv * t * t * cp2.x +
              t * t * t * p1.x,
            y:
              inv * inv * inv * cur.y +
              3 * inv * inv * t * cp1.y +
              3 * inv * t * t * cp2.y +
              t * t * t * p1.y,
          });
        }
        cur = p1;
        break;
      }
      default: {
        idx++;
        break;
      }
    }
  }

  return points;
}

function polylineLength(pts: Point[]): number {
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  return len;
}

function resampleToFixedCount(pts: Point[], count = 20): Point[] {
  if (pts.length === 0) return [];
  if (pts.length === 1) return Array.from({ length: count }, () => ({ ...pts[0] }));

  const cumLen: number[] = [0];
  for (let i = 1; i < pts.length; i++) {
    cumLen.push(cumLen[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  const totalLen = cumLen[cumLen.length - 1];
  if (totalLen < 0.001) {
    return Array.from({ length: count }, () => ({ ...pts[0] }));
  }

  const out: Point[] = [];
  let segIdx = 0;
  for (let k = 0; k < count; k++) {
    const target = (k / (count - 1)) * totalLen;
    while (segIdx < cumLen.length - 2 && cumLen[segIdx + 1] < target) {
      segIdx++;
    }
    const segStart = cumLen[segIdx];
    const segEnd = cumLen[segIdx + 1];
    const span = Math.max(0.0001, segEnd - segStart);
    const t = Math.max(0, Math.min(1, (target - segStart) / span));
    const a = pts[segIdx];
    const b = pts[segIdx + 1];
    out.push({
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
    });
  }
  return out;
}

function getBoundingBox(pts: Point[]): {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
} {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of pts) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  return {
    minX,
    minY,
    maxX,
    maxY,
    width: Math.max(1, maxX - minX),
    height: Math.max(1, maxY - minY),
  };
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function computeStrictTransform(userPts: Point[], refPts: Point[]) {
  const uBox = getBoundingBox(userPts);
  const rBox = getBoundingBox(refPts);

  let desiredScale = 1;
  if (rBox.width < 12) {
    desiredScale = rBox.height / Math.max(12, uBox.height);
  } else if (rBox.height < 12) {
    desiredScale = rBox.width / Math.max(12, uBox.width);
  } else {
    desiredScale =
      (rBox.width / Math.max(12, uBox.width) + rBox.height / Math.max(12, uBox.height)) / 2;
  }

  // Strict scale tolerance: +/- 16-20% only
  const scale = clamp(desiredScale, 0.84, 1.2);

  const uCenterX = (uBox.minX + uBox.maxX) / 2;
  const uCenterY = (uBox.minY + uBox.maxY) / 2;
  const rCenterX = (rBox.minX + rBox.maxX) / 2;
  const rCenterY = (rBox.minY + rBox.maxY) / 2;

  // Strict translation tolerance: +/- 7 units in 0..100 space
  const shiftX = clamp(rCenterX - uCenterX, -7, 7);
  const shiftY = clamp(rCenterY - uCenterY, -7, 7);

  return (p: Point): Point => ({
    x: (p.x - uCenterX) * scale + uCenterX + shiftX,
    y: (p.y - uCenterY) * scale + uCenterY + shiftY,
  });
}

function averageMinDistance(a: Point[], b: Point[]): number {
  let total = 0;
  for (const pa of a) {
    let minD = Infinity;
    for (const pb of b) {
      const d = Math.hypot(pa.x - pb.x, pa.y - pb.y);
      if (d < minD) minD = d;
    }
    total += minD;
  }
  return total / Math.max(1, a.length);
}

function directedDist(a: Point[], b: Point[]): number {
  const n = Math.min(a.length, b.length);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += Math.hypot(a[i].x - b[i].x, a[i].y - b[i].y);
  }
  return sum / Math.max(1, n);
}

function reversedDist(a: Point[], b: Point[]): number {
  const n = Math.min(a.length, b.length);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += Math.hypot(a[n - 1 - i].x - b[i].x, a[n - 1 - i].y - b[i].y);
  }
  return sum / Math.max(1, n);
}

function isClosedLoop(pts: Point[]): boolean {
  if (pts.length < 4) return false;
  return Math.hypot(pts[0].x - pts[pts.length - 1].x, pts[0].y - pts[pts.length - 1].y) <= 6;
}

function strokeShapeDistance(uStroke: Point[], rStroke: Point[]): number {
  if (isClosedLoop(rStroke)) {
    return Math.max(averageMinDistance(rStroke, uStroke), averageMinDistance(uStroke, rStroke));
  }
  return Math.min(directedDist(uStroke, rStroke), reversedDist(uStroke, rStroke));
}

function distToStrictScore(dist: number): number {
  if (dist <= 3.2) return 100;
  return Math.max(0, Math.round(100 - (dist - 3.2) * 6.5));
}

function findBestPermutation(
  userStrokes: Point[][],
  refStrokes: Point[][]
): { bestOrder: number[]; bestTotalDist: number } {
  const n = refStrokes.length;
  const used = new Array<boolean>(n).fill(false);
  const current: number[] = [];
  let bestTotalDist = Infinity;
  let bestOrder: number[] = Array.from({ length: n }, (_, i) => i);

  function dfs(refIdx: number, accDist: number) {
    if (accDist >= bestTotalDist) return;
    if (refIdx === n) {
      bestTotalDist = accDist;
      bestOrder = [...current];
      return;
    }
    for (let uIdx = 0; uIdx < n; uIdx++) {
      if (used[uIdx]) continue;
      used[uIdx] = true;
      current.push(uIdx);
      dfs(refIdx + 1, accDist + strokeShapeDistance(userStrokes[uIdx], refStrokes[refIdx]));
      current.pop();
      used[uIdx] = false;
    }
  }

  dfs(0, 0);
  return { bestOrder, bestTotalDist };
}

export function evaluateDrawing(
  userStrokes: Point[][],
  referenceStrokes: StrokePath[]
): StrokeEvaluationResult {
  const nonEmptyUser = userStrokes.filter((s) => s.length >= 2);
  const totalUserArcLen = nonEmptyUser.reduce((sum, s) => sum + polylineLength(s), 0);
  const refRawStrokes = referenceStrokes.map((s) => sampleSvgPath(s.d, 18));
  const refAllPts = refRawStrokes.flat();

  if (nonEmptyUser.length === 0 || totalUserArcLen < 15 || refAllPts.length === 0) {
    return {
      score: 0,
      grade: 'retry',
      feedback: 'Bạn chưa vẽ đủ nét lên bảng. Hãy viết rõ từng nét theo hướng dẫn!',
      strokeFeedback: `Cần ${referenceStrokes.length} nét`,
      coverage: 0,
      precision: 0,
      issues: ['Chưa có nét vẽ hợp lệ trên bảng.'],
    };
  }

  const userAllRaw = nonEmptyUser.flat();
  const uBoxRaw = getBoundingBox(userAllRaw);
  const rBox = getBoundingBox(refAllPts);
  const userSpan = Math.max(uBoxRaw.width, uBoxRaw.height);
  const refSpan = Math.max(rBox.width, rBox.height);

  if (userSpan < refSpan * 0.38) {
    return {
      score: 16,
      grade: 'retry',
      feedback: 'Nét vẽ quá nhỏ so với khung luyện viết. Hãy viết to và rõ nét hơn!',
      strokeFeedback: `${nonEmptyUser.length}/${referenceStrokes.length} nét`,
      coverage: 15,
      precision: 20,
      issues: ['Chữ viết quá nhỏ, chưa bám khung lưới luyện viết.'],
    };
  }

  const transform = computeStrictTransform(userAllRaw, refAllPts);
  const normUserStrokes = nonEmptyUser.map((s) =>
    resampleToFixedCount(s.map(transform), 20)
  );
  const normRefStrokes = refRawStrokes.map((s) => resampleToFixedCount(s, 20));
  const normUserAll = normUserStrokes.flat();
  const normRefAll = normRefStrokes.flat();

  const issues: string[] = [];
  let penalty = 0;
  let maxScoreCap = 100;

  // 1. Distortion & Aspect Ratio Checks
  const uBoxNorm = getBoundingBox(normUserAll);
  if (rBox.height < 8 && uBoxRaw.height > 18) {
    penalty += 35;
    issues.push('Nét ngang bị cong hoặc xiên quá nhiều.');
  } else if (rBox.width < 8 && uBoxRaw.width > 18) {
    penalty += 35;
    issues.push('Nét sổ dọc bị nghiêng lệch quá nhiều.');
  } else if (rBox.width >= 16 && rBox.height >= 16) {
    const uRatio = uBoxNorm.width / uBoxNorm.height;
    const rRatio = rBox.width / rBox.height;
    const ratioDiff = uRatio / rRatio;
    if (ratioDiff > 1.55 || ratioDiff < 0.64) {
      penalty += 18;
      issues.push('Tỉ lệ ngang–dọc của chữ chưa cân đối.');
    }
  }

  // 2. Strict Stroke Count Enforcement
  const countDiff = Math.abs(normUserStrokes.length - normRefStrokes.length);
  let strokeFeedback = `Đúng ${normRefStrokes.length} nét chuẩn!`;
  if (countDiff === 1) {
    penalty += 20;
    maxScoreCap = Math.min(maxScoreCap, 72);
    strokeFeedback = `Sai số nét: ${normUserStrokes.length}/${normRefStrokes.length} nét.`;
    issues.push(
      `Sai số nét: Bạn viết ${normUserStrokes.length} nét (kiểu này gồm ${normRefStrokes.length} nét).`
    );
  } else if (countDiff >= 2) {
    penalty += 38;
    maxScoreCap = Math.min(maxScoreCap, 48);
    strokeFeedback = `Sai số nét: ${normUserStrokes.length}/${normRefStrokes.length} nét.`;
    issues.push(
      `Sai số nét nghiêm trọng: Bạn viết ${normUserStrokes.length} nét (cần đúng ${normRefStrokes.length} nét).`
    );
  }

  // 3. Per-Stroke Accuracy, Order & Direction Checks
  const perStrokeDistances: number[] = [];
  let seqTotalDist = 0;

  if (normUserStrokes.length === normRefStrokes.length) {
    for (let k = 0; k < normRefStrokes.length; k++) {
      const d = strokeShapeDistance(normUserStrokes[k], normRefStrokes[k]);
      perStrokeDistances.push(d);
      seqTotalDist += d;
    }

    // Wrong stroke order detection (for 2..6 strokes)
    if (normRefStrokes.length >= 2 && normRefStrokes.length <= 6) {
      const { bestOrder, bestTotalDist } = findBestPermutation(
        normUserStrokes,
        normRefStrokes
      );
      const isIdentity = bestOrder.every((v, idx) => v === idx);
      const gainPerStroke = (seqTotalDist - bestTotalDist) / normRefStrokes.length;
      const seqAvgDist = seqTotalDist / normRefStrokes.length;
      if (!isIdentity && gainPerStroke >= 5.5 && seqAvgDist > 9.5) {
        penalty += 22;
        maxScoreCap = Math.min(maxScoreCap, 68);
        issues.push('Sai thứ tự nét! Hãy viết lần lượt theo số 1 → 2 → 3...');
      }
    }

    // Reverse stroke direction detection (when order isn't completely scrambled)
    for (let k = 0; k < normRefStrokes.length; k++) {
      if (isClosedLoop(normRefStrokes[k])) continue;
      const dForward = directedDist(normUserStrokes[k], normRefStrokes[k]);
      const dReverse = reversedDist(normUserStrokes[k], normRefStrokes[k]);
      if (dReverse + 5.0 < dForward && dForward > 10.5) {
        penalty += 18;
        maxScoreCap = Math.min(maxScoreCap, 68);
        issues.push(
          `Nét số ${k + 1} viết ngược chiều bút (hãy bắt đầu từ điểm đánh dấu số ${k + 1}).`
        );
      }
    }
  } else {
    // Mismatched count: measure closest user stroke for each reference stroke
    for (let k = 0; k < normRefStrokes.length; k++) {
      let minD = Infinity;
      for (let j = 0; j < normUserStrokes.length; j++) {
        const d = strokeShapeDistance(normUserStrokes[j], normRefStrokes[k]);
        if (d < minD) minD = d;
      }
      perStrokeDistances.push(minD);
    }
  }

  const perStrokeScores = perStrokeDistances.map(distToStrictScore);
  const meanStrokeScore =
    perStrokeScores.reduce((s, v) => s + v, 0) / Math.max(1, perStrokeScores.length);
  const minStrokeScore = Math.min(...perStrokeScores);
  const worstIdx = perStrokeScores.indexOf(minStrokeScore);

  if (minStrokeScore < 50 && countDiff === 0 && issues.length === 0) {
    issues.push(`Nét số ${worstIdx + 1} còn lệch khá xa vị trí chuẩn.`);
  }

  // Global coverage & precision
  const distCoverage = averageMinDistance(normRefAll, normUserAll);
  const distPrecision = averageMinDistance(normUserAll, normRefAll);
  const coverage = distToStrictScore(distCoverage);
  const precision = distToStrictScore(distPrecision);

  const geometricScore = Math.round(
    meanStrokeScore * 0.45 + minStrokeScore * 0.3 + precision * 0.25
  );
  const score = clamp(Math.min(maxScoreCap, geometricScore - penalty), 0, 100);

  if (score >= 86 && issues.length === 0) {
    return {
      score,
      grade: 'excellent',
      feedback: 'Xuất sắc! Đúng số nét, đúng thứ tự, đúng chiều bút và rất cân đối.',
      strokeFeedback,
      coverage,
      precision,
      issues,
    };
  }
  if (score >= 74 && countDiff === 0 && maxScoreCap === 100) {
    return {
      score,
      grade: 'good',
      feedback: 'Tốt lắm! Đúng thứ tự nét, chỉ cần chỉnh nhẹ góc hoặc độ dài nét là hoàn hảo.',
      strokeFeedback,
      coverage,
      precision,
      issues,
    };
  }
  if (score >= 55) {
    return {
      score,
      grade: 'fair',
      feedback:
        issues[0] ??
        'Chưa thật chuẩn — hãy chú ý bám sát khung lưới và tỉ lệ các nét nhé.',
      strokeFeedback,
      coverage,
      precision,
      issues,
    };
  }
  return {
    score,
    grade: 'retry',
    feedback:
      issues[0] ??
      'Chưa đạt yêu cầu — hãy xem lại hoạt ảnh thứ tự nét và viết chậm từng nét nhé!',
    strokeFeedback,
    coverage,
    precision,
    issues,
  };
}

const GRADE_RANK: Record<StrokeEvaluationResult['grade'], number> = {
  retry: 0,
  fair: 1,
  good: 2,
  excellent: 3,
};

export function evaluateDrawingAcrossVariants(
  userStrokes: Point[][],
  strokeSets: StrokePath[][]
): StrokeEvaluationResult {
  if (strokeSets.length === 0) {
    return evaluateDrawing(userStrokes, []);
  }
  let best = evaluateDrawing(userStrokes, strokeSets[0]);
  for (let i = 1; i < strokeSets.length; i++) {
    const candidate = evaluateDrawing(userStrokes, strokeSets[i]);
    if (
      candidate.score > best.score ||
      (candidate.score === best.score &&
        (GRADE_RANK[candidate.grade] > GRADE_RANK[best.grade] ||
          (GRADE_RANK[candidate.grade] === GRADE_RANK[best.grade] &&
            candidate.issues.length < best.issues.length)))
    ) {
      best = candidate;
    }
  }
  return best;
}
