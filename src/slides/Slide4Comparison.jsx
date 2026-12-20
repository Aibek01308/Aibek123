import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  MessageSquare,
  Wrench,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader.jsx';

const rows = [
  {
    dimension: 'Data Processing',
    icon: Database,
    legacyScore: 24,
    aiScore: 96,
    traditional: 'Manual entry & scheduled overnight batches',
    aiPowered: 'Real-time ingestion & unstructured AI extraction',
  },
  {
    dimension: 'User Interaction',
    icon: MessageSquare,
    legacyScore: 30,
    aiScore: 94,
    traditional: 'Static forms, rigid menus & complex SQL',
    aiPowered: 'Conversational, adaptive AI copilots',
  },
  {
    dimension: 'Problem Resolution',
    icon: Wrench,
    legacyScore: 20,
    aiScore: 92,
    traditional: 'Reactive fixes after system failure occurs',
    aiPowered: 'Proactive anomaly detection & self-recovery',
  },
  {
    dimension: 'Scalability & Speed',
    icon: TrendingUp,
    legacyScore: 35,
    aiScore: 98,
    traditional: 'Linear growth requiring more human staff',
    aiPowered: 'Exponential scaling with 24/7 digital agents',
  },
];

export default function Slide4Comparison() {
  const [activeMode, setActiveMode] = useState('ai');

  const toggleSlot = (
    <div className="relative inline-flex items-center rounded-full border border-slate-200/90 bg-slate-100/90 p-1">
      {[
        { id: 'traditional', label: 'Traditional IS' },
        { id: 'ai', label: 'AI-Powered IS' },
      ].map((tab) => {
        const active = activeMode === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveMode(tab.id)}
            className={`relative z-10 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
              active ? 'text-white' : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {active && (
              <motion.span
                layoutId="comparisonModePill"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className={`absolute inset-0 -z-10 rounded-full shadow-sm ${
                  tab.id === 'ai' ? 'bg-[#2563EB]' : 'bg-[#0F172A]'
                }`}
              />
            )}
            {tab.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col">
      <SlideHeader
        step="03"
        label="Architectural Benchmark"
        title="Traditional IS vs. AI-Powered IS"
        subtitle="Toggle modes above to compare operational velocity across four core dimensions."
        rightSlot={toggleSlot}
      />

      <div className="grid flex-1 min-h-0 grid-cols-1 gap-3.5">
        {rows.map((row, idx) => {
          const Icon = row.icon;
          const barPercent = activeMode === 'ai' ? row.aiScore : row.legacyScore;

          return (
            <motion.div
              key={row.dimension}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group grid grid-cols-1 items-center gap-4 rounded-2xl border border-slate-200/85 bg-white/95 px-5 py-3.5 shadow-[0_4px_18px_rgba(15,23,42,0.03)] transition-all hover:border-slate-300 lg:grid-cols-12"
            >
              {/* Dimension + Animated Efficiency Meter (3 cols) */}
              <div className="lg:col-span-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0F172A] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-extrabold text-[#0F172A]">
                      {row.dimension}
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        initial={false}
                        animate={{ width: `${barPercent}%` }}
                        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                        className={`h-full rounded-full ${
                          activeMode === 'ai' ? 'bg-[#2563EB]' : 'bg-slate-500'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Traditional IS Cell (4 cols) */}
              <div
                onClick={() => setActiveMode('traditional')}
                className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm transition-all lg:col-span-4 ${
                  activeMode === 'traditional'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-[#F8FAFC] text-slate-500 hover:text-slate-700'
                }`}
              >
                <div className="mb-0.5 text-[10px] font-bold tracking-wider uppercase opacity-60">
                  Legacy IS
                </div>
                <div className="font-medium">{row.traditional}</div>
              </div>

              {/* Arrow Divider + AI-Powered Cell (5 cols) */}
              <div className="flex items-center gap-3 lg:col-span-5">
                <ArrowRight className="hidden h-4 w-4 shrink-0 text-slate-300 lg:block" />
                <div
                  onClick={() => setActiveMode('ai')}
                  className={`flex-1 cursor-pointer rounded-xl px-4 py-2.5 text-sm transition-all ${
                    activeMode === 'ai'
                      ? 'bg-[#2563EB]/[0.08] text-[#0F172A] ring-1 ring-[#2563EB]/40 shadow-[0_6px_20px_rgba(37,99,235,0.08)]'
                      : 'bg-[#F8FAFC] text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  <div
                    className={`mb-0.5 text-[10px] font-bold tracking-wider uppercase ${
                      activeMode === 'ai' ? 'text-[#2563EB]' : 'text-slate-400'
                    }`}
                  >
                    AI-Powered IS
                  </div>
                  <div className="font-bold">{row.aiPowered}</div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
