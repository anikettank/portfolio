import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  Lock,
  Globe,
  Wallet,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { Magnetic } from '../ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  reducedMotion: boolean;
}

const ProjectPreviewFrame: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const hasScreenshot = Boolean(project.screenshotUrl) && !imgFailed;

  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl border-[2.5px] border-[#171923] overflow-hidden bg-white shadow-[5px_5px_0px_0px_#171923] transition-shadow duration-300 group-hover:shadow-[8px_8px_0px_0px_#171923]">
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#171923] bg-[#F4F5F7] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-[#171923] bg-[#FF7138]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#171923] bg-[#FFD84D]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#171923] bg-[#55DDF5]" />
        </div>
        <span className="rounded-full border border-[#171923] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#171923] truncate max-w-[200px]">
          {project.liveUrl
            ? project.liveUrl.replace('https://', '').replace(/\/$/, '')
            : project.badge}
        </span>
      </div>

      {hasScreenshot ? (
        <div className="relative h-[calc(100%-34px)] w-full overflow-hidden bg-white">
          <img
            src={project.screenshotUrl}
            alt={`${project.title} live website landing page screenshot`}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="project-parallax-img h-[110%] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05] will-change-transform"
          />

          {project.liveUrl && (
            <div className="pointer-events-none absolute inset-0 flex items-end justify-end p-3 bg-gradient-to-t from-[#171923]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#171923] bg-[#FFD84D] px-3 py-1 font-mono text-[11px] font-bold text-[#171923] shadow-[2px_2px_0px_0px_#171923]">
                Preview Website
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          )}
        </div>
      ) : (
        <div
          className="relative h-[calc(100%-34px)] w-full p-5 flex flex-col items-center justify-center text-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${project.accentColor}26 0%, #FFFFFF 55%, #FFD84D30 100%)`,
          }}
        >
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#171923] bg-[#A78BFA] text-white shadow-[4px_4px_0px_0px_#171923] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
            <Wallet className="h-7 w-7" />
          </div>
          <p className="font-display text-xl font-extrabold text-[#171923]">{project.title}</p>
          <p className="mt-1 text-xs font-medium text-[#171923]/75 max-w-[240px]">
            {project.subtitle}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-[#171923] bg-[#FFD84D] px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#171923]">
            <Sparkles className="h-3 w-3" />
            Upgrading • Preview Coming Soon
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * Zero-rerender 3D tilt + spotlight card using direct DOM refs + RAF.
 */
const InteractiveProjectCard: React.FC<{
  project: ProjectItem;
  index: number;
  reducedMotion: boolean;
}> = ({ project, index, reducedMotion }) => {
  const isReversed = index % 2 === 1;
  const cardRef = useRef<HTMLElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !cardRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return;

    const clientX = e.clientX;
    const clientY = e.clientY;
    cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = ((clientX - rect.left) / rect.width) * 100;
      const py = ((clientY - rect.top) / rect.height) * 100;
      const nx = (clientX - rect.left) / rect.width - 0.5;
      const ny = (clientY - rect.top) / rect.height - 0.5;

      card.style.transform = `perspective(1200px) rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 3.5).toFixed(2)}deg) translate3d(0, -5px, 0)`;
      if (glareRef.current) {
        glareRef.current.style.opacity = '0.45';
        glareRef.current.style.background = `radial-gradient(420px circle at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(255,255,255,0.6), transparent 60%)`;
      }
    });
  };

  const handleMouseLeave = () => {
    cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform =
        'perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const isLightAccent =
    project.accentColor === '#FFD84D' || project.accentColor === '#55DDF5';

  return (
    <article
      ref={cardRef}
      data-cursor="project"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-[2rem] border-[2.5px] border-[#171923] hover:border-[#2455F5] p-6 sm:p-8 lg:p-10 shadow-[6px_6px_0px_0px_#171923] hover:shadow-[10px_10px_0px_0px_#171923] transition-[transform,border-color,box-shadow] duration-200 ease-out overflow-hidden will-change-transform"
      style={{ backgroundColor: project.cardBg, opacity: 1 }}
    >
      {!reducedMotion && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{ opacity: 0 }}
        />
      )}

      <span
        aria-hidden="true"
        className="hidden sm:block absolute top-4 right-5 h-5 w-5 rounded-full border-2 border-[#171923] shadow-[2px_2px_0px_0px_#171923] transition-transform duration-300 group-hover:scale-125 group-hover:-translate-y-0.5"
        style={{ backgroundColor: project.accentColor }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live website`}
              className="block"
            >
              <ProjectPreviewFrame project={project} />
            </a>
          ) : (
            <ProjectPreviewFrame project={project} />
          )}
        </div>

        <div className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span
                  className="inline-flex items-center rounded-full border-2 border-[#171923] px-3 py-1 font-mono text-xs font-bold shadow-[2px_2px_0px_0px_#171923]"
                  style={{
                    backgroundColor: project.accentColor,
                    color: isLightAccent ? '#171923' : '#FFFFFF',
                  }}
                >
                  {project.badge}
                </span>
                <span className="inline-flex items-center rounded-full border-2 border-[#171923] bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#171923]">
                  {project.repoVisibility}
                </span>
              </div>
              <h3 className="font-display text-3xl sm:text-5xl font-extrabold text-[#171923] leading-[1.02]">
                {project.title}
              </h3>
              <p className="text-base font-bold text-[#2455F5] mt-1">{project.subtitle}</p>
            </div>

            <span
              aria-hidden="true"
              className="hidden sm:block font-display text-6xl lg:text-7xl font-extrabold leading-none text-[#171923]/10 select-none"
            >
              {project.number}
            </span>
          </div>

          <p className="text-base text-[#171923]/85 leading-relaxed font-medium">
            {project.description}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2 text-sm font-medium text-[#171923]/85"
              >
                <CheckCircle2 className="h-4 w-4 text-[#2455F5] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border-2 border-[#171923] bg-white px-3 py-1 font-mono text-xs font-bold text-[#171923] shadow-[2px_2px_0px_0px_#171923]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            {project.repoUrl ? (
              <Magnetic strength={0.18}>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="OPEN REPO"
                  className="brutal-btn group/repo inline-flex items-center gap-2 rounded-xl bg-[#171923] text-white px-5 py-2.5 text-sm font-bold hover:bg-[#2455F5] transition-colors"
                >
                  <Github className="h-4 w-4 transition-transform duration-300 group-hover/repo:-rotate-12 group-hover/repo:scale-110" />
                  View Repository
                  <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5" />
                </a>
              </Magnetic>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-xl border-2 border-[#171923] bg-white px-4 py-2.5 text-xs sm:text-sm font-mono font-bold text-[#171923]/80">
                <Lock className="h-4 w-4 text-[#FF7138]" />
                {project.repoNote || 'Private Repository'}
              </span>
            )}

            {project.liveUrl && (
              <Magnetic strength={0.18}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="VISIT SITE"
                  className="brutal-btn group/live inline-flex items-center gap-2 rounded-xl bg-[#FFD84D] text-[#171923] px-5 py-2.5 text-sm font-bold hover:bg-[#FFE47A] transition-colors"
                >
                  <Globe className="h-4 w-4 text-[#2455F5]" />
                  Visit Website
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
                </a>
              </Magnetic>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.project-parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: 0 },
          {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('article'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-20 py-24 sm:py-32 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="03 / Featured Projects"
          title="Selected builds &"
          highlight="real products."
          subtitle="Five real-world projects spanning hackathons, anomaly detection, travel, e-commerce concepts, and personal finance."
          eyebrowColor="#A78BFA"
        />

        <div className="space-y-9">
          {PROJECTS.map((project, index) => (
            <InteractiveProjectCard
              key={project.id}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
