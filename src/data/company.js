/**
 * Centralized AKITS brand identity, founder details, contact configuration, and navigation metadata.
 */

const env = import.meta.env || {};
const siteUrl = env.VITE_SITE_URL || 'https://akits.in';
const contactEmail = env.VITE_CONTACT_EMAIL || 'aniteshkarak@gmail.com';
const rawPhone = '8972460400';
const phoneInternational = '+918972460400';
const phoneDisplay = env.VITE_CONTACT_PHONE || '+91 8972460400';
const whatsappNumber = env.VITE_WHATSAPP_NUMBER || '918972460400';
const whatsappPrefillMessage =
  'Hello AKITS, I would like to discuss a project. Please share more information about your services.';
const whatsappBaseUrl = `https://wa.me/${whatsappNumber}`;
const whatsappUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(whatsappPrefillMessage)}`;

export const company = {
  name: 'AKITS',
  brandName: 'AKITS',
  brandDescriptor: 'Software & Digital Solutions',
  fullName: 'Anitesh Karak IT Solution',
  founder: 'Anitesh Karak',
  designation: 'Founder',
  phone: rawPhone,
  phoneDisplay,
  phoneInternational,
  telHref: `tel:${phoneInternational}`,
  email: contactEmail,
  mailtoHref: `mailto:${contactEmail}`,
  whatsapp: whatsappBaseUrl,
  whatsappUrl,
  whatsappPrefillMessage,
  tagline: 'Building Digital Experiences That Grow Businesses.',
  shortTagline: 'Your Technology Partner for Digital Success.',
  mainTagline: 'Building Digital Experiences That Grow Businesses.',
  heroSupportingText:
    'From modern websites and custom software to SEO and digital advertising, AKITS helps businesses build their online presence and reach more customers.',
  introduction:
    'AKITS (Anitesh Karak IT Solution) is a software and digital solutions brand founded by Anitesh Karak, focused on helping businesses build a strong online presence through technology, creative solutions, and digital marketing.',
  location: {
    city: 'Kharagpur',
    state: 'West Bengal',
    country: 'India',
    display: 'Kharagpur, West Bengal, India',
  },
  siteUrl,
  contact: {
    email: contactEmail,
    mailtoHref: `mailto:${contactEmail}`,
    phone: phoneDisplay,
    phoneInternational,
    telHref: `tel:${phoneInternational}`,
    whatsappNumber,
    whatsapp: whatsappBaseUrl,
    whatsappUrl,
    whatsappPrefillMessage,
    availabilityNote: 'Monday – Saturday, 10:00 AM – 7:00 PM IST',
  },
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/aniteshkarak',
      configured: true,
    },
    {
      name: 'LinkedIn',
      url: '',
      configured: false,
    },
    {
      name: 'Instagram',
      url: '',
      configured: false,
    },
    {
      name: 'Facebook',
      url: '',
      configured: false,
    },
  ],
  pillars: [
    {
      title: 'Technology',
      description:
        'Clean, maintainable web applications and custom software built on modern frameworks and reliable cloud deployment practices.',
    },
    {
      title: 'Creativity',
      description:
        'Thoughtful UI/UX design, brand identity systems, and advertising creatives structured to communicate clearly with your audience.',
    },
    {
      title: 'Digital Visibility',
      description:
        'Search engine optimization, Google Business Profile readiness, and structured website architecture designed for discoverability.',
    },
    {
      title: 'Business Growth',
      description:
        'Targeted Meta Ads, Google Ads, and conversion-focused landing pages built to support measurable customer acquisition.',
    },
  ],
  whyChoose: [
    {
      title: 'Modern Technology',
      description:
        'Built with proven tools like React, Node.js, MongoDB, and Tailwind CSS for long-term maintainability and speed.',
      icon: 'Cpu',
    },
    {
      title: 'Business-Focused Solutions',
      description:
        'Every feature, page, and campaign is aligned with practical business goals such as enquiries, bookings, and customer clarity.',
      icon: 'Target',
    },
    {
      title: 'Responsive Development',
      description:
        'Interfaces are engineered mobile-first so visitors get a smooth experience across phones, tablets, and desktops.',
      icon: 'Smartphone',
    },
    {
      title: 'SEO-Ready Websites',
      description:
        'Semantic HTML, clean URL structure, metadata, schema markup, and fast loading foundations come standard.',
      icon: 'SearchCheck',
    },
    {
      title: 'Creative Digital Solutions',
      description:
        'From brand identity and social creatives to advertising copy and landing pages, design and engineering work together.',
      icon: 'Palette',
    },
    {
      title: 'Clear Communication',
      description:
        'Transparent milestones, honest technical explanations, and direct collaboration without confusing jargon.',
      icon: 'MessageSquare',
    },
    {
      title: 'Technical Support',
      description:
        'Post-launch maintenance, security updates, domain and DNS assistance, and ongoing optimization when you need it.',
      icon: 'LifeBuoy',
    },
  ],
  techStack: [
    { name: 'React', category: 'Frontend' },
    { name: 'JavaScript', category: 'Language' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express.js', category: 'Backend' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'Python', category: 'Backend / Automation' },
    { name: 'HTML5', category: 'Web Standards' },
    { name: 'CSS3', category: 'Styling' },
    { name: 'Tailwind CSS', category: 'UI System' },
    { name: 'MySQL', category: 'Database' },
    { name: 'GitHub', category: 'Version Control' },
    { name: 'Cloud Deployment', category: 'Infrastructure' },
  ],
  techEcosystem: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      items: [
        { id: 'react', name: 'React.js', label: 'Frontend Framework' },
        { id: 'javascript', name: 'JavaScript (ES6+)', label: 'Programming Language' },
        { id: 'html5', name: 'HTML5', label: 'Semantic Markup' },
        { id: 'css3', name: 'CSS3', label: 'Responsive Styling' },
        { id: 'tailwindcss', name: 'Tailwind CSS', label: 'Utility-First CSS' },
        { id: 'bootstrap', name: 'Bootstrap', label: 'UI Framework' },
        { id: 'vite', name: 'Vite', label: 'Build Tool & Bundler' },
        { id: 'framermotion', name: 'Framer Motion', label: 'Motion Library' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      items: [
        { id: 'nodejs', name: 'Node.js', label: 'Server Runtime' },
        { id: 'expressjs', name: 'Express.js', label: 'Backend Framework' },
        { id: 'python', name: 'Python', label: 'Backend & Scripting' },
        { id: 'restapi', name: 'REST APIs', label: 'API Architecture' },
        { id: 'jwt', name: 'JWT Authentication', label: 'Stateless Auth' },
        { id: 'prisma', name: 'Prisma ORM', label: 'Database ORM' },
      ],
    },
    {
      id: 'database',
      title: 'Database & Storage',
      items: [
        { id: 'mongodb', name: 'MongoDB', label: 'NoSQL Database' },
        { id: 'mysql', name: 'MySQL', label: 'Relational Database' },
        { id: 'postgresql', name: 'PostgreSQL', label: 'Relational Database' },
        { id: 'supabase', name: 'Supabase', label: 'Postgres & Auth Platform' },
        { id: 'redis', name: 'Redis', label: 'In-Memory Cache' },
      ],
    },
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning',
      items: [
        { id: 'numpy', name: 'NumPy', label: 'Numerical Computing' },
        { id: 'pandas', name: 'Pandas', label: 'Data Analysis' },
        { id: 'scikitlearn', name: 'Scikit-learn', label: 'Machine Learning' },
        { id: 'tensorflow', name: 'TensorFlow', label: 'Deep Learning' },
        { id: 'openai', name: 'OpenAI API', label: 'LLM Integration' },
        { id: 'tesseract', name: 'Tesseract OCR', label: 'Text Extraction (OCR)' },
      ],
    },
    {
      id: 'devtools',
      title: 'Development Tools',
      items: [
        { id: 'git', name: 'Git', label: 'Version Control' },
        { id: 'github', name: 'GitHub', label: 'Code Hosting' },
        { id: 'postman', name: 'Postman', label: 'API Testing' },
        { id: 'vscode', name: 'VS Code', label: 'Code Editor' },
        { id: 'docker', name: 'Docker', label: 'Containerization' },
        { id: 'linux', name: 'Linux', label: 'Server OS & CLI' },
      ],
    },
    {
      id: 'cloud',
      title: 'Cloud & Deployment',
      items: [
        { id: 'vercel', name: 'Vercel', label: 'Frontend & Edge Hosting' },
        { id: 'netlify', name: 'Netlify', label: 'Web Deployment' },
        { id: 'render', name: 'Render', label: 'Cloud App Hosting' },
        { id: 'cloudflare', name: 'Cloudflare', label: 'Cloud Infrastructure' },
        { id: 'githubactions', name: 'GitHub Actions', label: 'CI/CD Automation' },
        { id: 'aws', name: 'AWS', label: 'Cloud Services' },
      ],
    },
  ],
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services', hasMegaMenu: true },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Industries', to: '/industries' },
    { label: 'Our Process', to: '/process' },
    { label: 'Contact', to: '/contact' },
  ],
};
