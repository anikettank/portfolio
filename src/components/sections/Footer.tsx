import React from 'react';
import { ArrowUp, Github, Mail, Linkedin } from 'lucide-react';
import { SOCIAL_CONFIG } from '../../config/socials';
import { ATMonogramMark } from '../ui/IdentityAvatar';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t-[3px] border-[#171923] bg-[#171923] text-[#F4F5F7] py-12 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <ATMonogramMark size="md" />
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              ANIKET TANK
            </h2>
            <p className="mt-1 font-mono text-sm text-[#FFD84D] font-bold">
              “Designed with curiosity. Built with code.”
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={SOCIAL_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/25 bg-white/10 px-4 py-2 text-sm font-bold hover:bg-[#2455F5] hover:border-white transition-colors"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>

          {SOCIAL_CONFIG.linkedinUrl && (
            <a
              href={SOCIAL_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/25 bg-white/10 px-4 py-2 text-sm font-bold hover:bg-[#2455F5] hover:border-white transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          )}

          <a
            href={`mailto:${SOCIAL_CONFIG.email}`}
            aria-label="Email"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/25 bg-white/10 px-4 py-2 text-sm font-bold hover:bg-[#A78BFA] hover:border-white transition-colors"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#171923] bg-[#FFD84D] text-[#171923] px-4 py-2 text-sm font-bold hover:bg-[#55DDF5] transition-colors"
          >
            Top
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-white/60">
        <span>© {new Date().getFullYear()} Aniket Tank. All rights reserved.</span>
        <span>Built with React, TypeScript, Three.js &amp; GSAP</span>
      </div>
    </footer>
  );
};
