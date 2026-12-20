import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Activity,
  Database,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard.jsx';

const liveEvents = [
  {
    action: 'Supply route optimized automatically',
    meta: 'Saved 18h transit delay • ERP Agent',
  },
  {
    action: 'Database latency spike self-healed',
    meta: 'Cluster scaled in 14ms • AIOps Core',
  },
  {
    action: 'Q4 demand forecast recalibrated',
    meta: '99.2% confidence • Predictive Engine',
  },
];

export default function Slide1Title({ onStart }) {
  const [eventIdx, setEventIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setEventIdx((i) => (i + 1) % liveEvents.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-between py-2">
      {/* Top Minimal Eyebrow Bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between border-b border-slate-200/70 pb-3.5 text-xs font-medium text-slate-500"
      >
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563EB]" />
          </span>
          <span className="font-semibold tracking-wider text-[#0F172A] uppercase">
            Information Systems &amp; Artificial Intelligence
          </span>
        </div>
        <span className="hidden font-mono text-slate-400 sm:inline">
          KEYNOTE DECK • 2026
        </span>
      </motion.div>

      {/* Main Split Editorial Hero */}
      <div className="my-auto grid grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Typography (7 cols) */}
        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[60px] lg:leading-[1.04]"
            >
              The Future of <br className="hidden sm:inline" />
              Information Systems{' '}
              <span className="text-kinetic-blue">with AI.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl text-lg font-medium text-[#334155] sm:text-xl lg:text-[22px] lg:leading-snug"
            >
              Transforming Passive Data Storage into Autonomous, Intelligent Ecosystems
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="max-w-xl border-l-2 border-[#2563EB] pl-4 text-sm leading-relaxed text-[#334155] lg:text-[15.5px]"
          >
            For decades, Information Systems waited on human operators to input, query, and interpret records. Today, AI turns software into{' '}
            <span className="font-semibold text-[#0F172A]">
              proactive digital partners
            </span>{' '}
            that reason, predict, and act in real time.
          </motion.div>

          {onStart && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="pt-1"
            >
              <button
                type="button"
                onClick={onStart}
                onMouseUp={(e) => e.currentTarget.blur()}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(15,23,42,0.16)] transition-all hover:bg-[#2563EB] hover:shadow-[0_12px_28px_rgba(37,99,235,0.28)] active:scale-95"
              >
                <span>Begin Presentation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          )}
        </div>

        {/* Right Interactive 3D-Tilt Live System Console (5 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <SpotlightCard
            tilt
            spotlightColor="rgba(37, 99, 235, 0.14)"
            className="rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl"
          >
            {/* Window Top Bar */}
            <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
              </div>
              <span className="font-mono text-[11px] font-medium text-slate-400">
                is-core // autonomous-loop
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600 ring-1 ring-emerald-200">
                <Activity className="h-3 w-3" />
                ACTIVE
              </span>
            </div>

            {/* 3-Layer Live Flow Diagram */}
            <div className="space-y-3">
              {/* Layer 1: Raw Data */}
              <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-[#F8FAFC] px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-700 shadow-2xs ring-1 ring-slate-200/80">
                    <Database className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">
                      1. Multimodal Ingestion
                    </div>
                    <div className="text-[11px] text-slate-500">
                      SQL • IoT Sensors • Enterprise Docs
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-semibold text-slate-400">
                  Live Stream
                </span>
              </div>

              {/* Animated Connector Pulse */}
              <div className="flex justify-center">
                <motion.div
                  animate={{ opacity: [0.35, 1, 0.35], scaleY: [0.9, 1.1, 0.9] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-4 w-0.5 rounded-full bg-[#2563EB]"
                />
              </div>

              {/* Layer 2: AI Reasoning Core */}
              <div className="relative overflow-hidden rounded-2xl border border-[#2563EB]/30 bg-gradient-to-r from-[#2563EB]/[0.08] to-sky-500/[0.05] px-4 py-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm">
                      <Cpu className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">
                        2. Neural Reasoning &amp; Agents
                      </div>
                      <div className="text-[11px] text-[#334155]">
                        Context analysis, prediction &amp; planning
                      </div>
                    </div>
                  </div>
                  <span className="rounded-md bg-white/90 px-2 py-0.5 font-mono text-[11px] font-bold text-[#2563EB] shadow-2xs">
                    14ms
                  </span>
                </div>
              </div>

              {/* Animated Connector Pulse */}
              <div className="flex justify-center">
                <motion.div
                  animate={{ opacity: [0.35, 1, 0.35], scaleY: [0.9, 1.1, 0.9] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="h-4 w-0.5 rounded-full bg-[#2563EB]"
                />
              </div>

              {/* Layer 3: Live Rotating Action Feed */}
              <div className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-2xs">
                <div className="mb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  3. Autonomous Execution Log
                </div>
                <div className="h-11 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={eventIdx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28 }}
                      className="flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">
                          {liveEvents[eventIdx].action}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {liveEvents[eventIdx].meta}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Clean Editorial Presenter Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-3.5 text-xs sm:text-sm"
      >
        <div className="flex items-center gap-6">
          <div>
            <span className="block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Presenter
            </span>
            <span className="font-bold text-[#0F172A]">Torebekuly Aibek</span>
          </div>
          <div className="h-6 w-px bg-slate-200" />
          <div>
            <span className="block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Academic Group
            </span>
            <span className="font-bold text-[#0F172A]">ISAI 25-1</span>
          </div>
        </div>
        <div className="text-xs text-slate-400">
          Navigate with <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">←</kbd>{' '}
          <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">→</kbd> or{' '}
          <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">Space</kbd>
        </div>
      </motion.div>
    </div>
  );
}
