import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Compass, Sparkles } from 'lucide-react';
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
      gsap.from('.about-reveal', {
        y: 26,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Analogue-inspired keyword pill highlight animation on scroll
      gsap.fromTo(
        '.about-pill-keyword',
        { scale: 0.96 },
        {
          scale: 1,
          duration: 0.5,
          stagger: 0.07,
          ease: 'back.out(1.6)',
          scrollTrigger: {
            trigger: '.about-manifesto-card',
            start: 'top 78%',
            once: true,
          },
        }
      );
      // Subtle layered parallax on facts grid
      gsap.to('.about-facts-grid', {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-facts-grid',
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
          <span>01 // STORY • ANIKET TANK</span>
        </div>

        <SectionHeading
          eyebrow="01 / About Me"
          title="Curious mind,"
          highlight="builder at heart."
          subtitle="Blending engineering fundamentals with expressive 3D interfaces and thoughtful product design."
          eyebrowColor="#FF7138"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Developer Identity on desktop */}
          <div className="about-reveal lg:col-span-5 lg:sticky lg:top-28 flex justify-center lg:justify-start">
            <div className="w-full max-w-[350px]">
              <IdentityAvatar variant="about" />
            </div>
          </div>

          {/* Editorial Bio, Education & Interests */}
          <div className="lg:col-span-7 space-y-6">
            <div className="about-reveal about-manifesto-card brutal-card rounded-3xl bg-white p-6 sm:p-9">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5 text-sm font-mono font-bold uppercase tracking-wider text-[#2455F5]">
                  <GraduationCap className="h-5 w-5" />
                  <span>Education &amp; Focus</span>
                </div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#171923]/50">
                  MANIFESTO
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#171923] leading-tight">
                Hi, I&apos;m Aniket Tank.
              </h3>

              <p className="mt-4 text-base sm:text-[1.12rem] text-[#171923]/85 leading-[1.8] font-medium">
                I&apos;m pursuing a{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-[#FFD84D] px-3 py-0.5 text-sm font-bold text-[#171923] shadow-[2px_2px_0px_0px_#171923]">
                  BCA
                </span>{' '}
                with a specialization in{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-[#EEF3FF] px-3 py-0.5 text-sm font-bold text-[#2455F5]">
                  Full Stack Web Development
                </span>{' '}
                and{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-[#ECFBFE] px-3 py-0.5 text-sm font-bold text-[#171923]">
                  Mobile Applications
                </span>
                .
              </p>

              <p className="mt-4 text-base sm:text-[1.06rem] text-[#171923]/80 leading-[1.8] font-medium">
                I love building software that feels alive — combining{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-white px-3 py-0.5 text-sm font-bold text-[#171923]">
                  clean architecture
                </span>
                ,{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-[#55DDF5] px-3 py-0.5 text-sm font-bold text-[#171923]">
                  interactive 3D web graphics
                </span>
                , and{' '}
                <span className="about-pill-keyword inline-block rounded-full border-2 border-[#171923] bg-[#A78BFA] px-3 py-0.5 text-sm font-bold text-white">
                  practical AI integrations
                </span>
                .
              </p>

              <p className="mt-4 text-base text-[#171923]/75 leading-relaxed">
                Whether it&apos;s developing a food-waste management platform during a hackathon,
                designing an anomaly detection dashboard, or building a personal finance tracker, I
                enjoy taking ideas from a blank canvas to a{' '}
                <span className="font-bold text-[#171923] underline decoration-[#FF7138] decoration-[3px] underline-offset-4">
                  deployed product
                </span>
                .
              </p>
            </div>

            {/* Interests */}
            <div className="about-reveal brutal-card rounded-3xl bg-[#F4F5F7] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-sm font-mono font-bold uppercase tracking-wider text-[#FF7138] mb-4">
                <Compass className="h-5 w-5" />
                <span>Areas I Explore &amp; Build In</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {INTERESTS.map((interest, i) => {
                  const colors = ['#FFD84D', '#55DDF5', '#A78BFA', '#FF7138', '#2455F5', '#FFFFFF'];
                  const bg = colors[i % colors.length];
                  const isDarkBg = bg === '#2455F5' || bg === '#A78BFA' || bg === '#FF7138';
                  return (
                    <span
                      key={interest}
                      className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#171923] px-3.5 py-2 text-xs sm:text-sm font-bold shadow-[3px_3px_0px_0px_#171923] transition-transform duration-200 hover:-translate-y-0.5"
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

            {/* Developer Facts Grid */}
            <div className="about-reveal about-facts-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="brutal-card rounded-2xl bg-white p-5 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#171923]/60">
                      {fact.label}
                    </span>
                    <span
                      className="h-3 w-3 rounded-full border border-[#171923]"
                      style={{ backgroundColor: fact.color }}
                    />
                  </div>
                  <div className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#171923]">
                    {fact.value}
                  </div>
                  <p className="mt-1 text-sm text-[#171923]/75 font-medium">{fact.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
