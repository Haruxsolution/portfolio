import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Navbar } from "@/components/navbar";
import { PageHero } from "@/components/ui/page-hero";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy explaining how ARULRAJ.DEV handles project inquiry submissions and basic website communications.",
  alternates: {
    canonical: `${siteConfig.domain}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="Privacy Policy"
          title="Simple, transparent handling of your information."
          description="This page explains what information is collected when you contact ARULRAJ.DEV and how it is used."
        />

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-muted sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-lg font-bold text-foreground">
                  1. Information You Provide
                </h2>
                <p className="mt-2">
                  When you submit the project inquiry form or contact me via email or WhatsApp, I
                  receive the details you choose to share — such as your name, email address,
                  optional company name, service selection, budget range, timeline, and project
                  description.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-foreground">
                  2. How Information Is Used
                </h2>
                <p className="mt-2">
                  Information you submit is used solely to review your inquiry, respond to your
                  message, discuss potential project scope, and communicate regarding requested
                  development work. Your contact details are never sold or shared for marketing
                  lists.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-foreground">
                  3. Third-Party Services
                </h2>
                <p className="mt-2">
                  If you click external links to WhatsApp, LinkedIn, GitHub, or email applications,
                  your interaction with those platforms is governed by their respective privacy
                  policies. When server-side form delivery is enabled, inquiries are forwarded
                  through the configured email provider or webhook solely to deliver your message.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-foreground">
                  4. Theme Preference &amp; Local Storage
                </h2>
                <p className="mt-2">
                  This website stores your selected light or dark theme preference in your
                  browser&apos;s local storage so the interface stays consistent on return visits.
                  No advertising trackers are bundled in this site.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-foreground">
                  5. Contact &amp; Data Requests
                </h2>
                <p className="mt-2">
                  To ask questions about your inquiry information or request deletion of prior
                  email correspondence, please reach out directly at{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-medium text-cyan underline underline-offset-4 hover:text-foreground"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  or visit the{" "}
                  <Link
                    href="/contact"
                    className="font-medium text-cyan underline underline-offset-4 hover:text-foreground"
                  >
                    Contact page
                  </Link>
                  .
                </p>
              </div>

              <p className="border-t border-border pt-4 font-mono text-xs text-subtle">
                {siteConfig.brand} · Independent Digital Solutions Developer · India
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
