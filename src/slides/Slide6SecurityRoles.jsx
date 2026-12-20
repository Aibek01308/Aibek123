import React from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Lock,
  Eye,
  FileCheck2,
  Scale,
  Network,
  Bot,
  DatabaseZap,
  Users,
} from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';

const defenses = [
  {
    icon: Lock,
    title: 'Zero Trust Architecture',
    detail: 'Verify every human, API call, and AI agent continuously.',
  },
  {
    icon: Eye,
    title: 'Real-Time AI Threat Hunting',
    detail: 'Neutralize automated cyberattacks and anomalies in seconds.',
  },
  {
    icon: FileCheck2,
    title: 'Strict Data Governance',
    detail: 'Keep sensitive records encrypted and isolated from model leaks.',
  },
  {
    icon: Scale,
    title: 'Explainable AI Models',
    detail: 'Audit algorithmic fairness across finance, hiring, and medicine.',
  },
];

const futureSkills = [
  {
    icon: Network,
    title: 'System Architecture',
    weight: 94,
    detail: 'Designing resilient cloud, data, and AI blueprints.',
  },
  {
    icon: Bot,
    title: 'AI Agent Orchestration',
    weight: 90,
    detail: 'Coordinating multi-agent workflows and safety guardrails.',
  },
  {
    icon: DatabaseZap,
    title: 'Data Strategy',
    weight: 88,
    detail: 'Curating trusted, high-integrity enterprise knowledge.',
  },
  {
    icon: Users,
    title: 'Human-AI Collaboration',
    weight: 85,
    detail: 'Guiding ethical oversight and business strategy.',
  },
];

export default function Slide6SecurityRoles() {
  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col">
      <SlideHeader
        step="05"
        label="Governance & Human Capital"
        title="Cybersecurity, Ethics & The Future IT Specialist"
        subtitle="Securing autonomous systems while elevating what tomorrow's engineers actually build."
      />

      <div className="grid flex-1 min-h-0 grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Signature Dark-Ink Security Card (6 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#0F172A] p-6 text-white shadow-[0_20px_50px_rgba(15,23,42,0.18)] lg:col-span-6 lg:p-7"
        >
          {/* Ambient blue radar glow inside dark card */}
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#2563EB]/25 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-sky-400">
                <Shield className="h-4 w-4" />
                DEFENSE ARCHITECTURE
              </span>
              <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
            </div>

            <h3 className="text-2xl font-extrabold tracking-tight text-white">
              Security &amp; Ethical Challenges
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              AI-generated cyberattacks, privacy leaks, and model bias demand four non-negotiable defenses:
            </p>
          </div>

          <div className="relative z-10 mt-4 grid grid-cols-1 gap-2.5">
            {defenses.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-2.5 backdrop-blur-xs transition-colors hover:bg-white/[0.09]"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/25 text-sky-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{item.title}</div>
                    <div className="text-xs text-slate-300">{item.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Crisp Light Career Shift Card (6 cols) */}
        <SpotlightCard
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_10px_32px_rgba(15,23,42,0.04)] lg:col-span-6 lg:p-7"
        >
          <div>
            <div className="mb-2 font-mono text-xs font-bold text-[#2563EB]">
              THE EVOLVING ENGINEER
            </div>
            <h3 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
              AI Won&rsquo;t Replace IT Specialists
            </h3>
            <p className="mt-1.5 text-sm font-medium text-[#334155]">
              Specialists who master AI will replace those who don&rsquo;t. Focus shifts from boilerplate code to high-leverage engineering:
            </p>
          </div>

          <div className="mt-4 space-y-2.5">
            {futureSkills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.title}
                  className="rounded-2xl border border-slate-100 bg-[#F8FAFC] px-4 py-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[#2563EB]" />
                      <span className="text-sm font-bold text-[#0F172A]">
                        {skill.title}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500">{skill.detail}</span>
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-200/80">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.weight}%` }}
                      transition={{ duration: 0.7, delay: 0.25 + i * 0.08 }}
                      className="h-full rounded-full bg-[#2563EB]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
