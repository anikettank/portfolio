import { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion, useIsMobile } from './hooks/useReducedMotion';
import { useLenisGsap } from './hooks/useLenisGsap';
import { Navbar } from './components/ui/Navbar';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgressRail } from './components/ui/ScrollProgressRail';
import { SectionDivider } from './components/ui/SectionDivider';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { TechStackSection } from './components/sections/TechStackSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { GitHubSection } from './components/sections/GitHubSection';
import { ConnectSection } from './components/sections/ConnectSection';
import { Footer } from './components/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

const ScrollStage3D = lazy(() => import('./components/three/ScrollStage3D'));

export function App() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const mainWrapperRef = useRef<HTMLDivElement>(null);

  useLenisGsap(reducedMotion);

  // Track mouse for subtle 3D parallax
  useEffect(() => {
    if (reducedMotion || isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [reducedMotion, isMobile]);

  // Master ScrollTrigger for 3D stage progress & smooth background color transitions
  useEffect(() => {
    if (!mainWrapperRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: mainWrapperRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (!reducedMotion) {
        const transitions: { trigger: string; color: string }[] = [
          { trigger: '#about', color: '#FFF8EC' },
          { trigger: '#tech-stack', color: '#EEF3FF' },
          { trigger: '#projects', color: '#F4F5F7' },
          { trigger: '#github', color: '#F4F0FF' },
          { trigger: '#connect', color: '#FFFDF2' },
        ];

        transitions.forEach(({ trigger, color }) => {
          gsap.to(mainWrapperRef.current, {
            backgroundColor: color,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top 65%',
              end: 'top 20%',
              scrub: true,
            },
          });
        });
      }
    }, mainWrapperRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={mainWrapperRef}
      className="relative min-h-screen bg-[#F4F5F7] iso-grid-bg text-[#171923] transition-colors"
    >
      {/* Lazy-loaded Global 3D Scroll Playground */}
      <Suspense fallback={null}>
        <ScrollStage3D
          scrollProgressRef={scrollProgressRef}
          mouseRef={mouseRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      </Suspense>

      <CustomCursor />
      <Navbar />
      <ScrollProgressRail />

      <main className="relative z-20">
        <HeroSection
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          scrollProgressRef={scrollProgressRef}
        />
        <SectionDivider chapter="01" label="ABOUT" accent="#FF7138" />
        <AboutSection reducedMotion={reducedMotion} />
        <SectionDivider chapter="02" label="TECH UNIVERSE" accent="#55DDF5" />
        <TechStackSection reducedMotion={reducedMotion} />
        <SectionDivider chapter="03" label="FEATURED WORK" accent="#A78BFA" />
        <ProjectsSection reducedMotion={reducedMotion} />
        <SectionDivider chapter="04" label="GITHUB & STACK" accent="#FFD84D" />
        <GitHubSection />
        <SectionDivider chapter="05" label="CONNECT" accent="#2455F5" />
        <ConnectSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
