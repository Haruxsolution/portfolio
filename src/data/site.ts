export type ContactChannel = {
  id: "email" | "whatsapp" | "linkedin" | "github";
  label: string;
  value: string;
  href: string;
  helper: string;
};

const WHATSAPP_NUMBER_E164 = "918754202319";
const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Arulraj, I visited ARULRAJ.DEV and would like to discuss a digital project.";

export const siteConfig = {
  brand: "ARULRAJ.DEV",
  founderName: "Arulraj",
  roleTitle: "Digital Solutions Developer",
  positioningLine: "I build digital solutions that help businesses turn ideas into reality.",
  heroHeadline: "Building Digital Solutions for Ambitious Ideas.",
  heroSupporting:
    "I'm Arulraj, an independent Digital Solutions Developer from India. I build modern websites, web applications, and technology-driven solutions that help businesses move forward.",
  location: "India · Remote Worldwide",
  domain: "https://arulraj.dev",
  email: "arulraj2024aj@gmail.com",
  whatsappDisplay: "+91 8754202319",
  whatsappDigits: WHATSAPP_NUMBER_E164,
  whatsappDefaultMessage: WHATSAPP_DEFAULT_MESSAGE,
  linkedinUrl: "https://www.linkedin.com/in/arulraj25/",
  githubUrl: "https://github.com/Arulraj25",
  availability: {
    label: "Open to project inquiries",
    detail: "Short-term builds, long-term contracts & ongoing technical partnerships",
  },
  seo: {
    title: "ARULRAJ.DEV — Digital Solutions Developer",
    description:
      "I'm Arulraj, an independent Digital Solutions Developer from India building modern websites, full-stack web applications, SaaS platforms, dashboards, and APIs for startups and businesses worldwide.",
    keywords: [
      "ARULRAJ.DEV",
      "freelance web developer",
      "digital solutions developer",
      "full-stack web development",
      "business website development",
      "SaaS development",
      "web application development",
      "API integration",
      "custom software development",
    ],
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  capabilityStrip: [
    { label: "Web Development", detail: "Modern, responsive business & landing sites" },
    { label: "Full-Stack Applications", detail: "Frontend, backend, auth & databases" },
    { label: "SaaS Solutions", detail: "Structured product foundations & workflows" },
    { label: "API Integration", detail: "Backend APIs & third-party connections" },
    { label: "Cloud & DevOps", detail: "Git, GitHub, cloud services & deployment" },
  ],
  targetMarkets: [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Europe",
    "India",
  ],
  targetClients: ["Startups", "Small Businesses", "Entrepreneurs"],
  workPreferences: [
    {
      title: "Short-term projects",
      body: "Focused websites, landing pages, prototypes, dashboards, or API integrations scoped clearly from start to launch.",
    },
    {
      title: "Long-term contracts",
      body: "Steady development support for evolving web applications, feature iterations, and product roadmaps.",
    },
    {
      title: "Ongoing technical partnerships",
      body: "Practical collaboration to maintain, improve, and adapt your digital platforms as your business grows.",
    },
  ],
  budgetNote:
    "Pricing is flexible depending on project scope, technical requirements, and overall complexity.",
  about: {
    intro:
      "I'm Arulraj, an independent Digital Solutions Developer from India with an interest in building modern digital experiences and practical software solutions.",
    secondary:
      "My goal is not simply to write code, but to understand business requirements clearly and turn them into reliable, functional digital products that are easy for real people to use.",
    approach: [
      {
        title: "Understanding real-world requirements",
        body: "Clarifying goals, users, and workflows first so every technical decision serves a practical purpose.",
      },
      {
        title: "Choosing suitable technologies",
        body: "Picking dependable, maintainable tools that match the project's scope instead of adding unnecessary complexity.",
      },
      {
        title: "Building clean and functional applications",
        body: "Organizing code cleanly with responsive interfaces, structured APIs, and sensible error handling.",
      },
      {
        title: "Focusing on usability and performance",
        body: "Prioritizing readable typography, smooth interactions, mobile responsiveness, and fast page loads.",
      },
      {
        title: "Continuously improving technical capabilities",
        body: "Refining engineering judgment through hands-on personal builds, modern standards, and real feedback.",
      },
    ],
    interests: [
      "Modern business websites & conversion-focused landing pages",
      "Full-stack web applications and SaaS product architecture",
      "Administrative dashboards and workflow management tools",
      "API development, system integration & automation",
      "Practical desktop software tailored to business tasks",
      "Cloud deployment and clean development workflows",
    ],
    // Replace with an actual portrait path under /public/images/portrait.jpg when ready.
    portrait: {
      src: "/images/portrait.jpg",
      alt: "Arulraj, Digital Solutions Developer",
      placeholderLabel: "Profile Photo",
      placeholderHint: "Arulraj — Digital Solutions Developer",
    },
  },
  contactChannels: [
    {
      id: "email",
      label: "Email",
      value: "arulraj2024aj@gmail.com",
      href: "mailto:arulraj2024aj@gmail.com",
      helper: "Direct project inquiries & proposals",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "+91 8754202319",
      href: `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(
        WHATSAPP_DEFAULT_MESSAGE
      )}`,
      helper: "Quick international chat & requirements check",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/arulraj25",
      href: "https://www.linkedin.com/in/arulraj25/",
      helper: "Professional profile & direct messaging",
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/Arulraj25",
      href: "https://github.com/Arulraj25",
      helper: "Code repositories & technical work",
    },
  ] as ContactChannel[],
  inquiryOptions: {
    services: [
      "Business Website Development",
      "Landing Page Development",
      "Portfolio Website Development",
      "Full-Stack Web Applications",
      "SaaS Development",
      "Admin Dashboards",
      "API Development & Integration",
      "Desktop Applications",
    ],
    budgets: [
      "Under $100",
      "$100–$300",
      "$300–$500",
      "$500–$1,000",
      "$1,000+",
      "Discuss my requirements",
    ],
    timelines: [
      "Immediately",
      "Within 1–2 weeks",
      "Within one month",
      "Flexible",
    ],
  },
} as const;
