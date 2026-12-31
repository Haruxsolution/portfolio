export type TechCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Cloud and Backend Services"
  | "Development and Infrastructure";

export type TechItem = {
  name: string;
  category: TechCategory;
  code: string;
};

export const techCategories: Array<{
  title: TechCategory;
  description: string;
}> = [
  {
    title: "Frontend",
    description: "Responsive user interfaces, semantic markup, and modern web styling.",
  },
  {
    title: "Backend",
    description: "Application logic, REST APIs, server workflows, and desktop utilities.",
  },
  {
    title: "Database",
    description: "Relational SQL tables and flexible document data modeling.",
  },
  {
    title: "Cloud and Backend Services",
    description: "Managed auth, storage, hosting, and backend-as-a-service platforms.",
  },
  {
    title: "Development and Infrastructure",
    description: "Version control, collaboration workflows, and deployment pipelines.",
  },
];

// Neutral presentation ("Technologies I work with") without unverified proficiency ratings.
export const technologies: TechItem[] = [
  // Frontend
  { name: "HTML", category: "Frontend", code: "HT" },
  { name: "CSS", category: "Frontend", code: "CS" },
  { name: "JavaScript", category: "Frontend", code: "JS" },
  { name: "TypeScript", category: "Frontend", code: "TS" },
  { name: "React.js", category: "Frontend", code: "RE" },
  { name: "Next.js", category: "Frontend", code: "NX" },
  { name: "Tailwind CSS", category: "Frontend", code: "TW" },
  // Backend
  { name: "Python", category: "Backend", code: "PY" },
  { name: "Django", category: "Backend", code: "DJ" },
  { name: "Flask", category: "Backend", code: "FL" },
  { name: "FastAPI", category: "Backend", code: "FA" },
  { name: "Node.js", category: "Backend", code: "ND" },
  { name: "Java", category: "Backend", code: "JV" },
  // Database
  { name: "MySQL", category: "Database", code: "MY" },
  { name: "SQL", category: "Database", code: "SQ" },
  { name: "PostgreSQL", category: "Database", code: "PG" },
  { name: "MongoDB", category: "Database", code: "MG" },
  // Cloud and Backend Services
  { name: "Firebase", category: "Cloud and Backend Services", code: "FB" },
  { name: "Supabase", category: "Cloud and Backend Services", code: "SB" },
  { name: "AWS Cloud", category: "Cloud and Backend Services", code: "AW" },
  // Development and Infrastructure
  { name: "Git", category: "Development and Infrastructure", code: "GT" },
  { name: "GitHub", category: "Development and Infrastructure", code: "GH" },
  { name: "DevOps", category: "Development and Infrastructure", code: "DO" },
];
