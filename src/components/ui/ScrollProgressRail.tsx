import React, { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'hero', num: '00', label: 'HERO' },
  { id: 'about', num: '01', label: 'ABOUT' },
  { id: 'tech-stack', num: '02', label: 'STACK' },
  { id: 'projects', num: '03', label: 'WORK' },
  { id: 'github', num: '04', label: 'GITHUB' },
  { id: 'connect', num: '05', label: 'CONNECT' },
];

export const ScrollProgressRail: React.FC = () => {
  const [activeId, setActiveId] = useState('hero');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setProgress(pct);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = id === 'hero' ? 0 : el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Section progress indicator"
      className="hidden 2xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 pointer-events-none select-none"
    >
      <div className="pointer-events-auto flex flex-col items-end gap-1.5 rounded-2xl border-2 border-[#171923] bg-[#F4F5F7]/90 backdrop-blur-sm px-2.5 py-3 shadow-[3px_3px_0px_0px_#171923]">
        {/* Vertical progress bar */}
        <div className="w-full flex items-center justify-between gap-2 pb-1.5 mb-1 border-b border-[#171923]/15">
          <span className="font-mono text-[9px] font-bold text-[#171923]/60">SCROLL</span>
          <span className="font-mono text-[9px] font-extrabold text-[#2455F5]">
            {Math.round(progress)}%
          </span>
        </div>

        {CHAPTERS.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => jumpTo(ch.id)}
              className={`group flex items-center gap-2 rounded-lg px-2 py-1 font-mono text-[10px] font-bold transition-all ${
                isActive
                  ? 'bg-[#FFD84D] text-[#171923] border border-[#171923] shadow-[2px_2px_0px_0px_#171923]'
                  : 'text-[#171923]/55 hover:text-[#171923] border border-transparent'
              }`}
            >
              <span>{ch.num}</span>
              <span className={isActive ? 'inline' : 'hidden group-hover:inline'}>
                {ch.label}
              </span>
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isActive ? 'bg-[#2455F5]' : 'bg-[#171923]/30'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
};
