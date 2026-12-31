export type TrustPillar = {
  id: string;
  title: string;
  description: string;
  icon:
    | "Target"
    | "Cpu"
    | "FileCode2"
    | "Smartphone"
    | "MessageSquare"
    | "Wrench"
    | "ScanEye"
    | "Handshake";
};

export const whyWorkWithMe: TrustPillar[] = [
  {
    id: "business-focused",
    title: "Business-focused development",
    description:
      "Features, layouts, and architecture decisions are shaped around your practical goals rather than unnecessary complexity.",
    icon: "Target",
  },
  {
    id: "modern-technology",
    title: "Modern technology",
    description:
      "Built with reliable, widely adopted web and backend technologies suited to the scope of your project.",
    icon: "Cpu",
  },
  {
    id: "clean-architecture",
    title: "Clean and maintainable architecture",
    description:
      "Well-organized code and modular components make it straightforward to review, update, and expand your solution over time.",
    icon: "FileCode2",
  },
  {
    id: "responsive-ux",
    title: "Responsive user experiences",
    description:
      "Interfaces are designed intentionally for smartphones, tablets, laptops, and desktop displays alike.",
    icon: "Smartphone",
  },
  {
    id: "clear-communication",
    title: "Clear communication",
    description:
      "Direct, honest updates throughout planning and development so you always understand progress and next steps.",
    icon: "MessageSquare",
  },
  {
    id: "practical-problem-solving",
    title: "Practical problem solving",
    description:
      "Focus on solving real workflow bottlenecks cleanly instead of over-engineering features you do not need.",
    icon: "Wrench",
  },
  {
    id: "attention-to-detail",
    title: "Attention to detail",
    description:
      "Careful alignment, readable typography, accessible contrast, input validation, and clear error states.",
    icon: "ScanEye",
  },
  {
    id: "flexible-collaboration",
    title: "Flexible project collaboration",
    description:
      "Available for short-term builds, longer development contracts, or ongoing technical partnerships depending on fit.",
    icon: "Handshake",
  },
];
