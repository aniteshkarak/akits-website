/**
 * Centralized AKITS Portfolio Catalog (11 Projects).
 *
 * STRICT CONTENT RULES:
 * - Only verified technologies, URLs, and statuses are marked as confirmed.
 * - Uncertain statuses, proposed features, and unconfirmed details remain clearly labeled
 *   and configurable without inventing metrics, testimonials, or client claims.
 * - Collégé (College Story) appears once under /portfolio/college.
 * - Gupta Real Estate and Gupta Engineering Works are kept strictly separate.
 */

export const portfolioCategories = [
  'All Projects',
  'AI & Machine Learning',
  'SaaS & Business Software',
  'Web Applications',
  'E-commerce & Retail',
  'Education & Social Platforms',
  'Travel & Transportation',
  'Business Websites',
  'Healthcare Technology',
];

export const portfolioGroups = [
  {
    id: 'software-products',
    label: 'A. Software Products & Platforms',
    shortLabel: 'Software Products & Platforms',
    description:
      'AI systems, SaaS management platforms, and software-driven digital products.',
  },
  {
    id: 'web-apps-concepts',
    label: 'B. Web Applications & Concepts',
    shortLabel: 'Web Applications & Concepts',
    description:
      'Interactive web applications for local discovery, transit, and travel workflows.',
  },
  {
    id: 'client-websites',
    label: 'C. Client & Business Websites',
    shortLabel: 'Client Websites',
    description:
      'Dedicated digital presence and enquiry websites for regional businesses.',
  },
  {
    id: 'startup-ventures',
    label: 'D. Startup & Entrepreneurial Projects',
    shortLabel: 'Startup & Entrepreneurial Projects',
    description:
      'Early-stage startup concepts and entrepreneurial product explorations.',
  },
];

export const projectStatuses = {
  live: {
    label: 'Live',
    tone: 'emerald',
    description: 'Deployed and verified live.',
  },
  completed: {
    label: 'Completed',
    tone: 'blue',
    description: 'Core project delivery completed.',
  },
  'in-development': {
    label: 'In Development',
    tone: 'amber',
    description: 'Development / hackathon or build phase; exact completion to be confirmed.',
  },
  prototype: {
    label: 'Prototype',
    tone: 'indigo',
    description: 'Prototype / active development; completion status to be confirmed.',
  },
  concept: {
    label: 'Concept',
    tone: 'slate',
    description: 'Concept / frontend exploration; completion status to be confirmed.',
  },
  discontinued: {
    label: 'Discontinued',
    tone: 'neutral',
    description: 'Archived entrepreneurial project (no longer active).',
  },
  'to-be-confirmed': {
    label: 'Status To Be Confirmed',
    tone: 'gray',
    description: 'Current deployment and completion details pending verification.',
  },
};

