import React from 'react';
import { motion } from 'framer-motion';

export function SlideHeader({ step, label, title, subtitle, rightSlot }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4 lg:mb-6">
      <div className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-2 flex items-center gap-2.5 text-xs font-semibold tracking-wide text-slate-500"
        >
          {step && (
            <span className="font-mono text-xs font-bold text-[#2563EB]">
              {step}
            </span>
          )}
          {step && <span className="h-px w-5 bg-slate-300" />}
          <span>{label}</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.04 }}
          className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[40px] lg:leading-[1.1]"
        >
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.09 }}
            className="mt-1.5 text-sm font-normal text-[#334155] lg:text-[15.5px]"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
