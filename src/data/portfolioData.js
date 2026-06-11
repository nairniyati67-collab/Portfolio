export const personalInfo = {
  name: 'Niyati Balkrishna Nair',
  title: 'Python Backend & AI Engineer',
  email: 'nairniyati67@gmail.com',
  phone: '+91-6354737743',
  linkedin: 'https://linkedin.com/in/niyati-nair-420126304',
  linkedinDisplay: 'linkedin.com/in/niyati-nair-420126304',
  profileImage: '/profile.png',
  resumeUrl: '/resume.pdf',
  typewriterRoles: [
    'Backend Developer',
    'FastAPI Engineer',
    'AI & LLM Enthusiast',
    'Cloud & DevOps Learner',
  ],
}

export const aboutSummary = {
  paragraphs: [
    'Results-driven Python Backend & AI Engineer with 1+ year of hands-on experience designing scalable RESTful APIs, microservices architectures, and AI-powered backend systems using Python, FastAPI, and Django.',
    'Proficient in cloud deployment (Azure), containerization (Docker, Kubernetes), and relational/in-memory databases (PostgreSQL, Redis). Experienced in integrating Large Language Models (LLMs), prompt engineering, and intelligent data pipelines.',
    'Passionate about AI-powered backend solutions and production-grade systems. Seeking challenging opportunities at forward-thinking MNCs to deliver high-performance, secure, and production-grade solutions.',
  ],
}

export const stats = [
  { label: 'RESTful APIs Built', value: 15, suffix: '+' },
  { label: 'Projects Completed', value: 5, suffix: '+' },
  { label: 'Technologies Mastered', value: 25, suffix: '+' },
  { label: 'CGPA', value: 8.38, suffix: '/10', decimals: 2 },
]

export const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'SQL'],
    icon: 'Code2',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['FastAPI', 'Django', 'NumPy', 'Pandas'],
    icon: 'Layers',
    color: 'from-blue-500 to-indigo-500',
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'Redis'],
    icon: 'Database',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Cloud & DevOps',
    skills: ['Microsoft Azure', 'Docker', 'Kubernetes', 'Git', 'CI/CD Pipelines'],
    icon: 'Cloud',
    color: 'from-purple-500 to-violet-500',
  },
  {
    title: 'AI / ML',
    skills: ['Large Language Models (LLMs)', 'Prompt Engineering', 'AI Pipelines'],
    icon: 'Brain',
    color: 'from-pink-500 to-rose-500',
  },
  {
    title: 'Frontend (Basic)',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Express.js'],
    icon: 'Monitor',
    color: 'from-orange-500 to-amber-500',
  },
  {
    title: 'Tools & Platforms',
    skills: ['Prisma Schema', 'pgAdmin', 'DBeaver', 'Jira', 'Excel Processing', 'Load Testing'],
    icon: 'Wrench',
    color: 'from-slate-500 to-gray-500',
  },
]

