import { useEffect, useMemo, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';
import TechLogo from './TechLogo';
import { company } from '../../data/company';

const categoryTints = {
  frontend: { fill: '#DBEAFE', stroke: '#3B82F6', tail: '#60A5FA', dot: '#2563EB' },
  backend: { fill: '#E0F2FE', stroke: '#0284C7', tail: '#38BDF8', dot: '#0284C7' },
  database: { fill: '#CCFBF1', stroke: '#0D9488', tail: '#2DD4BF', dot: '#0D9488' },
  'ai-ml': { fill: '#E0E7FF', stroke: '#4F46E5', tail: '#818CF8', dot: '#4F46E5' },
  devtools: { fill: '#E2E8F0', stroke: '#475569', tail: '#94A3B8', dot: '#475569' },
  cloud: { fill: '#EFF6FF', stroke: '#1D4ED8', tail: '#60A5FA', dot: '#1D4ED8' },
};

// Decorative static water bubbles (no idle CSS animation so tank is completely still when not scrolling)
const staticBubbles = [
  { left: '8%', top: '76%', size: 8 },
  { left: '16%', top: '34%', size: 6 },
  { left: '27%', top: '62%', size: 10 },
  { left: '41%', top: '22%', size: 7 },
  { left: '54%', top: '78%', size: 9 },
  { left: '66%', top: '38%', size: 6 },
  { left: '79%', top: '66%', size: 11 },
  { left: '91%', top: '28%', size: 7 },
];

/**
 * Computes initial jittered grid coordinates so all fish start cleanly separated
 * inside the aquarium before the user begins scrolling.
 */
function createInitialFishStates(items, tankW, tankH, fishW, fishH) {
  const padX = 12;
  const padY = 16;
  const usableW = Math.max(160, tankW - fishW - padX * 2);
  const usableH = Math.max(160, tankH - fishH - padY * 2);

  const cols = tankW < 520 ? 3 : tankW < 900 ? 5 : 7;
  const rows = Math.ceil(items.length / cols);

  return items.map((_, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cellW = usableW / Math.max(1, cols - 1);
    const cellH = usableH / Math.max(1, rows - 1);

    // Deterministic slight organic offset so layout looks aquatic, not rigid
    const jitterX = ((idx * 37) % 19) - 9;
    const jitterY = ((idx * 53) % 17) - 8;

    const x = Math.min(
      tankW - fishW - padX,
      Math.max(padX, padX + col * cellW + jitterX)
    );
    const y = Math.min(
      tankH - fishH - padY,
      Math.max(padY, padY + row * cellH + jitterY)
    );

    // Independent directions & speeds per fish
    const angle = ((idx * 137.5) % 360) * (Math.PI / 180);
    const speed = 0.75 + (idx % 5) * 0.22;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed * 0.55;

    return {
      x,
      y,
      vx: Math.abs(vx) < 0.25 ? (idx % 2 === 0 ? 0.55 : -0.55) : vx,
      vy,
      speed,
      phase: idx * 0.85,
      turnDistance: 90 + (idx % 6) * 35,
      traveled: 0,
      facing: vx >= 0 ? 1 : -1,
    };
  });
}

/**
 * Interactive Aquarium Technology Stack section.
 * All 37 technologies swim as independent fish inside ONE glass aquarium
 * ONLY while the user actively scrolls, freezing immediately when scroll stops.
 */
export default function TechStackSection() {
  const prefersReducedMotion = useReducedMotion();
  const tankRef = useRef(null);
  const fishElRefs = useRef([]);
  const svgElRefs = useRef([]);
  const statesRef = useRef([]);
  const metricsRef = useRef({ w: 1000, h: 520, fishW: 126, fishH: 42 });

  const allTechFish = useMemo(() => {
    const list = [];
    for (const group of company.techEcosystem) {
      for (const item of group.items) {
        list.push({
          ...item,
          categoryId: group.id,
          categoryTitle: group.title,
          tint: categoryTints[group.id] || categoryTints.frontend,
        });
      }
    }
    return list;
  }, []);

  useEffect(() => {
    const tankEl = tankRef.current;
    if (!tankEl) return undefined;

    const applyFishTransforms = () => {
      const states = statesRef.current;
      for (let i = 0; i < states.length; i += 1) {
        const fishEl = fishElRefs.current[i];
        const svgEl = svgElRefs.current[i];
        const f = states[i];
        if (fishEl && f) {
          fishEl.style.transform = `translate3d(${f.x.toFixed(1)}px, ${f.y.toFixed(1)}px, 0)`;
        }
        if (svgEl && f) {
          const tilt = Math.max(-10, Math.min(10, f.vy * 8));
          svgEl.style.transform = `scaleX(${f.facing}) rotate(${tilt.toFixed(1)}deg)`;
        }
      }
    };

    const measureAndInit = (preservePositions = false) => {
      const rect = tankEl.getBoundingClientRect();
      const w = Math.max(280, rect.width);
      const h = Math.max(380, rect.height);
      const isNarrow = w < 640;
      const fishW = isNarrow ? 98 : 126;
      const fishH = isNarrow ? 34 : 42;
      metricsRef.current = { w, h, fishW, fishH };

      if (!preservePositions || statesRef.current.length !== allTechFish.length) {
        statesRef.current = createInitialFishStates(allTechFish, w, h, fishW, fishH);
      } else {
        // Re-clamp existing frozen coordinates smoothly on resize
        const padX = 10;
        const padY = 14;
        for (const f of statesRef.current) {
          f.x = Math.min(w - fishW - padX, Math.max(padX, f.x));
          f.y = Math.min(h - fishH - padY, Math.max(padY, f.y));
        }
      }
      applyFishTransforms();
    };

    measureAndInit(false);

    const resizeObserver = new ResizeObserver(() => {
      measureAndInit(true);
    });
    resizeObserver.observe(tankEl);

    if (prefersReducedMotion) {
      return () => {
        resizeObserver.disconnect();
      };
    }

    let rafId = null;
    let lastScrollY = window.scrollY;
    let lastScrollAt = 0;
    let scrollEnergy = 0;
    let prevScrollDir = 1;

    const step = (now) => {
      // Stop immediately once scrolling stops (no continuous background swimming)
      if (now - lastScrollAt > 50 || scrollEnergy <= 0.05) {
        scrollEnergy = 0;
        rafId = null;
        return;
      }

      const { w, h, fishW, fishH } = metricsRef.current;
      const padX = 10;
      const padY = 14;
      const maxX = Math.max(padX + 10, w - fishW - padX);
      const maxY = Math.max(padY + 10, h - fishH - padY);
      const states = statesRef.current;

      // Consume scroll-driven travel budget for this frame
      const stepScale = Math.min(5.2, Math.max(0.6, scrollEnergy * 0.38));
      scrollEnergy *= 0.62;

      // 1. Move each fish independently along its heading + gentle aquatic wave
      for (let i = 0; i < states.length; i += 1) {
        const f = states[i];
        f.phase += 0.09 * stepScale;
        f.traveled += stepScale * f.speed;

        // Occasional organic heading adjustments while swimming
        if (f.traveled >= f.turnDistance) {
          f.traveled = 0;
          const turnAngle = (((i * 29 + Math.round(f.phase * 10)) % 7) - 3) * 0.14;
          const cos = Math.cos(turnAngle);
          const sin = Math.sin(turnAngle);
          const nvx = f.vx * cos - f.vy * sin;
          const nvy = f.vx * sin + f.vy * cos;
          f.vx = Math.abs(nvx) < 0.25 ? (nvx >= 0 ? 0.45 : -0.45) : nvx;
          f.vy = Math.max(-0.9, Math.min(0.9, nvy));
        }

        const waveY = Math.sin(f.phase) * 0.25;
        f.x += f.vx * stepScale * 1.35;
        f.y += (f.vy + waveY) * stepScale * 1.15;

        // Keep strictly inside the aquarium walls
        if (f.x <= padX) {
          f.x = padX;
          f.vx = Math.abs(f.vx);
        } else if (f.x >= maxX) {
          f.x = maxX;
          f.vx = -Math.abs(f.vx);
        }

        if (f.y <= padY) {
          f.y = padY;
          f.vy = Math.abs(f.vy);
        } else if (f.y >= maxY) {
          f.y = maxY;
          f.vy = -Math.abs(f.vy);
        }

        f.facing = f.vx >= 0 ? 1 : -1;
      }

      // 2. Soft pairwise separation to avoid excessive overlapping
      const minSepX = fishW * 0.88;
      const minSepY = fishH * 1.15;
      for (let i = 0; i < states.length; i += 1) {
        for (let j = i + 1; j < states.length; j += 1) {
          const a = states[i];
          const b = states[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          if (Math.abs(dx) < minSepX && Math.abs(dy) < minSepY) {
            const pushX = (dx >= 0 ? 1 : -1) * (minSepX - Math.abs(dx)) * 0.08;
            const pushY = (dy >= 0 ? 1 : -1) * (minSepY - Math.abs(dy)) * 0.08;
            a.x = Math.min(maxX, Math.max(padX, a.x - pushX));
            a.y = Math.min(maxY, Math.max(padY, a.y - pushY));
            b.x = Math.min(maxX, Math.max(padX, b.x + pushX));
            b.y = Math.min(maxY, Math.max(padY, b.y + pushY));
          }
        }
      }

      applyFishTransforms();
      rafId = window.requestAnimationFrame(step);
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;

      if (Math.abs(deltaY) < 0.5) return;

      const currentDir = deltaY > 0 ? 1 : -1;
      // When scroll direction changes (down <-> up), redirect fish naturally
      if (currentDir !== prevScrollDir) {
        prevScrollDir = currentDir;
        for (let i = 0; i < statesRef.current.length; i += 1) {
          const f = statesRef.current[i];
          if (i % 2 === 0) {
            f.vx = -f.vx;
          } else {
            f.vy = -f.vy;
          }
          f.facing = f.vx >= 0 ? 1 : -1;
        }
      }

      lastScrollAt = performance.now();
      scrollEnergy = Math.min(26, scrollEnergy + Math.min(12, Math.abs(deltaY) * 0.28));

      if (rafId === null) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [allTechFish, prefersReducedMotion]);

  return (
    <section
      aria-label="Technology Stack Aquarium"
      className="py-16 sm:py-20 bg-white overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technology Ecosystem"
          title="Modern tools for reliable web and software delivery."
          description="Scroll to watch our 37 technologies swim across the ecosystem tank—every fish moves only while you scroll and pauses the moment you stop."
          align="center"
          className="mb-8"
        />

        {/* Subtle Non-Interactive Category Key */}
        <div
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mb-6 text-xs text-[#344054]"
          aria-label="Technology categories"
        >
          {company.techEcosystem.map((group) => (
            <span key={group.id} className="inline-flex items-center gap-1.5 font-medium">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: categoryTints[group.id]?.dot || '#2563EB' }}
                aria-hidden="true"
              />
              {group.title}
            </span>
          ))}
        </div>

        {/* ONE Large Horizontal Transparent Glass Aquarium */}
        <div
          ref={tankRef}
          className="relative w-full h-[520px] sm:h-[520px] lg:h-[560px] rounded-3xl border border-[#93C5FD]/60 bg-gradient-to-b from-[#EFF6FF]/90 via-[#DBEAFE]/75 to-[#BFDBFE]/80 shadow-[inset_0_2px_18px_rgba(255,255,255,0.9),inset_0_-18px_36px_rgba(37,99,235,0.10),0_14px_36px_rgba(16,24,40,0.06)] backdrop-blur-sm overflow-hidden select-none"
        >
          {/* Top Water Surface Meniscus & Underwater Light Rays */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/70 to-transparent border-b border-white/40"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-10 left-1/4 w-72 h-[420px] -rotate-12 bg-gradient-to-b from-white/35 via-white/10 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-10 right-1/4 w-56 h-[400px] rotate-12 bg-gradient-to-b from-white/30 via-white/5 to-transparent"
            aria-hidden="true"
          />

          {/* Subtle Glass Reflection Highlight */}
          <div
            className="pointer-events-none absolute inset-x-6 top-2 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
            aria-hidden="true"
          />

          {/* Subtle Aquatic Seabed Layer */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#93C5FD]/40 via-[#BFDBFE]/25 to-transparent border-t border-white/25"
            aria-hidden="true"
          />

          {/* Subtle Glass Water Bubbles */}
          {staticBubbles.map((b, idx) => (
            <span
              key={idx}
              style={{ left: b.left, top: b.top, width: b.size, height: b.size }}
              className="pointer-events-none absolute rounded-full border border-white/80 bg-white/35 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]"
              aria-hidden="true"
            />
          ))}

          {/* 37 Independent Swimming Technology Fish */}
          {allTechFish.map((tech, idx) => (
            <div
              key={tech.id}
              ref={(el) => {
                fishElRefs.current[idx] = el;
              }}
              tabIndex={0}
              aria-label={`${tech.name} — ${tech.categoryTitle}`}
              className="group absolute top-0 left-0 w-[98px] sm:w-[126px] h-[34px] sm:h-[42px] will-change-transform cursor-default hover:z-40 focus-visible:z-40 focus-visible:outline-none"
            >
              {/* Hover / Focus Tooltip */}
              <div className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#101828] text-white text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-md z-50">
                {tech.name}
                <span className="text-[#93C5FD] font-normal"> · {tech.label}</span>
              </div>

              {/* Fish Silhouette SVG (flips horizontally to face swimming direction, freezes instantly) */}
              <svg
                ref={(el) => {
                  svgElRefs.current[idx] = el;
                }}
                viewBox="0 0 130 44"
                className="absolute inset-0 w-full h-full drop-shadow-[0_2px_4px_rgba(16,24,40,0.08)]"
                fill="none"
                aria-hidden="true"
              >
                {/* Tail Fin */}
                <path
                  d="M20 22L4 10C6.5 17 6.5 27 4 34L20 22Z"
                  fill={tech.tint.tail}
                  fillOpacity="0.82"
                />
                {/* Top Dorsal Fin */}
                <path
                  d="M52 7C58 2 69 2 76 7H52Z"
                  fill={tech.tint.tail}
                  fillOpacity="0.72"
                />
                {/* Streamlined Fish Body */}
                <path
                  d="M18 22C18 11.5 38 6 72 6C102 6 123 14 126 22C123 30 102 38 72 38C38 38 18 32.5 18 22Z"
                  fill={tech.tint.fill}
                  fillOpacity="0.92"
                  stroke={tech.tint.stroke}
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
                {/* Subtle Eye */}
                <circle cx="114" cy="19.5" r="1.7" fill="#101828" fillOpacity="0.65" />
              </svg>

              {/* Upright Official Logo + Tech Name (never flipped) */}
              <div className="relative z-10 w-full h-full flex items-center justify-center gap-1.5 px-3">
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white border border-[#EAECF0] shadow-2xs flex items-center justify-center shrink-0">
                  <TechLogo id={tech.id} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </span>
                <span className="text-[10px] sm:text-[11px] font-bold text-[#101828] truncate max-w-[54px] sm:max-w-[66px]">
                  {tech.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
