import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { ABOUT_FACTS, INTERESTS } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { IdentityAvatar } from '../ui/IdentityAvatar';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  reducedMotion: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-pill-keyword',
        { scale: 0.95 },
        {
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: 'back.out(1.6)',
          scrollTrigger: {
            trigger: '.about-manifesto',
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.to('.about-facts-strip', {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-facts-strip',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl relative">
        {/* Analogue-inspired vertical margin annotation */}
        <div
          aria-hidden="true"
          className="hidden xl:flex absolute -left-8 top-44 origin-top-left -rotate-90 items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#171923]/45 select-none"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF7138]" />
          <span>01 // EDITORIAL • ANIKET TANK</span>
        </div>

        <SectionHeading
          eyebrow="01 / About Me"
          title="Curious mind,"
          highlight="builder at heart."
          subtitle="An editorial look at how I combine engineering fundamentals, 3D web craft, and practical AI."
          eyebrowColor="#FF7138"
        />

        {/* Asymmetric Editorial Spread (No boxy repetitive cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Identity Sculpture */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 flex justify-center lg:justify-start">
            <div className="w-full max-w-[330px]">
              <IdentityAvatar variant="about" />
            </div>
          </div>

          {/* Right Open Editorial Manifesto */}
          <div className="lg:col-span-8 space-y-10">
            <div className="about-manifesto border-t-[2.5px] border-b-[2.5px] border-[#171923] py-8 sm:py-10 space-y-6">
              <div className="flex items-center justify-between font-mono text-xs font-bold uppercase tracking-widest text-[#2455F5]">
                <span>HI, I&apos;M ANIKET TANK</span>
                <span className="text-[#171923]/50">BCA • FULL-STACK &amp; MOBILE</span>
              </div>

              <p className="font-display text-2xl sm:text-4xl font-extrabold text-[#171923] leading-[1.35] tracking-tight">
                I&apos;m pursuing a{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-[#FFD84D] px-4 py-0.5 text-xl sm:text-3xl align-middle shadow-[3px_3px_0px_0px_#171923]">
                  BCA
                </span>{' '}
                in{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-white px-4 py-0.5 text-xl sm:text-3xl text-[#2455F5] align-middle">
                  Full Stack Web
                </span>{' '}
                &amp;{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-[#55DDF5] px-4 py-0.5 text-xl sm:text-3xl align-middle">
                  Mobile Apps
                </span>
                .
              </p>

              <p className="text-lg sm:text-2xl text-[#171923]/85 leading-[1.7] font-semibold">
                I love building software that feels alive — combining{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-white px-3.5 py-0.5 text-sm sm:text-base font-bold">
                  clean architecture
                </span>
                ,{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-[#FF7138] text-white px-3.5 py-0.5 text-sm sm:text-base font-bold">
                  interactive 3D web graphics
                </span>
                , and{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-[#A78BFA] text-white px-3.5 py-0.5 text-sm sm:text-base font-bold">
                  practical AI integrations
                </span>
                .
              </p>

              <p className="text-base sm:text-lg text-[#171923]/75 leading-relaxed max-w-2xl">
                Whether it&apos;s developing a food-waste management platform during a hackathon,
                designing an anomaly detection dashboard, or building a personal finance tracker, I
                enjoy taking ideas from a blank canvas to a{' '}
                <span className="font-bold text-[#171923] underline decoration-[#FF7138] decoration-[3px] underline-offset-4">
                  deployed product
                </span>
                .
              </p>
            </div>

            {/* Interests Strip */}
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#171923]/60">
                FOCUS AREAS
              </span>
              <div className="flex flex-wrap gap-2.5">
                {INTERESTS.map((interest, i) => {
                  const colors = ['#FFD84D', '#55DDF5', '#A78BFA', '#FF7138', '#2455F5', '#FFFFFF'];
                  const bg = colors[i % colors.length];
                  const isDarkBg = bg === '#2455F5' || bg === '#A78BFA' || bg === '#FF7138';
                  return (
                    <span
                      key={interest}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#171923] px-4 py-1.5 text-xs sm:text-sm font-bold shadow-[2px_2px_0px_0px_#171923] transition-transform duration-200 hover:-translate-y-0.5"
                      style={{
                        backgroundColor: bg,
                        color: isDarkBg ? '#FFFFFF' : '#171923',
                      }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {interest}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Architectural Hairline Facts Strip */}
            <div className="about-facts-strip grid grid-cols-2 sm:grid-cols-4 border-2 border-[#171923] bg-white rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_#171923]">
              {ABOUT_FACTS.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`p-5 flex flex-col justify-between ${
                    idx < ABOUT_FACTS.length - 1
                      ? 'border-b-2 sm:border-b-0 sm:border-r-2 border-[#171923]'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#171923]/60">
                      {fact.label}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-[#171923]"
                      style={{ backgroundColor: fact.color }}
                    />
                  </div>
                  <div className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#171923]">
                    {fact.value}
                  </div>
                  <p className="mt-1 text-xs text-[#171923]/75 font-medium leading-snug">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
