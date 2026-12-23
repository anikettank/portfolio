import React, { useRef, useState } from 'react';
import { Sparkles, Code2, Cpu, Layers } from 'lucide-react';

interface IdentityAvatarProps {
  variant?: 'hero' | 'about';
  className?: string;
}

/**
 * Shared compact AT Monogram badge used in Navbar and Footer
 */
export const ATMonogramMark: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'sm' }) => {
  const dims = size === 'sm' ? 'h-9 w-9 text-sm rounded-xl' : 'h-12 w-12 text-lg rounded-2xl';
  return (
    <span
      className={`relative inline-flex items-center justify-center ${dims} bg-[#2455F5] text-white font-display font-extrabold border-2 border-[#171923] shadow-[2px_2px_0px_0px_#171923] overflow-hidden group-hover:bg-[#FF7138] transition-colors`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-[#FFD84D] border border-[#171923]"
      />
      <span className="relative z-10 tracking-tighter">AT</span>
    </span>
  );
};

/**
 * Interactive 3D-inspired AT Developer Identity sculpture card for Hero & About
 */
export const IdentityAvatar: React.FC<IdentityAvatarProps> = ({
  variant = 'hero',
  className = '',
}) => {
  const isHero = variant === 'hero';
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 14, y: nx * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative select-none ${className}`}
      style={{ perspective: '950px' }}
    >
      {/* Offset Neo-Brutalist backplates */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-[2rem] border-[2.5px] border-[#171923] transition-transform duration-300 ${
          isHero
            ? 'bg-[#FFD84D] translate-x-3 translate-y-3 rotate-2'
            : 'bg-[#55DDF5] -translate-x-3 translate-y-3 -rotate-2'
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute -z-10 inset-0 rounded-[2rem] border-[2.5px] border-[#171923] ${
          isHero
            ? 'bg-[#FF7138] -translate-x-2 -translate-y-2 -rotate-2'
            : 'bg-[#A78BFA] translate-x-3 -translate-y-2 rotate-2'
        }`}
      />

      {/* Main 3D-tilting Identity Canvas */}
      <div
        className="relative overflow-hidden rounded-[2rem] border-[3px] border-[#171923] bg-gradient-to-br from-[#EEF3FF] via-[#FFFFFF] to-[#FFF4EE] shadow-[8px_8px_0px_0px_#171923] aspect-[4/4.4] flex flex-col items-center justify-center p-6 transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Subtle isometric grid inside card */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40 iso-grid-bg pointer-events-none"
        />

        {/* Floating glossy 3D geometric accents */}
        <div
          aria-hidden="true"
          className="absolute top-6 right-7 h-10 w-10 rounded-full border-2 border-[#171923] bg-gradient-to-br from-[#55DDF5] to-[#2455F5] shadow-[3px_3px_0px_0px_#171923] animate-float-slow"
          style={{ transform: 'translateZ(24px)' }}
        />
        <div
          aria-hidden="true"
          className="absolute top-12 left-7 h-7 w-7 rotate-12 rounded-lg border-2 border-[#171923] bg-[#FFD84D] shadow-[2px_2px_0px_0px_#171923]"
          style={{ transform: 'translateZ(18px) rotate(14deg)' }}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-20 right-8 h-8 w-8 rounded-full border-2 border-[#171923] bg-[#FF7138] shadow-[2px_2px_0px_0px_#171923]"
          style={{ transform: 'translateZ(20px)' }}
        />

        {/* Orbital Ring */}
        <div
          aria-hidden="true"
          className="absolute h-56 w-56 sm:h-64 sm:w-64 rounded-full border-[2.5px] border-dashed border-[#2455F5]/40 animate-spin-slow pointer-events-none"
        />

        {/* Central 3D AT Monogram Sculpture */}
        <div
          className="relative z-10 flex flex-col items-center"
          style={{ transform: 'translateZ(36px)' }}
        >
          <div className="relative flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-[2rem] border-[3px] border-[#171923] bg-gradient-to-br from-[#2455F5] via-[#3B6BFF] to-[#1D4ED8] shadow-[8px_8px_0px_0px_#171923]">
            {/* Glossy highlight */}
            <div
              aria-hidden="true"
              className="absolute top-2.5 left-3 right-3 h-7 rounded-full bg-white/25 blur-[1px]"
            />
            {/* Geometric corner accent */}
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-10 w-10 rounded-xl border-2 border-[#171923] bg-[#FFD84D] shadow-[2px_2px_0px_0px_#171923] flex items-center justify-center"
            >
              <Code2 className="h-5 w-5 text-[#171923]" />
            </div>

            <span className="font-display font-extrabold text-6xl sm:text-7xl tracking-tighter text-white drop-shadow-[0_4px_0_#171923]">
              AT
            </span>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <span className="rounded-lg border-2 border-[#171923] bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#171923] shadow-[2px_2px_0px_0px_#171923] flex items-center gap-1">
              <Layers className="h-3 w-3 text-[#2455F5]" />
              {isHero ? 'CREATIVE DEV' : 'BCA STUDENT'}
            </span>
            <span className="rounded-lg border-2 border-[#171923] bg-[#A78BFA] px-2.5 py-1 font-mono text-[11px] font-bold text-white shadow-[2px_2px_0px_0px_#171923] flex items-center gap-1">
              <Cpu className="h-3 w-3" />
              3D &amp; AI
            </span>
          </div>
        </div>

        {/* Bottom status pill */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-2xl border-2 border-[#171923] bg-white/95 backdrop-blur-sm px-3.5 py-2 shadow-[3px_3px_0px_0px_#171923]">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
            <span className="font-mono text-xs font-bold text-[#171923]">
              {isHero ? 'OPEN TO BUILD' : 'BCA • FULL-STACK'}
            </span>
          </div>
          <Sparkles className="h-4 w-4 text-[#FF7138]" />
        </div>
      </div>
    </div>
  );
};
