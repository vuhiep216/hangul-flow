import { describe, it, expect } from 'vitest';
import {
  evaluateDrawing,
  evaluateDrawingAcrossVariants,
  sampleSvgPath,
} from '../strokeEvaluator';
import { LETTER_BY_ID } from '../../data/hangulLetters';

describe('Strict Stroke Evaluator', () => {
  it('scores an accurate, correctly ordered trace >= 86 (excellent)', () => {
    const strokes = LETTER_BY_ID.a.variants[0].strokes;
    const userStrokes = strokes.map((s) => sampleSvgPath(s.d, 20));
    const res = evaluateDrawing(userStrokes, strokes);
    expect(res.score).toBeGreaterThanOrEqual(86);
    expect(res.grade).toBe('excellent');
    expect(res.issues).toHaveLength(0);
  });

  it('heavily penalizes missing strokes', () => {
    const target = LETTER_BY_ID.a.variants[0].strokes; // 2 strokes
    const onlyFirstStroke = [sampleSvgPath(target[0].d, 20)];
    const res = evaluateDrawing(onlyFirstStroke, target);
    expect(res.score).toBeLessThan(55);
    expect(res.issues.some((i) => i.includes('Sai số nét'))).toBe(true);
  });

  it('penalizes reversed stroke direction and blocks good/excellent grade', () => {
    const target = LETTER_BY_ID.i.variants[0].strokes; // 1 vertical stroke top->bottom
    const reversed = [sampleSvgPath(target[0].d, 20).reverse()];
    const res = evaluateDrawing(reversed, target);
    expect(res.grade).not.toBe('excellent');
    expect(res.grade).not.toBe('good');
    expect(res.issues.some((i) => i.includes('ngược chiều'))).toBe(true);
  });

  it('penalizes swapped stroke order on multi-stroke letters', () => {
    const target = LETTER_BY_ID.a.variants[0].strokes; // vertical then horizontal tick
    const swapped = [
      sampleSvgPath(target[1].d, 20),
      sampleSvgPath(target[0].d, 20),
    ];
    const res = evaluateDrawing(swapped, target);
    expect(res.grade).not.toBe('excellent');
    expect(res.grade).not.toBe('good');
    expect(res.issues.some((i) => i.includes('thứ tự nét'))).toBe(true);
  });

  it('rejects wrong letter shapes, empty drawings, and tiny taps', () => {
    const targetA = LETTER_BY_ID.a.variants[0].strokes;
    const drawnEo = LETTER_BY_ID.eo.variants[0].strokes.map((s) => sampleSvgPath(s.d, 20));
    expect(evaluateDrawing(drawnEo, targetA).score).toBeLessThan(55);

    const targetG = LETTER_BY_ID.giyeok.variants[0].strokes;
    expect(evaluateDrawing([], targetG).score).toBe(0);
    expect(
      evaluateDrawing(
        [
          [
            { x: 50, y: 50 },
            { x: 52, y: 52 },
          ],
        ],
        targetG
      ).score
    ).toBeLessThan(25);
  });

  it('evaluates across all valid variants so both print and handwriting styles pass strictly', () => {
    const jieutVariants = LETTER_BY_ID.jieut.variants.map((v) => v.strokes);
    expect(jieutVariants.length).toBeGreaterThanOrEqual(2);

    // Draw using the 2-stroke handwriting variant (index 1)
    const handStrokes = jieutVariants[1].map((s) => sampleSvgPath(s.d, 20));
    const res = evaluateDrawingAcrossVariants(handStrokes, jieutVariants);
    expect(res.score).toBeGreaterThanOrEqual(86);
    expect(res.grade).toBe('excellent');

    // Reversed stroke still fails strictly even across variants
    const reversedHand = [handStrokes[0].slice().reverse(), handStrokes[1]];
    const badRes = evaluateDrawingAcrossVariants(reversedHand, jieutVariants);
    expect(badRes.grade).not.toBe('excellent');
  });
});
