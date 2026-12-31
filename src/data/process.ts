export type ProcessStep = {
  step: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  icon:
    | "Compass"
    | "ClipboardList"
    | "PenTool"
    | "Code2"
    | "CheckCircle2"
    | "Rocket"
    | "LifeBuoy";
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    summary: "Understand business goals and requirements.",
    description:
      "Discuss what you are building, who it serves, the core problems to solve, and any reference ideas or technical constraints.",
    deliverables: ["Requirements outline", "Goal alignment"],
    icon: "Compass",
  },
  {
    step: "02",
    title: "Planning",
    summary: "Define project scope, features, and technical direction.",
    description:
      "Turn requirements into a structured feature list, page flow, suitable technology choices, and a practical step-by-step plan.",
    deliverables: ["Scoped feature plan", "Technical direction"],
    icon: "ClipboardList",
  },
  {
    step: "03",
    title: "Design",
    summary: "Create the visual structure and user experience.",
    description:
      "Shape clean layout hierarchy, typography, dark/light visual direction, responsive grids, and clear call-to-action paths.",
    deliverables: ["Visual hierarchy", "Responsive layout structure"],
    icon: "PenTool",
  },
  {
    step: "04",
    title: "Development",
    summary: "Build the actual digital solution.",
    description:
      "Develop clean frontend interfaces, backend APIs, database connections, forms, and integrations with steady progress updates.",
    deliverables: ["Working application", "Organized source code"],
    icon: "Code2",
  },
  {
    step: "05",
    title: "Testing",
    summary: "Check responsiveness, functionality, and reliability.",
    description:
      "Verify cross-device layouts, interactive controls, form validation, accessibility basics, metadata, and error handling before launch.",
    deliverables: ["Responsive QA pass", "Refinement fixes"],
    icon: "CheckCircle2",
  },
  {
    step: "06",
    title: "Deployment",
    summary: "Prepare and launch the finished project.",
    description:
      "Configure production environment variables, deploy to your chosen host (such as Vercel), check live pages, and hand over documentation.",
    deliverables: ["Production deployment", "Launch documentation"],
    icon: "Rocket",
  },
  {
    step: "07",
    title: "Support",
    summary: "Assist with improvements and future development.",
    description:
      "Stay available after launch for practical updates, bug fixes, new sections, and future iterations as your requirements evolve.",
    deliverables: ["Post-launch assistance", "Future iteration support"],
    icon: "LifeBuoy",
  },
];