export const projects = [
  {
    id: 'medreportai',
    slug: 'medreportai',
    number: '01',
    title: 'MedReportAI',
    seoTitle: 'MedReportAI | AI Healthcare Project by AKITS',
    category: ['AI & Machine Learning', 'Healthcare Technology'],
    primaryCategory: 'AI & Machine Learning',
    showcaseCategory: 'AI & Healthcare',
    showcaseDescription:
      'An AI-powered medical report analysis platform designed to simplify complex health documents through OCR and AI-generated explanations in accessible language.',
    portfolioGroup: 'software-products',
    visualTheme: 'ai',
    projectType: 'AI-powered healthcare report analysis platform',
    shortDescription:
      'An AI-powered medical report understanding platform designed to simplify complex health documents through OCR, structured data extraction, and AI-generated explanations.',
    overview:
      'MedReportAI is an AI-powered medical report analysis project designed to help users understand medical reports in simpler language. The project explores how artificial intelligence, optical character recognition (OCR), and language models can make complex health documents easier to read for everyday patients.',
    problemOrOpportunity:
      'Patients often receive ECG printouts, blood test panels, and clinical lab reports filled with medical abbreviations and numeric ranges that are difficult to interpret before speaking with a clinician.',
    objectives: [
      'Allow users to upload ECG reports, blood test reports, and other medical documents.',
      'Extract text and structured measurements accurately using OCR pipelines.',
      'Explain extracted values in accessible Hindi and English language.',
      'Provide general diet and lifestyle awareness while encouraging consultation with qualified medical professionals.',
    ],
    featuresLabel: 'System Design & Explored Capabilities',
    features: [
      'Upload workflow for ECG, blood test, and general lab report documents',
      'Automated document text extraction and structured medical measurement parsing',
      'Plain-language report explanations in both Hindi and English',
      'General diet and lifestyle informational guidance',
      'Optional RAG architecture exploration for grounded health context',
      'Prominent medical disclaimer encouraging professional clinical consultation',
    ],
    technologies: [
      { name: 'Python', note: 'Core processing' },
      { name: 'Tesseract OCR', note: 'Document extraction' },
      { name: 'OpenAI / Lovable AI', note: 'Explored' },
      { name: 'Supabase / Lovable Cloud', note: 'Explored' },
      { name: 'Vercel', note: 'Explored deployment' },
    ],
    technologyNote:
      'Technologies listed above represent components explored during development and hackathon experimentation, not a claim that every integration is active in production.',
    safetyNotice:
      'Important Healthcare Notice: MedReportAI is an informational document-understanding tool—it is not a doctor, does not diagnose medical conditions, and never provides AI-generated medicine prescriptions. Users are always encouraged to consult qualified healthcare professionals.',
    status: 'in-development',
    statusNote:
      'Development / hackathon project with a live preview deployment; full production completion status pending verification.',
    statusVerified: false,
    coverImage: null,
    gallery: [
      {
        title: 'Report Upload & OCR Pipeline Concept',
        caption: 'Concept visual illustrating ECG and blood report ingestion into OCR text extraction.',
        isPlaceholder: true,
      },
      {
        title: 'Bilingual (Hindi & English) Explanation View',
        caption: 'Concept layout presenting plain-language summaries paired with medical disclaimers.',
        isPlaceholder: true,
      },
    ],
    liveUrl: 'https://health-insights-ai-main.vercel.app/',
    githubUrl: null,
    githubRepoName: 'aniteshkarak/medreport-ai',
    isGithubPublic: false,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: true,
  },
  {
    id: 'kharagpur-eats',
    slug: 'kharagpur-eats',
    number: '02',
    title: 'Kharagpur Eats',
    seoTitle: 'Kharagpur Eats | Local Food Discovery Web Application by AKITS',
    category: ['Web Applications'],
    primaryCategory: 'Web Applications',
    showcaseCategory: 'Food Discovery',
    showcaseDescription:
      'A local food discovery platform concept designed to connect people with restaurants and food businesses across Kharagpur.',
    portfolioGroup: 'web-apps-concepts',
    visualTheme: 'web-app',
    projectType: 'Local food discovery platform',
    shortDescription:
      'Kharagpur Eats aims to connect local food businesses with customers through a convenient digital food discovery experience.',
    overview:
      'Kharagpur Eats is a local food discovery platform concept focused on helping residents, students, and visitors explore food options and discover neighborhood restaurants and outlets across Kharagpur.',
    problemOrOpportunity:
      'Local food outlets and small eateries in Kharagpur often lack a centralized, mobile-friendly digital directory where customers can browse categories, view business profiles, and find contact or location information easily.',
    objectives: [
      'Create a centralized digital platform for discovering local restaurants and food outlets.',
      'Give regional food businesses structured profiles with clear contact and location details.',
      'Deliver a fast, mobile-first browsing and filtering experience.',
    ],
    featuresLabel: 'Proposed Showcase Capabilities',
    features: [
      'Local restaurant discovery and curated food outlet listings',
      'Individual food business profiles with outlet details',
      'Food category browsing, search, and filtering',
      'Contact and location information for direct customer outreach',
      'Mobile-friendly discovery interface tailored for local browsing',
    ],
    scopeNote:
      'Capabilities listed above represent proposed showcase features; implementation coverage is pending final verification.',
    technologies: [],
    technologyNote:
      'Technology stack details are pending confirmation in the project configuration.',
    status: 'to-be-confirmed',
    statusNote:
      'Concept / development status to be verified before marking implemented features.',
    statusVerified: false,
    coverImage: null,
    gallery: [
      {
        title: 'Local Food Discovery Directory Concept',
        caption: 'Branded concept visual for category browsing and restaurant discovery in Kharagpur.',
        isPlaceholder: true,
      },
      {
        title: 'Outlet Profile Layout Concept',
        caption: 'Concept layout showing outlet category tags, contact info, and mobile layout.',
        isPlaceholder: true,
      },
    ],
    liveUrl: null,
    githubUrl: null,
    githubRepoName: 'aniteshkarak/kharagpur-eats-stays',
    isGithubPublic: false,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: false,
  },
  {
    id: 'college',
    slug: 'college',
    number: '03',
    title: 'Collégé (College Story)',
    seoTitle: 'Collégé (College Story) | Campus Social Platform by AKITS',
    category: ['Web Applications', 'Education & Social Platforms'],
    primaryCategory: 'Education & Social Platforms',
    showcaseCategory: 'Social Networking',
    showcaseDescription:
      'A college-focused social networking and dating platform concept designed to help students discover connections and build meaningful campus communities.',
    portfolioGroup: 'startup-ventures',
    visualTheme: 'social',
    projectType: 'College-focused dating and social networking platform',
    shortDescription:
      'Collégé (College Story) is a college-focused social networking and dating platform concept designed to bring student communities together through verified profiles, social discovery, and meaningful connections.',
    overview:
      'Collégé—also discussed under the name College Story—is a college-focused social and dating platform designed to help university and college students connect, interact, and build meaningful campus relationships within a verified student environment.',
    problemOrOpportunity:
      'General social networks are noisy and lack campus-specific verification, making it harder for students on the same campus or regional college network to discover peers safely.',
    objectives: [
      'Build a dedicated social discovery and connection platform tailored to college communities.',
      'Prioritize trust through Gmail and mobile number verification alongside admin oversight.',
      'Architect a modular frontend and scalable backend stack ready for real-time interaction.',
    ],
    featuresLabel: 'Core Product Areas (Planned & Explored)',
    features: [
      'Student registration and college-based user onboarding',
      'Gmail verification and mobile number verification workflows',
      'Verified student profiles and campus social discovery',
      'Dating, connection, and student communication features',
      'User safety controls, reporting, and admin management tools',
    ],
    scopeNote:
      'These represent core product areas under active planning and prototyping; not every planned feature is complete. No private student data or real user profiles are exposed.',
    technologies: [
      { name: 'React', note: 'Frontend UI' },
      { name: 'JavaScript', note: 'Application logic' },
      { name: 'Node.js Ecosystem', note: 'Backend architecture' },
      { name: 'NestJS', note: 'Preferred for production backend' },
      { name: 'PostgreSQL & Prisma', note: 'Explored database layer' },
      { name: 'Redis & Docker', note: 'Development environment' },
    ],
    technologyNote:
      'NestJS, PostgreSQL, Prisma, Redis, and Docker reflect backend architecture planning and development environment tooling.',
    safetyNotice:
      'Privacy & Safety Commitment: No private student information, real user records, or private screenshots are published on this portfolio.',
    status: 'prototype',
    statusNote:
      'Active development / prototype. Exact completion state to be confirmed.',
    statusVerified: false,
    coverImage: null,
    gallery: [
      {
        title: 'Campus Onboarding & Verification Flow',
        caption: 'Concept visual depicting college selection and verification-first onboarding.',
        isPlaceholder: true,
      },
      {
        title: 'Student Discovery Feed Architecture',
        caption: 'Concept layout for campus-scoped profiles without exposing real user data.',
        isPlaceholder: true,
      },
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/aniteshkarak/College',
    githubRepoName: 'aniteshkarak/College',
    isGithubPublic: true,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: true,
  },
  {
    id: 'route-king',
    slug: 'route-king',
    number: '04',
    title: 'Route King',
    seoTitle: 'Route King | Bus Route Discovery Concept by AKITS',
    category: ['Web Applications', 'Travel & Transportation'],
    primaryCategory: 'Travel & Transportation',
    showcaseCategory: 'Transportation',
    showcaseDescription:
      'A transportation discovery platform concept designed to help users explore intercity bus routes and timetable information.',
    portfolioGroup: 'web-apps-concepts',
    visualTheme: 'travel',
    projectType: 'Bus route and timetable discovery platform',
    shortDescription:
      'Route King is a bus route discovery concept designed to simplify intercity travel planning by making route and timetable information easier to access.',
    overview:
      'Route King is a transportation information platform concept focused on helping commuters and travelers explore city-to-city bus routes across West Bengal with a clean, fast search interface.',
    problemOrOpportunity:
      'Intercity bus travelers often rely on scattered word-of-mouth or outdated static lists to figure out which buses operate between two towns.',
    objectives: [
      'Simplify source-to-destination bus route discovery across West Bengal.',
      'Present timetable and route details in a clear, mobile-responsive interface.',
      'Ensure transparent journey information without misleading live-tracking claims.',
    ],
    featuresLabel: 'Proposed Platform Features',
    features: [
      'Source city selection and destination city selection',
      'Structured route search and timetable display interface',
      'Clear intercity route and journey overview pages',
      'Responsive mobile-first travel lookup experience',
    ],
    scopeNote:
      'Frontend concept features only; no invented bus schedules, ticket fares, private operators, or live seat availability are displayed.',
    technologies: [],
    technologyNote:
      'Technology details to be confirmed as development progresses beyond the frontend concept stage.',
    status: 'concept',
    statusNote:
      'Frontend concept / development status to be verified.',
    statusVerified: false,
    coverImage: null,
    gallery: [
      {
        title: 'Source & Destination Search Interface',
        caption: 'Concept visual showing clean West Bengal city-to-city route search.',
        isPlaceholder: true,
      },
      {
        title: 'Structured Timetable View Concept',
        caption: 'Conceptual timetable card layout designed for quick commuter scanning.',
        isPlaceholder: true,
      },
    ],
    liveUrl: null,
    githubUrl: null,
    githubRepoName: 'aniteshkarak/Route-King',
    isGithubPublic: false,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: false,
  },
  {
    id: 'bharat-pg',
    slug: 'bharat-pg',
    number: '05',
    title: 'Bharat PG',
    seoTitle: 'Bharat PG | Kharagpur Accommodation Website by AKITS',
    category: ['Business Websites'],
    primaryCategory: 'Business Websites',
    showcaseCategory: 'Accommodation',
    showcaseDescription:
      'A digital accommodation platform designed to present PG rooms, facilities, and enquiry information for students and working professionals.',
    portfolioGroup: 'client-websites',
    visualTheme: 'business',
    projectType: 'Client website project (PG Accommodation)',
    shortDescription:
      'A digital accommodation platform designed to present PG facilities, room information, and enquiry options for students and professionals looking for accommodation in Kharagpur.',
    overview:
      'Bharat PG is an accommodation website project focused on presenting paying guest (PG) accommodation options in Kharagpur for students, interns, working professionals, and job seekers.',
    problemOrOpportunity:
      'Students and professionals relocating to Kharagpur need clear, trustworthy information on room sharing options, AC/non-AC availability, amenities, and direct enquiry channels before visiting.',
    objectives: [
      'Present accommodation overview, single/twin-sharing room options, and AC/non-AC details clearly.',
      'Provide a clean gallery, location context, and direct contact information.',
      'Enable quick WhatsApp-based booking enquiry communication for prospective tenants.',
    ],
    featuresLabel: 'Proposed Website Content & Enquiry Flow',
    features: [
      'Accommodation overview tailored for students, interns, and working professionals',
      'Room options overview (single and twin-sharing; AC and non-AC categories)',
      'Configurable amenities & facilities section (only client-confirmed items published)',
      'Photo gallery, Kharagpur location details, and direct contact info',
      'WhatsApp-based booking enquiry workflow (direct enquiry, not an online payment gateway)',
    ],
    scopeNote:
      'Facilities discussed during scoping (such as Wi-Fi, beds, study tables, wardrobes, power backup, CCTV, laundry, drinking water, housekeeping, and common areas) are displayed only when confirmed by the client. The WhatsApp flow handles booking enquiries rather than online payment or automated reservation.',
    technologies: [],
    technologyNote:
      'Technology and live deployment details pending verification from the client repository.',
    status: 'live',
    statusNote:
      'Client website live at bharatpg.site; facility details remain configurable per client updates.',
    statusVerified: true,
    coverImage: null,
    gallery: [
      {
        title: 'PG Overview & Room Options Concept',
        caption: 'Concept layout presenting room categories and Kharagpur accommodation details.',
        isPlaceholder: true,
      },
      {
        title: 'WhatsApp Enquiry Flow Concept',
        caption: 'Direct enquiry interface connecting prospective tenants with management.',
        isPlaceholder: true,
      },
    ],
    liveUrl: 'https://bharatpg.site',
    githubUrl: null,
    githubRepoName: 'aniteshkarak/bharat-pg-kharagpur-home',
    isGithubPublic: false,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: false,
  },
  {
    id: 'deb-jewellery',
    slug: 'deb-jewellery',
    number: '06',
    title: 'Deb Jewellery Management',
    seoTitle: 'Deb Jewellery Management | Retail & Catalog Platform by AKITS',
    category: ['SaaS & Business Software', 'E-commerce & Retail'],
    primaryCategory: 'SaaS & Business Software',
    showcaseCategory: 'Retail Software',
    showcaseDescription:
      'A jewellery business digital solution designed to organize product publishing, catalog management, wishlist, and shopping interactions.',
    portfolioGroup: 'software-products',
    visualTheme: 'saas',
    projectType: 'Jewellery business website and management platform',
    shortDescription:
      'A jewellery business digital solution designed to streamline product publishing, catalog management, and customer shopping interactions through an integrated web platform.',
    overview:
      'Deb Jewellery Management is a jewellery business software and website project built to combine structured internal product administration with a clean customer-facing product catalog.',
    problemOrOpportunity:
      'Jewellery businesses managing collections manually struggle to keep website catalogs synchronized with newly added designs and customer wishlists.',
    objectives: [
      'Simplify jewellery product management and publishing through a dedicated admin panel.',
      'Keep website catalog visibility synchronized with database-backed product records.',
      'Provide shoppers with structured product discovery, wishlist, and shopping cart interactions.',
    ],
    featuresLabel: 'Features & Requirements Discussed',
    features: [
      'Admin panel for structured jewellery product management',
      'One-click product publishing and storefront visibility control',
      'Database-backed product catalog using Supabase integration',
      'Customer wishlist and shopping cart interactions',
      'Consistent product presentation across desktop and mobile views',
    ],
    scopeNote:
      'Reflects discussed development requirements; payment gateways, order fulfillment, or inventory billing integrations are not assumed unless verified in the live codebase.',
    technologies: [
      { name: 'Supabase', note: 'Database & backend integration discussed' },
    ],
    technologyNote:
      'Supabase integration was discussed for database-backed product management; full frontend/payment details are pending verification.',
    status: 'in-development',
    statusNote:
      'Development project. Implemented admin and storefront features to be verified.',
    statusVerified: false,
    coverImage: null,
    gallery: [
      {
        title: 'Admin Product Publishing Concept',
        caption: 'Concept view of catalog management and product visibility controls.',
        isPlaceholder: true,
      },
      {
        title: 'Customer Catalog & Wishlist UI Concept',
        caption: 'Concept storefront layout with wishlist and shopping cart interactions.',
        isPlaceholder: true,
      },
    ],
    liveUrl: null,
    githubUrl: null,
    githubRepoName: 'aniteshkarak/deb-jewellary',
    isGithubPublic: false,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: false,
  },
  {
    id: 'gs-consultant',
    slug: 'gs-consultant',
    number: '07',
    title: 'GS Consultant',
    seoTitle: 'GS Consultant | Recruitment & HR Business Website by AKITS',
    category: ['Business Websites'],
    primaryCategory: 'Business Websites',
    showcaseCategory: 'Recruitment & Consulting',
    showcaseDescription:
      'A recruitment and consulting business website designed to improve online visibility and help connect employers and job seekers.',
    portfolioGroup: 'client-websites',
    visualTheme: 'business',
    projectType: 'Recruitment and consulting business website',
    shortDescription:
      'A recruitment and consulting business website designed to improve online visibility, communicate services, and support connections between employers and job seekers.',
    overview:
      'GS Consultant is a recruitment and business services website associated with candidate sourcing, HR services, and employment communication for employers and job seekers.',
    problemOrOpportunity:
      'Recruitment consultants need a credible online presence that ranks in local search, explains HR services clearly, and serves as a central destination for candidates and employers.',
    objectives: [
      'Establish a clean business website communicating recruitment and HR service offerings.',
      'Strengthen discoverability through Technical SEO, Local SEO, and Google Search Console setup.',
      'Support candidate sourcing workflows and social media recruitment promotion.',
    ],
    featuresLabel: 'Digital Features & Work Discussed',
    features: [
      'Business website development and structured domain deployment',
      'On-page SEO, Local SEO, and Google Search Console configuration',
      'Clear presentation of recruitment, HR, and candidate sourcing services',
      'Employer and candidate communication pathways',
      'Alignment with external recruitment sourcing workflows (LinkedIn, Naukri, Internshala, Indeed, Unstop, WhatsApp & Facebook groups)',
    ],
    scopeNote:
      'External job portals listed above represent recruitment sourcing workflows used operationally and are not claimed as automated API integrations inside the website.',
    technologies: [],
    technologyNote:
      'Includes website deployment, domain configuration, SEO, and Google Search Console setup; specific code stack details are kept configurable.',
    status: 'live',
    statusNote:
      'Business website deployed at gsconsultant.in; additional portal enhancements configurable.',
    statusVerified: true,
    coverImage: null,
    gallery: [
      {
        title: 'GS Consultant Business Presence',
        caption: 'Concept visual representing recruitment service clarity and search readiness.',
        isPlaceholder: true,
      },
    ],
    liveUrl: 'https://gsconsultant.in',
    githubUrl: null,
    githubRepoName: 'aniteshkarak/gs-consultant',
    isGithubPublic: false,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: true,
  },
  {
    id: 'gupta-real-estate',
    slug: 'gupta-real-estate',
    number: '08',
    title: 'Gupta Real Estate',
    seoTitle: 'Gupta Real Estate | Real Estate Website Project by AKITS',
    category: ['Business Websites'],
    primaryCategory: 'Business Websites',
    showcaseCategory: 'Real Estate',
    showcaseDescription:
      'A real estate business website project focused on presenting property-related information and establishing a professional digital presence.',
    portfolioGroup: 'client-websites',
    visualTheme: 'business',
    projectType: 'Real estate business website',
    shortDescription:
      'A real estate business website project focused on establishing an online presence and presenting property-related business information through a professional digital experience.',
    overview:
      'Gupta Real Estate is a dedicated real estate business website project aimed at establishing a credible online presence and making property-related business information accessible to prospective clients.',
    problemOrOpportunity:
      'Real estate businesses rely heavily on trust and accessible contact channels when prospective buyers or tenants look up their services online.',
    objectives: [
      'Establish a clean, professional digital presence for Gupta Real Estate.',
      'Structure property-related service information and enquiry options clearly.',
      'Deliver a responsive experience across mobile and desktop devices.',
    ],
    featuresLabel: 'Suggested Portfolio Presentation Scope',
    features: [
      'Business introduction and real estate service presentation',
      'Structured property-related business information sections',
      'Direct contact and consultation enquiry options',
      'Mobile-responsive business layout',
      'Configurable verified location and business details',
    ],
    scopeNote:
      'Separate project from Gupta Engineering Works. No unverified property listings, prices, availability, project locations, approvals, or customer testimonials are fabricated.',
    technologies: [],
    technologyNote:
      'Technology details and verified business content are pending confirmation.',
    status: 'live',
    statusNote:
      'Website preview deployed at gupta-real-estate-two.vercel.app; verified client listings added upon confirmation.',
    statusVerified: true,
    coverImage: null,
    gallery: [
      {
        title: 'Real Estate Business Presence Concept',
        caption: 'Clean editorial placeholder for Gupta Real Estate service presentation.',
        isPlaceholder: true,
      },
    ],
    liveUrl: 'https://gupta-real-estate-two.vercel.app/',
    githubUrl: null,
    githubRepoName: 'aniteshkarak/Gupta-Real-estate',
    isGithubPublic: false,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: false,
  },
  {
    id: 'gupta-engineering-works',
    slug: 'gupta-engineering-works',
    number: '09',
    title: 'Gupta Engineering Works',
    seoTitle: 'Gupta Engineering Works | Engineering Website Project by AKITS',
    category: ['Business Websites'],
    primaryCategory: 'Business Websites',
    showcaseCategory: 'Engineering',
    showcaseDescription:
      'An engineering business website project designed to present company information, services, and business capabilities through a professional digital platform.',
    portfolioGroup: 'client-websites',
    visualTheme: 'business',
    projectType: 'Engineering business website',
    shortDescription:
      'An engineering business website project focused on presenting company information, engineering-related services, and business capabilities through a professional digital platform.',
    overview:
      'Gupta Engineering Works is an independent engineering business website project (distinct from Gupta Real Estate) structured with modular, editable content sections for company capabilities and client enquiries.',
    problemOrOpportunity:
      'Engineering businesses need a clear, structured digital profile where prospective B2B or regional clients can review service categories and initiate direct enquiries.',
    objectives: [
      'Present company introduction, engineering services, and capabilities clearly.',
      'Provide editable content blocks for service categories and verified project photos.',
      'Include straightforward contact and quote enquiry pathways.',
    ],
    featuresLabel: 'Editable Portfolio Content Structure',
    features: [
      'Company & business introduction section (editable)',
      'Engineering services and capabilities overview (editable)',
      'Structured product or service category directory (configurable)',
      'Project gallery reserved for verified photography',
      'Direct business contact and enquiry workflow',
    ],
    scopeNote:
      'Strictly separate from Gupta Real Estate. Specific machinery, specializations, products, certifications, or industrial client names are intentionally omitted until verified.',
    technologies: [],
    technologyNote:
      'Technology details and verified engineering specifications are pending confirmation.',
    status: 'live',
    statusNote:
      'Business website deployed at guptaengineeringworks.shop; service sections remain editable.',
    statusVerified: true,
    coverImage: null,
    gallery: [
      {
        title: 'Engineering Capabilities Layout Concept',
        caption: 'Editable gallery placeholder reserved for verified company photographs.',
        isPlaceholder: true,
      },
    ],
    liveUrl: 'https://www.guptaengineeringworks.shop/',
    githubUrl: null,
    githubRepoName: 'aniteshkarak/gupta-forge-engine',
    isGithubPublic: false,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: false,
  },
  {
    id: 'maa-malti-tours',
    slug: 'maa-malti-tours',
    number: '10',
    title: 'Maa Malti Tours & Travels',
    seoTitle: 'Maa Malti Tours & Travels | Travel & Cab Booking Website by AKITS',
    category: ['Web Applications', 'Travel & Transportation'],
    primaryCategory: 'Travel & Transportation',
    showcaseCategory: 'Travel & Booking',
    showcaseDescription:
      'A travel and cab booking website project designed to make transportation enquiries and customer communication more accessible.',
    portfolioGroup: 'web-apps-concepts',
    visualTheme: 'travel',
    projectType: 'Cab booking and travel website',
    shortDescription:
      'A travel and cab booking website project designed to make transportation enquiries more accessible through a simple and mobile-friendly booking experience.',
    overview:
      'Maa Malti Tours & Travels is a travel and cab booking website project built to give passengers a straightforward mobile-friendly way to submit trip enquiries and explore travel services.',
    problemOrOpportunity:
      'Travelers booking cabs or tour vehicles often have to make repetitive phone calls to explain pickup points, destinations, and travel dates.',
    objectives: [
      'Present travel services and confirmed vehicle categories clearly.',
      'Guide passengers through a structured 7-step booking enquiry flow.',
      'Route complete journey details to the business via its configured contact channel.',
    ],
    featuresLabel: 'Proposed Booking Enquiry Flow',
    features: [
      'Mobile-friendly travel & cab service showcase',
      'Confirmed vehicle categories display (when verified)',
      'Step-by-step trip enquiry: pickup location, destination, and travel date',
      'Passenger details capture and direct enquiry submission',
      'Routing to the configured business contact mechanism',
    ],
    scopeNote:
      'Represents a proposed customer enquiry journey. Real-time GPS vehicle tracking, live driver allocation, online payment processing, and instant confirmed reservations are not claimed.',
    technologies: [],
    technologyNote:
      'Technology details are pending verification from the active development repository.',
    status: 'to-be-confirmed',
    statusNote:
      'Development status to be verified.',
    statusVerified: false,
    coverImage: null,
    gallery: [
      {
        title: 'Cab Booking Enquiry Flow Concept',
        caption: 'Concept UI illustrating pickup, destination, date, and passenger enquiry steps.',
        isPlaceholder: true,
      },
    ],
    liveUrl: null,
    githubUrl: null,
    githubRepoName: 'aniteshkarak/Maa-Malti-tours-and-travels',
    isGithubPublic: false,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: false,
  },
  {
    id: 'techsha',
    slug: 'techsha',
    number: '11',
    title: 'TechSha',
    seoTitle: 'TechSha | EdTech Startup Project by AKITS',
    category: ['Education & Social Platforms', 'SaaS & Business Software'],
    primaryCategory: 'Education & Social Platforms',
    showcaseCategory: 'Education Technology',
    showcaseDescription:
      'An EdTech startup concept designed to connect students, teachers, and parents through a unified educational platform.',
    portfolioGroup: 'startup-ventures',
    visualTheme: 'edtech',
    projectType: 'EdTech startup and platform (Archived)',
    shortDescription:
      'TechSha was an education technology startup concept designed to connect students, teachers, and parents through a unified digital platform for communication, academic monitoring, and learning support.',
    overview:
      'TechSha was an EdTech startup initiative conceived to bring students, teachers, and parents together into one centralized environment for academic communication, progress visibility, and learning support. The venture was later discontinued due to financial constraints and stands as an important entrepreneurial learning experience.',
    problemOrOpportunity:
      'Academic updates, attendance, progress tracking, and parent-teacher communication are frequently fragmented across paper diaries and disconnected messaging groups.',
    objectives: [
      'Unify student, teacher, and parent communication in one structured platform.',
      'Provide transparent academic monitoring, progress updates, and notifications.',
      'Support online learning workflows alongside classroom instruction.',
    ],
    featuresLabel: 'Proposed Product Vision (Historical Concept)',
    features: [
      'Dedicated Student, Teacher, and Parent account roles',
      'Student progress tracking and academic monitoring vision',
      'Parent-teacher communication and timely student update notifications',
      'Performance analytics and online learning integration concepts',
    ],
    scopeNote:
      'Historical startup vision only—these features describe the intended EdTech product architecture rather than an active commercial product.',
    technologies: [],
    technologyNote:
      'Archived startup concept; active technical infrastructure is no longer maintained.',
    status: 'discontinued',
    statusNote:
      'Discontinued due to financial constraints. Presented respectfully as a past entrepreneurial project and learning milestone.',
    statusVerified: true,
    coverImage: null,
    gallery: [
      {
        title: 'Tri-Role EdTech Ecosystem Concept',
        caption: 'Conceptual diagram connecting Student, Teacher, and Parent portals.',
        isPlaceholder: true,
      },
    ],
    liveUrl: null,
    githubUrl: null,
    githubRepoName: 'aniteshkarak/tecksha-edtech',
    isGithubPublic: false,
    githubProfileUrl: 'https://github.com/aniteshkarak',
    featured: false,
  },
];

export const githubProfile = {
  username: 'aniteshkarak',
  url: 'https://github.com/aniteshkarak',
  publicShowcaseRepos: [
    {
      name: 'Collégé (College)',
      repoUrl: 'https://github.com/aniteshkarak/College',
      liveUrl: null,
      description: 'Campus social and verification-first platform prototype.',
    },
    {
      name: 'AKITS Website',
      repoUrl: 'https://github.com/aniteshkarak/akits-website',
      liveUrl: null,
      description: 'Official AKITS — Software & Digital Solutions frontend repository.',
    },
    {
      name: 'Weeding',
      repoUrl: 'https://github.com/aniteshkarak/Weeding',
      liveUrl: 'https://priyanka-weds-reon.vercel.app',
      description: 'Event & wedding invitation web experience deployed on Vercel.',
    },
    {
      name: 'Lucky-Draw',
      repoUrl: 'https://github.com/aniteshkarak/Lucky-Draw',
      liveUrl: 'https://lucky-draw-five-sable.vercel.app',
      description: 'Interactive TypeScript lucky draw application deployed on Vercel.',
    },
  ],
};

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null;
}

export function getRelatedProjects(currentProject, limit = 3) {
  if (!currentProject) return [];
  return projects
    .filter((p) => p.id !== currentProject.id)
    .map((p) => {
      const sharedCategories = p.category.filter((cat) =>
        currentProject.category.includes(cat)
      ).length;
      const sameGroup = p.portfolioGroup === currentProject.portfolioGroup ? 1 : 0;
      return { project: p, score: sharedCategories * 2 + sameGroup };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.project);
}

export function getVerifiedPortfolioStats() {
  const verifiedLiveCount = projects.filter((p) => Boolean(p.liveUrl)).length;
  return [
    {
      label: 'Cataloged Projects',
      value: String(projects.length),
      detail: 'Across software, web apps, client sites & startups',
    },
    {
      label: 'Specialized Categories',
      value: String(portfolioCategories.length - 1),
      detail: 'AI, SaaS, E-commerce, EdTech, Travel & Business',
    },
    {
      label: 'Portfolio Tracks',
      value: String(portfolioGroups.length),
      detail: 'Platforms, concepts, client sites & ventures',
    },
    {
      label: 'Verified Live URLs',
      value: String(verifiedLiveCount),
      detail: 'Additional deployments verified before publishing',
    },
  ];
}
