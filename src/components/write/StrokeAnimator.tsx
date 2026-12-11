import React, { useEffect, useState } from 'react';
import { Play, RotateCcw, StepForward } from 'lucide-react';
import type { StrokePath } from '../../types/hangul';

interface StrokeAnimatorProps {
  strokes: StrokePath[];
  size?: number;
  autoPlay?: boolean;
  showStepNumbers?: boolean;
  activeLabel?: string;
}

const STROKE_COLORS = [
  '#1E3A5F',
  '#D9483B',
  '#0F766E',
  '#7C3AED',
  '#B45309',
  '#0369A1',
];

export const StrokeAnimator: React.FC<StrokeAnimatorProps> = ({
  strokes,
  size = 180,
  autoPlay = true,
  showStepNumbers = true,
  activeLabel,
}) => {
  const [playNonce, setPlayNonce] = useState(0);
  const [visibleCount, setVisibleCount] = useState(strokes.length);
  const [stepMode, setStepMode] = useState(false);

  useEffect(() => {
    setStepMode(false);
    setVisibleCount(strokes.length);
    if (autoPlay) {
      setPlayNonce((n) => n + 1);
    }
  }, [strokes, autoPlay]);

  const handleReplay = () => {
    setStepMode(false);
    setVisibleCount(strokes.length);
    setPlayNonce((n) => n + 1);
  };

  const handleStep = () => {
    if (!stepMode) {
      setStepMode(true);
      setVisibleCount(1);
      setPlayNonce((n) => n + 1);
    } else if (visibleCount < strokes.length) {
      setVisibleCount((v) => v + 1);
    } else {
      setVisibleCount(1);
    }
  };

  const currentHint =
    stepMode && visibleCount > 0
      ? strokes[visibleCount - 1]?.directionHint
      : strokes[0]?.directionHint;

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative rounded-2xl border-2 border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-inner overflow-hidden"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Quadrant writing grid */}
          <line
            x1="50"
            y1="4"
            x2="50"
            y2="96"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="3 3"
            className="text-stone-300 dark:text-slate-700"
          />
          <line
            x1="4"
            y1="50"
            x2="96"
            y2="50"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="3 3"
            className="text-stone-300 dark:text-slate-700"
          />
          <rect
            x="8"
            y="8"
            width="84"
            height="84"
            rx="6"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            className="text-stone-200 dark:text-slate-800"
          />

          {/* Ghost full shape */}
          {strokes.map((s, idx) => (
            <path
              key={`ghost-${idx}`}
              d={s.d}
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-stone-200/80 dark:text-slate-800"
            />
          ))}

          {/* Animated strokes */}
          {strokes.slice(0, visibleCount).map((s, idx) => {
            const color = STROKE_COLORS[idx % STROKE_COLORS.length];
            const delayMs = stepMode ? 0 : idx * 550;
            const isStepActive = stepMode && idx === visibleCount - 1;
            return (
              <g key={`anim-${playNonce}-${idx}`}>
                <path
                  d={s.d}
                  fill="none"
                  stroke={color}
                  strokeWidth="6.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={
                    !stepMode || isStepActive ? 'animate-stroke-draw' : undefined
                  }
                  style={
                    {
                      '--stroke-len': '240',
                      '--stroke-dur': '520ms',
                      animationDelay: `${delayMs}ms`,
                    } as React.CSSProperties
                  }
                />
                {showStepNumbers && (
                  <g transform={`translate(${s.startPoint[0]}, ${s.startPoint[1]})`}>
                    <circle
                      r="5.6"
                      fill={color}
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                    <text
                      x="0"
                      y="2.1"
                      textAnchor="middle"
                      fontSize="6.2"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      {idx + 1}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {activeLabel && (
          <span className="absolute top-1.5 left-2 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-stone-100/90 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300">
            {activeLabel}
          </span>
        )}
      </div>

      <div className="mt-2.5 flex items-center gap-2">
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] hover:bg-[#1E3A5F]/20 dark:bg-sky-500/20 dark:text-sky-300 transition-colors cursor-pointer"
        >
          {playNonce === 0 ? <Play className="w-3.5 h-3.5" /> : <RotateCcw className="w-3.5 h-3.5" />}
          Xem lại nét
        </button>
        <button
          type="button"
          onClick={handleStep}
          className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-stone-200 dark:border-slate-700 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <StepForward className="w-3.5 h-3.5" />
          {stepMode
            ? `Nét ${visibleCount}/${strokes.length}`
            : 'Từng nét'}
        </button>
      </div>

      {currentHint && (
        <p className="mt-2 text-xs text-center text-slate-600 dark:text-slate-400 max-w-[240px] leading-relaxed">
          {stepMode ? `Nét ${visibleCount}: ` : 'Nét 1: '}
          {currentHint}
        </p>
      )}
    </div>
  );
};
