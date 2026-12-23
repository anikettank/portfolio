import React, { Suspense, lazy, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { TECH_CATEGORIES, TechCategory } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const IsometricWorld3D = lazy(() => import('../three/IsometricWorld3D'));

interface TechStackSectionProps {
  reducedMotion: boolean;
}

const InteractiveTechCard: React.FC<{
  cat: TechCategory;
  index: number;
  reducedMotion: boolean;
  onFocusCategory: (id: string) => void;
}> = ({ cat, index, reducedMotion, onFocusCategory }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 7, y: nx * 7 });
    setGlare({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      initial={reducedMotion ? false : { y: 20 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      style={{ perspective: '900px', opacity: 1 }}
    >
      <div
        ref={cardRef}
        onMouseEnter={() => {
          setHovered(true);
          onFocusCategory(cat.id);
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          setHovered(false);
          setTilt({ x: 0, y: 0 });
        }}
        className="relative h-full rounded-3xl border-[2.5px] border-[#171923] p-6 flex flex-col justify-between transition-all duration-250 ease-out overflow-hidden"
        style={{
          backgroundColor: cat.bgTint,
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? -5 : 0}px)`,
          boxShadow: hovered
            ? `9px 9px 0px 0px #171923, 0 0 24px ${cat.accent}35`
            : '6px 6px 0px 0px #171923',
        }}
      >
        {/* Subtle glossy reflection on hover */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: hovered ? 0.55 : 0,
              background: `radial-gradient(280px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.7), transparent 65%)`,
            }}
          />
        )}

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-2xl font-extrabold text-[#171923]">
              {cat.title}
            </h3>
            <span
              className={`h-4 w-4 rounded-full border-2 border-[#171923] transition-transform duration-300 ${
                hovered ? 'scale-125' : ''
              }`}
              style={{ backgroundColor: cat.accent }}
            />
          </div>
          <p className="text-sm text-[#171923]/75 font-medium mb-5">{cat.description}</p>

          <div className="flex flex-wrap gap-2">
            {cat.items.map((item) => (
              <div
                key={item.name}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#171923] bg-white px-3 py-1.5 shadow-[2px_2px_0px_0px_#171923] transition-transform duration-200 hover:-translate-y-0.5"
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
    </motion.div>
  );
};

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="02 / Tech Universe"
              title="Tools &amp; stack I"
              highlight="build with."
              subtitle="An interactive 3D technology world—hover any category or orbit the stacked 3D tower to explore my core languages, frameworks, and tools."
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

        {/* 3D Interactive Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((cat, idx) => (
            <InteractiveTechCard
              key={cat.id}
              cat={cat}
              index={idx}
              reducedMotion={reducedMotion}
              onFocusCategory={setHoveredCatId}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
