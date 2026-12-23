import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Sparkles, Code2, Layers, Cpu } from 'lucide-react';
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
  const portraitWrapRef = useRef<HTMLDivElement>(null);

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

      // Scroll-linked subtle parallax separating typography & 3D identity
      if (titleWrapRef.current) {
        gsap.to(titleWrapRef.current, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          y: 28,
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
      {/* ID Studio-inspired Architectural Geometric Markers */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:grid grid-cols-6 gap-2 absolute top-28 left-10 opacity-30"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#171923]" />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex flex-col gap-1.5 absolute top-36 right-10 opacity-25"
      >
        <div className="flex gap-2">
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-[#171923]" />
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-[#2455F5]" />
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-[#FF7138]" />
        </div>
        <div className="flex gap-2">
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-[#171923]" />
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-[#2455F5]" />
          <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-[#FF7138]" />
        </div>
      </div>

      {/* Analogue / ID Studio Vertical Side Margin Coordinate */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex absolute left-4 bottom-32 origin-bottom-left -rotate-90 items-center gap-2.5 font-mono text-[10px] font-bold tracking-[0.22em] text-[#171923]/50"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#2455F5]" />
        <span>WE BUILD DIGITAL EXPERIENCES • AT STUDIO</span>
      </div>
      <div className="mx-auto w-full max-w-7xl my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Typography & CTAs */}
          <div ref={titleWrapRef} className="lg:col-span-7 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border-2 border-[#171923] bg-[#FFD84D] px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#171923] shadow-[3px_3px_0px_0px_#171923]">
              <Sparkles className="h-3.5 w-3.5 text-[#2455F5]" />
              3D Creative Playground • Portfolio
            </div>

            <h1 className="hero-stagger font-display font-extrabold tracking-tight text-[#171923] leading-[0.94] text-5xl sm:text-7xl xl:text-[5.5rem] inflated-text">
              ANIKET
              <br />
              <span className="inline-flex items-baseline gap-0.5">
                <span className="inline-block text-[#2455F5] transition-transform duration-200 hover:-translate-y-1.5 hover:-rotate-3">
                  T
                </span>
                <span className="inline-block text-[#FF7138] transition-transform duration-200 hover:-translate-y-1.5 hover:rotate-3">
                  A
                </span>
                <span className="inline-block text-[#2455F5] transition-transform duration-200 hover:-translate-y-1.5 hover:-rotate-2">
                  N
                </span>
                <span className="inline-block text-[#A78BFA] transition-transform duration-200 hover:-translate-y-1.5 hover:rotate-3">
                  K
                </span>
                <span className="inline-block text-[#FFD84D] drop-shadow-[0_2px_0_#171923]">.</span>
              </span>
            </h1>

            <div className="hero-stagger flex flex-wrap items-center gap-2 sm:gap-3 text-sm sm:text-base font-bold text-[#171923]">
              <span className="rounded-xl border-2 border-[#171923] bg-white px-3.5 py-1.5 shadow-[3px_3px_0px_0px_#171923]">
                Creative Developer
              </span>
              <span className="rounded-xl border-2 border-[#171923] bg-[#55DDF5] px-3.5 py-1.5 shadow-[3px_3px_0px_0px_#171923]">
                Full-Stack Developer
              </span>
              <span className="rounded-xl border-2 border-[#171923] bg-[#A78BFA] text-white px-3.5 py-1.5 shadow-[3px_3px_0px_0px_#171923]">
                Product Builder
              </span>
            </div>

            <blockquote className="hero-stagger max-w-xl text-lg sm:text-2xl font-semibold text-[#171923]/85 leading-snug border-l-4 border-[#FF7138] pl-4 py-1">
              “I turn ambitious ideas into meaningful digital experiences.”
            </blockquote>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <Magnetic>
                <button
                  type="button"
                  data-cursor-label="EXPLORE"
                  onClick={() => scrollToSection('#projects')}
                  className="brutal-btn inline-flex items-center gap-2 rounded-2xl bg-[#2455F5] text-white px-6 py-3.5 text-base font-bold"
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
                  className="brutal-btn inline-flex items-center gap-2 rounded-2xl bg-[#FFD84D] text-[#171923] px-6 py-3.5 text-base font-bold"
                >
                  Let&apos;s Connect
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Right Genuine 3D AT Identity & Orbital System */}
          <div
            ref={portraitWrapRef}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[350px] sm:max-w-[400px]">
              {/* Offset Neo-Brutalist Backplates */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[2rem] border-[2.5px] border-[#171923] bg-[#FFD84D] translate-x-3 translate-y-3 rotate-2"
              />
              <div
                aria-hidden="true"
                className="absolute -z-10 inset-0 rounded-[2rem] border-[2.5px] border-[#171923] bg-[#FF7138] -translate-x-2 -translate-y-2 -rotate-2"
              />

              <Suspense fallback={<IdentityAvatar variant="hero" />}>
                <HeroIdentity3D
                  reducedMotion={reducedMotion}
                  isMobile={isMobile}
                  scrollProgressRef={scrollProgressRef}
                />
              </Suspense>

              {/* Taking Shape-inspired Spatial Micro-Labels */}
              <div className="hidden sm:flex absolute -right-8 -top-4 items-center gap-1.5 rounded-full border border-[#171923]/30 bg-white/90 px-2.5 py-1 font-mono text-[9px] font-bold tracking-widest text-[#171923]/75 pointer-events-none">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2455F5]" />
                SPATIAL 3D
              </div>
              <div className="hidden sm:flex absolute -left-8 top-8 items-center gap-2 rounded-2xl border-2 border-[#171923] bg-white px-3.5 py-2 shadow-[4px_4px_0px_0px_#171923] animate-float-slow pointer-events-none">
                <Code2 className="h-4 w-4 text-[#2455F5]" />
                <span className="font-mono text-xs font-bold text-[#171923]">React • Three.js</span>
              </div>

              {/* Floating Isometric Sticker 2 */}
              <div className="hidden sm:flex absolute -right-5 top-1/3 items-center gap-2 rounded-2xl border-2 border-[#171923] bg-[#FF7138] text-white px-3.5 py-2 shadow-[4px_4px_0px_0px_#171923] pointer-events-none">
                <Layers className="h-4 w-4" />
                <span className="font-mono text-xs font-bold">Full-Stack</span>
              </div>

              {/* Floating Isometric Sticker 3 */}
              <div className="hidden sm:flex absolute -left-5 bottom-16 items-center gap-2 rounded-2xl border-2 border-[#171923] bg-[#55DDF5] px-3.5 py-2 shadow-[4px_4px_0px_0px_#171923] pointer-events-none">
                <Cpu className="h-4 w-4 text-[#171923]" />
                <span className="font-mono text-xs font-bold text-[#171923]">AI &amp; Product</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator + Neo-Brutalist Marquee */}
      <div className="mx-auto w-full max-w-7xl pt-10 space-y-5">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => scrollToSection('#about')}
            aria-label="Scroll down to About section"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#171923] bg-white/90 px-4 py-2 text-xs font-mono font-bold text-[#171923] shadow-[3px_3px_0px_0px_#171923] hover:bg-[#FFD84D] transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="h-4 w-4 animate-bounce text-[#2455F5]" />
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border-[2.5px] border-[#171923] bg-[#171923] text-[#F4F5F7] py-2.5 shadow-[4px_4px_0px_0px_#2455F5]">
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
