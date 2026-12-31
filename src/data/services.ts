export type ServiceItem = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  icon:
    | "Building2"
    | "Rocket"
    | "UserSquare2"
    | "Layers"
    | "Sparkles"
    | "LayoutDashboard"
    | "Webhook"
    | "Monitor";
  shortSummary: string;
  description: string;
  problemsSolved: string[];
  benefits: string[];
  deliverables: string[];
  technologies: string[];
};

export const services: ServiceItem[] = [
  {
    id: "business-website-development",
    index: "01",
    title: "Business Website Development",
    shortTitle: "Business Websites",
    icon: "Building2",
    shortSummary:
      "Modern, responsive business websites that establish online presence and communicate business value.",
    description:
      "Modern, responsive business websites that establish online presence and communicate business value clearly to prospective customers across desktop and mobile devices.",
    problemsSolved: [
      "Outdated or non-responsive websites that lose credibility on mobile devices",
      "Unclear messaging that leaves visitors unsure what your business offers",
      "Slow, hard-to-maintain templates that restrict future updates",
    ],
    benefits: [
      "Clear, trustworthy online presence aligned with your brand",
      "Mobile-first layouts designed for readability and usability",
      "Structured inquiry paths that make it easy to contact you",
    ],
    deliverables: [
      "Responsive multi-page or multi-section website",
      "On-page SEO metadata, sitemap, and Open Graph setup",
      "Validated contact form / WhatsApp inquiry integration",
      "Deployment setup and clean source code handoff",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "landing-page-development",
    index: "02",
    title: "Landing Page Development",
    shortTitle: "Landing Pages",
    icon: "Rocket",
    shortSummary:
      "Conversion-focused landing pages for products, services, campaigns, and startups.",
    description:
      "Conversion-focused landing pages for products, services, campaigns, and startups — engineered to guide visitors from first impression to action without clutter.",
    problemsSolved: [
      "Campaign traffic landing on generic pages with no clear call to action",
      "Dense text walls that fail to highlight core product value quickly",
      "Inconsistent mobile rendering that harms paid or social referrals",
    ],
    benefits: [
      "Focused narrative structure built around a single clear objective",
      "Fast-loading, responsive frontend tailored to global visitors",
      "Clean reusable sections ready for future campaign iterations",
    ],
    deliverables: [
      "Conversion-structured hero, value props, and CTA flow",
      "Responsive desktop, tablet, and mobile layouts",
      "Lead capture form or direct messaging integration",
      "Performance and SEO meta configuration",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    id: "portfolio-website-development",
    index: "03",
    title: "Portfolio Website Development",
    shortTitle: "Portfolio Websites",
    icon: "UserSquare2",
    shortSummary:
      "Professional portfolios for individuals, professionals, creators, and businesses.",
    description:
      "Professional portfolios for individuals, professionals, creators, and businesses designed to present work cleanly, reinforce credibility, and simplify client outreach.",
    problemsSolved: [
      "Relying solely on scattered social links or static PDF resumes",
      "Generic templates that fail to showcase projects and problem-solving clearly",
      "Friction for potential clients trying to reach out or evaluate capabilities",
    ],
    benefits: [
      "Distinctive personal or studio presence under your own domain",
      "Structured case-study layouts that highlight real work effectively",
      "Easy-to-edit data files so adding new projects stays simple",
    ],
    deliverables: [
      "Custom dark/light portfolio design system",
      "Reusable project showcase and detail page templates",
      "Direct contact, email, and social link integration",
      "SEO metadata and social sharing preview cards",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "full-stack-web-applications",
    index: "04",
    title: "Full-Stack Web Applications",
    shortTitle: "Full-Stack Web Apps",
    icon: "Layers",
    shortSummary:
      "Complete web applications with frontend, backend, databases, authentication, and integrations.",
    description:
      "Complete web applications with frontend, backend, databases, authentication, and third-party integrations tailored around your real business workflows.",
    problemsSolved: [
      "Manual workflows spread across spreadsheets, documents, and email threads",
      "Off-the-shelf tools that do not match how your business actually operates",
      "Disconnected frontend and backend pieces that are hard to maintain",
    ],
    benefits: [
      "Cohesive architecture connecting user interfaces directly to structured data",
      "Secure server-side validation and clean API contracts",
      "Maintainable codebase prepared for ongoing feature growth",
    ],
    deliverables: [
      "Responsive frontend application and interactive user flows",
      "Backend REST APIs, database schema, and authentication setup",
      "Third-party integrations and form/error handling",
      "Deployment configuration and documentation",
    ],
    technologies: ["Next.js", "Node.js", "Python", "FastAPI", "PostgreSQL", "MongoDB"],
  },
  {
    id: "saas-development",
    index: "05",
    title: "SaaS Development",
    shortTitle: "SaaS Development",
    icon: "Sparkles",
    shortSummary:
      "Scalable software-as-a-service applications with user interfaces, backend systems, and subscription-ready architecture when required.",
    description:
      "Scalable software-as-a-service applications with user interfaces, backend systems, and subscription-ready architecture when required — built to take product ideas from concept toward launch.",
    problemsSolved: [
      "Difficulty translating a product idea into structured software architecture",
      "Fragile prototypes that become painful to extend after early user feedback",
      "Unclear onboarding flows that confuse new users on first visit",
    ],
    benefits: [
      "Modular UI and backend foundations designed for iterative product releases",
      "Clean workspace, account, and onboarding interfaces",
      "Subscription- and API-ready structure when your business model calls for it",
    ],
    deliverables: [
      "Product interface, navigation shell, and core feature views",
      "Backend API layer and relational/document data model",
      "Authentication and account-ready workflow foundations",
      "Marketing landing page structure and deployment setup",
    ],
    technologies: ["Next.js", "TypeScript", "Python", "Django", "PostgreSQL", "Supabase"],
  },
  {
    id: "admin-dashboards",
    index: "06",
    title: "Admin Dashboards",
    shortTitle: "Admin Dashboards",
    icon: "LayoutDashboard",
    shortSummary:
      "Modern management dashboards for data visualization, business operations, and administrative workflows.",
    description:
      "Modern management dashboards for data visualization, business operations, and administrative workflows — helping teams monitor activity and manage records clearly.",
    problemsSolved: [
      "Limited visibility into orders, users, inquiries, or operational records",
      "Error-prone manual spreadsheet updates shared across multiple people",
      "Cluttered legacy admin panels that slow down everyday tasks",
    ],
    benefits: [
      "Centralized operational view built for fast scanning and filtering",
      "Structured CRUD workflows with clear validation and status tags",
      "Consistent usability across laptop and tablet screen sizes",
    ],
    deliverables: [
      "Dashboard shell with sidebar navigation and overview cards",
      "Searchable, filterable data tables and record management forms",
      "Backend integration endpoints and role-friendly structure",
      "Responsive interface tested for accessibility and readability",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "SQL", "FastAPI"],
  },
  {
    id: "api-development-integration",
    index: "07",
    title: "API Development & Integration",
    shortTitle: "API Development",
    icon: "Webhook",
    shortSummary:
      "Backend APIs and third-party integrations that connect applications and services.",
    description:
      "Backend APIs and third-party integrations that connect applications and services reliably — reducing duplicate manual entry and keeping workflows synchronized.",
    problemsSolved: [
      "Disconnected apps forcing teams to copy data manually between tools",
      "Unreliable integrations missing validation or clear error reporting",
      "Web and mobile frontends lacking clean backend data endpoints",
    ],
    benefits: [
      "Structured, well-documented endpoints ready for frontend or partner use",
      "Cleaner data consistency across forms, databases, and external services",
      "Practical validation and error handling that simplifies troubleshooting",
    ],
    deliverables: [
      "REST API endpoints with clear request/response schemas",
      "Third-party service and webhook integration logic",
      "Input validation, environment-based secrets, and error states",
      "Endpoint documentation for handoff and maintenance",
    ],
    technologies: ["Python", "FastAPI", "Flask", "Node.js", "PostgreSQL", "MySQL"],
  },
  {
    id: "desktop-applications",
    index: "08",
    title: "Desktop Applications",
    shortTitle: "Desktop Applications",
    icon: "Monitor",
    shortSummary:
      "Functional desktop software designed to solve specific workflow and business requirements.",
    description:
      "Functional desktop software designed to solve specific workflow and business requirements — ideal for internal utilities, offline-friendly tools, and focused data tasks.",
    problemsSolved: [
      "Repetitive local file, reporting, or data-entry tasks handled manually",
      "Internal workflows needing a dedicated desktop utility rather than a public website",
      "Small business operations needing straightforward, focused software tools",
    ],
    benefits: [
      "Tailored directly to your specific workflow steps and inputs",
      "Straightforward, uncluttered interfaces built for everyday reliability",
      "Clean structure that can evolve with additional features later",
    ],
    deliverables: [
      "Scoped desktop application tailored to agreed requirements",
      "Input handling, validation, and local/API data persistence",
      "Packaging guidance and clear usage instructions",
      "Source code handoff and post-launch adjustment support",
    ],
    technologies: ["Python", "Java", "SQL", "SQLite / MySQL", "JavaScript"],
  },
];