export const experiences = [
  {
    role: 'Associate Software Developer',
    company: 'IT Idol Technologies',
    period: 'Jul 2025 – May 2026',
    type: 'Full-time',
    highlights: [
      'Architected and deployed 15+ scalable RESTful APIs using Python, FastAPI, and Django for real-time enterprise-grade applications, reducing API response latency by ~30%.',
      'Designed and optimized microservices architecture with PostgreSQL and Redis, improving query performance and system throughput across distributed services.',
      'Integrated Azure cloud services, Docker, and Kubernetes for CI/CD pipelines, enabling zero-downtime deployments across Dev, QA, and Production environments.',
      'Built AI-powered backend pipelines leveraging LLMs and prompt engineering for intelligent validation, automated failure analysis, and decision-making workflows.',
      'Implemented OAuth 2.0-based authentication & authorization and third-party API integrations, enhancing application security and interoperability.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'Softpulse Infotech',
    period: 'Apr 2024 – Oct 2024',
    type: 'Internship',
    highlights: [
      'Developed and maintained 10+ responsive, cross-browser-compatible web pages using HTML5, CSS3, JavaScript, PHP, and MySQL.',
      'Collaborated on full-stack development tasks including frontend (React.js) and backend (Express.js, Prisma Schema) integration, debugging, and database management.',
    ],
  },
]

/** Client / employment projects — brief overview only, no dedicated pages */
export const clientProjects = [
  {
    title: 'Intelligent Healthcare Evaluation Platform',
    role: 'Backend Developer — API design, LLM integration, Azure deployment',
    techStack: [
      'Python',
      'FastAPI',
      'React.js',
      'Azure',
      'LLMs',
      'Prompt Engineering',
      'PostgreSQL',
      'REST APIs',
      'Load Testing',
      'Jira',
    ],
    achievements: [
      'Built enterprise-grade backend APIs processing 500+ evaluation workflows with automated source-target comparison logic.',
      'Integrated LLMs and prompt engineering for AI-driven decision-making, improving validation accuracy and pass rates by ~25%.',
      'Managed Azure deployment pipelines across Dev/QA/Production environments with load testing and Jira-based project tracking.',
    ],
    gradient: 'from-cyan-500/20 via-blue-500/20 to-purple-500/20',
  },
  {
    title: 'Enterprise Article Management Platform',
    role: 'Backend Developer — REST API development, PostgreSQL optimization',
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'REST APIs', 'Backend Development'],
    achievements: [
      'Developed scalable backend APIs for a CMS handling 10,000+ article records with PostgreSQL-based metadata workflows.',
      'Optimized backend CRUD operations and API integrations, improving data processing efficiency and reducing workflow automation overhead.',
    ],
    gradient: 'from-blue-500/20 via-indigo-500/20 to-violet-500/20',
  },
]

