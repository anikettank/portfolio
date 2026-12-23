import React, { Suspense, lazy, useState } from 'react';
import { TECH_CATEGORIES } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const IsometricWorld3D = lazy(() => import('../three/IsometricWorld3D'));

interface TechStackSectionProps {
  reducedMotion: boolean;
}

export const TechStackSection: React.FC<TechStackSectionProps> = ({ reducedMotion }) => {
  const [activeId, setActiveId] = useState<string>('all');
  const [hoveredCatId, setHoveredCatId] = useState<string>('languages');

  const activeCategory =
    TECH_CATEGORIES.find((c) => c.id === (activeId === 'all' ? hoveredCatId : activeId)) ||
    TECH_CATEGORIES[0];

  const visibleCategories =
    activeId === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((c) => c.id === activeId);

  return (
    <section
      id="tech-stack"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="02 / Tech Universe"
          title="Tools &amp; stack I"
          highlight="build with."
          subtitle="An interactive spatial index—hover any layer or orbit the 3D stacked tower to explore my languages, frameworks, databases, and tools."
          eyebrowColor="#55DDF5"
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-12" role="tablist" aria-label="Tech stack categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeId === 'all'}
            onClick={() => setActiveId('all')}
            className={`brutal-btn rounded-full px-4 py-2 text-xs sm:text-sm font-bold ${
              activeId === 'all' ? 'bg-[#171923] text-white' : 'bg-white text-[#171923]'
            }`}
          >
            All Layers
          </button>
          {TECH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeId === cat.id}
              onClick={() => setActiveId(cat.id)}
              className={`brutal-btn rounded-full px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-2 ${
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

        {/* Asymmetric Spatial Split: Open 3D Tower (Left) + Architectural Tech Rows (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Open 3D Tower */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -z-10 h-72 w-72 rounded-full opacity-25 transition-colors duration-500"
              style={{
                background: `radial-gradient(circle, ${activeCategory.accent} 0%, transparent 70%)`,
              }}
            />
            <Suspense
              fallback={
                <div className="w-full h-[340px] sm:h-[420px] flex items-center justify-center font-mono text-xs font-bold">
                  Loading 3D Stack...
                </div>
              }
            >
              <IsometricWorld3D
                activeColor={activeCategory.accent}
                reducedMotion={reducedMotion}
              />
            </Suspense>
            <div className="mt-2 flex items-center gap-2 font-mono text-xs font-bold text-[#171923]/70">
              <span
                className="h-2.5 w-2.5 rounded-full border border-[#171923]"
                style={{ backgroundColor: activeCategory.accent }}
              />
              ACTIVE LAYER: {activeCategory.title.toUpperCase()}
            </div>
          </div>

          {/* Architectural Spatial Rows (replaces repetitive card grid) */}
          <div className="lg:col-span-7 border-t-[2.5px] border-[#171923]">
            {visibleCategories.map((cat, idx) => {
              const isFocused = hoveredCatId === cat.id;
              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => setHoveredCatId(cat.id)}
                  className="group border-b-[2.5px] border-[#171923] py-7 transition-colors duration-300"
                  style={{
                    backgroundColor: isFocused ? `${cat.accent}12` : 'transparent',
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4 px-2">
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs font-extrabold text-[#171923]/45">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171923] group-hover:translate-x-1 transition-transform">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-[#171923]/70 max-w-xs">
                      {cat.description}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5 px-2">
                    {cat.items.map((item) => (
                      <div
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-full border-2 border-[#171923] bg-white px-3.5 py-1.5 shadow-[2px_2px_0px_0px_#171923] transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#171923]"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: cat.accent }}
                        />
                        <span className="text-xs sm:text-sm font-bold text-[#171923]">
                          {item.name}
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5 text-[9px] font-mono font-bold uppercase"
                          style={{
                            backgroundColor:
                              item.focus === 'Core' ? '#FFD84D' : '#EEF3FF',
                            color: '#171923',
                          }}
                        >
                          {item.focus}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
