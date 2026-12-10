/**
 * Centralized portfolio projects data.
 * All showcased items are clearly labeled as Concept / Demo Projects
 * so no client claims, live URLs, or business metrics are fabricated.
 */

export const projectCategories = [
  'All',
  'Web Development',
  'E-commerce',
  'Custom Software',
  'Digital Marketing',
];

export const projects = [
  {
    id: 'medcare-clinic-portal',
    slug: 'medcare-clinic-portal',
    title: 'CarePoint Clinic & Appointment Portal',
    category: 'Web Development',
    isConceptDemo: true,
    badgeLabel: 'Concept Demo',
    industry: 'Healthcare & Clinics',
    shortDescription:
      'A responsive healthcare clinic website concept featuring department directories, doctor schedules, and a streamlined appointment enquiry workflow.',
    overview:
      'Designed as a concept blueprint for regional clinics and multi-specialty practices looking to replace cluttered static pages with clear patient navigation, mobile-first appointment requests, and local SEO structure.',
    challenge:
      'Patients searching on mobile devices often struggle to find clinic timings, specialist departments, and direct booking options without calling multiple numbers.',
    solution:
      'Structured an accessible interface with filterable departments, doctor cards, clinic location readiness, and an instant enquiry form paired with WhatsApp fallback.',
    deliverables: [
      'Responsive React & Tailwind UI',
      'Department & specialist directory architecture',
      'LocalBusiness & MedicalClinic schema blueprint',
      'Mobile-first appointment enquiry form',
    ],
    technologies: ['React', 'Tailwind CSS', 'React Hook Form', 'Zod', 'Node.js Ready'],
    palette: {
      bg: '#EFF6FF',
      accent: '#2563EB',
    },
    liveUrl: null,
    githubUrl: null,
    repoNote: 'Concept architecture available for custom client adaptation.',
  },
  {
    id: 'bengal-craft-ecommerce',
    slug: 'bengal-craft-ecommerce',
    title: 'ArtisanHub Retail & E-commerce Storefront',
    category: 'E-commerce',
    isConceptDemo: true,
    badgeLabel: 'Concept Demo',
    industry: 'Retail & E-commerce',
    shortDescription:
      'A clean multi-category e-commerce storefront concept built for regional retail brands with fast filtering, cart state, and Meta Pixel readiness.',
    overview:
      'Built to demonstrate how local and regional retailers can transition from social-only selling to a structured online storefront capable of supporting catalog ads and organic product discovery.',
    challenge:
      'Retailers relying solely on chat messages lose orders due to manual price enquiries and unorganized product catalogs.',
    solution:
      'Designed a clean storefront architecture with category filtering, variant selection UI, cart summary, and structured checkout & Meta Pixel event hooks.',
    deliverables: [
      'Product catalog & filterable grid UI',
      'Product detail & variant selector layout',
      'Meta Pixel ViewContent & AddToCart event hooks',
      'MERN REST API integration structure',
    ],
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'MongoDB Ready', 'Meta Pixel Ready'],
    palette: {
      bg: '#F8FAFC',
      accent: '#101828',
    },
    liveUrl: null,
    githubUrl: null,
    repoNote: 'Concept architecture available for custom client adaptation.',
  },
  {
    id: 'edutrack-institute-platform',
    slug: 'edutrack-institute-platform',
    title: 'ScholarsGate Institute & Admission Platform',
    category: 'Web Development',
    isConceptDemo: true,
    badgeLabel: 'Concept Demo',
    industry: 'Education',
    shortDescription:
      'An educational institute website and admission enquiry concept organizing courses, batch details, FAQs, and student lead capture.',
    overview:
      'Created as a reference platform for coaching institutes and training academies seeking higher clarity for prospective students and parents.',
    challenge:
      'Prospective students frequently drop off when course syllabi, batch formats, and admission enquiry forms are buried inside PDFs or disorganized menus.',
    solution:
      'Organized structured course cards, transparent curriculum breakdowns, FAQ accordions, and dedicated landing pages suited for Meta Lead Ads and Google Search campaigns.',
    deliverables: [
      'Course catalog & syllabus layout',
      'Admission enquiry & brochure request flow',
      'Campaign-ready course landing pages',
      'SEO metadata & FAQ schema structure',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'REST API Ready'],
    palette: {
      bg: '#EFF6FF',
      accent: '#1D4ED8',
    },
    liveUrl: null,
    githubUrl: null,
    repoNote: 'Concept architecture available for custom client adaptation.',
  },
  {
    id: 'opsflow-inventory-dashboard',
    slug: 'opsflow-inventory-dashboard',
    title: 'OpsFlow Business Operations & Lead Tracker',
    category: 'Custom Software',
    isConceptDemo: true,
    badgeLabel: 'Concept Demo',
    industry: 'Startups & SMEs',
    shortDescription:
      'A custom web application concept for managing incoming business enquiries, task stages, and operational status in one dashboard.',
    overview:
      'Demonstrates AKITS’s custom software capability for growing teams outgrowing manual spreadsheets and scattered chat threads.',
    challenge:
      'Growing service businesses need a unified view of enquiries, follow-up stages, and team assignments without bloated enterprise CRM complexity.',
    solution:
      'Architected a clean dashboard interface with status pipelines, filterable tables, role-based access readiness, and Express/MongoDB API endpoints.',
    deliverables: [
      'Modular React dashboard interface',
      'Enquiry pipeline & filter architecture',
      'MongoDB schema & Express endpoint contract',
      'Authentication & role guard preparation',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Axios'],
    palette: {
      bg: '#F8FAFC',
      accent: '#2563EB',
    },
    liveUrl: null,
    githubUrl: null,
    repoNote: 'Concept architecture available for custom client adaptation.',
  },
  {
    id: 'meta-growth-funnel-blueprint',
    slug: 'meta-growth-funnel-blueprint',
    title: 'Regional Service Lead Funnel & Meta Ads System',
    category: 'Digital Marketing',
    isConceptDemo: true,
    badgeLabel: 'Concept Blueprint',
    industry: 'Local Businesses',
    shortDescription:
      'An integrated Meta Ads (Facebook & Instagram) campaign architecture paired with a fast conversion landing page and pixel tracking plan.',
    overview:
      'Showcases how AKITS pairs creative ad messaging on Facebook and Instagram with high-clarity landing pages and verified conversion tracking.',
    challenge:
      'Boosting posts without clear objectives, pixel events, or dedicated landing pages often wastes ad spend on low-intent clicks.',
    solution:
      'Built a structured funnel blueprint combining awareness Reels, Lead/Conversion ad sets, retargeting pools, and a mobile-first enquiry page.',
    deliverables: [
      'Meta Ads campaign & ad-set hierarchy blueprint',
      'Facebook & Instagram creative layout specs',
      'Meta Pixel standard event mapping',
      'Dedicated high-contrast landing page layout',
    ],
    technologies: ['Meta Ads Manager', 'Meta Pixel', 'React Landing UI', 'GA4 Ready', 'SEO'],
    palette: {
      bg: '#EFF6FF',
      accent: '#2563EB',
    },
    liveUrl: null,
    githubUrl: null,
    repoNote: 'Concept blueprint available for digital marketing engagements.',
  },
  {
    id: 'horizon-stays-travel',
    slug: 'horizon-stays-travel',
    title: 'Horizon Stays & Regional Travel Showcase',
    category: 'Web Development',
    isConceptDemo: true,
    badgeLabel: 'Concept Demo',
    industry: 'Hospitality & Travel',
    shortDescription:
      'A hospitality and tour booking enquiry website concept highlighting rooms, local itineraries, and direct WhatsApp & form reservations.',
    overview:
      'Designed for boutique stays, resorts, and regional travel operators seeking direct enquiries alongside OTA listings.',
    challenge:
      'Travelers browsing on mobile expect clear room visuals, transparent amenity summaries, and quick enquiry channels.',
    solution:
      'Created a fast-loading, photo-structured layout with itinerary tabs, Google Map integration readiness, and direct enquiry triggers.',
    deliverables: [
      'Room & tour package showcase',
      'Mobile-first itinerary layout',
      'Direct booking enquiry & WhatsApp integration',
      'Local SEO & Open Graph setup',
    ],
    technologies: ['React', 'Tailwind CSS', 'React Router', 'Schema Markup'],
    palette: {
      bg: '#F8FAFC',
      accent: '#344054',
    },
    liveUrl: null,
    githubUrl: null,
    repoNote: 'Concept architecture available for custom client adaptation.',
  },
];
