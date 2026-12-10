/**
 * Complete centralized service catalog for AKITS (Categories A through H).
 * Every service category and individual service resolves cleanly to /services/:slug.
 */

export const serviceCategories = [
  {
    id: 'website-software-development',
    code: 'A',
    slug: 'website-software-development',
    title: 'Website & Software Development',
    shortTitle: 'Website & Software',
    icon: 'Code2',
    showOnHomeCore: true,
    tagline: 'Responsive websites, e-commerce platforms, and custom web software engineered for business growth.',
    description:
      'We design and build fast, scalable websites and custom software applications tailored to your business workflow, customer experience, and long-term maintainability.',
    intro:
      'Your website or software platform is the digital foundation of your business. AKITS develops structured, mobile-first websites, e-commerce storefronts, and custom web applications using modern technologies such as React, Node.js, Express.js, MongoDB, and Tailwind CSS.',
    benefits: [
      'Mobile-first responsive layouts across phones, tablets, and desktops',
      'Clean, maintainable architecture ready for future feature expansion',
      'SEO-friendly semantic markup and fast initial page load structure',
      'Industry-focused designs for clinics, institutes, retail, and B2B firms',
    ],
    faqs: [
      {
        question: 'Which technologies do you use for websites and custom software?',
        answer:
          'We primarily build with React, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB, MySQL, and Python depending on project needs.',
      },
      {
        question: 'Can you redesign an outdated existing website?',
        answer:
          'Yes. We audit your current site structure, modernize the UI/UX, improve mobile responsiveness and performance, and preserve clean URL paths for SEO.',
      },
    ],
    services: [
      {
        slug: 'business-website-development',
        name: 'Business Website Development',
        shortName: 'Business Websites',
        description: 'Professional multi-page company websites built to present services clearly and convert visitors into enquiries.',
        benefits: ['Clear brand positioning', 'Mobile-responsive UI', 'Enquiry & WhatsApp integration'],
      },
      {
        slug: 'corporate-website-development',
        name: 'Corporate Website Development',
        shortName: 'Corporate Websites',
        description: 'Structured enterprise-style websites highlighting capabilities, leadership, compliance pages, and partner resources.',
        benefits: ['Scalable page architecture', 'Structured information hierarchy', 'Consistent design system'],
      },
      {
        slug: 'ecommerce-website-development',
        name: 'E-commerce Website Development',
        shortName: 'E-commerce Websites',
        description: 'Online product catalogs, category filters, shopping carts, and checkout-ready storefronts for retail businesses.',
        benefits: ['Clean product discovery', 'Mobile checkout experience', 'Catalog & order workflow readiness'],
      },
      {
        slug: 'custom-website-development',
        name: 'Custom Website Development',
        shortName: 'Custom Websites',
        description: 'Bespoke frontends and interactive workflows tailored to unique operational or brand requirements.',
        benefits: ['No generic template bloat', 'Custom component architecture', 'Flexible third-party integrations'],
      },
      {
        slug: 'landing-page-development',
        name: 'Landing Page Development',
        shortName: 'Landing Pages',
        description: 'Focused campaign landing pages designed to support Meta Ads, Google Ads, and product launches.',
        benefits: ['Distraction-free conversion flow', 'Fast loading speed', 'Pixel & analytics event tracking'],
      },
      {
        slug: 'portfolio-website-development',
        name: 'Portfolio Website Development',
        shortName: 'Portfolio Websites',
        description: 'Clean showcase websites for agencies, consultants, architects, creators, and studios.',
        benefits: ['Filterable case studies', 'Visual project galleries', 'Direct enquiry pathways'],
      },
      {
        slug: 'healthcare-clinic-website-development',
        name: 'Healthcare & Clinic Website Development',
        shortName: 'Healthcare Websites',
        description: 'Accessible, trustworthy websites for clinics, diagnostic labs, and healthcare practitioners.',
        benefits: ['Doctor & department profiles', 'Appointment enquiry forms', 'Local clinic visibility support'],
      },
      {
        slug: 'educational-website-development',
        name: 'Educational Website Development',
        shortName: 'Educational Websites',
        description: 'Informative portals for schools, coaching institutes, and training centers with course and admission info.',
        benefits: ['Course & syllabus structure', 'Admission enquiry capture', 'Notice & resource organization'],
      },
      {
        slug: 'hotel-travel-website-development',
        name: 'Hotel & Travel Website Development',
        shortName: 'Hotel & Travel Websites',
        description: 'Booking-ready hospitality and tour websites presenting rooms, itineraries, and direct enquiry channels.',
        benefits: ['Package & itinerary layouts', 'Photo-first responsive galleries', 'Direct WhatsApp & booking forms'],
      },
      {
        slug: 'web-application-development',
        name: 'Web Application Development',
        shortName: 'Web Applications',
        description: 'Interactive browser-based applications, dashboards, and customer portals powered by React and modern APIs.',
        benefits: ['Role-based workflows', 'Modular state management', 'MERN backend compatibility'],
      },
      {
        slug: 'custom-software-development',
        name: 'Custom Software Development',
        shortName: 'Custom Software',
        description: 'Tailored internal tools, billing/inventory workflows, and business management software.',
        benefits: ['Built around your process', 'Reduced manual spreadsheet work', 'Extensible database design'],
      },
      {
        slug: 'website-redesign',
        name: 'Website Redesign',
        shortName: 'Website Redesign',
        description: 'Modernizing legacy websites for better mobile usability, visual credibility, and conversion clarity.',
        benefits: ['Updated UI/UX standards', 'Improved mobile navigation', 'SEO-safe URL planning'],
      },
      {
        slug: 'website-maintenance',
        name: 'Website Maintenance',
        shortName: 'Website Maintenance',
        description: 'Ongoing technical care, content updates, dependency upkeep, and uptime monitoring.',
        benefits: ['Regular updates & checks', 'Content & banner refreshes', 'Reliable technical support'],
      },
      {
        slug: 'website-performance-optimization',
        name: 'Website Performance Optimization',
        shortName: 'Performance Optimization',
        description: 'Code splitting, asset optimization, and Core Web Vitals tuning for faster page rendering.',
        benefits: ['Reduced bundle weight', 'Optimized image loading', 'Better user retention'],
      },
      {
        slug: 'api-integration',
        name: 'API Integration',
        shortName: 'API Integration',
        description: 'Connecting websites and apps with payment gateways, CRM tools, messaging APIs, and third-party services.',
        benefits: ['Automated data sync', 'Clean REST API handling', 'Secure credential separation'],
      },
      {
        slug: 'business-process-automation',
        name: 'Business Process Automation',
        shortName: 'Process Automation',
        description: 'Streamlining repetitive operational tasks such as lead routing, reporting, and notifications.',
        benefits: ['Fewer manual errors', 'Faster response workflows', 'Time saved across teams'],
      },
      {
        slug: 'database-design-integration',
        name: 'Database Design & Integration',
        shortName: 'Database Design',
        description: 'Structured MongoDB and MySQL data modeling for reliable querying and scalable backend operations.',
        benefits: ['Normalized & indexed schemas', 'Clean data validation', 'Future-ready scalability'],
      },
    ],
  },
  {
    id: 'digital-marketing-advertising',
    code: 'B',
    slug: 'digital-marketing-advertising',
    title: 'Digital Marketing & Advertising',
    shortTitle: 'Digital Marketing',
    icon: 'Megaphone',
    showOnHomeCore: true,
    tagline: 'Structured Meta Ads (Facebook & Instagram), Google Ads, and performance tracking built to reach relevant audiences.',
    description:
      'We plan, structure, and manage paid advertising across Meta Ads (Facebook & Instagram) and Google Ads with proper pixel tracking, audience targeting, and transparent reporting.',
    intro:
      'Effective digital advertising combines clear messaging, thoughtful audience targeting, reliable conversion tracking, and disciplined optimization. AKITS manages Meta Ads across Facebook and Instagram as a major core service alongside Google Search, Display, and YouTube campaigns—always grounded in transparent data without unrealistic guarantees.',
    benefits: [
      'Unified Meta Ads management spanning Facebook and Instagram placements',
      'Accurate Meta Pixel, Conversion API readiness, and Google tracking setup',
      'Structured campaign objectives aligned with leads, traffic, or awareness',
      'Clear performance reporting focused on actionable metrics',
    ],
    disclaimer:
      'AKITS does not claim to be an official Meta Partner or Google Partner, and advertising performance depends on budget, offer fit, market competition, and landing page experience—no specific lead volume or sales figures are guaranteed.',
    faqs: [
      {
        question: 'Does Meta Ads cover both Facebook and Instagram?',
        answer:
          'Yes. Meta Ads operates through Meta’s advertising ecosystem, allowing campaigns to run across Facebook Feeds, Instagram Feeds, Stories, Reels, and Audience Network placements from unified campaign structures.',
      },
      {
        question: 'Do you guarantee a specific number of leads or ROI?',
        answer:
          'No ethical agency can guarantee specific lead counts or sales because market demand, ad spend, creative resonance, and pricing vary. We guarantee structured setup, accurate tracking, and continuous data-led optimization.',
      },
    ],
    services: [
      {
        slug: 'meta-ads-management',
        name: 'Meta Ads Management',
        shortName: 'Meta Ads',
        isFeaturedCore: true,
        description:
          'End-to-end campaign management across Facebook and Instagram through Meta’s advertising ecosystem—covering objectives, targeting, creatives, tracking, and reporting.',
        intro:
          'Meta Ads connects your business with audiences across Facebook and Instagram using Meta’s unified advertising platform. AKITS structures full-funnel Meta campaigns tailored to local Kharagpur/West Bengal businesses as well as regional and national brands.',
        benefits: [
          'Unified Facebook & Instagram campaign management',
          'Custom & lookalike audience segmentation',
          'Meta Pixel & conversion event tracking',
          'Transparent weekly/monthly performance insights',
        ],
        metaAdsBreakdown: [
          {
            title: 'Facebook & Instagram Advertising Ecosystem',
            description:
              'Run cohesive campaigns across Facebook Feed, Instagram Feed, Stories, Reels, and Messenger placements under one structured ad account.',
          },
          {
            title: 'Campaign Objectives',
            description:
              'Select the right objective—Awareness, Traffic, Engagement, Leads (Instant Forms or Website), or Sales—matched to your funnel stage.',
          },
          {
            title: 'Audience Targeting',
            description:
              'Configure geographic targeting (city, radius, or pan-India), demographic filters, interest layers, Custom Audiences, and retargeting pools.',
          },
          {
            title: 'Creative Strategy',
            description:
              'Design static banners, carousel formats, and short-form Reels/video creatives paired with clear hooks and primary ad copy.',
          },
          {
            title: 'Lead Generation',
            description:
              'Build friction-free Meta Instant Forms with qualifying questions or send prospects directly to fast, conversion-focused landing pages.',
          },
          {
            title: 'Pixel & Conversion Tracking',
            description:
              'Install and verify the Meta Pixel, standard events (Lead, ViewContent, Purchase), and domain verification for accurate attribution.',
          },
          {
            title: 'Campaign Optimization',
            description:
              'Monitor frequency, click-through rate, cost per result, and creative fatigue to refine ad sets and reallocate budget thoughtfully.',
          },
          {
            title: 'Performance Reporting',
            description:
              'Receive plain-language reports summarizing spend, impressions, clicks, leads, and practical next steps without inflated vanity metrics.',
          },
        ],
      },
      {
        slug: 'facebook-ads',
        name: 'Facebook Ads',
        shortName: 'Facebook Ads',
        description: 'Targeted Facebook feed, marketplace, and lead form campaigns tailored to local and regional audiences.',
        benefits: ['Local radius & demographic targeting', 'Instant Lead Forms or website traffic', 'Clear ad copy & creative testing'],
      },
      {
        slug: 'instagram-ads',
        name: 'Instagram Ads',
        shortName: 'Instagram Ads',
        description: 'Visual-first Reels, Stories, and Feed advertising designed for discovery, engagement, and enquiries.',
        benefits: ['Reels & Stories native formats', 'Strong visual brand recall', 'Direct profile & WhatsApp/site clicks'],
      },
      {
        slug: 'google-ads',
        name: 'Google Ads',
        shortName: 'Google Ads',
        description: 'Search, Display, and YouTube advertising campaigns structured around user intent and keyword relevance.',
        benefits: ['High-intent search capture', 'Structured keyword & negative keyword lists', 'Conversion tracking setup'],
      },
      {
        slug: 'google-search-ads',
        name: 'Google Search Ads',
        shortName: 'Search Ads',
        description: 'Text search campaigns placing your services in front of prospects actively searching on Google.',
        benefits: ['Intent-driven keyword targeting', 'Responsive search ad copy', 'Call & location extensions'],
      },
      {
        slug: 'google-display-ads',
        name: 'Google Display Ads',
        shortName: 'Display Ads',
        description: 'Visual banner campaigns across relevant websites and apps for brand visibility and remarketing.',
        benefits: ['Multi-size responsive banners', 'Topic & placement controls', 'Effective retargeting support'],
      },
      {
        slug: 'youtube-advertising',
        name: 'YouTube Advertising',
        shortName: 'YouTube Ads',
        description: 'Video ad campaigns designed to build brand familiarity and drive traffic to dedicated landing pages.',
        benefits: ['Skippable & in-feed formats', 'Audience & topic targeting', 'Video view engagement metrics'],
      },
      {
        slug: 'lead-generation-campaigns',
        name: 'Lead Generation Campaigns',
        shortName: 'Lead Generation',
        description: 'Structured enquiry campaigns combining ad creatives, qualification forms, and landing pages.',
        benefits: ['Higher-intent enquiry forms', 'Clear value proposition', 'WhatsApp & CRM-ready handoff'],
      },
      {
        slug: 'conversion-campaigns',
        name: 'Conversion Campaigns',
        shortName: 'Conversion Campaigns',
        description: 'Event-tracked campaigns optimized around website enquiries, registrations, or e-commerce actions.',
        benefits: ['Verified event tracking', 'Landing page alignment', 'Continuous funnel review'],
      },
      {
        slug: 'remarketing-retargeting',
        name: 'Remarketing & Retargeting',
        shortName: 'Remarketing',
        description: 'Re-engaging past website visitors and social engagers with tailored follow-up messaging.',
        benefits: ['Warm audience segmentation', 'Controlled ad frequency', 'Improved brand recall'],
      },
      {
        slug: 'campaign-strategy',
        name: 'Campaign Strategy',
        shortName: 'Campaign Strategy',
        description: 'Channel selection, funnel planning, budget allocation structure, and messaging frameworks.',
        benefits: ['Objective-driven roadmap', 'Audience research', 'Cohesive multi-channel alignment'],
      },
      {
        slug: 'ad-creative-development',
        name: 'Ad Creative Development',
        shortName: 'Ad Creatives',
        description: 'Static graphics, carousel sets, and short-form video concepts tailored to ad placement specs.',
        benefits: ['Platform-native aspect ratios', 'Clear visual hierarchy', 'Action-oriented headlines'],
      },
      {
        slug: 'advertising-account-setup',
        name: 'Advertising Account Setup',
        shortName: 'Ad Account Setup',
        description: 'Clean configuration of Meta Business Manager, ad accounts, billing readiness, and page permissions.',
        benefits: ['Proper ownership structure', 'Domain verification', 'Clean asset organization'],
      },
      {
        slug: 'pixel-conversion-tracking-setup',
        name: 'Pixel & Conversion Tracking Setup',
        shortName: 'Pixel & Tracking',
        description: 'Implementation of Meta Pixel, Google Tag Manager, and conversion events for reliable measurement.',
        benefits: ['Accurate event firing', 'Reduced attribution blind spots', 'Data-ready optimization'],
      },
      {
        slug: 'campaign-performance-optimization',
        name: 'Campaign Performance Optimization',
        shortName: 'Performance Optimization',
        description: 'Ongoing creative rotation, audience refinement, and placement analysis based on real campaign data.',
        benefits: ['Creative fatigue prevention', 'Budget efficiency focus', 'Structured A/B testing'],
      },
      {
        slug: 'marketing-analytics-reporting',
        name: 'Marketing Analytics & Reporting',
        shortName: 'Analytics & Reporting',
        description: 'Clear periodic summaries explaining reach, clicks, cost per enquiry, and recommended adjustments.',
        benefits: ['Transparent KPI breakdown', 'Actionable insights', 'Aligned with business goals'],
      },
    ],
  },
  {
    id: 'seo-online-visibility',
    code: 'C',
    slug: 'seo-online-visibility',
    title: 'SEO & Online Visibility',
    shortTitle: 'SEO & Visibility',
    icon: 'Search',
    showOnHomeCore: true,
    tagline: 'Technical SEO, local search visibility, and Google Business Profile optimization for sustainable discovery.',
    description:
      'We improve how search engines crawl, understand, and rank your website while strengthening local map and business profile visibility.',
    intro:
      'Sustainable organic visibility starts with sound technical structure, helpful content, and accurate local business information. AKITS applies white-hat SEO practices tailored to both local West Bengal markets and broader service categories.',
    benefits: [
      'Clean technical foundations including schema, sitemaps, and canonical tags',
      'Stronger local presence on Google Search and Google Maps',
      'Keyword research aligned with real customer search intent',
      'Transparent audit findings and measurable search console insights',
    ],
    faqs: [
      {
        question: 'How long does SEO take to show meaningful movement?',
        answer:
          'Technical fixes and Google Business Profile updates can improve crawlability and local accuracy quickly, while competitive organic ranking growth is a steady medium-to-long-term process.',
      },
    ],
    services: [
      {
        slug: 'technical-seo',
        name: 'Technical SEO',
        shortName: 'Technical SEO',
        description: 'Crawlability, canonical URLs, XML sitemaps, robots.txt, and structured site health improvements.',
        benefits: ['Clean indexation', 'Proper canonicalization', 'Faster crawl efficiency'],
      },
      {
        slug: 'on-page-seo',
        name: 'On-Page SEO',
        shortName: 'On-Page SEO',
        description: 'Optimizing headings, page titles, meta descriptions, internal links, and semantic content structure.',
        benefits: ['Clear topical relevance', 'Improved click-through appeal', 'Logical heading hierarchy'],
      },
      {
        slug: 'off-page-seo',
        name: 'Off-Page SEO',
        shortName: 'Off-Page SEO',
        description: 'Ethical authority building, directory consistency, and brand mention strategies.',
        benefits: ['Consistent business citations', 'Sustainable trust signals', 'No spammy link schemes'],
      },
      {
        slug: 'local-seo',
        name: 'Local SEO',
        shortName: 'Local SEO',
        description: 'Helping customers in Kharagpur, West Bengal, and nearby areas discover your services in local search.',
        benefits: ['City & region relevance', 'NAP consistency', 'Local landing page structure'],
      },
      {
        slug: 'google-business-profile-optimization',
        name: 'Google Business Profile Optimization',
        shortName: 'Google Business Profile',
        description: 'Complete profile structuring, category selection, service listings, and update guidance for Maps visibility.',
        benefits: ['Accurate business categories', 'Optimized service descriptions', 'Better local map clarity'],
      },
      {
        slug: 'keyword-research',
        name: 'Keyword Research',
        shortName: 'Keyword Research',
        description: 'Identifying realistic, high-intent search terms customers use across your services and location.',
        benefits: ['Intent-mapped keyword lists', 'Content topic prioritization', 'Avoids keyword stuffing'],
      },
      {
        slug: 'competitor-analysis',
        name: 'Competitor Analysis',
        shortName: 'Competitor Analysis',
        description: 'Reviewing regional and industry search benchmarks to spot content and positioning opportunities.',
        benefits: ['Content gap discovery', 'SERP structure insights', 'Smarter positioning'],
      },
      {
        slug: 'website-seo-audit',
        name: 'Website SEO Audit',
        shortName: 'Website SEO Audit',
        description: 'Comprehensive diagnostic review covering metadata, broken links, speed, mobile usability, and indexing.',
        benefits: ['Prioritized action checklist', 'Identifies hidden crawl issues', 'Clear technical roadmap'],
      },
      {
        slug: 'content-seo',
        name: 'Content SEO',
        shortName: 'Content SEO',
        description: 'Structuring service pages and informative articles around helpful answers and clear search intent.',
        benefits: ['Helpful reader-first pages', 'Internal link architecture', 'Topical depth'],
      },
      {
        slug: 'technical-performance-optimization',
        name: 'Technical Performance Optimization',
        shortName: 'Speed & Core Vitals',
        description: 'Improving rendering speed, asset compression, and layout stability to support both UX and SEO.',
        benefits: ['Better mobile loading', 'Reduced layout shift', 'Cleaner asset delivery'],
      },
      {
        slug: 'schema-markup',
        name: 'Schema Markup',
        shortName: 'Schema Markup',
        description: 'Implementing JSON-LD structured data for Organization, LocalBusiness, Breadcrumbs, and FAQs.',
        benefits: ['Clearer search engine context', 'Rich result eligibility', 'Standards-compliant JSON-LD'],
      },
      {
        slug: 'search-console-setup',
        name: 'Search Console Setup',
        shortName: 'Search Console Setup',
        description: 'Verifying Google Search Console, submitting sitemaps, and monitoring indexing health.',
        benefits: ['Index coverage visibility', 'Query & impression tracking', 'Early error alerts'],
      },
      {
        slug: 'analytics-integration',
        name: 'Analytics Integration',
        shortName: 'Analytics Integration',
        description: 'Setting up privacy-conscious web analytics to measure traffic sources and key user actions.',
        benefits: ['Page performance tracking', 'Referral visibility', 'Enquiry funnel insights'],
      },
      {
        slug: 'local-business-visibility',
        name: 'Local Business Visibility',
        shortName: 'Local Visibility',
        description: 'Coordinated local web pages, citations, and map readiness for regional service businesses.',
        benefits: ['Stronger regional discoverability', 'Consistent contact data', 'Mobile map readiness'],
      },
      {
        slug: 'organic-traffic-optimization',
        name: 'Organic Traffic Optimization',
        shortName: 'Organic Optimization',
        description: 'Iterative refinement of existing pages, titles, and content based on Search Console impressions.',
        benefits: ['Compounding visibility gains', 'Data-backed content updates', 'Long-term acquisition channel'],
      },
    ],
  },
  {
    id: 'social-media-management',
    code: 'D',
    slug: 'social-media-management',
    title: 'Social Media Management',
    shortTitle: 'Social Media',
    icon: 'Share2',
    showOnHomeCore: true,
    tagline: 'Consistent Facebook and Instagram presence with planned content calendars, creative design, and Reels.',
    description:
      'We help businesses maintain an active, credible presence on Facebook and Instagram through structured content calendars, post design, and short-form video editing.',
    intro:
      'Consistent social media builds familiarity and reinforces trust when potential customers look up your brand. AKITS handles strategy, monthly calendars, post graphics, Reels editing, captions, and page optimization.',
    benefits: [
      'Cohesive visual identity across every post and story',
      'Planned monthly content calendars aligned with business announcements',
      'Short-form Reels & Shorts editing for modern audience attention',
      'Professional captions and relevant hashtag organization',
    ],
    services: [
      {
        slug: 'facebook-page-management',
        name: 'Facebook Page Management',
        shortName: 'Facebook Management',
        description: 'Consistent publishing, page optimization, and visual updates for your business Facebook page.',
        benefits: ['Active brand presence', 'Clean page details', 'Consistent scheduling'],
      },
      {
        slug: 'instagram-account-management',
        name: 'Instagram Account Management',
        shortName: 'Instagram Management',
        description: 'Grid aesthetics, Reels publishing, Stories, and bio optimization tailored to your brand audience.',
        benefits: ['Cohesive feed layout', 'Reels & carousel cadence', 'Clear bio & link funnel'],
      },
      {
        slug: 'social-media-strategy',
        name: 'Social Media Strategy',
        shortName: 'Social Strategy',
        description: 'Content pillars, tone of voice, audience alignment, and platform-specific posting plans.',
        benefits: ['Purposeful content mix', 'Clear brand voice', 'Consistent monthly rhythm'],
      },
      {
        slug: 'social-media-content-planning',
        name: 'Social Media Content Planning',
        shortName: 'Content Planning',
        description: 'Mapping educational, promotional, and trust-building post topics ahead of each month.',
        benefits: ['Zero last-minute scrambling', 'Seasonal campaign alignment', 'Balanced messaging'],
      },
      {
        slug: 'social-media-post-design',
        name: 'Social Media Post Design',
        shortName: 'Post Design',
        description: 'Clean, branded single posts and multi-slide carousels built for mobile legibility.',
        benefits: ['Typography-led graphics', 'Brand color consistency', 'High mobile readability'],
      },
      {
        slug: 'reels-shorts-editing',
        name: 'Reels & Shorts Editing',
        shortName: 'Reels & Shorts',
        description: 'Vertical short-form video editing with clean pacing, subtitles, and brand framing.',
        benefits: ['Subtitled for sound-off viewing', 'Crisp transitions', 'Platform-ready 9:16 format'],
      },
      {
        slug: 'caption-writing',
        name: 'Caption Writing',
        shortName: 'Caption Writing',
        description: 'Clear, engaging captions structured with hooks, value points, and natural calls to action.',
        benefits: ['On-brand messaging', 'Clear call-to-action', 'Error-free copy'],
      },
      {
        slug: 'hashtag-research',
        name: 'Hashtag Research',
        shortName: 'Hashtag Research',
        description: 'Relevant industry and location-based hashtag sets organized by content pillar.',
        benefits: ['Niche & local relevance', 'Avoids spammy tags', 'Structured grouping'],
      },
      {
        slug: 'community-management',
        name: 'Community Management',
        shortName: 'Community Management',
        description: 'Organized comment monitoring and response workflows to keep your brand responsive.',
        benefits: ['Timely engagement', 'Consistent brand tone', 'Enquiry routing'],
      },
      {
        slug: 'social-media-growth-strategy',
        name: 'Social Media Growth Strategy',
        shortName: 'Growth Strategy',
        description: 'Combining organic content pillars with targeted Meta promotion for steady audience expansion.',
        benefits: ['Content + paid synergy', 'Format performance review', 'Iterative refinement'],
      },
      {
        slug: 'monthly-content-calendar',
        name: 'Monthly Content Calendar',
        shortName: 'Content Calendar',
        description: 'Structured monthly approval schedule outlining post dates, formats, copy, and creatives.',
        benefits: ['Full visibility upfront', 'Easy review & approval', 'Reliable publishing cadence'],
      },
      {
        slug: 'brand-page-optimization',
        name: 'Brand Page Optimization',
        shortName: 'Brand Page Optimization',
        description: 'Updating profile photos, cover banners, highlights, descriptions, and action buttons.',
        benefits: ['Professional first impression', 'Accurate contact links', 'Consistent bio messaging'],
      },
    ],
  },
  {
    id: 'branding-creative-design',
    code: 'E',
    slug: 'branding-creative-design',
    title: 'Branding & Creative Design',
    shortTitle: 'Branding & Design',
    icon: 'PenTool',
    showOnHomeCore: true,
    tagline: 'Cohesive logos, brand identity systems, UI/UX design, marketing collateral, and motion graphics.',
    description:
      'We craft clean visual identities, digital interfaces, print collateral, and promotional creatives that make your business look established and memorable.',
    intro:
      'Strong visual identity creates immediate confidence before a single word is read. AKITS provides end-to-end brand design, UI/UX interfaces, print brochures, advertising creatives, and promotional video editing.',
    benefits: [
      'Distinctive, scalable logo and color systems',
      'Consistent visual language across web, social, and print',
      'User-centered UI/UX design built for clarity and ease of use',
      'Print-ready and digital-ready asset exports',
    ],
    services: [
      {
        slug: 'logo-design',
        name: 'Logo Design',
        shortName: 'Logo Design',
        description: 'Clean, memorable vector logos engineered to work across websites, signage, and social avatars.',
        benefits: ['Vector SVG/PDF deliverables', 'Light & dark variations', 'Timeless geometric clarity'],
      },
      {
        slug: 'brand-identity-design',
        name: 'Brand Identity Design',
        shortName: 'Brand Identity',
        description: 'Complete brand guidelines including color palettes, typography systems, and visual usage rules.',
        benefits: ['Cohesive brand recognition', 'Reusable style guide', 'Consistent asset templates'],
      },
      {
        slug: 'business-card-design',
        name: 'Business Card Design',
        shortName: 'Business Cards',
        description: 'Minimalist, print-ready business card layouts aligned with your brand identity.',
        benefits: ['Print-ready bleed & trim files', 'Crisp typographic hierarchy', 'QR code readiness'],
      },
      {
        slug: 'company-profile-design',
        name: 'Company Profile Design',
        shortName: 'Company Profile',
        description: 'Structured digital and print company profile decks presenting capabilities and services cleanly.',
        benefits: ['Sales-ready PDF decks', 'Clear service breakdowns', 'Modern editorial layout'],
      },
      {
        slug: 'social-media-creative-design',
        name: 'Social Media Creative Design',
        shortName: 'Social Media Design',
        description: 'Custom campaign visuals, announcement graphics, and branded post templates.',
        benefits: ['Consistent feed aesthetics', 'Fast campaign turnaround', 'Multi-format exports'],
      },
      {
        slug: 'advertising-banner-design',
        name: 'Advertising Banner Design',
        shortName: 'Ad Banners',
        description: 'Display and social ad banners designed for clear messaging and high visual contrast.',
        benefits: ['Meta & Google Display sizes', 'Clear CTA placement', 'Clean visual hierarchy'],
      },
      {
        slug: 'marketing-poster-design',
        name: 'Marketing Poster Design',
        shortName: 'Marketing Posters',
        description: 'Promotional posters for events, offers, workshops, and local campaigns.',
        benefits: ['Print & WhatsApp share formats', 'Readable at a glance', 'Brand-consistent styling'],
      },
      {
        slug: 'brochure-design',
        name: 'Brochure Design',
        shortName: 'Brochure Design',
        description: 'Bi-fold, tri-fold, and multi-page product or institutional brochures.',
        benefits: ['Clean information layout', 'Print-ready CMYK preparation', 'Digital PDF sharing'],
      },
      {
        slug: 'flyer-design',
        name: 'Flyer Design',
        shortName: 'Flyer Design',
        description: 'Focused single-page promotional flyers for local campaigns and product highlights.',
        benefits: ['Scannable key points', 'Clear contact details', 'Print & digital variants'],
      },
      {
        slug: 'presentation-design',
        name: 'Presentation Design',
        shortName: 'Presentation Design',
        description: 'Clean pitch decks, corporate presentations, and structured slide systems.',
        benefits: ['Executive-ready layouts', 'Clear data visualization', 'Reusable master slides'],
      },
      {
        slug: 'ui-ux-design',
        name: 'UI/UX Design',
        shortName: 'UI/UX Design',
        description: 'Wireframing, design systems, and responsive interface design for websites and web applications.',
        benefits: ['Intuitive user flows', 'Accessible contrast & spacing', 'Developer-ready component specs'],
      },
      {
        slug: 'website-graphic-design',
        name: 'Website Graphic Design',
        shortName: 'Website Graphics',
        description: 'Custom SVG illustrations, hero visuals, feature diagrams, and interface graphics.',
        benefits: ['Lightweight crisp SVGs', 'Tailored to site palette', 'Zero generic stock clutter'],
      },
      {
        slug: 'promotional-video-editing',
        name: 'Promotional Video Editing',
        shortName: 'Video Editing',
        description: 'Polished brand promos, product showcases, and social highlight edits.',
        benefits: ['Clean pacing & color balance', 'Subtitles & lower thirds', 'Multi-platform aspect ratios'],
      },
      {
        slug: 'motion-graphics',
        name: 'Motion Graphics',
        shortName: 'Motion Graphics',
        description: 'Animated title cards, logo stings, and explainer visual overlays for digital campaigns.',
        benefits: ['Engaging visual explanations', 'Modern clean motion', 'Brand-matched typography'],
      },
    ],
  },
  {
    id: 'domain-hosting-infrastructure',
    code: 'F',
    slug: 'domain-hosting-infrastructure',
    title: 'Domain & Hosting',
    shortTitle: 'Domain & Hosting',
    icon: 'Server',
    showOnHomeCore: true,
    tagline: 'Reliable domain setup, cloud deployment, SSL security, business email, and ongoing site maintenance.',
    description:
      'We take the technical guesswork out of launching and maintaining your online infrastructure—from DNS and SSL configuration to cloud deployment and backups.',
    intro:
      'A great website still relies on properly configured domains, secure HTTPS certificates, clean DNS records, and dependable hosting. AKITS handles setup, migration, business email integration, and ongoing technical care.',
    benefits: [
      'Smooth domain, DNS, and SSL setup without downtime surprises',
      'Modern cloud deployment pipelines (Vercel, cloud VPS, managed hosts)',
      'Professional domain-based business email setup assistance',
      'Scheduled backups and foundational website security practices',
    ],
    services: [
      {
        slug: 'domain-registration-assistance',
        name: 'Domain Registration Assistance',
        shortName: 'Domain Setup',
        description: 'Guidance on selecting and registering clean, memorable domain names under your own ownership.',
        benefits: ['Client-owned domain accounts', 'Smart naming guidance', 'Renewal tracking setup'],
      },
      {
        slug: 'domain-configuration',
        name: 'Domain Configuration',
        shortName: 'Domain Configuration',
        description: 'Connecting domains to web hosting, cloud platforms, and subdomains cleanly.',
        benefits: ['www & apex redirects', 'Subdomain routing', 'Zero propagation confusion'],
      },
      {
        slug: 'hosting-setup',
        name: 'Hosting Setup',
        shortName: 'Hosting',
        description: 'Provisioning appropriate shared, VPS, or cloud hosting environments matched to your traffic.',
        benefits: ['Right-sized resources', 'Clean environment setup', 'Cost-conscious recommendations'],
      },
      {
        slug: 'website-deployment',
        name: 'Website Deployment',
        shortName: 'Deployment',
        description: 'Production builds, CI/CD GitHub-connected deployments, and launch verification.',
        benefits: ['Automated build checks', 'Zero-downtime updates', 'Clean production configs'],
      },
      {
        slug: 'ssl-configuration',
        name: 'SSL Configuration',
        shortName: 'SSL Configuration',
        description: 'Enforcing HTTPS encryption and valid SSL certificates across all pages and subdomains.',
        benefits: ['Browser padlock trust', 'SEO HTTPS compliance', 'Auto-renewal setup'],
      },
      {
        slug: 'business-email-setup',
        name: 'Business Email Setup',
        shortName: 'Business Email',
        description: 'Configuring domain-branded email addresses with proper SPF, DKIM, and MX records.',
        benefits: ['Professional you@company.com', 'Improved inbox deliverability', 'Clean DNS authentication'],
      },
      {
        slug: 'dns-management',
        name: 'DNS Management',
        shortName: 'DNS Management',
        description: 'Managing A, CNAME, MX, TXT, and verification records for websites, ads, and mail.',
        benefits: ['Domain verification for Meta/Google', 'Clean record hygiene', 'Fast troubleshooting'],
      },
      {
        slug: 'website-migration',
        name: 'Website Migration',
        shortName: 'Website Migration',
        description: 'Moving existing websites between hosting providers safely with minimal disruption.',
        benefits: ['Pre-migration backups', 'URL & asset verification', 'Smooth DNS cutover'],
      },
      {
        slug: 'cloud-deployment',
        name: 'Cloud Deployment',
        shortName: 'Cloud Deployment',
        description: 'Deploying modern React SPAs and Node.js applications on cloud infrastructure.',
        benefits: ['Edge CDN performance', 'Environment variable security', 'Scalable hosting'],
      },
      {
        slug: 'website-backup',
        name: 'Website Backup',
        shortName: 'Website Backup',
        description: 'Establishing regular code and database backup routines for peace of mind.',
        benefits: ['Version-controlled code', 'Scheduled recovery snapshots', 'Disaster readiness'],
      },
      {
        slug: 'website-security-configuration',
        name: 'Website Security Configuration',
        shortName: 'Security Setup',
        description: 'Implementing security headers, HTTPS enforcement, access hygiene, and dependency checks.',
        benefits: ['Reduced common vulnerabilities', 'Clean environment secrets', 'Regular safety reviews'],
      },
      {
        slug: 'ongoing-website-maintenance',
        name: 'Ongoing Website Maintenance',
        shortName: 'Ongoing Maintenance',
        description: 'Dedicated technical upkeep, small content edits, and platform health checks.',
        benefits: ['Long-term reliability', 'Prompt issue resolution', 'Steady site performance'],
      },
    ],
  },
  {
    id: 'business-growth-consulting',
    code: 'G',
    slug: 'business-growth-consulting',
    title: 'Business Growth & Consulting',
    shortTitle: 'Growth & Consulting',
    icon: 'TrendingUp',
    showOnHomeCore: true,
    tagline: 'Practical digital transformation, lead generation funnels, and conversion rate optimization.',
    description:
      'We partner with business owners to align website architecture, marketing funnels, automation tools, and conversion paths with real growth goals.',
    intro:
      'Technology and marketing only deliver value when tied to clear business workflows. AKITS works directly with founders and business managers to simplify digital strategy, structure lead funnels, and improve conversion rates.',
    benefits: [
      'Honest, practical guidance tailored to your business stage',
      'Connected website, SEO, social, and ad funnels instead of isolated efforts',
      'Clear conversion bottlenecks identified and fixed',
      'Scalable automation recommendations that save team time',
    ],
    services: [
      {
        slug: 'digital-transformation-consulting',
        name: 'Digital Transformation Consulting',
        shortName: 'Digital Consulting',
        description: 'Transitioning manual operations and offline visibility into connected digital systems.',
        benefits: ['Practical software roadmap', 'Eliminates disconnected tools', 'Phased adoption plan'],
      },
      {
        slug: 'online-business-strategy',
        name: 'Online Business Strategy',
        shortName: 'Online Strategy',
        description: 'Defining how your website, search presence, and social channels work together.',
        benefits: ['Clear channel priorities', 'Budget-conscious roadmap', 'Measurable milestones'],
      },
      {
        slug: 'lead-generation-strategy',
        name: 'Lead Generation Strategy',
        shortName: 'Lead Generation Strategy',
        description: 'Designing structured enquiry journeys from initial ad or search click to follow-up.',
        benefits: ['Clearer call-to-action paths', 'Qualification form design', 'Faster response readiness'],
      },
      {
        slug: 'business-website-consultation',
        name: 'Business Website Consultation',
        shortName: 'Website Consultation',
        description: 'Reviewing existing websites or planning new builds for messaging clarity and UX.',
        benefits: ['Actionable UX critique', 'Information hierarchy fixes', 'Tech stack guidance'],
      },
      {
        slug: 'digital-brand-positioning',
        name: 'Digital Brand Positioning',
        shortName: 'Brand Positioning',
        description: 'Clarifying your value proposition and visual tone so prospects understand why to choose you.',
        benefits: ['Differentiated messaging', 'Consistent service framing', 'Stronger first impression'],
      },
      {
        slug: 'online-reputation-management',
        name: 'Online Reputation Management',
        shortName: 'Reputation Management',
        description: 'Structuring review collection workflows and consistent responses across public profiles.',
        benefits: ['Organized feedback workflows', 'Professional response standards', 'Consistent profile details'],
      },
      {
        slug: 'marketing-funnel-development',
        name: 'Marketing Funnel Development',
        shortName: 'Marketing Funnel',
        description: 'Connecting awareness ads, landing pages, lead forms, and retargeting touchpoints.',
        benefits: ['Cohesive customer journey', 'Reduced drop-off friction', 'Clear stage metrics'],
      },
      {
        slug: 'customer-acquisition-strategy',
        name: 'Customer Acquisition Strategy',
        shortName: 'Customer Acquisition',
        description: 'Blending SEO, Google Search, Meta Ads, and referrals into a balanced growth mix.',
        benefits: ['Multi-channel resilience', 'Channel-fit evaluation', 'Focused budget allocation'],
      },
      {
        slug: 'conversion-rate-optimization',
        name: 'Conversion Rate Optimization',
        shortName: 'Conversion Optimization',
        description: 'Refining page layouts, copy, forms, and trust cues to turn more visitors into enquiries.',
        benefits: ['Higher value from existing traffic', 'Frictionless mobile forms', 'Data-informed layout tweaks'],
      },
      {
        slug: 'business-automation-consulting',
        name: 'Business Automation Consulting',
        shortName: 'Automation Consulting',
        description: 'Identifying repetitive enquiry, reporting, or operational workflows suited for software automation.',
        benefits: ['Reduced manual follow-ups', 'Better lead tracking', 'Custom integration plans'],
      },
    ],
  },
  {
    id: 'content-media-production',
    code: 'H',
    slug: 'content-media-production',
    title: 'Content & Media Production',
    shortTitle: 'Content & Media',
    icon: 'FileText',
    showOnHomeCore: false,
    tagline: 'Clear website copy, SEO articles, ad copywriting, and promotional video production.',
    description:
      'We produce structured written and visual content designed to explain your services clearly, support SEO visibility, and power social and ad campaigns.',
    intro:
      'Design and code perform best when paired with crisp, honest words and engaging visual media. AKITS writes website copy, SEO articles, social captions, and produces promotional videos and Reels.',
    benefits: [
      'Reader-friendly, jargon-free website and service copywriting',
      'Search-aligned blog articles structured around customer questions',
      'Persuasive, compliant advertising copy for Meta and Google Ads',
      'Short-form Reels, Shorts, and explainer video production',
    ],
    services: [
      {
        slug: 'professional-website-content',
        name: 'Professional Website Content',
        shortName: 'Website Content',
        description: 'Clear, structured copywriting for homepages, about pages, and detailed service pages.',
        benefits: ['Clear value communication', 'Consistent brand voice', 'Scannable web formatting'],
      },
      {
        slug: 'seo-blog-writing',
        name: 'SEO Blog Writing',
        shortName: 'SEO Blog Writing',
        description: 'Informative articles researched around industry topics and customer search questions.',
        benefits: ['Organic topic coverage', 'Clean heading structure', 'Internal link opportunities'],
      },
      {
        slug: 'social-media-copywriting',
        name: 'Social Media Copywriting',
        shortName: 'Social Copywriting',
        description: 'Hooks, carousel text, and captions written specifically for Facebook and Instagram engagement.',
        benefits: ['Concise mobile reading', 'Clear CTA prompts', 'Consistent tone'],
      },
      {
        slug: 'advertising-copywriting',
        name: 'Advertising Copywriting',
        shortName: 'Ad Copywriting',
        description: 'Primary text, headlines, and descriptions crafted for Meta Ads and Google Search campaigns.',
        benefits: ['Benefit-focused messaging', 'Multiple angles for testing', 'Policy-conscious phrasing'],
      },
      {
        slug: 'video-editing',
        name: 'Video Editing',
        shortName: 'Video Editing',
        description: 'Clean assembly, pacing, titles, and audio balancing for business and marketing videos.',
        benefits: ['Polished brand presentation', 'Crisp subtitles', 'Ready for web & social'],
      },
      {
        slug: 'promotional-video-creation',
        name: 'Promotional Video Creation',
        shortName: 'Promotional Videos',
        description: 'Short promotional edits highlighting products, services, or company capabilities.',
        benefits: ['Strong opening hooks', 'Clear visual storytelling', 'Ad-ready formats'],
      },
      {
        slug: 'reels-shorts-production',
        name: 'Reels & Shorts Production',
        shortName: 'Reels & Shorts',
        description: 'Vertical video packaging tailored to Instagram Reels, Facebook Reels, and YouTube Shorts.',
        benefits: ['9:16 mobile optimization', 'Dynamic captions', 'Consistent brand framing'],
      },
      {
        slug: 'product-photography-coordination',
        name: 'Product Photography Coordination',
        shortName: 'Product Photography',
        description: 'Planning shot lists, visual direction, and post-processing coordination for e-commerce and catalogs.',
        benefits: ['Consistent catalog look', 'Clean product presentation', 'Web-optimized exports'],
      },
      {
        slug: 'explainer-video-production',
        name: 'Explainer Video Production',
        shortName: 'Explainer Videos',
        description: 'Visual walkthroughs explaining software products, services, or onboarding workflows.',
        benefits: ['Simplifies complex offerings', 'Scripted clarity', 'Ideal for landing pages'],
      },
      {
        slug: 'brand-storytelling',
        name: 'Brand Storytelling',
        shortName: 'Brand Storytelling',
        description: 'Shaping your company narrative around real values, craft, and customer problem-solving.',
        benefits: ['Authentic brand voice', 'Memorable positioning', 'Stronger audience connection'],
      },
    ],
  },
];

