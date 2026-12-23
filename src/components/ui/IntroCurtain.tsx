import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface IntroCurtainProps {
  reducedMotion: boolean;
}

function shouldPlayIntro(reducedMotion: boolean): boolean {
  if (reducedMotion || typeof window === 'undefined') return false;
  try {
    const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    const navType = navEntries[0]?.type;
    const alreadySeen = sessionStorage.getItem('at_intro_seen') === '1';
    if (navType === 'reload' || !alreadySeen) {
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ reducedMotion }) => {
  const [visible, setVisible] = useState(() => shouldPlayIntro(reducedMotion));
  const rootRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const dismiss = () => {
    try {
      sessionStorage.setItem('at_intro_seen', '1');
    } catch {
      // ignore storage errors
    }

    if (!rootRef.current || !topCurtainRef.current || !bottomCurtainRef.current) {
      setVisible(false);
      return;
    }

    tlRef.current?.kill();

    const exitTl = gsap.timeline({
      onComplete: () => setVisible(false),
    });

    exitTl
      .to([centerRef.current, frameRef.current], {
        opacity: 0,
        scale: 0.94,
        duration: 0.32,
        ease: 'power2.in',
      })
      .to(
        topCurtainRef.current,
        {
          yPercent: -100,
          duration: 0.68,
          ease: 'power4.inOut',
        },
        '-=0.08'
      )
      .to(
        bottomCurtainRef.current,
        {
          yPercent: 100,
          duration: 0.68,
          ease: 'power4.inOut',
        },
        '<'
      );
  };

  useEffect(() => {
    if (!visible || !rootRef.current) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let cancelled = false;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tlRef.current = tl;

      tl.fromTo(
        frameRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' }
      )
        .fromTo(
          '.intro-emblem',
          { scale: 0.5, rotate: -18, opacity: 0 },
          { scale: 1, rotate: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' },
          '-=0.2'
        )
        .fromTo(
          '.intro-ring',
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.intro-title-word',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.45, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.intro-tag',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
          '-=0.2'
        )
        .to(
          barRef.current,
          { scaleX: 0.72, duration: 0.65, ease: 'power2.out' },
          '-=0.35'
        );
    }, rootRef);

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const minDelay = new Promise((r) => setTimeout(r, 1350));
    const maxTimeout = setTimeout(() => {
      if (!cancelled) dismiss();
    }, 2400);

    Promise.all([fontsReady, minDelay]).then(() => {
      if (cancelled) return;
      clearTimeout(maxTimeout);
      if (barRef.current) {
        gsap.to(barRef.current, {
          scaleX: 1,
          duration: 0.25,
          ease: 'power2.out',
          onComplete: () => {
            if (!cancelled) dismiss();
          },
        });
      } else {
        dismiss();
      }
    });

    return () => {
      cancelled = true;
      clearTimeout(maxTimeout);
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="Portfolio opening sequence"
      className="fixed inset-0 z-[10000] pointer-events-auto select-none overflow-hidden"
    >
      {/* Top & Bottom Split Curtains */}
      <div
        ref={topCurtainRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#171923] border-b border-[#2455F5]/40 will-change-transform"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(85, 221, 245, 0.14) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />
      <div
        ref={bottomCurtainRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#171923] border-t border-[#FFD84D]/30 will-change-transform"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(85, 221, 245, 0.14) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Architectural Outer Frame + Center Axis (Raj Decor & Sparsh inspired) */}
      <div
        ref={frameRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 rounded-3xl border border-white/15"
      >
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#2455F5]/40 to-transparent" />
      </div>

      {/* Center AT Identity Sequence */}
      <div
        ref={centerRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center"
      >
        <div className="relative mb-7 flex items-center justify-center">
          {/* Animated Orbital Ring */}
          <div
            aria-hidden="true"
            className="intro-ring absolute h-32 w-32 sm:h-36 sm:w-36 rounded-full border-2 border-dashed border-[#55DDF5]/70 animate-spin-slow"
          />
          <div
            aria-hidden="true"
            className="intro-ring absolute h-28 w-28 sm:h-32 sm:w-32 rounded-full border border-[#FFD84D]/45"
          />

          {/* AT Emblem */}
          <div className="intro-emblem relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl border-[3px] border-[#FFD84D] bg-[#2455F5] shadow-[6px_6px_0px_0px_#FF7138]">
            <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tighter text-white">
              AT
            </span>
          </div>
        </div>

        <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white flex items-center gap-3 overflow-hidden">
          <span className="intro-title-word inline-block">ANIKET</span>
          <span className="intro-title-word inline-block text-[#FFD84D]">TANK</span>
        </h2>

        <p className="intro-tag mt-3 rounded-full border border-white/20 bg-white/5 px-4 py-1 font-mono text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#55DDF5] uppercase">
          Creative Developer • 3D Studio
        </p>

        {/* Real Asset/Font Readiness Bar */}
        <div className="mt-7 h-1.5 w-44 sm:w-56 overflow-hidden rounded-full bg-white/10 border border-white/15">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#2455F5] via-[#55DDF5] to-[#FFD84D]"
          />
        </div>
      </div>

      {/* Skip Button */}
      <button
        type="button"
        onClick={dismiss}
        className="absolute bottom-7 right-7 z-20 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-mono text-[11px] font-bold text-white/80 hover:bg-[#FFD84D] hover:text-[#171923] hover:border-[#171923] transition-colors"
      >
        Skip Intro →
      </button>
    </div>
  );
};
