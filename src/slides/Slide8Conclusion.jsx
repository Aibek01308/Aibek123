import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader.jsx';

const takeaways = [
  {
    num: '01',
    title: 'From Storage to Intelligence',
    summary:
      'Information systems are shifting from passive databases into active, reasoning digital ecosystems.',
  },
  {
    num: '02',
    title: 'Unprecedented Efficiency',
    summary:
      'Automating routine analysis frees people to focus on strategy, creativity, and hard problems.',
  },
  {
    num: '03',
    title: 'Responsible Innovation',
    summary:
      'Lasting impact requires pairing rapid AI adoption with Zero Trust security and human oversight.',
  },
];

export default function Slide8Conclusion({ onRestart }) {
  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
      <SlideHeader
        step="07"
        label="Synthesis"
        title="Conclusion & Key Takeaways"
      />

      {/* Editorial 3-Column Manifesto (Open architectural dividers instead of repetitive boxes!) */}
      <div className="my-auto flex flex-col gap-7">
        <div className="grid grid-cols-1 divide-y divide-slate-200/90 rounded-3xl border border-slate-200/90 bg-white/90 shadow-[0_12px_36px_rgba(15,23,42,0.04)] backdrop-blur-md md:grid-cols-3 md:divide-x md:divide-y-0">
          {takeaways.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: idx * 0.08 }}
              className="group p-6 transition-colors hover:bg-[#F8FAFC] lg:p-7"
            >
              <div className="font-sans text-4xl font-black tracking-tighter text-[#2563EB]/20 transition-colors group-hover:text-[#2563EB]">
                {item.num}
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155] lg:text-[15px]">
                {item.summary}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Kinetic Closing Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[32px] lg:leading-[1.22]">
            &ldquo;Information Systems are no longer just tools we operate.{' '}
            <span className="text-kinetic-blue">
              They are intelligent partners we build the future with.
            </span>
            &rdquo;
          </p>
        </motion.blockquote>

        {/* High-Contrast Finale Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.32 }}
          className="relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-3xl bg-[#0F172A] px-7 py-5 text-white shadow-[0_20px_48px_rgba(15,23,42,0.16)]"
        >
          <div className="pointer-events-none absolute -right-12 -bottom-16 h-48 w-48 rounded-full bg-[#2563EB]/35 blur-3xl" />

          <div>
            <div className="text-xl font-extrabold tracking-tight sm:text-2xl">
              Thank You! Any Questions?
            </div>
            <div className="mt-0.5 text-xs text-slate-300 sm:text-sm">
              Torebekuly Aibek <span className="mx-1.5 text-slate-600">•</span> Group ISAI 25-1
            </div>
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="relative z-10 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0F172A] shadow-sm transition-all hover:bg-[#2563EB] hover:text-white active:scale-95 sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            Restart Deck
          </button>
        </motion.div>
      </div>
    </div>
  );
}
