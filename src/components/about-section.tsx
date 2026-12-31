import Image from "next/image";
import { ArrowUpRight, Check, Github, Linkedin, Mail, MessageCircle, User } from "lucide-react";
import { siteConfig, type ContactChannel } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";

const channelIcons: Record<
  ContactChannel["id"],
  React.ComponentType<{ className?: string }>
> = {
  email: Mail,
  whatsapp: MessageCircle,
  linkedin: Linkedin,
  github: Github,
};

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <section id="about" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface p-5">
              <div className="relative flex aspect-[4/4.4] flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-border-strong/70 bg-background p-6 text-center">
                {about.portrait.src ? (
                  <Image
                    src={about.portrait.src}
                    alt={about.portrait.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <>
                    <div
                      className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-55"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface text-cyan">
                        <User className="h-7 w-7" />
                      </div>
                      <p className="mt-4 font-display text-sm font-bold text-foreground">
                        {about.portrait.placeholderLabel}
                      </p>
                      <p className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-subtle">
                        {about.portrait.placeholderHint}
                      </p>
                    </div>
                  </>
                )}
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <p className="font-display text-base font-bold text-foreground">
                  {siteConfig.founderName}
                </p>
                <p className="text-xs text-cyan">{siteConfig.roleTitle}</p>
                <p className="mt-1 font-mono text-[11px] text-subtle">{siteConfig.location}</p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {siteConfig.contactChannels.map((channel) => {
                  const Icon = channelIcons[channel.id];
                  return (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={channel.id === "email" ? undefined : "_blank"}
                      rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                      className="inline-flex items-center justify-between gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Icon className="h-3.5 w-3.5 text-accent" />
                        {channel.label}
                      </span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-8 space-y-10">
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                {siteConfig.positioningLine}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                <p>{about.intro}</p>
                <p>{about.secondary}</p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                How I Approach Development
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {about.approach.map((step, idx) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-border bg-surface p-5"
                  >
                    <span className="font-mono text-xs text-cyan">0{idx + 1}</span>
                    <h3 className="mt-2 font-display text-sm font-bold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{step.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                Development Interests
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {about.interests.map((interest) => (
                  <li
                    key={interest}
                    className="flex items-start gap-2.5 rounded-xl border border-border bg-surface/90 px-4 py-3 text-sm text-foreground/95"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                Collaboration Preferences
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {siteConfig.workPreferences.map((pref) => (
                  <div
                    key={pref.title}
                    className="rounded-xl border border-border bg-background-alt/70 p-5"
                  >
                    <h3 className="font-display text-sm font-bold text-foreground">
                      {pref.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{pref.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
