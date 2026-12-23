import React from 'react';
import { motion } from 'framer-motion';

interface SectionDividerProps {
  chapter: string;
  label: string;
  accent?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  chapter,
  label,
  accent = '#2455F5',
}) => {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-2"
    >
      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] font-extrabold tracking-widest text-[#171923]/60 shrink-0">
          {chapter} // {label}
        </span>

        <div className="relative h-[2px] flex-1 bg-[#171923]/15 overflow-hidden rounded-full">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{ originX: 0, backgroundColor: accent }}
            className="h-full w-full"
          />
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className="h-2.5 w-2.5 rounded-full border border-[#171923]"
            style={{ backgroundColor: accent }}
          />
          <span className="h-2.5 w-2.5 rotate-45 border border-[#171923] bg-[#FFD84D]" />
          <span className="h-2.5 w-2.5 rounded-sm border border-[#171923] bg-[#55DDF5]" />
        </div>
      </div>
    </div>
  );
};
