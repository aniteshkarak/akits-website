/**
 * Crisp inline SVG official technology marks & recognizable icons for all 37 ecosystem tools.
 * Renders deterministically offline/online without broken image URLs.
 */
export default function TechLogo({ id, className = 'w-5 h-5' }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#087EA4" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#087EA4" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#087EA4" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path d="M12.7 16.9c.4.7.8 1.2 1.7 1.2.8 0 1.3-.3 1.3-1.5V10.5h1.9v6.2c0 2-1.2 2.9-2.9 2.9-1.6 0-2.5-.8-3-1.8l1-.9ZM6.7 17c.3.6.7 1.1 1.4 1.1.6 0 1-.2 1-1.2V10.5H11v6.4c0 1.9-1.1 2.7-2.7 2.7-1.4 0-2.2-.7-2.6-1.6l1-1Z" fill="#101828" />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3Z" fill="#E34F26" />
          <path d="M12 3.6v16.7l6-1.6 1.3-15.1H12Z" fill="#EF652A" />
          <path d="M7.2 7h9.6l-.3 2.4H9.6l.2 2.3h6.4l-.6 5.6-3.6 1-3.6-1-.2-2.6h2.2l.1 1.1 1.5.4 1.5-.4.2-2.2H7.7L7.2 7Z" fill="#FFFFFF" />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3Z" fill="#1572B6" />
          <path d="M12 3.6v16.7l6-1.6 1.3-15.1H12Z" fill="#33A9DC" />
          <path d="M7.1 7h9.8l-.3 2.4h-4.7l4.4 1.8-.5 5.9-3.8 1-3.8-1-.2-2.6h2.2l.1 1.1 1.7.5 1.7-.5.2-2.3H7.7l-.2-2.2h4.4L7.4 9.3 7.1 7Z" fill="#FFFFFF" />
        </svg>
      );

    case 'tailwindcss':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.46 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.46 12 7 12Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="3" width="20" height="18" rx="4" fill="#7952B3" />
          <path
            d="M8.5 7h4c1.6 0 2.7.8 2.7 2.2 0 1-.6 1.7-1.5 2 .1.03 1.9.45 1.9 2.2 0 1.6-1.2 2.6-3.1 2.6H8.5V7Zm2 3.7h1.8c.8 0 1.3-.4 1.3-1.1 0-.7-.5-1.1-1.3-1.1h-1.8v2.2Zm0 3.8h2c.9 0 1.4-.4 1.4-1.2s-.5-1.2-1.4-1.2h-2v2.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M21 4.5L12.5 20.5c-.2.4-.8.4-1 0L3 4.5c-.2-.4.1-.9.6-.8L12 5.2l8.4-1.5c.5-.1.8.4.6.8Z" fill="#646CFF" />
          <path d="M16.2 3.5l-5.6 1.1-.6 6.8 2.4-.5-.7 4.6 4.7-6.3-2.4.4 2.2-6.1Z" fill="#FFD62E" />
        </svg>
      );

    case 'framermotion':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16v6h-8L4 3Zm0 6h8l8 6H4V9Zm0 6h8v6l-8-6Z" fill="#0055FF" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2Z" fill="#339933" />
          <path d="M12 6.8v10.4M8.5 9.2v5.6M15.5 9.2v5.6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'expressjs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3.5" fill="#101828" />
          <text x="12" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
            ex
          </text>
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M11.9 2C8.7 2 9 3.4 9 3.4v2h3v.7H6.8S4 5.8 4 9.1c0 3.3 2.4 3.2 2.4 3.2h1.5v-1.7s-.1-2.4 2.4-2.4h4s2.2 0 2.2-2.2V3.8S16.8 2 11.9 2Zm-1.5 1.3a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z" fill="#3776AB" />
          <path d="M12.1 22c3.2 0 2.9-1.4 2.9-1.4v-2h-3v-.7h5.2s2.8.3 2.8-3c0-3.3-2.4-3.2-2.4-3.2h-1.5v1.7s.1 2.4-2.4 2.4h-4s-2.2 0-2.2 2.2v2.2S7.2 22 12.1 22Zm1.5-1.3a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z" fill="#FFD43B" />
        </svg>
      );

    case 'restapi':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 5l-4 14" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'jwt':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2v6m0 8v6M3.3 7l5.2 3m7 4l5.2 3M20.7 7l-5.2 3m-7 4l-5.2 3" stroke="#D63AFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="#00B9F1" />
        </svg>
      );

    case 'prisma':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12.2 2.4a1 1 0 0 0-1.7.1L4.2 14.8a1 1 0 0 0 .2 1.1l5.2 5.3a1 1 0 0 0 1 .2l9-2.8a1 1 0 0 0 .6-1.4L12.2 2.4Zm-1.1 3.7 6.3 11.4-6.3 2V6.1Z" fill="#2D3748" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2c-.4 1.5-5 5.4-5 10.6 0 4 2.7 6.8 4.4 8l.6 1.4.6-1.4c1.7-1.2 4.4-4 4.4-8C17 7.4 12.4 3.5 12 2Z" fill="#47A248" />
          <path d="M12 6.5v13.8" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#00758F" strokeWidth="1.8" />
          <path d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11" stroke="#00758F" strokeWidth="1.8" />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="#F29111" strokeWidth="1.8" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#336791" strokeWidth="1.8" />
          <path d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11" stroke="#336791" strokeWidth="1.8" />
          <path d="M9 11.5h6M12 11.5v5" stroke="#336791" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M13.3 21.3c-.6.7-1.8.3-1.8-.6V13H4.6c-.9 0-1.4-1-.8-1.7L12.7 2.7c.6-.7 1.8-.3 1.8.6V11h6.9c.9 0 1.4 1 .8 1.7l-8.9 8.6Z" fill="#3ECF8E" />
        </svg>
      );

    case 'redis':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 4l8.5 3.6L12 11.2 3.5 7.6 12 4Z" fill="#DC382D" />
          <path d="M3.5 11.8L12 15.4l8.5-3.6M3.5 16L12 19.6l8.5-3.6" stroke="#DC382D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2L3.5 6.8v10.4L12 22l8.5-4.8V6.8L12 2Z" fill="#4D77CF" />
          <path d="M12 2v10l8.5-5.2M12 12L3.5 6.8M12 12v10" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="6" y="3" width="2.8" height="7" rx="1" fill="#150458" />
          <rect x="6" y="12" width="2.8" height="3" rx="1" fill="#FFCA00" />
          <rect x="6" y="17" width="2.8" height="4" rx="1" fill="#150458" />
          <rect x="11" y="6" width="2.8" height="12" rx="1" fill="#150458" />
          <rect x="16" y="3" width="2.8" height="4" rx="1" fill="#E70488" />
          <rect x="16" y="9" width="2.8" height="12" rx="1" fill="#150458" />
        </svg>
      );

    case 'scikitlearn':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="9.5" cy="13.5" r="5.5" fill="#F7931E" opacity="0.9" />
          <circle cx="15.5" cy="9.5" r="4.5" fill="#3499CD" opacity="0.9" />
        </svg>
      );

    case 'tensorflow':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5L3.5 7.4v4.1l4.8-2.8V20l3.7 2.1V2.5Zm1 0v19.6l3.7-2.1v-5.3l2.8 1.6v-3.5l-2.8-1.6V8.7l3.8 2.2V7.4L13 2.5Z" fill="#FF6F00" />
        </svg>
      );

    case 'openai':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#101828" strokeWidth="1.75" />
          <path d="M12 6.5l4.8 2.8v5.4L12 17.5l-4.8-2.8V9.3L12 6.5Z" stroke="#101828" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="1.8" fill="#101828" />
        </svg>
      );

    case 'tesseract':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 9h8M12 9v7M8 13h8" stroke="#101828" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M21.4 11.1L12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.2 2.2a1.6 1.6 0 0 1 2 2l2.1 2.1a1.6 1.6 0 1 1-1 1l-1.9-1.9v5a1.6 1.6 0 1 1-1.3 0V9.5a1.6 1.6 0 0 1-.9-2.1L8.4 5.3 2.6 11.1a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8Z" fill="#F05032" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.24c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z"
            fill="#101828"
          />
        </svg>
      );

    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path d="M15.8 8.2l-5.6 3.9 1.9 1.9 3.7-5.8ZM10.2 12.1L7.8 14.5l1.7 1.7 2.4-2.4" fill="#FFFFFF" />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M17.5 2.5L21 4.2v15.6l-3.5 1.7-9.6-8.8L4.2 15.6 2.5 14.4V9.6l1.7-1.2 3.7 2.9 9.6-8.8Zm0 4.1l-6.6 5.4 6.6 5.4V6.6Z" fill="#007ACC" />
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M10 6h2.5v2.3H10V6Zm3.2 0h2.5v2.3h-2.5V6ZM6.8 9h2.5v2.3H6.8V9Zm3.2 0h2.5v2.3H10V9Zm3.2 0h2.5v2.3h-2.5V9ZM21 11.8c-.6-.4-1.8-.5-2.6-.3-.2-1.1-1-2-2-2.6l-.4-.3-.3.4c-.5.7-.6 1.8-.2 2.6-.5.3-1.4.6-2.4.6H3.2c-.3 1.8.2 4.1 1.5 5.6 1.3 1.4 3.1 2.2 5.4 2.2 4.9 0 8.5-2.3 10.2-6.5.7 0 2.1 0 2.8-1.4l.1-.3-.2-.1Z" fill="#2496ED" />
        </svg>
      );

    case 'linux':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" fill="#101828" />
          <path d="M7.5 10l3 2.5-3 2.5M12.5 15h4" stroke="#FCC624" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 3.5L21.5 20h-19L12 3.5Z" fill="#101828" />
        </svg>
      );

    case 'netlify':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5L21.5 12 12 21.5 2.5 12 12 2.5Z" fill="#00C7B7" />
          <path d="M8.5 12h7M12 8.5v7" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'render':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#101828" />
          <circle cx="9.5" cy="9.5" r="2.5" fill="#46E3B7" />
          <path d="M9.5 12h4.5a3 3 0 0 1 3 3v2.5h-7.5V12Z" fill="#FFFFFF" />
        </svg>
      );

    case 'cloudflare':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M18.4 17.5H6.2a3.4 3.4 0 0 1-.4-6.8A4.8 4.8 0 0 1 15 9.2a3.7 3.7 0 0 1 3.9 3.6c1.5.3 2.6 1.5 2.6 3 0 1.7-1.4 1.7-3.1 1.7Z" fill="#F38020" />
        </svg>
      );

    case 'githubactions':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="2.8" stroke="#2088FF" strokeWidth="1.8" />
          <circle cx="17" cy="7" r="2.8" stroke="#2088FF" strokeWidth="1.8" />
          <circle cx="12" cy="17" r="2.8" stroke="#101828" strokeWidth="1.8" />
          <path d="M9.8 7h4.4M8.5 9.4l2.4 5.2M15.5 9.4l-2.4 5.2" stroke="#2088FF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'aws':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M7.5 11.5h9M6.5 14.5l1.8-6 1.8 6m7.4-6c-1.5 0-2.1.8-2.1 1.5 0 2 4.2 1.1 4.2 3 0 .9-.8 1.5-2.2 1.5-1.1 0-2-.3-2.5-.8" stroke="#232F3E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 17.5c4.5 2.5 11.5 2.5 16 0" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
          <path d="M18.2 16.2l2.1 1.1-.8 2.1" stroke="#FF9900" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="#2563EB" strokeWidth="1.8" />
        </svg>
      );
  }
}
