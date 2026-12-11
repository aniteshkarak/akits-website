import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { processSteps } from '../../data/process';

function WorkflowStepCard({ item, index, total, scrollYProgress, reducedMotion }) {
  const windowStart = 0.04;
  const windowEnd = 0.90;
  const span = (windowEnd - windowStart) / total;
  const start = windowStart + index * span;
  const end = start + span * 0.88;
  const fadeStart = Math.max(0, start - 0.01);
  const fadeMid = start + span * 0.28;

  const opacity = useTransform(
    scrollYProgress,
    [fadeStart, fadeMid, end],
    [0, 1, 1]
  );
  const y = useTransform(scrollYProgress, [fadeStart, end], [140, 0]);

  if (reducedMotion) {
    return (
      <div className="bg-white border border-[#EAECF0] rounded-2xl p-4 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-xs font-bold mb-3">
            0{item.step}
          </span>
          <h3 className="text-sm font-bold text-[#101828]">{item.title}</h3>
          <p className="mt-1.5 text-xs text-[#667085] leading-relaxed">
            {item.shortDesc}
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      style={{ opacity, y }}
      className="bg-white border border-[#EAECF0] rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 lg:p-4 flex flex-col justify-between shadow-2xs"
    >
      <div className="flex sm:block items-start gap-2.5">
        <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-[11px] sm:text-xs font-bold sm:mb-2.5 lg:mb-3 shrink-0 mt-0.5 sm:mt-0">
          0{item.step}
        </span>
        <div className="min-w-0">
          <h3 className="text-xs sm:text-sm font-bold text-[#101828] leading-snug">
            {item.title}
          </h3>
          <p className="mt-0.5 sm:mt-1.5 text-[11px] sm:text-xs text-[#667085] leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
            {item.shortDesc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Scroll-controlled 7-stage delivery workflow section for the homepage.
 * Sticky viewport locks while steps 01 through 07 rise sequentially from the bottom
 * and settle into their final stacked/grid positions, then releases naturally.
 */
export default function WorkflowSection() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.08', 'end end'],
  });

  if (prefersReducedMotion) {
    return (
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-[#EAECF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader
              eyebrow="Our Process"
              title="A clear 7-stage delivery workflow."
              description="Structured execution from initial consultation through launch and ongoing support."
            />
            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
            >
              Explore Detailed Process
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
            {processSteps.map((item, idx) => (
              <WorkflowStepCard
                key={item.step}
                item={item}
                index={idx}
                total={processSteps.length}
                scrollYProgress={scrollYProgress}
                reducedMotion
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="7-stage delivery workflow"
      className="relative h-[380vh] sm:h-[360vh] lg:h-[340vh] bg-[#F8FAFC] border-y border-[#EAECF0] overflow-x-clip"
    >
      <div className="sticky top-[68px] h-[calc(100dvh-68px)] overflow-hidden">
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3.5 pb-14 md:py-12 flex flex-col justify-start sm:justify-center">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5 sm:gap-6 mb-3 sm:mb-8 lg:mb-10 shrink-0">
            <SectionHeader
              eyebrow="Our Process"
              title="A clear 7-stage delivery workflow."
              description="Structured execution from initial consultation through launch and ongoing support."
            />
            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
            >
              Explore Detailed Process
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-1.5 sm:gap-3.5 lg:gap-4">
            {processSteps.map((item, idx) => (
              <WorkflowStepCard
                key={item.step}
                item={item}
                index={idx}
                total={processSteps.length}
                scrollYProgress={scrollYProgress}
                reducedMotion={false}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
