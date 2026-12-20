import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  LineChart,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';

export default function Slide3Architecture() {
  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col">
      <SlideHeader
        step="02"
        label="Core Architecture"
        title="How AI Transforms Core IS Architecture"
        subtitle="An asymmetric upgrade across decision speed, forecasting, human interaction, and uptime."
      />

      {/* Asymmetric Bento Grid (7+5 on top, 5+7 on bottom) */}
      <div className="grid flex-1 min-h-0 grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Bento 1: Autonomous Decision-Making (7 cols) */}
        <SpotlightCard
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.035)] lg:col-span-7 lg:p-6"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div className="max-w-md">
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold text-[#2563EB]">
                <Zap className="h-4 w-4" />
                <span>01 / Execution Engine</span>
              </div>
              <h3 className="text-xl font-extrabold text-[#0F172A]">
                Autonomous Decision-Making
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                AI agents evaluate live streams and execute routine operational decisions in milliseconds, escalating only strategic exceptions to humans.
              </p>
            </div>

            {/* Live Event Stream Mini-UI */}
            <div className="w-full shrink-0 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 sm:w-56">
              <div className="mb-2 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
                <span>Live Agent Bus</span>
                <span className="text-[#2563EB]">12ms</span>
              </div>
              <div className="space-y-2 text-[11px]">
                <div className="rounded-lg bg-white px-2.5 py-1.5 font-medium text-slate-600 shadow-2xs ring-1 ring-slate-200/70">
                  Stock &lt; 10% detected
                </div>
                <motion.div
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                  className="rounded-lg bg-[#2563EB] px-2.5 py-1.5 font-semibold text-white shadow-xs"
                >
                  → Auto-PO #409 Sent
                </motion.div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Bento 2: Predictive & Prescriptive Analytics (5 cols) */}
        <SpotlightCard
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.07 }}
          className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.035)] lg:col-span-5 lg:p-6"
        >
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold text-[#2563EB]">
              <LineChart className="h-4 w-4" />
              <span>02 / Foresight</span>
            </div>
            <h3 className="text-xl font-extrabold text-[#0F172A]">
              Predictive &amp; Prescriptive Analytics
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
              Forecasts failures, demand spikes, and supply risks weeks early with ranked action plans.
            </p>
          </div>

          {/* Animated SVG Forecast Curve */}
          <div className="mt-3 rounded-2xl border border-slate-100 bg-[#F8FAFC] px-4 py-2.5">
            <div className="mb-1 flex items-center justify-between text-[10px] font-semibold text-slate-400">
              <span>Historical</span>
              <span className="text-[#2563EB]">AI Forecast (+18%)</span>
            </div>
            <svg viewBox="0 0 240 48" className="h-10 w-full overflow-visible">
              <path
                d="M 4 38 Q 50 34, 95 28 T 150 24"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="2"
              />
              <motion.path
                d="M 150 24 Q 190 14, 234 7"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeDasharray="4 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
              />
              <motion.circle
                cx="234"
                cy="7"
                r="4"
                fill="#2563EB"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </svg>
          </div>
        </SpotlightCard>

        {/* Bento 3: Self-Healing Infrastructure (5 cols) */}
        <SpotlightCard
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14 }}
          className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.035)] lg:col-span-5 lg:p-6"
        >
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold text-[#2563EB]">
              <ShieldCheck className="h-4 w-4" />
              <span>03 / Resilience</span>
            </div>
            <h3 className="text-xl font-extrabold text-[#0F172A]">
              Self-Healing Infrastructure
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
              Monitors logs and traffic 24/7 to auto-scale clusters, isolate bugs, and prevent outages.
            </p>
          </div>

          {/* Live Cluster Health Matrix */}
          <div className="mt-3 flex items-center justify-between rounded-2xl border border-slate-100 bg-[#F8FAFC] px-4 py-3">
            <div className="flex items-center gap-2">
              {[0, 1, 2, 3, 4].map((n) => (
                <motion.span
                  key={n}
                  animate={{ opacity: [0.55, 1, 0.55] }}
                  transition={{ duration: 1.8, delay: n * 0.2, repeat: Infinity }}
                  className="h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.45)]"
                />
              ))}
            </div>
            <span className="font-mono text-xs font-bold text-[#0F172A]">
              99.99% Uptime
            </span>
          </div>
        </SpotlightCard>

        {/* Bento 4: Natural Language Interfaces (7 cols) */}
        <SpotlightCard
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.035)] lg:col-span-7 lg:p-6"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="max-w-md">
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold text-[#2563EB]">
                <MessageSquareText className="h-4 w-4" />
                <span>04 / Human Interface</span>
              </div>
              <h3 className="text-xl font-extrabold text-[#0F172A]">
                Natural Language Interfaces
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                Plain-language prompts replace rigid menus and SQL queries, giving any team member verified answers instantly.
              </p>
            </div>

            {/* Conversational Prompt Mockup */}
            <div className="w-full shrink-0 rounded-2xl border border-[#2563EB]/20 bg-gradient-to-b from-[#2563EB]/[0.05] to-white p-3.5 sm:w-60">
              <div className="flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-[11px] font-medium text-[#0F172A] shadow-2xs ring-1 ring-slate-200/80">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                <span className="truncate">&ldquo;Compare Q4 margin by hub&rdquo;</span>
              </div>
              <div className="mt-2.5 flex items-end gap-2 px-1">
                {[45, 72, 58, 92].map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 4 }}
                      animate={{ height: `${h * 0.36}px` }}
                      transition={{ duration: 0.7, delay: 0.3 + i * 0.1 }}
                      className={`w-full rounded-t-md ${
                        i === 3 ? 'bg-[#2563EB]' : 'bg-slate-300'
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
