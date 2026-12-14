// ============================================================
//  PORTFOLIO DATA — Muhammad Nouraiz
//  Edit this single file to update all content on the site.
// ============================================================

import orenBlogImg      from "../assets/projects/oren-blog.png";
import gearhiveStoreImg from "../assets/projects/gearhive-store.png";
import gearhiveAdminImg from "../assets/projects/gearhive-admin.png";
import currencyImg      from "../assets/projects/currency-converter.png";
import passwordImg      from "../assets/projects/password-generator.png";
import threadlineImg    from "../assets/projects/threadline.jpg";

export const OWNER = {
  name: "Nouraiz",
  fullName: "Muhammad Nouraiz",
  handle: "nouraiz",
  role: "Software Engineer",
  tagline: "I build full-stack web & mobile products — from SOW to shipped release.",
  bio: [
    "Software Engineer building full-stack web and mobile applications with Angular, React, Next.js, React Native, Node.js and FastAPI.",
    "I currently develop SaaS products for property management, e-learning and banking clients at FineIT — owning modules end to end, from client SOWs and wireframes to tested releases.",
    "Outside of code: badminton, the gym, gaming and anime.",
  ],
  email: "muhammadnouraiz842@gmail.com",
  location: "Islamabad, Pakistan",
  phone: "+92 308-0636522",
  resume: "/Muhammad_Nouraiz_Resume.pdf",
  status: "Associate SaaS Products Developer @ FineIT",
};

export const STATS = [
  { value: "10+",    label: "modules shipped in ~2 months" },
  { value: "4",      label: "SaaS products in production" },
  { value: "~1,030", label: "automated tests written" },
  { value: "3",      label: "companies, 1.5 yrs experience" },
];

export const SOCIAL_LINKS = [
  { label: "GitHub",    href: "https://github.com/muhammadnouraiz",          icon: "github"    },
  { label: "LinkedIn",  href: "https://www.linkedin.com/in/muhammadnouraiz", icon: "linkedin"  },
  { label: "Instagram", href: "https://www.instagram.com/withonly_nouraiz",  icon: "instagram" },
  { label: "X",         href: "https://x.com/m_nouraiz_786",                 icon: "twitter"   },
];

export const NAV_LINKS = [
  { label: "about",      href: "#about"      },
  { label: "experience", href: "#experience" },
  { label: "work",       href: "#work"       },
  { label: "projects",   href: "#projects"   },
  { label: "skills",     href: "#skills"     },
  { label: "certs",      href: "#certs"      },
  { label: "contact",    href: "#contact"    },
];

// ── Work experience (newest first) ─────────────────────────────
export const EXPERIENCE = [
  {
    company: "FineIT (Pvt) Limited",
    role: "Associate SaaS Products Developer",
    period: "Sep 2026 — Present",
    location: "Islamabad",
    current: true,
    summary: "Delivered 10+ modules in about two months across four SaaS products, from client SOWs and wireframes to tested releases.",
    points: [
      "Property Hive — lease Amendment & Assignment with e-signature and KYC, Direct Debit rent collection, overdue-rent reminder engine, Tenant Portal, Parking and more.",
      "Property Hive Tenant App — sole developer of the React Native app: biometric payments, AI leasing assistant, English/Arabic (RTL), ~1,030 tests.",
      "Hive Learning — Staff Meetings over Zoom, recurring classes, multi-account Vimeo, manual payments with a Stripe toggle, Thinkific migration.",
      "ContractIQ — end-to-end Litigation module, 5 MIS reports and a Board & Committee Pack with SHA-256 integrity checks.",
    ],
    stack: ["Angular 19", "React Native", "Next.js", "Node.js", "FastAPI", "PostgreSQL", "Prisma"],
  },
  {
    company: "ZazaByte Tech Solutions",
    role: "MERN Stack Developer",
    period: "Jan 2026 — Sep 2026",
    location: "Remote",
    points: [
      "Built full-stack MERN features — React.js / Next.js UIs on Node.js / Express REST APIs and MongoDB — with zero missed deadlines.",
      "Built and maintained a reusable component library with cross-browser testing, cutting UI-related bug reports by ~20%.",
      "SilkRoute4Tours: a Next.js + Prisma travel booking platform with a Framer Motion design system and a secure admin control center for real-time bookings.",
    ],
    stack: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Prisma"],
  },
  {
    company: "OraDigitals",
    role: "Front-End Developer Intern",
    period: "Jun 2025 — Aug 2025",
    location: "Okara",
    points: [
      "Converted UI/UX designs into pixel-perfect React components for OIMS, an enterprise HRMS platform.",
      "Built real-time employee dashboards with third-party APIs and tuned state to cut data-retrieval latency.",
      "Resolved 15+ production bugs and shipped 10+ reusable React components within the design system.",
    ],
    stack: ["React", "REST APIs", "Tailwind CSS"],
  },
];

