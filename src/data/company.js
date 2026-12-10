/**
 * Centralized AKITS brand identity, contact configuration, and navigation metadata.
 * Update contact values via environment variables or directly here before deployment.
 */

const siteUrl = import.meta.env.VITE_SITE_URL || 'https://akits.in';
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'contact@akits.in';
const contactPhone = import.meta.env.VITE_CONTACT_PHONE || '+91 00000 00000';
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '910000000000';

export const company = {
  name: 'AKITS',
  fullName: 'AKITS — Software & Digital Solutions',
  shortTagline: 'Your Technology Partner for Digital Success.',
  mainTagline: 'Building Digital Experiences That Grow Businesses.',
  heroSupportingText:
    'From modern websites and custom software to SEO and digital advertising, AKITS helps businesses build their online presence and reach more customers.',
  introduction:
    'AKITS is a software and digital solutions company helping businesses establish their digital presence, connect with customers, generate leads, and grow through modern technology and digital marketing.',
  location: {
    city: 'Kharagpur',
    state: 'West Bengal',
    country: 'India',
    display: 'Kharagpur, West Bengal, India',
  },
  siteUrl,
  contact: {
    email: contactEmail,
    phone: contactPhone,
    whatsappNumber,
    whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      'Hello AKITS, I would like to discuss a software or digital marketing project.'
    )}`,
    isPlaceholderContact:
      !import.meta.env.VITE_CONTACT_EMAIL && !import.meta.env.VITE_CONTACT_PHONE,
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
