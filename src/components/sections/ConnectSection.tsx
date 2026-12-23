import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Copy, Check, ArrowUpRight, Sparkles } from 'lucide-react';
import { SOCIAL_CONFIG } from '../../config/socials';
import { SectionHeading } from '../ui/SectionHeading';
import { Magnetic } from '../ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

export const ConnectSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.connect-reveal', {
        y: 26,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="connect" ref={sectionRef} className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="05 / Connect With Me"
          title="Let's build something"
          highlight="unforgettable."
          subtitle="Open to collaborating on ambitious web apps, AI-powered products, and creative developer experiences."
          eyebrowColor="#FF7138"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Primary Email CTA Card */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="connect-reveal lg:col-span-6 brutal-card rounded-[2rem] bg-[#FFD84D] p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#171923] bg-white px-3.5 py-1 text-xs font-mono font-bold text-[#171923] mb-6">
                <Sparkles className="h-3.5 w-3.5 text-[#2455F5]" />
                DIRECT INBOX
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#171923] leading-tight">
                Have an idea or project in mind?
              </h3>
              <p className="mt-3 text-base font-medium text-[#171923]/80">
                Drop a message anytime. Whether it&apos;s a full-stack build, hackathon team-up, or
                creative web experiment, I&apos;d love to chat.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="rounded-2xl border-2 border-[#171923] bg-white px-4 py-3 font-mono text-sm font-bold text-[#171923] break-all">
                {SOCIAL_CONFIG.email}
              </div>

              <div className="flex flex-wrap gap-3">
                <Magnetic>
                  <a
                    href={`mailto:${SOCIAL_CONFIG.email}`}
                    data-cursor-label="SEND"
                    className="brutal-btn inline-flex items-center gap-2 rounded-xl bg-[#2455F5] text-white px-5 py-3 text-sm font-bold"
                  >
                    <Mail className="h-4 w-4" />
                    Send Email
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Magnetic>

                <Magnetic>
                  <button
                    type="button"
                    data-cursor-label="COPY"
                    onClick={handleCopyEmail}
                    className="brutal-btn inline-flex items-center gap-2 rounded-xl bg-white text-[#171923] px-5 py-3 text-sm font-bold"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Address
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </div>
          </motion.div>

          {/* Balanced Social Links Column (GitHub + LinkedIn) */}
          <div className="connect-reveal lg:col-span-6 flex flex-col gap-6 justify-between">
            {/* GitHub (Verified) */}
            <motion.a
              href={SOCIAL_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, rotate: -0.6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="flex-1 brutal-card rounded-[2rem] bg-[#171923] text-white p-7 sm:p-8 flex items-center justify-between group"
            >
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white/20 bg-[#2455F5] text-white shadow-[4px_4px_0px_0px_#FFD84D]">
                  <Github className="h-8 w-8" />
                </div>
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-[#55DDF5]">
                    Code &amp; Open Source
                  </span>
                  <h4 className="font-display text-2xl sm:text-3xl font-extrabold mt-0.5">
                    GitHub
                  </h4>
                  <p className="text-sm text-white/75 font-mono">
                    @{SOCIAL_CONFIG.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-6 w-6 text-[#FFD84D] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.a>

            {/* LinkedIn (Configurable) */}
            {SOCIAL_CONFIG.linkedinUrl ? (
              <motion.a
                href={SOCIAL_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, rotate: 0.6 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="flex-1 brutal-card rounded-[2rem] bg-[#EEF3FF] p-7 sm:p-8 flex items-center justify-between group"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#171923] bg-[#2455F5] text-white shadow-[4px_4px_0px_0px_#171923]">
                    <Linkedin className="h-8 w-8" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold uppercase text-[#2455F5]">
                      Professional Network
                    </span>
                    <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171923] mt-0.5">
                      LinkedIn
                    </h4>
                    <p className="text-sm font-medium text-[#171923]/70">
                      Connect with me on LinkedIn
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-6 w-6 text-[#171923] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.a>
            ) : (
              <div className="flex-1 brutal-card rounded-[2rem] bg-[#EEF3FF] p-7 sm:p-8 flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#171923] bg-[#2455F5] text-white shadow-[4px_4px_0px_0px_#171923]">
                    <Linkedin className="h-8 w-8" />
                  </div>
                  <div>
                    <span className="inline-block rounded-full border border-[#171923] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#171923] mb-1">
                      CONFIGURABLE LINK
                    </span>
                    <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171923]">
                      LinkedIn
                    </h4>
                    <p className="text-xs sm:text-sm font-medium text-[#171923]/75 mt-1">
                      Set <code className="font-mono font-bold">VITE_LINKEDIN_URL</code> in{' '}
                      <code className="font-mono font-bold">.env</code> or{' '}
                      <code className="font-mono font-bold">socials.ts</code>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
