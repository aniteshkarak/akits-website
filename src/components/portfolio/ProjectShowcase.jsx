import { useRef, useState, useEffect } from 'react';
import {
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { projects } from '../../data/projects';
import ProjectShowcaseCard from './ProjectShowcaseCard';
import ProjectShowcaseProgress from './ProjectShowcaseProgress';

/**
 * Homepage-only sticky scroll-driven showcase for all 11 AKITS projects.
 * Reveals projects sequentially with alternating left/right entrances purely via natural page scroll.
 * Zero manual navigation buttons or carousel controls.
 */
export default function ProjectShowcase() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [horizontalOffset, setHorizontalOffset] = useState(() => {
    if (typeof window === 'undefined') return 80;
    if (window.innerWidth < 400) return 28;
    if (window.innerWidth < 768) return 44;
    return 84;
  });

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 400) {
        setHorizontalOffset(28);
      } else if (window.innerWidth < 768) {
        setHorizontalOffset(44);
      } else {
        setHorizontalOffset(84);
      }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.25', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIdx = Math.min(
      projects.length - 1,
      Math.max(0, Math.floor(latest * projects.length))
    );
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const activeProject = projects[activeIndex] || projects[0];

  return (
    <section
      ref={containerRef}
      aria-label="AKITS Project Showcase"
      style={{ height: `${projects.length * 56}vh` }}
      className="relative bg-[#F8FAFC] border-y border-[#EAECF0] overflow-x-clip"
    >
      {/* Sticky Inner Viewport */}
      <div className="sticky top-[68px] h-[calc(100dvh-68px)] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-14 md:py-9 flex flex-col justify-between gap-2.5 sm:gap-4">
        {/* Section Heading */}
        <div className="max-w-2xl shrink-0">
          <p className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full mb-1.5 sm:mb-2.5">
            SELECTED WORK — AKITS
          </p>
          <h2 className="text-xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#101828] leading-tight">
            Software products, platforms, and client solutions.
          </h2>
          <p className="mt-1 sm:mt-2 text-xs sm:text-base text-[#667085] leading-relaxed">
            From AI-powered applications to business platforms and digital experiences, explore the
            projects and solutions developed under AKITS.
          </p>
        </div>

        {/* Scroll-Driven Card Stage (Grid overlay keeps active card centered cleanly) */}
        <div className="flex-1 grid items-center min-h-0 my-1">
          {projects.map((project, index) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              scrollYProgress={scrollYProgress}
              activeIndex={activeIndex}
              horizontalOffset={horizontalOffset}
              reducedMotion={Boolean(prefersReducedMotion)}
            />
          ))}
        </div>

        {/* Non-interactive Progress Bar & Counter */}
        <div className="shrink-0">
          <ProjectShowcaseProgress
            activeIndex={activeIndex}
            total={projects.length}
            scrollYProgress={scrollYProgress}
            activeTitle={activeProject?.title || ''}
          />
        </div>
      </div>
    </section>
  );
}