/** Personal showcase projects — full case studies at /projects/:slug */
export const showcaseProjects = [
  {
    slug: 'iplan',
    title: 'IPlanPilot',
    subtitle: 'Employee Leave Management System / Full HRMS',
    tagline: 'Full-stack Human Resource Management System with 15+ modules, JWT/RBAC, and AI assistant.',
    description:
      'IPlanPilot is a production-grade HRMS built as a final-year project — React SPA frontend with FastAPI + PostgreSQL backend, covering leave management, attendance, onboarding, documents, and an optional AI assistant.',
    techStack: [
      'Python',
      'FastAPI',
      'React.js',
      'Vite',
      'PostgreSQL',
      'SQLAlchemy',
      'Pydantic',
      'JWT',
      'bcrypt',
      'Groq LLM',
    ],
    role: 'Full-Stack Developer — sole architect and implementer of frontend, backend API, database schema, and E2E test suite.',
    highlights: [
      'Architected 54 REST endpoints across 15+ HR modules with JWT authentication and HR/employee role-based access control.',
      'Engineered leave approval workflows, attendance tracking, document management, and HR onboarding with soft-delete auditing.',
      'Built optional AI assistant with Groq/OpenAI integration and rule-based fallback for HRMS-aware responses.',
      'Automated 38 E2E API smoke tests covering auth, RBAC, leave flows, and password reset workflows.',
    ],
    gradient: 'from-indigo-500/30 via-blue-500/20 to-cyan-500/20',
    accent: 'indigo',
    heroImage: '/projects/iplan/favicon.svg',
    githubUrl: null,
    demoUrl: null,
    caseStudy: {
      overview:
        'IPlanPilot is a three-tier web application designed to digitize core HR operations for small-to-medium organizations. The system separates HR administrators from employees with distinct dashboards, permissions, and workflows while maintaining a unified PostgreSQL data model.',
      features: [
        { title: 'Authentication & RBAC', detail: 'JWT bearer tokens, bcrypt password hashing, HR vs employee roles, forced password change, HR-mediated reset flow.' },
        { title: 'Leave Management', detail: 'Apply, approve/reject, balance tracking, soft-delete cancellations — the core module this project originated from.' },
        { title: 'Attendance & Time Logs', detail: 'Monthly attendance view, clock in/out, regularization requests, work-session tracking.' },
        { title: 'HR Onboarding', detail: 'HR creates employee accounts, assigns privileges, and manages team directory.' },
        { title: 'Documents & Profile', detail: 'File upload/download with role-scoped visibility; employee education, experience, and skills CRUD.' },
        { title: 'AI Assistant', detail: 'Context-aware HRMS help via Groq (llama-3.3-70b) or OpenAI with intelligent rule-based fallback.' },
      ],
      architecture: `Browser (React SPA, Vite :5173)
        ↕  /api proxy (JSON)
FastAPI Backend (:8001)
        ↕  SQLAlchemy ORM
PostgreSQL (iplanpilot DB)`,
      architectureLayers: [
        { layer: 'Presentation', tech: 'React 18, React Router 7, Vite 6, CSS design system with light/dark themes' },
        { layer: 'Application', tech: 'FastAPI, Pydantic validation, JWT auth, 54 REST endpoints' },
        { layer: 'Data', tech: 'PostgreSQL, SQLAlchemy 2.0 ORM, soft-delete via deleted_at columns' },
      ],
      implementation: [
        'Monolithic route file organized by OpenAPI tags — Authentication, Leave, Attendance, Profile, HR Onboarding, AI Assistant, and more.',
        'DashboardLayout shell polls /api/dashboard and /api/me, enforces must_change_password modal, and shares state via React Router Outlet context.',
        'Schema sync utility adds missing columns to existing databases since create_all does not ALTER tables.',
        'Vite dev proxy returns helpful 502 JSON when backend is offline, guiding developers to npm run backend.',
      ],
      challenges: [
        'Designing RBAC that scopes data per role without over-fetching — solved with server-side _require_hr() guards and client-side nav filtering.',
        'Maintaining audit trails on user-created records while allowing logical deletion — implemented soft-delete pattern across all modules.',
        'Providing AI assistance without mandatory API keys — built three-tier fallback: Groq → OpenAI → rule-based local replies.',
      ],
      outcomes: [
        '54 REST endpoints with interactive Swagger docs at /docs',
        '38 automated E2E API tests (npm run test:api)',
        '15+ functional HR modules ready for viva demonstration',
        'Clean three-tier architecture documented for academic evaluation',
      ],
      gallery: [
        { src: '/projects/iplan/favicon.svg', alt: 'IPlanPilot application icon', caption: 'IPlanPilot brand icon' },
      ],
    },
  },
  {
    slug: 'brew-haven',
    title: 'Brew Haven Coffee Shop',
    subtitle: 'Coffee Shop Management System',
    tagline: 'Full-stack e-commerce platform with menu browsing, cart, orders, and admin dashboard.',
    description:
      'Brew Haven is a complete coffee shop management system — FastAPI serves both the REST API and vanilla HTML/CSS/JS frontend from a single Uvicorn process, with JWT auth and role-based admin/customer dashboards.',
    techStack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Pydantic',
      'JWT',
      'bcrypt',
      'HTML5',
      'CSS3',
      'JavaScript',
    ],
    role: 'Full-Stack Developer — designed database schema, REST API, authentication, and responsive coffee-themed frontend.',
    highlights: [
      'Built complete e-commerce flow: menu browse → cart → checkout → order tracking with real-time stock validation.',
      'Implemented JWT + RBAC with separate admin and customer dashboards, inventory management, and order status workflow.',
      'Designed coffee-themed responsive UI with toast notifications, loading states, and mobile hamburger navigation.',
      'Structured layered backend: Routers → Pydantic Schemas → SQLAlchemy Models with dependency-injected auth.',
    ],
    gradient: 'from-amber-500/30 via-orange-500/20 to-rose-500/20',
    accent: 'amber',
    heroImage: '/projects/brew-haven/interior/hero.jpg',
    githubUrl: 'https://github.com/nairniyati67-collab/brew-haven-coffee-shop',
    demoUrl: null,
    caseStudy: {
      overview:
        'Brew Haven Coffee Shop is a full-stack mini project demonstrating end-to-end web development — from PostgreSQL schema design through REST API implementation to a polished multi-page frontend. A single FastAPI process serves both API routes and static HTML pages.',
      features: [
        { title: 'Authentication', detail: 'Register, login, logout, profile update, JWT stored in localStorage, role-based redirects.' },
        { title: 'Coffee Menu', detail: 'Browse, search, filter by category, product detail pages with image mapping.' },
        { title: 'Shopping Cart', detail: 'Add/update/remove items with live stock validation and running totals.' },
        { title: 'Order Management', detail: 'Place orders from cart, track status (pending → preparing → completed), cancel with stock restore.' },
        { title: 'Favorites', detail: 'Customers save and manage favorite coffee items from their dashboard.' },
        { title: 'Admin Dashboard', detail: 'Stats (users, orders, revenue, products), recent orders, full inventory CRUD.' },
      ],
      architecture: `Browser (HTML/CSS/JS + localStorage JWT)
        ↕  REST API (JSON)
FastAPI Routers → Pydantic → SQLAlchemy
        ↕
PostgreSQL (users, coffee_products, cart, orders, favorites)
        +
Static file mount (frontend/*.html)`,
      architectureLayers: [
        { layer: 'Frontend', tech: 'Multi-page app (MPA) — separate HTML pages, shared api.js/auth.js/cart.js modules' },
        { layer: 'Backend', tech: 'FastAPI with 6 routers: auth, coffee, cart, orders, favorites, admin' },
        { layer: 'Database', tech: 'PostgreSQL with auto-create on startup + optional brew_haven.sql seed script' },
      ],
      implementation: [
        'Single-server deployment: FastAPI mounts frontend/ as StaticFiles with html=True on port 8000.',
        'Dual image path mapping in backend (coffee_images.py) and frontend (images.js) keyed by product name.',
        'Stock management: cart validates availability, orders decrement stock, cancellations restore inventory.',
        'Coffee-themed CSS design system with Playfair Display + Poppins fonts, responsive hamburger nav, toast notifications.',
      ],
      challenges: [
        'Coordinating image paths between backend seed data and frontend display — solved with COFFEE_IMAGE_MAP and fix_all_images() sync.',
        'Handling order cancellation edge cases — only pending/preparing orders restore stock to prevent inventory drift.',
        'Building a polished UI without a frontend framework — achieved with ~1100 lines of custom CSS and modular vanilla JS.',
      ],
      outcomes: [
        'Complete e-commerce lifecycle from menu to fulfilled order',
        'Auto-generated Swagger docs at /docs and ReDoc at /redoc',
        'Role-separated admin and customer experiences',
        'Open-source on GitHub for portfolio demonstration',
      ],
      gallery: [
        { src: '/projects/brew-haven/interior/hero.jpg', alt: 'Brew Haven coffee shop hero', caption: 'Hero section' },
        { src: '/projects/brew-haven/interior/full.jpg', alt: 'Brew Haven interior', caption: 'Shop interior' },
        { src: '/projects/brew-haven/coffee/latte.jpg', alt: 'Latte coffee', caption: 'Menu — Latte' },
        { src: '/projects/brew-haven/coffee/cappuccino.jpg', alt: 'Cappuccino coffee', caption: 'Menu — Cappuccino' },
        { src: '/projects/brew-haven/coffee/cold-brew.jpg', alt: 'Cold brew coffee', caption: 'Menu — Cold Brew' },
        { src: '/projects/brew-haven/interior/bar.jpg', alt: 'Coffee bar', caption: 'Coffee bar area' },
      ],
    },
  },
]

export function getShowcaseProject(slug) {
  return showcaseProjects.find((p) => p.slug === slug) ?? null
}

export const education = {
  degree: 'B.E. in Computer Engineering',
  period: 'Sep 2023 – May 2026',
  cgpa: '8.38 / 10',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const floatingTechIcons = [
  { name: 'Python', emoji: '🐍', delay: 0 },
  { name: 'FastAPI', emoji: '⚡', delay: 0.5 },
  { name: 'Docker', emoji: '🐳', delay: 1 },
  { name: 'Azure', emoji: '☁️', delay: 1.5 },
  { name: 'PostgreSQL', emoji: '🐘', delay: 2 },
  { name: 'React', emoji: '⚛️', delay: 2.5 },
  { name: 'Kubernetes', emoji: '☸️', delay: 3 },
]

export const futureSections = [
  {
    title: 'Certifications',
    description: 'Professional certifications and credentials will be showcased here soon.',
    icon: 'Award',
  },
  {
    title: 'Blog',
    description: 'Technical articles on backend engineering, AI, and cloud architecture coming soon.',
    icon: 'BookOpen',
  },
]
