import React, { Suspense, lazy, useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TECH_CATEGORIES } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const IsometricWorld3D = lazy(() => import('../three/IsometricWorld3D'));

interface TechStackSectionProps {
  reducedMotion: boolean;
}

export const TechStackSection: React.FC<TechStackSectionProps> = ({ reducedMotion }) => {
  const [activeId, setActiveId] = useState<string>('all');
  const sectionRef = useRef<HTMLElement>(null);

  const activeCategory =
    TECH_CATEGORIES.find((c) => c.id === activeId) || TECH_CATEGORIES[0];

  const visibleCategories =
    activeId === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((c) => c.id === activeId);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.tech-card', {
        y: 24,
        duration: 0.6,
        stagger: 0.06,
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
  }, [reducedMotion]);

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="02 / Tech Universe"
              title="Tools &amp; stack I"
              highlight="build with."
              subtitle="An interactive look at the languages, frameworks, databases, and tools in my workflow—labeled honestly by how I use them."
              eyebrowColor="#55DDF5"
            />
          </div>

          <div className="lg:col-span-5">
            <Suspense
              fallback={
                <div className="w-full h-[300px] sm:h-[360px] rounded-3xl border-[2.5px] border-[#171923] bg-white/80 flex items-center justify-center font-mono text-xs font-bold">
                  Loading 3D Isometric World...
                </div>
              }
            >
              <IsometricWorld3D
                activeColor={activeCategory.accent}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8" role="tablist" aria-label="Tech stack categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeId === 'all'}
            onClick={() => setActiveId('all')}
            className={`brutal-btn rounded-xl px-4 py-2 text-xs sm:text-sm font-bold ${
              activeId === 'all' ? 'bg-[#171923] text-white' : 'bg-white text-[#171923]'
            }`}
          >
            All Categories
          </button>
          {TECH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeId === cat.id}
              onClick={() => setActiveId(cat.id)}
              className={`brutal-btn rounded-xl px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-2 ${
                activeId === cat.id ? 'bg-[#FFD84D] text-[#171923]' : 'bg-white text-[#171923]'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-[#171923]"
                style={{ backgroundColor: cat.accent }}
              />
              {cat.title}
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="tech-card brutal-card rounded-3xl p-6 flex flex-col justify-between"
              style={{ backgroundColor: cat.bgTint }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-2xl font-extrabold text-[#171923]">
                    {cat.title}
                  </h3>
                  <span
                    className="h-4 w-4 rounded-full border-2 border-[#171923]"
                    style={{ backgroundColor: cat.accent }}
                  />
                </div>
                <p className="text-sm text-[#171923]/75 font-medium mb-5">{cat.description}</p>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-[#171923] bg-white px-3 py-1.5 shadow-[2px_2px_0px_0px_#171923]"
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#171923]">
                        {item.name}
                      </span>
                      <span
                        className="rounded-md px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase"
                        style={{
                          backgroundColor:
                            item.focus === 'Core' ? '#FFD84D' : '#E2E8F0',
                          color: '#171923',
                        }}
                      >
                        {item.focus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
