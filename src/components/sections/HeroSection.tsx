import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Sparkles, Code2, Layers, Cpu } from 'lucide-react';
import { IdentityAvatar } from '../ui/IdentityAvatar';

interface HeroSectionProps {
  reducedMotion: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ reducedMotion }) => {
  const heroRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from(portraitWrapRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 0.95,
        delay: 0.2,
        ease: 'back.out(1.4)',
        clearProps: 'transform',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative z-10 min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-8 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-7xl my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border-2 border-[#171923] bg-[#FFD84D] px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#171923] shadow-[3px_3px_0px_0px_#171923]">
              <Sparkles className="h-3.5 w-3.5 text-[#2455F5]" />
              3D Creative Playground • Portfolio
            </div>

            <h1 className="hero-stagger font-display font-extrabold tracking-tight text-[#171923] leading-[0.94] text-5xl sm:text-7xl xl:text-[5.5rem] inflated-text">
              ANIKET
              <br />
              <span className="text-[#2455F5]">TANK</span>
              <span className="text-[#FF7138]">.</span>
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
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="brutal-btn inline-flex items-center gap-2 rounded-2xl bg-[#2455F5] text-white px-6 py-3.5 text-base font-bold"
              >
                Explore My Work
                <ArrowUpRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#connect')}
                className="brutal-btn inline-flex items-center gap-2 rounded-2xl bg-[#FFD84D] text-[#171923] px-6 py-3.5 text-base font-bold"
              >
                Let&apos;s Connect
              </button>
            </div>
          </div>

          {/* Right 3D AT Identity & Floating 3D-inspired badges */}
          <div ref={portraitWrapRef} className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[390px]">
              <IdentityAvatar variant="hero" />

              {/* Floating Isometric Sticker 1 */}
              <div className="hidden sm:flex absolute -left-10 top-10 items-center gap-2 rounded-2xl border-2 border-[#171923] bg-white px-3.5 py-2 shadow-[4px_4px_0px_0px_#171923] animate-float-slow">
                <Code2 className="h-4 w-4 text-[#2455F5]" />
                <span className="font-mono text-xs font-bold text-[#171923]">React • Three.js</span>
              </div>

              {/* Floating Isometric Sticker 2 */}
              <div className="hidden sm:flex absolute -right-6 top-1/3 items-center gap-2 rounded-2xl border-2 border-[#171923] bg-[#FF7138] text-white px-3.5 py-2 shadow-[4px_4px_0px_0px_#171923]">
                <Layers className="h-4 w-4" />
                <span className="font-mono text-xs font-bold">Full-Stack</span>
              </div>

              {/* Floating Isometric Sticker 3 */}
              <div className="hidden sm:flex absolute -left-6 bottom-16 items-center gap-2 rounded-2xl border-2 border-[#171923] bg-[#55DDF5] px-3.5 py-2 shadow-[4px_4px_0px_0px_#171923]">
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
