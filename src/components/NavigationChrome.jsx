import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Timer,
  Play,
  Pause,
  RotateCcw,
} from 'lucide-react';

export function TopProgressBar({ currentSlide, totalSlides }) {
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-200/80">
      <motion.div
        className="h-full bg-[#2563EB] shadow-[0_0_12px_rgba(37,99,235,0.45)]"
        initial={false}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export function PresenterTimer({
  visible,
  seconds,
  isRunning,
  onToggleRun,
  onReset,
}) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="fixed top-4 right-6 z-40 flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 shadow-[0_6px_20px_rgba(15,23,42,0.07)] backdrop-blur-md"
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            <span
              className={`h-2 w-2 rounded-full ${
                isRunning ? 'animate-pulse bg-[#2563EB]' : 'bg-slate-300'
              }`}
            />
            Timer
          </span>
          <span className="font-mono text-sm font-bold text-[#0F172A] tabular-nums">
            {mins}:{secs}
          </span>
          <div className="ml-0.5 flex items-center gap-1 border-l border-slate-200 pl-2">
            <button
              type="button"
              onClick={onToggleRun}
              title={isRunning ? 'Pause timer' : 'Resume timer'}
              className="rounded-full p-1 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#2563EB]"
            >
              {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={onReset}
              title="Reset timer"
              className="rounded-full p-1 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#2563EB]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FloatingNavPill({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onGoTo,
  isFullscreen,
  onToggleFullscreen,
  showTimer,
  onToggleTimer,
}) {
  const formattedCurrent = String(currentSlide + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1.5 shadow-[0_10px_30px_rgba(15,23,42,0.09)] backdrop-blur-md">
        <button
          type="button"
          onClick={onPrev}
          onMouseUp={(e) => e.currentTarget.blur()}
          disabled={currentSlide === 0}
          aria-label="Previous slide"
          title="Previous slide (←)"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#0F172A] transition-all hover:bg-slate-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Quick jump dots */}
        <div className="hidden items-center gap-1.5 px-1 sm:flex">
          {Array.from({ length: totalSlides }).map((_, idx) => {
            const active = idx === currentSlide;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onGoTo(idx)}
                onMouseUp={(e) => e.currentTarget.blur()}
                title={`Go to slide ${idx + 1}`}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active
                    ? 'w-6 bg-[#2563EB]'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            );
          })}
        </div>

        <div className="min-w-[66px] text-center font-mono text-xs font-bold tracking-wider text-[#0F172A] tabular-nums select-none">
          <span className="text-[#2563EB]">{formattedCurrent}</span>
          <span className="mx-1 text-slate-300">/</span>
          <span className="text-slate-500">{formattedTotal}</span>
        </div>

        <button
          type="button"
          onClick={onNext}
          onMouseUp={(e) => e.currentTarget.blur()}
          disabled={currentSlide === totalSlides - 1}
          aria-label="Next slide"
          title="Next slide (→ or Space)"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#0F172A] transition-all hover:bg-slate-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="mx-0.5 h-4 w-px bg-slate-200" />

        <button
          type="button"
          onClick={onToggleTimer}
          onMouseUp={(e) => e.currentTarget.blur()}
          aria-label="Toggle presenter timer"
          title="Toggle presenter timer (T)"
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-all active:scale-95 ${
            showTimer
              ? 'bg-[#2563EB]/10 text-[#2563EB]'
              : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
          }`}
        >
          <Timer className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          onMouseUp={(e) => e.currentTarget.blur()}
          aria-label="Toggle fullscreen"
          title="Toggle fullscreen (F)"
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-all active:scale-95 ${
            isFullscreen
              ? 'bg-[#2563EB]/10 text-[#2563EB]'
              : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
          }`}
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