// ── Professional work (client projects — no public links) ──────
export const WORK = [
  {
    name: "property-hive",
    title: "Property Hive",
    kind: "Property & lease management platform · UAE",
    description: "Runs the full tenancy life cycle for UAE real-estate firms — properties, leasing, e-signing, rent collection, maintenance and move-out — with a staff app, tenant portal and AI assistant.",
    highlights: [
      "Lease Amendment & Assignment with email e-signature, KYC and automatic lease updates",
      "Automated Direct Debit rent collection with bank-file processing",
      "Staged overdue-rent reminder engine with promise-to-pay and suppression",
      "Tenant Portal, Facility Mgmt, Statement of Account, Revenue Forecast, Parking",
    ],
    stack: ["Angular 19", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "node-cron", "Gemini", "Didit KYC"],
  },
  {
    name: "property-hive-mobile",
    title: "Property Hive Tenant App",
    kind: "Cross-platform mobile app · Android & iOS",
    description: "Tenants pay rent, track repairs, view their lease, book facilities and chat with an AI leasing assistant. Built end to end as the sole developer.",
    highlights: [
      "Payments with fingerprint / Face ID confirmation",
      "English & Arabic with full right-to-left layout, light & dark themes",
      "AI leasing assistant chat",
      "~1,030 automated tests and Android builds via Expo EAS",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Expo Router", "TanStack Query", "Zustand", "Jest"],
  },
  {
    name: "hive-learning",
    title: "Hive Learning",
    kind: "Learning management system · UK education org",
    description: "A custom LMS that replaced a Thinkific setup: courses, enrolment, live Zoom classes with recordings and attendance, quizzes, certificates and payments across five roles.",
    highlights: [
      "Staff Meetings end to end — Zoom invites, recording, attendance",
      "Recurring classes and recording-based attendance with a 50% rule",
      "Multi-account Vimeo storage with domain-locked privacy",
      "Manual payments with a Stripe on/off switch, Thinkific data migration",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Celery", "Redis", "Next.js", "Zoom API", "Vimeo", "Stripe"],
  },
  {
    name: "contractiq",
    title: "ContractIQ",
    kind: "Contract & litigation management · Banking",
    description: "An enterprise system that runs a commercial bank's legal function: contracts, litigation cases, legal matters and board reporting.",
    highlights: [
      "End-to-end Litigation module: intake, hearing diary, financial exposure, Legal Hold",
      "Separation-of-duties approval workflows",
      "5 MIS reports and a quarterly Board & Committee Pack with SHA-256 integrity checks",
      "AI-generated case summaries",
    ],
    stack: ["Angular 19", "Node.js", "Express", "Prisma", "JWT", "RBAC", "AI"],
  },
  {
    name: "silkroute4tours",
    title: "SilkRoute4Tours",
    kind: "Travel booking platform · ZazaByte",
    description: "A premium travel booking platform for destinations across Gilgit-Baltistan and northern Pakistan.",
    highlights: [
      "Framer Motion design system",
      "Secure admin control center for real-time bookings",
    ],
    stack: ["Next.js", "Prisma", "MongoDB", "Framer Motion"],
  },
];

// ── Personal projects ──────────────────────────────────────────
export const PROJECTS = [
  {
    id: 6,
    title: "Threadline",
    description: "Work log where a Claude Code /worklog command turns your git activity into daily entries.",
    image: threadlineImg,
    tags: ["Angular", "Express", "TypeScript", "PostgreSQL", "Prisma", "Vercel"],
    liveUrl: null,
    githubUrl: "https://github.com/muhammadnouraiz/ThreadLine",
  },
  {
    id: 1,
    title: "Oren Blog",
    description: "Full-stack blogging platform with auth, role-based access control and full CRUD — users can edit and delete only their own posts.",
    image: orenBlogImg,
    tags: ["React", "Redux Toolkit", "Appwrite", "Tailwind"],
    liveUrl: "https://oren-blog-chi.vercel.app/",
    githubUrl: "https://github.com/muhammadnouraiz/Oren-Blog",
  },
  {
    id: 2,
    title: "GearHive — Store",
    description: "E-commerce storefront for tech gear with a Redux Toolkit cart, live subtotals and a simulated checkout.",
    image: gearhiveStoreImg,
    tags: ["React", "Redux Toolkit", "Appwrite", "Tailwind"],
    liveUrl: "https://gearhive-store.vercel.app/",
    githubUrl: "https://github.com/muhammadnouraiz/GearHive-Store",
  },
  {
    id: 3,
    title: "GearHive — Admin",
    description: "Protected admin dashboard: product CRUD, image storage, order tracking and automatic stock decrement on purchase.",
    image: gearhiveAdminImg,
    tags: ["React", "Redux Toolkit", "Appwrite"],
    liveUrl: "https://gearhive-admin.vercel.app/",
    githubUrl: "https://github.com/muhammadnouraiz/GearHive-Admin",
    adminNote: "Email: gearhiveofficial@gmail.com  |  Password: gearhive12345",
  },
  {
    id: 4,
    title: "Currency Converter",
    description: "Real-time exchange rates from an external REST API with async/await and a clean, minimal UI.",
    image: currencyImg,
    tags: ["React", "REST APIs"],
    liveUrl: null,
    githubUrl: "https://github.com/muhammadnouraiz/React_Projects/tree/main/Currency%20Project/currency_converter",
  },
  {
    id: 5,
    title: "Password Generator",
    description: "Configurable generator for strong passwords — length, symbols, numbers and case mix.",
    image: passwordImg,
    tags: ["React", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/muhammadnouraiz/React_Projects/tree/main/Password_Generator/password_generator",
  },
];

// ── Skills (grouped like the resume) ───────────────────────────
export const SKILL_GROUPS = [
  { key: "languages", items: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL", "HTML5", "CSS3"] },
  { key: "frontend",  items: ["Angular", "React", "Next.js", "Redux Toolkit", "Tailwind CSS"] },
  { key: "mobile",    items: ["React Native", "Expo", "Expo Router", "TanStack Query", "Zustand"] },
  { key: "backend",   items: ["Node.js", "Express", "FastAPI", "REST APIs", "JWT", "RBAC", "Celery"] },
  { key: "databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma ORM"] },
  { key: "tools",     items: ["Git", "GitHub", "Jest", "Vercel", "Expo EAS", "Stripe", "Zoom API", "Google Gemini", "Agile / Scrum"] },
  { key: "ai_tools",  items: ["Claude Code", "Codex", "Gemini", "Antigravity", "Copilot"] },
];

// ── Certifications — add new ones here ─────────────────────────
//    file: certificate image (.jpg/.png) or .pdf placed in public/certs/
//    url:  optional link to the online credential
export const CERTIFICATIONS = [
  { title: "Meta Front-End Developer",                issuer: "Meta · Coursera",   year: "Dec 2026", file: "/certs/meta-front-end-developer.pdf",  url: "https://coursera.org/verify/professional-cert/CUHAVU3SVTDD" },
  { title: "Google Project Management",               issuer: "Google · Coursera", year: "Nov 2026", file: "/certs/google-project-management.pdf", url: "https://coursera.org/verify/professional-cert/4C0UYQVRH6IT" },
  { title: "React and Redux",                         issuer: "KnowledgeGate",     year: "Feb 2026", file: "/certs/knowledgegate-react-redux.pdf", url: "" },
  { title: "JavaScript Algorithms & Data Structures", issuer: "freeCodeCamp",      year: "Oct 2025", file: "/certs/fcc-javascript-algorithms.jpg",  url: "https://freecodecamp.org/certification/muhammad_nouraiz/javascript-algorithms-and-data-structures-v8" },
  { title: "Responsive Web Design",                   issuer: "freeCodeCamp",      year: "Aug 2025", file: "/certs/fcc-responsive-web-design.jpg",  url: "https://freecodecamp.org/certification/muhammad_nouraiz/responsive-web-design" },
];

export const EDUCATION = {
  school: "University of Engineering & Technology (UET), Taxila",
  degree: "BS Software Engineering",
  cgpa: "3.09 / 4.00",
  completed: "July 2026",
};
