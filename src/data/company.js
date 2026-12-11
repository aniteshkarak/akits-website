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
