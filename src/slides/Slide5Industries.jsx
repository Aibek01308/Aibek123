import React from 'react';
import {
  Building2,
  HeartPulse,
  GraduationCap,
  Landmark,
} from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';

const domains = [
  {
    num: '01',
    stat: '-28% congestion',
    title: 'Smart Cities & Infrastructure',
    icon: Building2,
    description:
      'Connects IoT sensors to dynamically tune traffic lights, cut grid energy waste, track air quality, and route emergency units.',
    focus: 'Traffic • Power Grid • Emergency Dispatch',
  },
  {
    num: '02',
    stat: 'Early risk detection',
    title: 'AI in Healthcare',
    icon: HeartPulse,
    description:
      'Reads medical imaging, cross-checks patient histories instantly, flags disease risks early, and drafts clinical visit notes.',
    focus: 'Radiology AI • EHR Safety • Clinical Scribe',
  },
  {
    num: '03',
    stat: '1:1 adaptive pace',
    title: 'Smart Education',
    icon: GraduationCap,
    description:
      'Measures each student’s learning curve, pinpoints knowledge gaps, and generates tailored lessons with instant feedback.',
    focus: 'Personal Tutors • Gap Analytics • Live Labs',
  },
  {
    num: '04',
    stat: '<20ms fraud check',
    title: 'Modern Enterprise & Finance',
    icon: Landmark,
    description:
      'Autonomous ERP and CRM systems block payment fraud in milliseconds, reroute global logistics, and scale 24/7 support.',
    focus: 'FinTech Risk • Supply Twin • AI Support',
  },
];

export default function Slide5Industries() {
  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col">
      <SlideHeader
        step="04"
        label="Real-World Deployment"
        title="Impact Across Key Industries"
        subtitle="Where intelligent Information Systems are already reshaping daily operations."
      />

      <div className="grid flex-1 min-h-0 grid-cols-1 gap-5 md:grid-cols-2">
        {domains.map((d, idx) => {
          const Icon = d.icon;
          return (
            <SpotlightCard
              key={d.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              spotlightColor="rgba(37, 99, 235, 0.13)"
              className="group rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/45 hover:shadow-[0_18px_40px_rgba(37,99,235,0.10)]"
            >
              <div>
                {/* Top Editorial Index + Live Metric */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-extrabold text-slate-300 transition-colors group-hover:text-[#2563EB]">
                      {d.num}
                    </span>
                    <span className="h-4 w-px bg-slate-200" />
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F8FAFC] text-[#0F172A] ring-1 ring-slate-200/80 transition-colors group-hover:bg-[#2563EB] group-hover:text-white group-hover:ring-[#2563EB]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-bold text-[#0F172A] transition-colors group-hover:bg-[#2563EB]/10 group-hover:text-[#2563EB]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    {d.stat}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-[#0F172A]">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155] lg:text-[15px]">
                  {d.description}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3 font-mono text-xs font-semibold text-slate-400 transition-colors group-hover:text-[#334155]">
                {d.focus}
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </div>
  );
}
