import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { IdentityAvatar } from '../ui/IdentityAvatar';
import { Magnetic } from '../ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

const HeroIdentity3D = lazy(() => import('../three/HeroIdentity3D'));

interface HeroSectionProps {
  reducedMotion: boolean;
  isMobile: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  reducedMotion,
  isMobile,
  scrollProgressRef,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const sculptureWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 30,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      if (titleWrapRef.current) {
        gsap.to(titleWrapRef.current, {
          y: -38,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (sculptureWrapRef.current) {
        gsap.to(sculptureWrapRef.current, {
          y: 32,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative z-10 min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-8 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* ID Studio Architectural Grid Markers */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:grid grid-cols-6 gap-2.5 absolute top-28 left-10 opacity-35"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#171923]" />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex flex-col gap-2 absolute top-32 right-12 opacity-30"
      >
        <div className="flex gap-2.5">
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[10px] border-l-[#171923]" />
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[10px] border-l-[#2455F5]" />
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[10px] border-l-[#FF7138]" />
        </div>
        <div className="flex gap-2.5">
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[10px] border-l-[#171923]" />
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[10px] border-l-[#2455F5]" />
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[10px] border-l-[#FF7138]" />
        </div>
      </div>

      {/* Analogue / ID Studio Vertical Side Margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex absolute left-5 bottom-36 origin-bottom-left -rotate-90 items-center gap-2.5 font-mono text-[10px] font-bold tracking-[0.24em] text-[#171923]/55"
      >
        <span className="h-2 w-2 rounded-full bg-[#2455F5]" />
        <span>CREATIVE DEVELOPER • AT STUDIO</span>
      </div>

      <div className="mx-auto w-full max-w-7xl my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
          {/* Left Editorial Typography & Manifesto */}
          <div ref={titleWrapRef} className="lg:col-span-6 space-y-6 relative z-20">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border-2 border-[#171923] bg-[#FFD84D] px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#171923] shadow-[3px_3px_0px_0px_#171923]">
              <Sparkles className="h-3.5 w-3.5 text-[#2455F5]" />
              00 / AT DIGITAL PLAYGROUND
            </div>

            <h1 className="hero-stagger font-display font-extrabold tracking-tight text-[#171923] leading-[0.88] text-6xl sm:text-8xl xl:text-[6.2rem] inflated-text">
              ANIKET
              <br />
              <span className="inline-flex items-baseline gap-0.5">
                <span className="inline-block text-[#2455F5] transition-transform duration-200 hover:-translate-y-2 hover:-rotate-3">
                  T
                </span>
                <span className="inline-block text-[#FF7138] transition-transform duration-200 hover:-translate-y-2 hover:rotate-3">
                  A
                </span>
                <span className="inline-block text-[#2455F5] transition-transform duration-200 hover:-translate-y-2 hover:-rotate-2">
                  N
                </span>
                <span className="inline-block text-[#A78BFA] transition-transform duration-200 hover:-translate-y-2 hover:rotate-3">
                  K
                </span>
                <span className="inline-block text-[#FFD84D] drop-shadow-[0_3px_0_#171923]">.</span>
              </span>
            </h1>

            {/* Analogue-style inline pill statement */}
            <p className="hero-stagger max-w-xl text-base sm:text-xl font-semibold text-[#171923]/85 leading-[1.85]">
              A{' '}
              <span className="inline-block rounded-full border-2 border-[#171923] bg-white px-3 py-0.5 text-sm font-bold text-[#171923] shadow-[2px_2px_0px_0px_#171923]">
                CREATIVE DEVELOPER
              </span>
              ,{' '}
              <span className="inline-block rounded-full border-2 border-[#171923] bg-[#55DDF5] px-3 py-0.5 text-sm font-bold text-[#171923] shadow-[2px_2px_0px_0px_#171923]">
                FULL-STACK DEVELOPER
              </span>{' '}
              &amp;{' '}
              <span className="inline-block rounded-full border-2 border-[#171923] bg-[#A78BFA] px-3 py-0.5 text-sm font-bold text-white shadow-[2px_2px_0px_0px_#171923]">
                PRODUCT BUILDER
              </span>{' '}
              turning ambitious ideas into meaningful digital experiences.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <Magnetic>
                <button
                  type="button"
                  data-cursor-label="EXPLORE"
                  onClick={() => scrollToSection('#projects')}
                  className="brutal-btn inline-flex items-center gap-2 rounded-full bg-[#171923] text-white px-7 py-3.5 text-base font-bold hover:bg-[#2455F5]"
                >
                  Explore My Work
                  <ArrowUpRight className="h-5 w-5" />
                </button>
              </Magnetic>

              <Magnetic>
                <button
                  type="button"
                  data-cursor-label="CONNECT"
                  onClick={() => scrollToSection('#connect')}
                  className="brutal-btn inline-flex items-center gap-2 rounded-full bg-[#FFD84D] text-[#171923] px-7 py-3.5 text-base font-bold"
                >
                  Let&apos;s Connect
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Right Open Spatial 3D Arena (no rectangular box!) */}
          <div
            ref={sculptureWrapRef}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Taking Shape-inspired radial studio glow (fast radial gradient, zero CSS blur filter) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(85,221,245,0.22) 0%, rgba(255,216,77,0.18) 45%, transparent 72%)',
              }}
            />

            {/* Taking Shape Spatial Micro-Labels */}
            <div className="hidden sm:flex absolute top-6 left-4 z-10 items-center gap-2 font-mono text-[10px] font-bold tracking-widest text-[#171923]/70 pointer-events-none">
              <span className="h-2 w-2 rounded-full bg-[#FF7138]" />
              ORBITAL 3D
            </div>
            <div className="hidden sm:flex absolute bottom-12 right-4 z-10 items-center gap-2 font-mono text-[10px] font-bold tracking-widest text-[#171923]/70 pointer-events-none">
              <span className="h-2 w-2 rounded-full bg-[#2455F5]" />
              MOVE POINTER
            </div>

            <div className="w-full relative z-10">
              <Suspense fallback={<IdentityAvatar variant="hero" />}>
                <HeroIdentity3D
                  reducedMotion={reducedMotion}
                  isMobile={isMobile}
                  scrollProgressRef={scrollProgressRef}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue + Architectural Ticker */}
      <div className="mx-auto w-full max-w-7xl pt-6 space-y-5">
        <div className="flex items-center justify-between">
          <span className="hidden sm:inline font-mono text-[11px] font-bold uppercase tracking-widest text-[#171923]/55">
            BCA • FULL-STACK &amp; MOBILE
          </span>
          <button
            type="button"
            onClick={() => scrollToSection('#about')}
            aria-label="Scroll down to About section"
            className="mx-auto sm:mx-0 inline-flex items-center gap-2 rounded-full border-2 border-[#171923] bg-white px-4 py-2 text-xs font-mono font-bold text-[#171923] shadow-[3px_3px_0px_0px_#171923] hover:bg-[#FFD84D] transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="h-4 w-4 animate-bounce text-[#2455F5]" />
          </button>
          <span className="hidden sm:inline font-mono text-[11px] font-bold uppercase tracking-widest text-[#171923]/55">
            5 FEATURED PROJECTS
          </span>
        </div>

        <div className="overflow-hidden rounded-full border-[2.5px] border-[#171923] bg-[#171923] text-[#F4F5F7] py-2.5 shadow-[4px_4px_0px_0px_#2455F5]">
          <div className="animate-marquee flex items-center gap-8 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest">
            {Array.from({ length: 2 }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-8 pr-8">
                <span className="text-[#FFD84D]">✦ CREATIVE DEVELOPER</span>
                <span>•</span>
                <span className="text-[#55DDF5]">FULL-STACK WEB &amp; MOBILE</span>
                <span>•</span>
                <span className="text-[#FF7138]">THREE.JS &amp; GSAP MOTION</span>
                <span>•</span>
                <span className="text-[#A78BFA]">AI-POWERED APPLICATIONS</span>
                <span>•</span>
                <span>PRODUCT BUILDER</span>
                <span>•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
