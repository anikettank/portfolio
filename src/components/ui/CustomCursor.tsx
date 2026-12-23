import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const CustomCursor: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;

    const isTouchDevice =
      window.matchMedia('(pointer: coarse)').matches ||
      ('ontouchstart' in window && navigator.maxTouchPoints > 0 && window.innerWidth < 1024);

    if (isTouchDevice) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = 0;

    type CursorMode = 'default' | 'interactive' | 'project' | 'labeled';
    let currentMode: CursorMode = 'default';
    let currentLabel = '';

    const applyMode = (mode: CursorMode, nextLabel = '') => {
      if (mode === currentMode && nextLabel === currentLabel) return;
      currentMode = mode;
      currentLabel = nextLabel;

      if (mode === 'project' || (mode === 'labeled' && nextLabel)) {
        const text = nextLabel || 'VIEW PROJECT';
        label.textContent = text;
        ring.style.width = text.length > 6 ? '82px' : '58px';
        ring.style.height = text.length > 6 ? '34px' : '58px';
        ring.style.borderRadius = text.length > 6 ? '9999px' : '9999px';
        ring.style.borderColor = '#171923';
        ring.style.backgroundColor = '#FFD84D';
        label.style.opacity = '1';
      } else if (mode === 'interactive') {
        ring.style.width = '42px';
        ring.style.height = '42px';
        ring.style.borderRadius = '9999px';
        ring.style.borderColor = '#FFD84D';
        ring.style.backgroundColor = 'rgba(36, 85, 245, 0.16)';
        label.style.opacity = '0';
      } else {
        ring.style.width = '30px';
        ring.style.height = '30px';
        ring.style.borderRadius = '9999px';
        ring.style.borderColor = '#2455F5';
        ring.style.backgroundColor = 'rgba(255, 216, 77, 0.08)';
        label.style.opacity = '0';
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const labeledEl = target.closest('[data-cursor-label]') as HTMLElement | null;
        const interactiveEl = target.closest('a, button, [role="tab"], [data-cursor="button"]');
        const projectEl = target.closest('[data-cursor="project"]');

        if (labeledEl?.dataset.cursorLabel) {
          applyMode('labeled', labeledEl.dataset.cursorLabel);
        } else if (interactiveEl) {
          applyMode('interactive');
        } else if (projectEl) {
          applyMode('project', 'VIEW');
        } else {
          applyMode('default');
        }
      }

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    const onMouseLeave = () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="hidden lg:block pointer-events-none fixed inset-0 z-[9999]">
      {/* Trailing Electric Blue + Sunshine Yellow ring / contextual pill */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border-2 border-[#2455F5] shadow-[0_0_16px_rgba(36,85,245,0.28)] transition-[width,height,border-color,background-color,opacity] duration-200 ease-out"
        style={{
          width: '30px',
          height: '30px',
          opacity: 0,
          backgroundColor: 'rgba(255, 216, 77, 0.08)',
        }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#171923] whitespace-nowrap px-1 transition-opacity duration-150"
          style={{ opacity: 0 }}
        >
          VIEW
        </span>
      </div>

      {/* Central Glossy Electric Blue Dot with Yellow Core */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-3 w-3 rounded-full bg-[#2455F5] border border-[#FFD84D] shadow-[0_0_10px_rgba(36,85,245,0.6)] transition-opacity duration-150"
        style={{ opacity: 0 }}
      />
    </div>
  );
};
