import { company } from '../../data/company';

/**
 * Styled floating WhatsApp button for desktop and mobile.
 * Uses an authentic WhatsApp emblem, soft outer ring, live availability dot,
 * and compact mobile sizing with safe viewport clearance.
 */
export default function FloatingWhatsApp() {
  return (
    <a
      href={company.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with AKITS on WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#101828] hover:bg-[#1D2939] text-white p-1.5 sm:pr-4 border border-[#344054]/80 shadow-xl shadow-[#101828]/20 ring-4 ring-[#25D366]/20 hover:ring-[#25D366]/40 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
    >
      <span className="relative w-11 h-11 rounded-full bg-gradient-to-br from-[#25D366] to-[#16A34A] flex items-center justify-center shadow-inner shrink-0">
        {/* Authentic WhatsApp Vector Icon */}
        <svg
          viewBox="0 0 32 32"
          className="w-5 h-5 fill-white"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.25.59 4.45 1.71 6.39L3.1 28.9l6.67-1.75c1.87 1.02 3.98 1.56 6.23 1.56h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.06A12.71 12.71 0 0 0 16.004 3.2Zm7.46 18.21c-.31.88-1.82 1.68-2.53 1.78-.65.1-1.47.14-2.37-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.48-6.47-5.73-.19-.26-1.54-2.05-1.54-3.91 0-1.86.97-2.77 1.32-3.15.35-.38.76-.48 1.01-.48.25 0 .51 0 .73.01.24.01.55-.09.86.66.31.76 1.07 2.62 1.17 2.81.09.19.16.41.03.67-.13.26-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.26.95-1.11 1.2-1.49.25-.38.51-.32.85-.19.35.13 2.21 1.04 2.59 1.23.38.19.63.28.73.44.09.16.09.92-.22 1.8Z" />
        </svg>

        {/* Live Availability Dot */}
        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#22C55E] border-2 border-[#101828]" />
        </span>
      </span>

      <span className="hidden sm:flex flex-col leading-tight pr-0.5">
        <span className="text-xs font-bold tracking-tight text-white group-hover:text-[#4ADE80] transition-colors">
          WhatsApp
        </span>
        <span className="text-[10px] text-[#98A2B3]">
          Quick enquiry
        </span>
      </span>
    </a>
  );
}
