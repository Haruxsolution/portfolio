export type ProjectCategory =
  | "All"
  | "Websites"
  | "Web Applications"
  | "SaaS"
  | "Dashboards"
  | "APIs"
  | "Desktop Applications";

export type ProjectPreviewType =
  | "business-website"
  | "saas-workspace"
  | "admin-dashboard"
  | "api-console"
  | "web-app-booking"
  | "desktop-utility";

export type ProjectItem = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  isDemo: boolean;
  statusLabel: "Sample / Demo Project" | "Personal Project" | "Live Project";
  previewType: ProjectPreviewType;
  overview: string;
  problem: string;
  solution: string;
  challenges: string[];
  implementation: string;
  features: string[];
  technologies: string[];
  deliverables: string[];
  // Populate only with verified, factual outcomes when available. Leave empty for demo items.
  results?: string[];
  // Add image paths under /public/images/projects/... when actual screenshots are ready.
  screenshots?: Array<{ src: string; alt: string; caption?: string }>;
  liveDemoUrl?: string;
  githubUrl?: string;
  featured: boolean;
};

export const projectCategories: ProjectCategory[] = [
  "All",
  "Websites",
  "Web Applications",
  "SaaS",
  "Dashboards",
  "APIs",
  "Desktop Applications",
];

// Replace or extend these entries with your 1–3 real personal projects whenever ready.
// Demo items are clearly labeled and never represent actual client work.
export const projects: ProjectItem[] = [
  {
    slug: "northline-business-website-demo",
    index: "01",
    title: "Business Service Website Concept",
    subtitle: "Responsive marketing site & lead-inquiry structure for small businesses",
    category: "Websites",
    isDemo: true,
    statusLabel: "Sample / Demo Project",
    previewType: "business-website",
    overview:
      "A sample business website concept demonstrating clear value positioning, service presentation, structured FAQ flow, and direct client inquiry pathways.",
    problem:
      "Many small businesses and consultants rely on outdated sites that fail to explain their services clearly or perform smoothly on mobile phones.",
    solution:
      "Designed a clean, mobile-first layout focused on readable hierarchy, clear service breakdowns, honest trust structure, and frictionless contact CTAs.",
    challenges: [
      "Keeping the visual presentation modern and confident without relying on fake metrics or stock filler.",
      "Structuring navigation and inquiry actions so visitors reach key information in one click.",
    ],
    implementation:
      "Built as a modular Next.js App Router template using strict TypeScript, reusable Tailwind CSS components, semantic HTML, and data-driven content files for easy editing.",
    features: [
      "Clear value-first hero with dual primary/secondary CTAs",
      "Responsive service overview cards with direct inquiry routing",
      "Structured contact section supporting email and WhatsApp outreach",
      "Page-level SEO metadata, sitemap, and Open Graph previews",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    deliverables: [
      "Responsive multi-section website template",
      "Reusable UI component architecture",
      "Editable data configuration",
    ],
    featured: true,
  },
  {
    slug: "workgrid-saas-workspace-demo",
    index: "02",
    title: "SaaS Workspace & Project Hub Concept",
    subtitle: "Multi-view software-as-a-service interface & architecture blueprint",
    category: "SaaS",
    isDemo: true,
    statusLabel: "Sample / Demo Project",
    previewType: "saas-workspace",
    overview:
      "A sample SaaS product concept showing how founders can organize projects, milestones, team updates, and account settings inside one cohesive web platform.",
    problem:
      "Early-stage teams often coordinate work across disconnected spreadsheets and chat threads, creating confusion around task ownership and status.",
    solution:
      "Structured a calm workspace layout pairing sidebar navigation, status-filtered task views, and reusable card modules built for ongoing feature expansion.",
    challenges: [
      "Balancing rich operational views with clean spacing so the interface stays approachable on smaller screens.",
      "Designing reusable state boundaries ready to connect with authentication and PostgreSQL APIs.",
    ],
    implementation:
      "Componentized frontend structure engineered for Next.js, TypeScript, and Tailwind CSS with clean service boundaries prepared for Supabase or FastAPI backends.",
    features: [
      "Workspace navigation shell for desktop and mobile viewports",
      "Project status filtering and milestone tracking layout",
      "Light and dark theme token support",
      "Subscription- and auth-ready architectural layout",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
    deliverables: [
      "Modular SaaS UI shell",
      "Relational schema blueprint",
      "Responsive component library",
    ],
    featured: true,
  },
  {
    slug: "opsdesk-admin-dashboard-demo",
    index: "03",
    title: "Operations Admin Dashboard Concept",
    subtitle: "Management console for records, statuses, and everyday workflows",
    category: "Dashboards",
    isDemo: true,
    statusLabel: "Sample / Demo Project",
    previewType: "admin-dashboard",
    overview:
      "A sample administrative dashboard concept designed for small businesses that need a clean, searchable interface to manage records, requests, and operational workflows.",
    problem:
      "Shared spreadsheets break easily as teams grow, making it hard to filter records, track statuses consistently, or spot pending actions.",
    solution:
      "Created a focused dashboard interface combining summary cards, searchable tables, structured status tags, and clean record detail views.",
    challenges: [
      "Keeping table layouts legible and usable across laptop and tablet screens without horizontal clutter.",
      "Designing clear visual hierarchy between urgent pending items and completed records.",
    ],
    implementation:
      "Modular React and TypeScript interface designed to consume REST API endpoints from Python FastAPI, Django, or Node.js backed by PostgreSQL or MySQL.",
    features: [
      "Overview cards highlighting key operational queues",
      "Searchable and filterable table layout template",
      "Validated create/edit form patterns",
      "Consistent dark navy and light mode readability",
    ],
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL"],
    deliverables: [
      "Admin shell & reusable table modules",
      "Form validation architecture",
      "API data contract outline",
    ],
    featured: true,
  },
  {
    slug: "relayapi-integration-hub-demo",
    index: "04",
    title: "API & Webhook Integration Console Concept",
    subtitle: "Structured backend endpoint & third-party sync monitoring layout",
    category: "APIs",
    isDemo: true,
    statusLabel: "Sample / Demo Project",
    previewType: "api-console",
    overview:
      "A sample technical console concept demonstrating how incoming form events, webhooks, and external API integrations can be inspected and validated cleanly.",
    problem:
      "When businesses connect web forms, databases, and notification tools without structured validation, silent failures cause missed leads or stale records.",
    solution:
      "Modeled a clear trigger-validate-deliver pipeline interface displaying payload formatting, HTTP status states, and configuration checks.",
    challenges: [
      "Surfacing technical payload details clearly while keeping the flow understandable to non-developers.",
      "Ensuring secrets and API keys remain strictly server-side through environment variables.",
    ],
    implementation:
      "Paired with Python FastAPI/Flask or Node.js route patterns enforcing strict payload validation, clear status responses, and clean webhook error handling.",
    features: [
      "Visual webhook-to-action pipeline flow",
      "Structured JSON payload preview formatting",
      "Clear HTTP status and error state indicators",
      "Environment-variable-driven provider setup",
    ],
    technologies: ["Python", "FastAPI", "Node.js", "MongoDB", "GitHub"],
    deliverables: [
      "Console preview layout",
      "Validation & webhook blueprint",
      "Environment config documentation",
    ],
    featured: false,
  },
  {
    slug: "slotflow-booking-webapp-demo",
    index: "05",
    title: "Client Booking Web Application Concept",
    subtitle: "Full-stack appointment scheduling & project intake flow",
    category: "Web Applications",
    isDemo: true,
    statusLabel: "Sample / Demo Project",
    previewType: "web-app-booking",
    overview:
      "A sample full-stack web application concept tailored to service businesses, consultants, and entrepreneurs who need smooth online scheduling across time zones.",
    problem:
      "Coordinating calls over long email threads slows down client onboarding and risks missed opportunities across international time zones.",
    solution:
      "Outlined a guided three-step intake and slot-selection flow connecting clear service options, date/time selection, and structured confirmation summaries.",
    challenges: [
      "Handling international time zones clearly without overwhelming first-time visitors.",
      "Validating user input smoothly across multi-step form transitions.",
    ],
    implementation:
      "Designed as a full-stack architecture connecting React/Next.js frontend steps with validated server-side APIs and relational SQL/PostgreSQL storage.",
    features: [
      "Timezone-aware scheduling UI layout",
      "Structured pre-call requirements form",
      "Clear confirmation state prior to submission",
      "Mobile-first touch-friendly slot controls",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "MySQL", "SQL"],
    deliverables: [
      "Interactive booking flow design",
      "Database schema outline",
      "Notification handoff plan",
    ],
    featured: false,
  },
  {
    slug: "taskdesk-utility-desktop-demo",
    index: "06",
    title: "Business Workflow Desktop Utility Concept",
    subtitle: "Focused desktop tool for local records, exports, and repetitive tasks",
    category: "Desktop Applications",
    isDemo: true,
    statusLabel: "Sample / Demo Project",
    previewType: "desktop-utility",
    overview:
      "A sample desktop application concept illustrating clean, practical software designed for internal small-business workflows that do not require a public web portal.",
    problem:
      "Repetitive local tasks such as formatting records, organizing documents, or preparing summary exports often consume hours of manual effort.",
    solution:
      "Mapped out a straightforward desktop interface focusing on guided input fields, clear validation feedback, local/SQL record storage, and one-click exports.",
    challenges: [
      "Keeping the interface intuitive for everyday non-technical operators.",
      "Structuring application logic cleanly so future features remain easy to add.",
    ],
    implementation:
      "Architecture suitable for Python or Java desktop toolkits connected to structured SQL storage or optional backend sync APIs when needed.",
    features: [
      "Simple task-focused navigation and workspace tabs",
      "Structured local form validation and status feedback",
      "Organized history view for recent runs and exports",
      "Clear separation of UI and core business logic",
    ],
    technologies: ["Python", "Java", "SQL", "Git"],
    deliverables: [
      "Functional workflow blueprint",
      "Modular application structure",
      "Setup and usage documentation",
    ],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
