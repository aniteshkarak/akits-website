import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function FAQAccordion({ items = [] }) {
  const [openId, setOpenId] = useState(items[0]?.id || items[0]?.question || null);

  const toggle = (key) => {
    setOpenId((prev) => (prev === key ? null : key));
  };

  return (
    <div className="divide-y divide-[#EAECF0] border border-[#EAECF0] rounded-2xl bg-white overflow-hidden">
      {items.map((item) => {
        const key = item.id || item.question;
        const isOpen = openId === key;

        return (
          <div key={key}>
            <button
              type="button"
              onClick={() => toggle(key)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-[#F8FAFC] transition-colors min-h-[52px] cursor-pointer"
            >
              <span className="text-sm sm:text-base font-semibold text-[#101828]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#667085] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#2563EB]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#667085] leading-relaxed">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
