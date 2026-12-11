import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus, ArrowUpRight, Layers } from 'lucide-react';
import { mobileServiceTree } from '../../data/services';
import IconRenderer from '../common/IconRenderer';

/**
 * Dedicated interactive expandable tree for Mobile (< 768px / md:hidden).
 * Displays visual connecting lines, >=44px touch targets, nested subcategories
 * (including Meta Ads & Google Ads), keyboard accessibility, and View Details links.
 */
export default function ServiceTree() {
  // Default open the first two categories so users immediately understand the interactive hierarchy
  const [expandedNodes, setExpandedNodes] = useState(() => ({
    'tree-web-software': true,
    'tree-digital-marketing': true,
    'tree-meta-ads': true,
  }));

  const toggleNode = (id) => {
    setExpandedNodes((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const allOpen = {};
    mobileServiceTree.forEach((cat) => {
      allOpen[cat.id] = true;
      cat.children?.forEach((child) => {
        if (child.children) {
          allOpen[child.id] = true;
        }
      });
    });
    setExpandedNodes(allOpen);
  };

  const collapseAll = () => {
    setExpandedNodes({});
  };

  return (
    <div className="md:hidden bg-white border border-[#EAECF0] rounded-2xl p-4 shadow-xs overflow-hidden">
      {/* Tree Root Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EAECF0]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-8 h-8 rounded-lg bg-[#101828] text-white flex items-center justify-center shrink-0">
            <Layers className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-wider uppercase text-[#101828]">
              CORE SERVICES
            </p>
            <p className="text-[11px] text-[#667085] truncate">
              Tap categories to expand or collapse
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={expandAll}
            className="text-xs font-medium text-[#2563EB] hover:bg-[#EFF6FF] px-2.5 py-1.5 rounded-md min-h-[36px]"
          >
            Expand
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="text-xs font-medium text-[#667085] hover:bg-[#F8FAFC] px-2.5 py-1.5 rounded-md min-h-[36px]"
          >
            Collapse
          </button>
        </div>
      </div>

      {/* Tree Hierarchy */}
      <ul
        role="tree"
        aria-label="AKITS Core Services Tree"
        className="mt-3 pl-3 tree-branch-list space-y-1.5"
      >
        {mobileServiceTree.map((category) => {
          const isOpen = Boolean(expandedNodes[category.id]);

          return (
            <li
              key={category.id}
              role="treeitem"
              aria-expanded={isOpen}
              className="tree-branch-item pl-3"
            >
              <div
                className={`flex items-center justify-between gap-2 rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-[#2563EB]/35 bg-[#EFF6FF]/50'
                    : 'border-[#EAECF0] bg-[#F8FAFC] hover:bg-[#F2F4F7]/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleNode(category.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${category.id}-panel`}
                  className="flex-1 flex items-center gap-2.5 px-3 py-2.5 min-h-[44px] text-left focus-visible:outline-2 focus-visible:outline-[#2563EB] rounded-l-xl min-w-0"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                    <IconRenderer name={category.icon} className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-semibold text-[#101828] leading-snug break-words">
                    {category.label}
                  </span>
                </button>

                <div className="flex items-center pr-2 gap-1 shrink-0">
                  <Link
                    to={`/services/${category.slug}`}
                    aria-label={`View details for ${category.label}`}
                    className="inline-flex items-center gap-0.5 text-xs font-medium text-[#2563EB] hover:underline px-2 py-2 min-h-[44px]"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleNode(category.id)}
                    aria-label={isOpen ? `Collapse ${category.label}` : `Expand ${category.label}`}
                    className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-[#EAECF0] text-[#344054]"
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && category.children && (
                  <motion.div
                    id={`${category.id}-panel`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <ul role="group" className="mt-1.5 pl-4 tree-branch-list space-y-1">
                      {category.children.map((child) => {
                        const hasGrandchildren = Boolean(child.children?.length);
                        const isChildOpen = Boolean(expandedNodes[child.id]);

                        if (hasGrandchildren) {
                          return (
                            <li
                              key={child.id}
                              role="treeitem"
                              aria-expanded={isChildOpen}
                              className="tree-branch-item pl-3"
                            >
                              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#EAECF0] bg-white">
                                <button
                                  type="button"
                                  onClick={() => toggleNode(child.id)}
                                  aria-expanded={isChildOpen}
                                  aria-controls={`${child.id}-panel`}
                                  className="flex-1 flex items-center gap-2 px-3 py-2 min-h-[44px] text-left focus-visible:outline-2 focus-visible:outline-[#2563EB] rounded-l-lg min-w-0"
                                >
                                  <span className="w-5 h-5 rounded bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                                    {isChildOpen ? (
                                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                    ) : (
                                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                    )}
                                  </span>
                                  <span className="text-sm font-semibold text-[#101828] truncate">
                                    {child.label}
                                  </span>
                                </button>
                                <Link
                                  to={`/services/${child.slug}`}
                                  className="inline-flex items-center gap-0.5 text-xs font-medium text-[#2563EB] hover:underline px-3 min-h-[44px] shrink-0"
                                >
                                  View Details
                                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                </Link>
                              </div>

                              <AnimatePresence initial={false}>
                                {isChildOpen && (
                                  <motion.div
                                    id={`${child.id}-panel`}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.18, ease: 'easeOut' }}
                                    className="overflow-hidden"
                                  >
                                    <ul
                                      role="group"
                                      className="mt-1 pl-4 tree-branch-list space-y-1"
                                    >
                                      {child.children.map((leaf) => (
                                        <li
                                          key={leaf.id}
                                          role="treeitem"
                                          className="tree-branch-item pl-3"
                                        >
                                          <Link
                                            to={`/services/${leaf.slug}`}
                                            className="flex items-center justify-between gap-2 px-3 py-2 min-h-[44px] rounded-lg hover:bg-[#EFF6FF] text-sm text-[#344054] hover:text-[#2563EB] transition-colors"
                                          >
                                            <span className="truncate">{leaf.label}</span>
                                            <span className="text-xs font-medium text-[#2563EB] shrink-0">
                                              View
                                            </span>
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </li>
                          );
                        }

                        return (
                          <li
                            key={child.id}
                            role="treeitem"
                            className="tree-branch-item pl-3"
                          >
                            <Link
                              to={`/services/${child.slug}`}
                              className="flex items-center justify-between gap-2 px-3 py-2 min-h-[44px] rounded-lg bg-white border border-transparent hover:border-[#EAECF0] hover:bg-[#EFF6FF]/60 text-sm text-[#344054] hover:text-[#2563EB] transition-colors"
                            >
                              <span className="truncate">{child.label}</span>
                              <span className="inline-flex items-center gap-0.5 text-xs font-medium text-[#2563EB] shrink-0">
                                View Details
                                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
