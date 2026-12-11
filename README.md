# AKITS — Software & Digital Solutions

Official frontend web application for **AKITS** (Kharagpur, West Bengal, India) — a software development, web engineering, SEO, and digital marketing solutions company.

> *"Building Digital Experiences That Grow Businesses."*

---

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router DOM v7
- **Icons:** Lucide React
- **Motion:** Framer Motion
- **Forms & Validation:** React Hook Form + Zod (`@hookform/resolvers`)
- **HTTP Client:** Axios (prepared for future MERN backend integration)

---

## Key Features

- **Complete Service Catalog (Categories A–H):** Website & Software Development, Digital Marketing & Advertising (with dedicated Meta Ads coverage), SEO & Online Visibility, Social Media Management, Branding & Creative Design, Domain & Hosting, Business Growth & Consulting, and Content & Media Production.
- **Responsive Mobile Core Services Tree (`ServiceTree.jsx`):** Dedicated interactive expandable tree on mobile devices with nested Meta Ads and Google Ads hierarchies, smooth expand/collapse animations, connecting branch lines, and `>= 44px` touch targets.
- **Desktop Services Grid & Mega Menu:** Categorized cards and hover mega-menu on desktop and large tablets.
- **Dynamic Service & Portfolio Routes:** `/services/:slug` supports both category overviews and individual service pages (including `/services/meta-ads-management`); `/portfolio/:slug` presents concept architecture case blueprints.
- **Validated Enquiry Form (`ContactForm.jsx`):** Client-side Zod validation, loading/submission states, WhatsApp summary handoff, and clearly documented frontend demo mode.
- **SEO & Structured Data:** Dynamic page titles, meta descriptions, canonical URLs, Open Graph/Twitter meta tags, `robots.txt`, `sitemap.xml`, and JSON-LD schema (`Organization`, `ProfessionalService`, `BreadcrumbList`).
- **Vercel SPA Ready:** Configured with `vercel.json` rewrites for client-side routing.

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and update values as needed:

```bash
cp .env.example .env
```

Available variables:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SITE_URL=https://akits.in
VITE_CONTACT_EMAIL=aniteshkarak@gmail.com
VITE_CONTACT_PHONE=+91 8972460400
VITE_WHATSAPP_NUMBER=918972460400
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```text
akits-website/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── forms/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── portfolio/
│   │   └── services/
│   ├── data/
│   │   ├── company.js
│   │   ├── faq.js
│   │   ├── industries.js
│   │   ├── process.js
│   │   ├── projects.js
│   │   └── services.js
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Future MERN Backend Integration

`src/services/api.js` preconfigures an Axios client pointing to `VITE_API_BASE_URL`. Set `VITE_ENABLE_BACKEND=true` once the Node.js / Express.js / MongoDB backend is connected for `/api/enquiries`, `/api/services`, `/api/projects`, `/api/blogs`, and admin authentication.

---

## Deployment on Vercel

1. Push the repository to GitHub (never commit `.env` or secrets).
2. Import the repository in Vercel.
3. Build command: `npm run build` | Output directory: `dist`.
4. `vercel.json` handles SPA route rewrites automatically.
