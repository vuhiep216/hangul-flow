import { describe, it, expect } from 'vitest';
import { evaluateDrawing, sampleSvgPath } from '../strokeEvaluator';
import { LETTER_BY_ID } from '../../data/hangulLetters';

describe('Stroke Evaluator', () => {
  it('scores an accurate trace very high (>= 75)', () => {
    const strokes = LETTER_BY_ID.a.variants[0].strokes;
    const userStrokes = strokes.map((s) => sampleSvgPath(s.d, 15));
    const res = evaluateDrawing(userStrokes, strokes);
    expect(res.score).toBeGreaterThanOrEqual(80);
    expect(res.grade).toBe('excellent');
  });

  it('scores an unrelated drawing low (< 45)', () => {
    const target = LETTER_BY_ID.hieut.variants[0].strokes;
    const wrongStrokes = [
      [
        { x: 12, y: 15 },
        { x: 88, y: 15 },
      ],
    ];
    const res = evaluateDrawing(wrongStrokes, target);
    expect(res.score).toBeLessThan(45);
  });

  it('rejects empty or tiny accidental taps', () => {
    const target = LETTER_BY_ID.giyeok.variants[0].strokes;
    expect(evaluateDrawing([], target).score).toBe(0);
    expect(
      evaluateDrawing(
        [
          [
            { x: 50, y: 50 },
            { x: 52, y: 52 },
          ],
        ],
        target
      ).score
    ).toBeLessThan(25);
  });
});