/**
 * Dedicated hierarchical structure for the Mobile Interactive Core Services Tree.
 * Matches the exact requested tree structure, including nested Meta Ads and Google Ads branches.
 */
export const mobileServiceTree = [
  {
    id: 'tree-web-software',
    label: 'Website & Software Development',
    icon: 'Code2',
    slug: 'website-software-development',
    children: [
      { id: 'tree-biz-web', label: 'Business Websites', slug: 'business-website-development' },
      { id: 'tree-ecom-web', label: 'E-commerce Websites', slug: 'ecommerce-website-development' },
      { id: 'tree-custom-sw', label: 'Custom Software', slug: 'custom-software-development' },
      { id: 'tree-web-apps', label: 'Web Applications', slug: 'web-application-development' },
      { id: 'tree-web-maint', label: 'Website Maintenance', slug: 'website-maintenance' },
    ],
  },
  {
    id: 'tree-digital-marketing',
    label: 'Digital Marketing & Advertising',
    icon: 'Megaphone',
    slug: 'digital-marketing-advertising',
    children: [
      {
        id: 'tree-meta-ads',
        label: 'Meta Ads',
        slug: 'meta-ads-management',
        children: [
          { id: 'tree-fb-ads', label: 'Facebook Ads', slug: 'facebook-ads' },
          { id: 'tree-ig-ads', label: 'Instagram Ads', slug: 'instagram-ads' },
          { id: 'tree-lead-gen', label: 'Lead Generation', slug: 'lead-generation-campaigns' },
        ],
      },
      {
        id: 'tree-google-ads',
        label: 'Google Ads',
        slug: 'google-ads',
        children: [
          { id: 'tree-search-ads', label: 'Search Ads', slug: 'google-search-ads' },
          { id: 'tree-display-ads', label: 'Display Ads', slug: 'google-display-ads' },
          { id: 'tree-yt-ads', label: 'YouTube Ads', slug: 'youtube-advertising' },
        ],
      },
      { id: 'tree-remarketing', label: 'Remarketing', slug: 'remarketing-retargeting' },
    ],
  },
  {
    id: 'tree-seo',
    label: 'SEO & Online Visibility',
    icon: 'Search',
    slug: 'seo-online-visibility',
    children: [
      { id: 'tree-tech-seo', label: 'Technical SEO', slug: 'technical-seo' },
      { id: 'tree-local-seo', label: 'Local SEO', slug: 'local-seo' },
      { id: 'tree-onpage-seo', label: 'On-Page SEO', slug: 'on-page-seo' },
      { id: 'tree-gbp', label: 'Google Business Profile', slug: 'google-business-profile-optimization' },
    ],
  },
  {
    id: 'tree-social',
    label: 'Social Media Management',
    icon: 'Share2',
    slug: 'social-media-management',
    children: [
      { id: 'tree-fb-mgmt', label: 'Facebook Management', slug: 'facebook-page-management' },
      { id: 'tree-ig-mgmt', label: 'Instagram Management', slug: 'instagram-account-management' },
      { id: 'tree-cal', label: 'Content Calendar', slug: 'monthly-content-calendar' },
      { id: 'tree-reels', label: 'Reels & Shorts', slug: 'reels-shorts-editing' },
    ],
  },
  {
    id: 'tree-branding',
    label: 'Branding & Creative Design',
    icon: 'PenTool',
    slug: 'branding-creative-design',
    children: [
      { id: 'tree-logo', label: 'Logo Design', slug: 'logo-design' },
      { id: 'tree-brand-id', label: 'Brand Identity', slug: 'brand-identity-design' },
      { id: 'tree-sm-design', label: 'Social Media Design', slug: 'social-media-creative-design' },
      { id: 'tree-video-edit', label: 'Video Editing', slug: 'promotional-video-editing' },
    ],
  },
  {
    id: 'tree-domain-hosting',
    label: 'Domain & Hosting',
    icon: 'Server',
    slug: 'domain-hosting-infrastructure',
    children: [
      { id: 'tree-domain-setup', label: 'Domain Setup', slug: 'domain-registration-assistance' },
      { id: 'tree-hosting', label: 'Hosting', slug: 'hosting-setup' },
      { id: 'tree-deploy', label: 'Deployment', slug: 'website-deployment' },
      { id: 'tree-ssl', label: 'SSL Configuration', slug: 'ssl-configuration' },
    ],
  },
  {
    id: 'tree-growth',
    label: 'Business Growth & Consulting',
    icon: 'TrendingUp',
    slug: 'business-growth-consulting',
    children: [
      { id: 'tree-lead-strat', label: 'Lead Generation Strategy', slug: 'lead-generation-strategy' },
      { id: 'tree-dig-consult', label: 'Digital Consulting', slug: 'digital-transformation-consulting' },
      { id: 'tree-funnel', label: 'Marketing Funnel', slug: 'marketing-funnel-development' },
      { id: 'tree-cro', label: 'Conversion Optimization', slug: 'conversion-rate-optimization' },
    ],
  },
];

/**
 * Resolves either a category slug or an individual service slug into structured detail page data.
 */
export function findServiceOrCategoryBySlug(slug) {
  const categoryMatch = serviceCategories.find((cat) => cat.slug === slug);
  if (categoryMatch) {
    return {
      type: 'category',
      category: categoryMatch,
      item: categoryMatch,
      relatedServices: categoryMatch.services.slice(0, 6),
    };
  }

  for (const cat of serviceCategories) {
    const serviceMatch = cat.services.find((srv) => srv.slug === slug);
    if (serviceMatch) {
      const relatedServices = cat.services
        .filter((srv) => srv.slug !== slug)
        .slice(0, 4);
      return {
        type: 'service',
        category: cat,
        item: serviceMatch,
        relatedServices,
      };
    }
  }

  return null;
}

export function getAllServiceOptions() {
  const options = [];
  for (const cat of serviceCategories) {
    options.push(cat.title);
  }
  options.push('Meta Ads Management (Facebook & Instagram)');
  options.push('Google Ads & Search Campaigns');
  options.push('Complete Digital Presence Package');
  return options;
}
