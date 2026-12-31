"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/navbar";
import { siteConfig, type ContactChannel } from "@/data/site";

const channelIcons: Record<
  ContactChannel["id"],
  React.ComponentType<{ className?: string }>
> = {
  email: Mail,
  whatsapp: MessageCircle,
  linkedin: Linkedin,
  github: Github,
};

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background-alt/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" aria-label="ARULRAJ.DEV Home">
              <BrandMark />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Independent Digital Solutions Developer building modern digital experiences,
              full-stack web applications, APIs, and business-focused software.
            </p>
            <p className="mt-3 font-mono text-xs text-subtle">
              Based in {siteConfig.location}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.contactChannels.map((channel) => {
                const Icon = channelIcons[channel.id];
                return (
                  <li key={channel.id}>
                    <a
                      href={channel.href}
                      target={channel.id === "email" ? undefined : "_blank"}
                      rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                      className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-accent" />
                      <span className="font-medium text-foreground/90">{channel.label}</span>
                      <span className="truncate text-xs text-subtle">{channel.value}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>
              © {year} {siteConfig.brand}. All rights reserved.
            </p>
            <span className="hidden text-border-strong sm:inline">·</span>
            <Link href="/privacy" className="transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
