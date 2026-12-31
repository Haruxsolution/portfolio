import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { CapabilityStrip } from "@/components/capability-strip";
import { ServicesSection } from "@/components/services-section";
import { ProjectsSection } from "@/components/projects-section";
import { WhyWorkSection } from "@/components/why-work-section";
import { ProcessSection } from "@/components/process-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <CapabilityStrip />
        <ServicesSection />
        <ProjectsSection featuredOnly showFilters={false} />
        <WhyWorkSection />
        <ProcessSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
