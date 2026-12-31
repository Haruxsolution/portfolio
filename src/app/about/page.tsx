import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { Navbar } from "@/components/navbar";
import { PageHero } from "@/components/ui/page-hero";
import { AboutSection } from "@/components/about-section";
import { TechnologiesSection } from "@/components/technologies-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Arulraj, an independent Digital Solutions Developer from India focused on clean engineering, usability, and practical business solutions.",
  alternates: {
    canonical: `${siteConfig.domain}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="About ARULRAJ.DEV"
          title="Building practical digital products with clarity and care."
          description="An independent developer from India focused on understanding real-world business requirements and turning them into modern, functional software."
        />
        <AboutSection />
        <TechnologiesSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
