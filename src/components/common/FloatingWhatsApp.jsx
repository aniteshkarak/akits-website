import { Phone } from 'lucide-react';
import { company } from '../../data/company';

function WhatsAppMark({ className = 'w-4 h-4 fill-current' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.25.59 4.45 1.71 6.39L3.1 28.9l6.67-1.75c1.87 1.02 3.98 1.56 6.23 1.56h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.06A12.71 12.71 0 0 0 16.004 3.2Zm7.46 18.21c-.31.88-1.82 1.68-2.53 1.78-.65.1-1.47.14-2.37-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.48-6.47-5.73-.19-.26-1.54-2.05-1.54-3.91 0-1.86.97-2.77 1.32-3.15.35-.38.76-.48 1.01-.48.25 0 .51 0 .73.01.24.01.55-.09.86.66.31.76 1.07 2.62 1.17 2.81.09.19.16.41.03.67-.13.26-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.26.95-1.11 1.2-1.49.25-.38.51-.32.85-.19.35.13 2.21 1.04 2.59 1.23.38.19.63.28.73.44.09.16.09.92-.22 1.8Z" />
    </svg>
  );
}

/**
 * Quick contact bar:
 * - Mobile (< 768px): Full-width edge-to-edge bottom Call + WhatsApp bar (no white wrapper) with subtle sheen effect.
 * - Desktop (>= 768px): Simple floating WhatsApp pill with matching sheen effect.
 */
export default function FloatingWhatsApp() {
  return (
    <>
      {/* Mobile Full-Width Bottom Bar */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 w-full shadow-lg"
        role="region"
        aria-label="Quick contact actions"
      >
        <a
          href={company.contact.telHref}
          aria-label={`Call AKITS at ${company.contact.phone}`}
          className="relative overflow-hidden flex items-center justify-center gap-2 bg-[#101828] hover:bg-[#1D2939] active:opacity-90 text-white min-h-[46px] pb-[env(safe-area-inset-bottom)] px-4 text-sm font-semibold transition-colors"
        >
          <span
            className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-sheen"
            aria-hidden="true"
          />
          <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={company.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with AKITS on WhatsApp"
          className="relative overflow-hidden flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] active:opacity-90 text-white min-h-[46px] pb-[env(safe-area-inset-bottom)] px-4 text-sm font-semibold transition-colors"
        >
          <span
            className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-sheen"
            aria-hidden="true"
          />
          <WhatsAppMark className="w-4 h-4 fill-white shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Desktop Floating WhatsApp Button */}
      <a
        href={company.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with AKITS on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 overflow-hidden items-center gap-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] hover:-translate-y-0.5 text-white px-4 py-2.5 text-sm font-semibold shadow-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
      >
        <span
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-sheen"
          aria-hidden="true"
        />
        <WhatsAppMark className="w-4 h-4 fill-white shrink-0" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
