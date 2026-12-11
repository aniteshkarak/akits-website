import { Link } from 'react-router-dom';
import { motion, useTransform } from 'framer-motion';
import {
  ArrowRight,
  GitBranch,
  BrainCircuit,
  Utensils,
  Users,
  Bus,
  Building2,
  Layers,
  Briefcase,
  Home,
  Wrench,
  Car,
  GraduationCap,
} from 'lucide-react';

const projectIcons = {
  medreportai: BrainCircuit,
  'kharagpur-eats': Utensils,
  college: Users,
  'route-king': Bus,
  'bharat-pg': Home,
  'deb-jewellery': Layers,
  'gs-consultant': Briefcase,
  'gupta-real-estate': Building2,
  'gupta-engineering-works': Wrench,
  'maa-malti-tours': Car,
  techsha: GraduationCap,
};

/**
 * Compact, editorial project showcase card driven directly by section scrollYProgress.
 * Alternates entry direction (even: from LEFT, odd: from RIGHT) and desktop alignment.
 */
export default function ProjectShowcaseCard({
  project,
  index,
  total,
  scrollYProgress,
  activeIndex,
  horizontalOffset,
  reducedMotion,
}) {
  const seg = 1 / total;
  const start = index * seg;
  const end = (index + 1) * seg;
  const enterSpan = seg * 0.28;
  const exitSpan = seg * 0.24;

  // Even index (0, 2, 4...) enters from LEFT (-offset); odd index (1, 3, 5...) from RIGHT (+offset)
  const isEven = index % 2 === 0;
  const dir = isEven ? -1 : 1;
  const offset = reducedMotion ? 0 : horizontalOffset;

  let inputRange;
  let opacityRange;
  let xRange;

  if (index === 0) {
    inputRange = [0, seg * 0.16, end - exitSpan, end + exitSpan * 0.5];
    opacityRange = [0.2, 1, 1, 0];
    xRange = [dir * offset, 0, 0, dir * -offset * 0.45];
  } else if (index === total - 1) {
    inputRange = [start - enterSpan * 0.4, start + enterSpan * 0.7, 1];
    opacityRange = [0, 1, 1];
    xRange = [dir * offset, 0, 0];
  } else {
    inputRange = [
      start - enterSpan * 0.4,
      start + enterSpan * 0.7,
      end - exitSpan,
      end + exitSpan * 0.4,
    ];
    opacityRange = [0, 1, 1, 0];
    xRange = [dir * offset, 0, 0, dir * -offset * 0.45];
  }

  const opacity = useTransform(scrollYProgress, inputRange, opacityRange);
  const x = useTransform(scrollYProgress, inputRange, xRange);

  const isActive = activeIndex === index;
  const Icon = projectIcons[project.id] || Layers;
  const categoryLabel = project.showcaseCategory || project.primaryCategory;
  const description = project.showcaseDescription || project.shortDescription;
  const hasVerifiedGithub = Boolean(project.isGithubPublic && project.githubUrl);

  return (
    <motion.div
      style={{ opacity, x }}
      aria-hidden={!isActive}
      className={`col-start-1 row-start-1 w-full flex items-center ${
        isActive ? 'z-20 pointer-events-auto' : 'z-10 pointer-events-none'
      }`}
    >
      <article
        className={`relative w-full lg:w-[74%] bg-white border border-[#EAECF0] rounded-2xl shadow-sm hover:shadow-md hover:border-[#2563EB]/40 transition-shadow duration-200 p-4 sm:p-8 lg:p-9 overflow-hidden ${
          isEven ? 'lg:mr-auto lg:ml-0' : 'lg:ml-auto lg:mr-0'
        }`}
      >
        {/* Subtle Decorative Watermark Number */}
        <span
          className="pointer-events-none select-none absolute -top-3 right-5 font-display text-5xl sm:text-7xl font-extrabold text-[#F2F4F7]"
          aria-hidden="true"
        >
          {project.number}
        </span>

        <div className="relative z-10 space-y-2.5 sm:space-y-4">
          {/* Top Row: Number, Category & Visual Identity Icon */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center justify-center text-xs font-bold text-[#101828] bg-[#F8FAFC] border border-[#EAECF0] px-2.5 py-0.5 sm:py-1 rounded-md tabular-nums">
                {project.number}
              </span>
              <span className="inline-flex items-center text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full">
                {categoryLabel}
              </span>
            </div>

            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0 border border-[#DBEAFE]">
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </div>
          </div>

          {/* Project Title (Navigates to detail page) */}
          <h3 className="text-lg sm:text-2xl lg:text-[1.75rem] font-extrabold text-[#101828] leading-snug">
            <Link
              to={`/portfolio/${project.slug}`}
              tabIndex={isActive ? 0 : -1}
              className="hover:text-[#2563EB] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] rounded"
            >
              {project.title}
            </Link>
          </h3>

          {/* 3-4 Line Concise Description */}
          <p className="text-[13px] sm:text-base text-[#667085] leading-relaxed line-clamp-4 max-w-2xl">
            {description}
          </p>

          {/* Footer Action Row */}
          <div className="pt-2.5 sm:pt-3 border-t border-[#F2F4F7] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <Link
              to={`/portfolio/${project.slug}`}
              tabIndex={isActive ? 0 : -1}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
            >
              <span>Explore Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            {hasVerifiedGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                tabIndex={isActive ? 0 : -1}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#344054] hover:text-[#101828] transition-colors"
              >
                <GitBranch className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </motion.div>
  );
}
