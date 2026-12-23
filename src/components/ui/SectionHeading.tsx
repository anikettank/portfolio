import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  eyebrowColor?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  highlight,
  subtitle,
  eyebrowColor = '#2455F5',
}) => {
  return (
    <div className="mb-12 md:mb-16 max-w-3xl relative">
      <div className="flex items-center gap-3 mb-5">
        <div
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#171923] px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#171923] shadow-[3px_3px_0px_0px_#171923]"
          style={{ backgroundColor: eyebrowColor === '#2455F5' ? '#FFD84D' : eyebrowColor }}
        >
          <span className="h-2 w-2 rounded-full bg-[#171923]" />
          {eyebrow}
        </div>
        <span
          aria-hidden="true"
          className="hidden sm:inline-block h-2.5 w-10 rounded-full border-2 border-[#171923] bg-[#55DDF5]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:inline-block h-3 w-3 rotate-45 border-2 border-[#171923] bg-[#FF7138]"
        />
        <div aria-hidden="true" className="hidden sm:grid grid-cols-3 gap-1 opacity-40">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="h-1 w-1 rounded-full bg-[#171923]" />
          ))}
        </div>
      </div>

      <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-tight text-[#171923]">
        {title}{' '}
        {highlight && (
          <span className="relative inline-block">
            <span className="relative z-10 text-[#2455F5]">{highlight}</span>
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              style={{ originX: 0 }}
              className="absolute -bottom-1 left-0 right-0 h-3.5 bg-[#FFD84D] -z-0 -rotate-1 rounded-sm border border-[#171923]/20"
            />
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#171923]/80 font-medium leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
