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
        // Consume unexpected token safely
        idx++;
        break;
      }
    }
  }

  return points;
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

function normalizePoints(pts: Point[], refPts: Point[]): { user: Point[]; ref: Point[] } {
  const uBox = getBoundingBox(pts);
  const rBox = getBoundingBox(refPts);

  // Uniform scale preserving aspect ratio, blended lightly toward raw 0..100 coordinates
  // so that tiny dots or completely wrong proportions don't accidentally score high.
  const scaleX = rBox.width / Math.max(12, uBox.width);
  const scaleY = rBox.height / Math.max(12, uBox.height);
  const rawScale = Math.min(Math.max((scaleX + scaleY) / 2, 0.6), 1.65);

  const uCenterX = (uBox.minX + uBox.maxX) / 2;
  const uCenterY = (uBox.minY + uBox.maxY) / 2;
  const rCenterX = (rBox.minX + rBox.maxX) / 2;
  const rCenterY = (rBox.minY + rBox.maxY) / 2;

  // Allow center shift tolerance while softly anchoring to canvas center
  const shiftX = Math.max(-18, Math.min(18, rCenterX - uCenterX));
  const shiftY = Math.max(-18, Math.min(18, rCenterY - uCenterY));

  const user = pts.map((p) => ({
    x: (p.x - uCenterX) * rawScale + uCenterX + shiftX,
    y: (p.y - uCenterY) * rawScale + uCenterY + shiftY,
  }));

  return { user, ref: refPts };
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

function resamplePolyline(stroke: Point[], step = 3): Point[] {
  if (stroke.length <= 1) return stroke;
  const out: Point[] = [stroke[0]];
  let acc = 0;
  for (let i = 1; i < stroke.length; i++) {
    const prev = stroke[i - 1];
    const curr = stroke[i];
    const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
    if (dist < 0.001) continue;
    acc += dist;
    if (acc >= step) {
      out.push(curr);
      acc = 0;
    }
  }
  const last = stroke[stroke.length - 1];
  if (out[out.length - 1] !== last) out.push(last);
  return out;
}

export function evaluateDrawing(
  userStrokes: Point[][],
  referenceStrokes: StrokePath[]
): StrokeEvaluationResult {
  const flatUser = userStrokes.flatMap((s) => resamplePolyline(s, 2.5));
  const refPts = referenceStrokes.flatMap((s) => sampleSvgPath(s.d, 16));

  if (flatUser.length < 4 || refPts.length === 0) {
    return {
      score: 0,
      grade: 'retry',
      feedback: 'Bạn chưa vẽ đủ nét lên bảng. Hãy thử viết theo thứ tự nét nhé!',
      strokeFeedback: `Cần ${referenceStrokes.length} nét`,
      coverage: 0,
      precision: 0,
    };
  }

  const uBox = getBoundingBox(flatUser);
  const rBox = getBoundingBox(refPts);
  const userSpan = Math.max(uBox.width, uBox.height);
  const refSpan = Math.max(rBox.width, rBox.height);

  // Reject tiny accidental taps
  if (userSpan < refSpan * 0.22) {
    return {
      score: 12,
      grade: 'retry',
      feedback: 'Nét vẽ còn quá nhỏ. Hãy viết rộng ra vừa khung lưới nhé!',
      strokeFeedback: `${userStrokes.length}/${referenceStrokes.length} nét`,
      coverage: 10,
      precision: 15,
    };
  }

  const { user, ref } = normalizePoints(flatUser, refPts);

  // Distance from ref -> user measures coverage (did user cover all parts of the letter?)
  const distCoverage = averageMinDistance(ref, user);
  // Distance from user -> ref measures precision (did user stay near the letter without scribbling?)
  const distPrecision = averageMinDistance(user, ref);

  // Map average distance (in 0..100 coordinates) to 0..100 score
  const coverage = Math.max(0, Math.min(100, Math.round(100 - Math.max(0, distCoverage - 3.5) * 3.8)));
  const precision = Math.max(0, Math.min(100, Math.round(100 - Math.max(0, distPrecision - 3.5) * 3.8)));

  const strokeDiff = Math.abs(userStrokes.length - referenceStrokes.length);
  const strokePenalty = Math.min(14, strokeDiff * 5);

  const rawScore = Math.round(coverage * 0.55 + precision * 0.45 - strokePenalty);
  const score = Math.max(0, Math.min(100, rawScore));

  let strokeFeedback = `Đúng ${referenceStrokes.length} nét chuẩn!`;
  if (userStrokes.length < referenceStrokes.length) {
    strokeFeedback = `Bạn vẽ ${userStrokes.length} nét (kiểu này gồm ${referenceStrokes.length} nét).`;
  } else if (userStrokes.length > referenceStrokes.length) {
    strokeFeedback = `Bạn nhấc bút ${userStrokes.length} lần (kiểu này chỉ cần ${referenceStrokes.length} nét).`;
  }

  if (score >= 82) {
    return {
      score,
      grade: 'excellent',
      feedback: 'Xuất sắc! Dáng chữ rất cân đối và đúng nét.',
      strokeFeedback,
      coverage,
      precision,
    };
  }
  if (score >= 65) {
    return {
      score,
      grade: 'good',
      feedback: 'Tốt lắm! Chỉ cần chỉnh nhẹ độ dài hoặc góc nét là hoàn hảo.',
      strokeFeedback,
      coverage,
      precision,
    };
  }
  if (score >= 45) {
    return {
      score,
      grade: 'fair',
      feedback:
        coverage < precision
          ? 'Gần đúng rồi, nhưng còn thiếu hoặc lệch một phần nét.'
          : 'Gần đúng rồi, thử viết gọn và bám khung lưới hơn nhé.',
      strokeFeedback,
      coverage,
      precision,
    };
  }
  return {
    score,
    grade: 'retry',
    feedback: 'Chưa khớp lắm — hãy bấm xem hoạt ảnh thứ tự nét rồi thử lại nhé!',
    strokeFeedback,
    coverage,
    precision,
  };
}
