import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Cloud, Bot } from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';

const eras = [
  {
    period: '1970s–1980s',
    watermark: '70s',
    mode: 'Manual Batch',
    title: 'Mainframes & Transactions',
    icon: Server,
    description:
      'Centralized computers built strictly for accounting, payroll, and manual batch entry.',
    points: ['Green-screen terminals', 'Overnight batch runs', 'Zero automation'],
  },
  {
    period: '1990s–2000s',
    watermark: '90s',
    mode: 'Relational SQL',
    title: 'ERP & Web Portals',
    icon: Database,
    description:
      'ERP suites connected departments via structured SQL databases to standardize workflows.',
    points: ['Unified company records', 'Browser & client-server access', 'Fixed if-then logic'],
  },
  {
    period: '2010s',
    watermark: '10s',
    mode: 'Elastic Cloud',
    title: 'Cloud & Big Data',
    icon: Cloud,
    description:
      'Cloud platforms stored massive unstructured data streams to power BI dashboards.',
    points: ['Global data lakes', 'IoT & clickstream storage', 'Human-read dashboards'],
  },
  {
    period: '2025+',
    watermark: 'AI',
    mode: 'Agentic Era',
    title: 'AI-Native Systems',
    icon: Bot,
    description:
      'Embedded LLMs and autonomous agents understand context, predict outcomes, and act.',
    points: ['Multimodal reasoning', 'Autonomous workflow agents', 'Continuous self-learning'],
  },
];

export default function Slide2Evolution() {
  const [selectedIdx, setSelectedIdx] = useState(3);

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col">
      <SlideHeader
        step="01"
        label="Historical Trajectory"
        title="The Evolution of Information Systems"
        subtitle="Click or hover any era to trace how software shifted from passive record-keeping to autonomous intelligence."
      />

      {/* Interactive Animated Timeline Scrubber */}
      <div className="relative mb-5 hidden px-6 lg:block">
        <div className="relative h-1 w-full overflow-hidden rounded-full bg-slate-200/80">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-blue-400 to-[#2563EB]"
            initial={false}
            animate={{ width: `${((selectedIdx + 1) / eras.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          />
        </div>
        <div className="mt-2.5 grid grid-cols-4">
          {eras.map((era, idx) => {
            const active = idx === selectedIdx;
            const passed = idx <= selectedIdx;
            return (
              <button
                key={era.period}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                onMouseEnter={() => setSelectedIdx(idx)}
                className="group flex items-center gap-2 text-left focus:outline-none"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-all ${
                    active
                      ? 'scale-125 bg-[#2563EB] ring-4 ring-[#2563EB]/20'
                      : passed
                        ? 'bg-[#2563EB]/60'
                        : 'bg-slate-300'
                  }`}
                />
                <span
                  className={`font-mono text-xs font-bold transition-colors ${
                    active ? 'text-[#2563EB]' : 'text-slate-400 group-hover:text-slate-700'
                  }`}
                >
                  {era.period}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Editorial Cards with Oversized Watermark Numerals */}
      <div className="grid flex-1 min-h-0 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {eras.map((era, idx) => {
          const Icon = era.icon;
          const isSelected = idx === selectedIdx;

          return (
            <SpotlightCard
              key={era.period}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setSelectedIdx(idx)}
              onClick={() => setSelectedIdx(idx)}
              className={`cursor-pointer rounded-3xl border p-5 transition-all duration-300 lg:p-6 ${
                isSelected
                  ? 'border-[#2563EB]/50 bg-white shadow-[0_20px_45px_rgba(37,99,235,0.11)] -translate-y-1'
                  : 'border-slate-200/80 bg-white/70 hover:bg-white'
              }`}
            >
              {/* Background Editorial Watermark */}
              <span
                className={`pointer-events-none absolute -top-2 right-3 font-sans text-6xl font-black tracking-tighter select-none transition-colors ${
                  isSelected ? 'text-[#2563EB]/[0.08]' : 'text-slate-900/[0.035]'
                }`}
              >
                {era.watermark}
              </span>

              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-colors ${
                      isSelected
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] font-bold text-[#2563EB]">
                      {era.period}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-400">
                      {era.mode}
                    </div>
                  </div>
                </div>

                <h3 className="text-lg font-extrabold leading-snug text-[#0F172A] lg:text-[19px]">
                  {era.title}
                </h3>

                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#334155]">
                  {era.description}
                </p>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5">
                {era.points.map((pt) => (
                  <div
                    key={pt}
                    className="flex items-center gap-2 text-xs font-medium text-[#0F172A]"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isSelected ? 'bg-[#2563EB]' : 'bg-slate-300'
                      }`}
                    />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </div>
  );
}
