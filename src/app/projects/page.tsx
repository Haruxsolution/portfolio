import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { Navbar } from "@/components/navbar";
import { PageHero } from "@/components/ui/page-hero";
import { ProjectsSection } from "@/components/projects-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore sample digital solution concepts across websites, web applications, SaaS platforms, dashboards, APIs, and desktop applications.",
  alternates: {
    canonical: `${siteConfig.domain}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="Projects"
          title="Portfolio structure built to let real work speak clearly."
          description="Browse clearly labeled sample/demo project concepts across websites, web apps, SaaS, dashboards, APIs, and desktop software. Designed so actual personal builds and verified results can drop right in."
        />
        <ProjectsSection showHeader={false} showFilters />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
