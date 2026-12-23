import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SOCIAL_CONFIG } from '../../config/socials';
import { ATMonogramMark } from './IdentityAvatar';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Connect', href: '#connect' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#hero');

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'tech-stack', 'projects', 'github', 'connect'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    setActiveSection(href);
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-7xl flex items-center justify-between bg-[#F4F5F7]/95 backdrop-blur-md border-[2.5px] border-[#171923] shadow-[4px_4px_0px_0px_#171923] rounded-2xl px-4 sm:px-6 py-3 pointer-events-auto"
      >
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-2.5 group"
        >
          <ATMonogramMark size="sm" />
          <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#171923]">
            ANIKET TANK
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold border-2 transition-all duration-200 ${
                    isActive
                      ? 'bg-[#FFD84D] text-[#171923] border-[#171923] shadow-[2px_2px_0px_0px_#171923]'
                      : 'text-[#171923] border-transparent hover:bg-[#FFD84D]/70 hover:border-[#171923]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={SOCIAL_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn inline-flex items-center gap-1.5 rounded-xl bg-[#FFD84D] px-4 py-2 text-sm font-bold text-[#171923]"
          >
            GitHub
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden brutal-btn inline-flex items-center justify-center rounded-xl bg-[#FFD84D] p-2 text-[#171923]"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden mt-3 mx-auto max-w-7xl bg-[#F4F5F7] border-[2.5px] border-[#171923] shadow-[6px_6px_0px_0px_#171923] rounded-2xl p-4 pointer-events-auto">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`block w-full px-4 py-2.5 rounded-xl text-base font-bold border-2 transition-colors ${
                      isActive
                        ? 'bg-[#FFD84D] text-[#171923] border-[#171923]'
                        : 'text-[#171923] border-transparent hover:bg-[#FFD84D]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2 border-t-2 border-[#171923]/10">
              <a
                href={SOCIAL_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn flex items-center justify-center gap-2 rounded-xl bg-[#2455F5] text-white px-4 py-2.5 text-sm font-bold"
              >
                Visit GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
