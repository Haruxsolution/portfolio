import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { Navbar } from "@/components/navbar";
import { PageHero } from "@/components/ui/page-hero";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with ARULRAJ.DEV. Send a project inquiry, email arulraj2024aj@gmail.com, or reach out on WhatsApp for websites, web apps, SaaS, dashboards, and APIs.",
  alternates: {
    canonical: `${siteConfig.domain}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="Contact"
          title="Have a project in mind? Let's talk."
          description="Tell me what you're looking to build, your preferred timeline, and your goals. Flexible collaboration options for startups, small businesses, and entrepreneurs worldwide."
        />
        <ContactSection showHeading={false} />
      </main>
      <Footer />
    </div>
  );
}
