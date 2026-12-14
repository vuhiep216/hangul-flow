import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Undo2, Trash2, CheckCircle2, Eye, EyeOff, Sparkles } from 'lucide-react';
import type { StrokePath } from '../../types/hangul';
import {
  evaluateDrawing,
  evaluateDrawingAcrossVariants,
  type Point,
  type StrokeEvaluationResult,
} from '../../utils/strokeEvaluator';

export type GuideMode = 'trace' | 'faint' | 'blind';

interface WritingCanvasProps {
  strokes: StrokePath[];
  alternateStrokeSets?: StrokePath[][];
  size?: number;
  guideMode?: GuideMode;
  onGuideModeChange?: (mode: GuideMode) => void;
  showModeSelector?: boolean;
  onEvaluated?: (result: StrokeEvaluationResult) => void;
  resetKey?: string;
}

export const WritingCanvas: React.FC<WritingCanvasProps> = ({
  strokes,
  alternateStrokeSets,
  size = 260,
  guideMode: controlledGuideMode,
  onGuideModeChange,
  showModeSelector = true,
  onEvaluated,
  resetKey,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [internalMode, setInternalMode] = useState<GuideMode>('trace');
  const guideMode = controlledGuideMode ?? internalMode;
  const setGuideMode = (m: GuideMode) => {
    setInternalMode(m);
    onGuideModeChange?.(m);
  };

  const [drawnStrokes, setDrawnStrokes] = useState<Point[][]>([]);
  const activeStrokeRef = useRef<Point[] | null>(null);
  const isDrawingRef = useRef(false);
  const [result, setResult] = useState<StrokeEvaluationResult | null>(null);

  const handleClear = useCallback(() => {
    setDrawnStrokes([]);
    activeStrokeRef.current = null;
    isDrawingRef.current = false;
    setResult(null);
  }, []);

  useEffect(() => {
    handleClear();
  }, [resetKey, strokes, handleClear]);

  const drawSmoothStroke = (
    ctx: CanvasRenderingContext2D,
    pts: Point[],
    scaleFactor: number
  ) => {
    if (pts.length === 0) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x * scaleFactor, pts[0].y * scaleFactor);
    if (pts.length === 1) {
      ctx.lineTo(pts[0].x * scaleFactor + 0.1, pts[0].y * scaleFactor + 0.1);
    } else {
      for (let i = 1; i < pts.length - 1; i++) {
        const xc = ((pts[i].x + pts[i + 1].x) / 2) * scaleFactor;
        const yc = ((pts[i].y + pts[i + 1].y) / 2) * scaleFactor;
        ctx.quadraticCurveTo(pts[i].x * scaleFactor, pts[i].y * scaleFactor, xc, yc);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x * scaleFactor, last.y * scaleFactor);
    }
    ctx.stroke();
  };

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    const scaleFactor = size / 100;
    const isDark = document.documentElement.classList.contains('dark');

    ctx.strokeStyle = isDark ? '#F1F5F9' : '#0F172A';
    ctx.lineWidth = Math.max(6, size * 0.045);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const s of drawnStrokes) {
      drawSmoothStroke(ctx, s, scaleFactor);
    }
    if (activeStrokeRef.current) {
      drawSmoothStroke(ctx, activeStrokeRef.current, scaleFactor);
    }
  }, [drawnStrokes, size]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  const toNormalizedPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    setResult(null);
    activeStrokeRef.current = [toNormalizedPoint(e)];
    redraw();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    e.preventDefault();
    const pt = toNormalizedPoint(e);
    const prev = activeStrokeRef.current[activeStrokeRef.current.length - 1];
    if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 0.8) {
      activeStrokeRef.current.push(pt);
      redraw();
    }
  };

  const finishStroke = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (activeStrokeRef.current && activeStrokeRef.current.length > 0) {
      const finished = activeStrokeRef.current;
      activeStrokeRef.current = null;
      setDrawnStrokes((prev) => [...prev, finished]);
    }
  };

  const handleUndo = () => {
    setResult(null);
    setDrawnStrokes((prev) => prev.slice(0, -1));
  };

  const handleEvaluate = () => {
    const res =
      alternateStrokeSets && alternateStrokeSets.length > 0
        ? evaluateDrawingAcrossVariants(drawnStrokes, [strokes, ...alternateStrokeSets])
        : evaluateDrawing(drawnStrokes, strokes);
    setResult(res);
    onEvaluated?.(res);
  };

  const ghostOpacity =
    guideMode === 'trace'
      ? 'opacity-35'
      : guideMode === 'faint'
        ? 'opacity-15'
        : result
          ? 'opacity-25'
          : 'opacity-0';

  return (
    <div className="flex flex-col items-center">
      {showModeSelector && (
        <div className="mb-2.5 inline-flex rounded-xl bg-stone-100 dark:bg-slate-800 p-1 gap-1">
          <button
            type="button"
            onClick={() => setGuideMode('trace')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              guideMode === 'trace'
                ? 'bg-white dark:bg-slate-700 text-[#1E3A5F] dark:text-sky-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Eye className="w-3 h-3 inline mr-1" />
            Đồ nét
          </button>
          <button
            type="button"
            onClick={() => setGuideMode('faint')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              guideMode === 'faint'
                ? 'bg-white dark:bg-slate-700 text-[#1E3A5F] dark:text-sky-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Gợi ý mờ
          </button>
          <button
            type="button"
            onClick={() => setGuideMode('blind')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              guideMode === 'blind'
                ? 'bg-white dark:bg-slate-700 text-[#1E3A5F] dark:text-sky-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <EyeOff className="w-3 h-3 inline mr-1" />
            Tự nhớ
          </button>
        </div>
      )}

      <div
        className="relative rounded-2xl border-2 border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden select-none"
        style={{ width: size, height: size }}
      >
        {/* SVG background grid + guide strokes */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <line
            x1="50"
            y1="2"
            x2="50"
            y2="98"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="3 3"
            className="text-stone-300 dark:text-slate-700"
          />
          <line
            x1="2"
            y1="50"
            x2="98"
            y2="50"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="3 3"
            className="text-stone-300 dark:text-slate-700"
          />
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeDasharray="2 3"
            className="text-stone-200 dark:text-slate-800"
          />
          <g className={`transition-opacity duration-200 ${ghostOpacity}`}>
            {strokes.map((s, idx) => (
              <path
                key={idx}
                d={s.d}
                fill="none"
                stroke="#1E3A5F"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="dark:stroke-sky-400"
              />
            ))}
          </g>
        </svg>

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          className="relative z-10 w-full h-full touch-none cursor-crosshair"
          style={{ width: size, height: size }}
        />

        {drawnStrokes.length === 0 && (
          <div className="pointer-events-none absolute bottom-2 inset-x-0 text-center text-[11px] text-slate-400 dark:text-slate-500">
            Viết bằng ngón tay hoặc chuột vào đây
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={handleUndo}
          disabled={drawnStrokes.length === 0}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium border border-stone-200 dark:border-slate-700 hover:bg-stone-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
        >
          <Undo2 className="w-3.5 h-3.5" /> Hoàn tác
        </button>
        <button
          type="button"
          onClick={handleClear}
          disabled={drawnStrokes.length === 0}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium border border-stone-200 dark:border-slate-700 hover:bg-stone-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" /> Xóa
        </button>
        <button
          type="button"
          onClick={handleEvaluate}
          disabled={drawnStrokes.length === 0}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold bg-[#1E3A5F] text-white hover:bg-[#172e4c] dark:bg-sky-600 dark:hover:bg-sky-500 disabled:opacity-40 shadow-xs cursor-pointer"
        >
          <CheckCircle2 className="w-3.5 h-3.5" /> Chấm nét
        </button>
      </div>

      {/* Score Result */}
      {result && (
        <div
          className={`mt-3 w-full max-w-[300px] rounded-xl p-3 text-xs border ${
            result.grade === 'excellent' || result.grade === 'good'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200'
              : result.grade === 'fair'
                ? 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-200'
                : 'bg-rose-50 border-rose-200 text-rose-900 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200'
          }`}
        >
          <div className="flex items-center justify-between font-bold text-sm mb-1">
            <span className="flex items-center gap-1">
              <Sparkles className="w-4 h-4" /> Độ khớp: {result.score}%
            </span>
            <span>
              {result.grade === 'excellent'
                ? 'Xuất sắc'
                : result.grade === 'good'
                  ? 'Tốt lắm'
                  : result.grade === 'fair'
                    ? 'Khá ổn'
                    : 'Thử lại'}
            </span>
          </div>
          <p className="leading-relaxed font-medium">{result.feedback}</p>
          <p className="mt-1 opacity-85">
            {result.strokeFeedback} · Phủ nét: {result.coverage}% · Chuẩn nét: {result.precision}%
          </p>
          {result.issues.length > 0 && (
            <ul className="mt-1.5 space-y-0.5 list-disc list-inside text-[11px] opacity-95">
              {result.issues.map((issue, idx) => (
                <li key={idx}>{issue}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
