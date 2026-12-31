"use client";

import * as React from "react";
import { z } from "zod";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteConfig, type ContactChannel } from "@/data/site";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  company: z.string().trim().optional(),
  projectType: z.string().trim().min(1, "Please select the service required."),
  budget: z.string().trim().min(1, "Please select an estimated budget."),
  timeline: z.string().trim().min(1, "Please select an expected timeline."),
  description: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project."),
  website: z.string().optional(), // honeypot
});

type InquiryValues = z.infer<typeof inquirySchema>;
type FieldErrors = Partial<Record<keyof InquiryValues, string>>;

const channelIcons: Record<
  ContactChannel["id"],
  React.ComponentType<{ className?: string }>
> = {
  email: Mail,
  whatsapp: MessageCircle,
  linkedin: Linkedin,
  github: Github,
};

const initialValues: InquiryValues = {
  name: "",
  email: "",
  company: "",
  projectType: siteConfig.inquiryOptions.services[0],
  budget: siteConfig.inquiryOptions.budgets[5],
  timeline: siteConfig.inquiryOptions.timelines[3],
  description: "",
  website: "",
};

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent"; message: string }
  | {
      kind: "unconfigured";
      message: string;
      briefText: string;
      mailtoHref: string;
      whatsappHref: string;
    }
  | { kind: "error"; message: string };

export function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  const [values, setValues] = React.useState<InquiryValues>(initialValues);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [submitState, setSubmitState] = React.useState<SubmitState>({ kind: "idle" });
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [deliveryConfigured, setDeliveryConfigured] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service");
    if (!service) return;

    const categoryAliases: Record<string, string> = {
      websites: "Business Website Development",
      "web applications": "Full-Stack Web Applications",
      saas: "SaaS Development",
      dashboards: "Admin Dashboards",
      apis: "API Development & Integration",
      "desktop applications": "Desktop Applications",
    };

    const normalized = service.trim().toLowerCase();
    const mapped = categoryAliases[normalized] ?? service;
    const match = siteConfig.inquiryOptions.services.find(
      (item) => item.toLowerCase() === mapped.toLowerCase()
    );
    if (match) {
      setValues((prev) => ({ ...prev, projectType: match }));
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/contact", { method: "GET" })
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        if (active) setDeliveryConfigured(Boolean(data.configured));
      })
      .catch(() => {
        if (active) setDeliveryConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const buildBriefText = (data: InquiryValues) =>
    [
      `Project Inquiry — ${siteConfig.brand}`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.company ? `Company: ${data.company}` : null,
      `Service Required: ${data.projectType}`,
      `Estimated Budget: ${data.budget}`,
      `Expected Timeline: ${data.timeline}`,
      "",
      "Project Description:",
      data.description,
    ]
      .filter(Boolean)
      .join("\n");

  const buildMailtoHref = (data: InquiryValues) => {
    const subject = encodeURIComponent(`Project Inquiry: ${data.projectType} — ${data.name}`);
    const body = encodeURIComponent(buildBriefText(data));
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const liveWhatsAppHref = buildWhatsAppUrl(
    siteConfig.whatsappDigits,
    values.name || values.description
      ? buildBriefText({
          ...values,
          name: values.name || "Prospective client",
          email: values.email || "not provided yet",
          description:
            values.description || "I would like to discuss requirements for a project.",
        })
      : siteConfig.whatsappDefaultMessage
  );

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleChange = (field: keyof InquiryValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState({ kind: "idle" });

    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof InquiryValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setSubmitState({
        kind: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setErrors({});
    setSubmitState({ kind: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        delivered?: boolean;
        configured?: boolean;
        message?: string;
      };

      if (response.ok && payload.delivered) {
        setSubmitState({
          kind: "sent",
          message:
            payload.message ??
            "Your inquiry has been delivered. Thank you for reaching out to ARULRAJ.DEV.",
        });
        setValues(initialValues);
        return;
      }

      if (response.status === 503 || payload.configured === false) {
        const briefText = buildBriefText(parsed.data);
        setSubmitState({
          kind: "unconfigured",
          message:
            payload.message ??
            "Automated email submission is not configured on this deployment yet. Use one of the instant options below to send your validated brief directly via Email, WhatsApp, or clipboard.",
          briefText,
          mailtoHref: buildMailtoHref(parsed.data),
          whatsappHref: buildWhatsAppUrl(siteConfig.whatsappDigits, briefText),
        });
        return;
      }

      setSubmitState({
        kind: "error",
        message:
          payload.message ??
          "Something went wrong while sending your inquiry. Please try again or reach out directly.",
      });
    } catch {
      setSubmitState({
        kind: "error",
        message:
          "Unable to reach the contact server right now. You can use Email or WhatsApp directly.",
      });
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left column: Real contact channels & global collaboration info */}
          <div className="lg:col-span-5">
            {showHeading ? (
              <SectionHeading
                eyebrow="Contact"
                title="Let's discuss your project requirements."
                description="Share what you're planning, your ideal timeline, and any references. Pricing is flexible depending on scope and technical complexity."
              />
            ) : (
              <div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground">
                  Direct Contact Channels
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Prefer a direct message? Reach out over email, WhatsApp, LinkedIn, or GitHub.
                </p>
              </div>
            )}

            <div className="mt-8 space-y-3">
              {siteConfig.contactChannels.map((channel) => {
                const Icon = channelIcons[channel.id];
                const isCopied = copiedId === channel.id;
                const href =
                  channel.id === "whatsapp" ? liveWhatsAppHref : channel.href;

                return (
                  <div
                    key={channel.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
                  >
                    <a
                      href={href}
                      target={channel.id === "email" ? undefined : "_blank"}
                      rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                      className="flex min-w-0 flex-1 items-center gap-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-cyan">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground">{channel.label}</p>
                        <p className="truncate text-xs text-muted">{channel.value}</p>
                        <p className="mt-0.5 truncate text-[11px] text-subtle">{channel.helper}</p>
                      </div>
                    </a>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(channel.id, channel.value)}
                        aria-label={`Copy ${channel.label}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted transition-colors hover:border-border-strong hover:text-foreground"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <a
                        href={href}
                        target={channel.id === "email" ? undefined : "_blank"}
                        rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                        aria-label={`Open ${channel.label}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted transition-colors hover:border-border-strong hover:text-foreground"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-background-alt/80 p-5">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
                Working With Clients In
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {siteConfig.targetMarkets.map((market) => (
                  <span
                    key={market}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs text-muted"
                  >
                    {market}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-subtle">
                {siteConfig.budgetNote}
              </p>
            </div>
          </div>

          {/* Right column: Inquiry form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Project Inquiry Form
                  </h3>
                  <p className="text-xs text-muted">
                    Fields marked with * are required.
                  </p>
                </div>

                {deliveryConfigured === false ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan">
                    Email backend not configured
                  </span>
                ) : deliveryConfigured === true ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/30 bg-emerald/10 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald">
                    Live delivery active
                  </span>
                ) : null}
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(event) => handleChange("website", event.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Full name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(event) => handleChange("name", event.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className={cn(
                        "w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle transition-colors focus:border-accent focus:outline-none",
                        errors.name ? "border-red-500" : "border-border"
                      )}
                    />
                    {errors.name ? (
                      <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(event) => handleChange("email", event.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={cn(
                        "w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle transition-colors focus:border-accent focus:outline-none",
                        errors.email ? "border-red-500" : "border-border"
                      )}
                    />
                    {errors.email ? (
                      <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Company name <span className="font-normal text-subtle">(Optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={values.company}
                      onChange={(event) => handleChange("company", event.target.value)}
                      placeholder="Business or startup name"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle transition-colors focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Service required *
                    </label>
                    <select
                      id="contact-service"
                      value={values.projectType}
                      onChange={(event) => handleChange("projectType", event.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-accent focus:outline-none"
                    >
                      {siteConfig.inquiryOptions.services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Estimated budget *
                    </label>
                    <select
                      id="contact-budget"
                      value={values.budget}
                      onChange={(event) => handleChange("budget", event.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-accent focus:outline-none"
                    >
                      {siteConfig.inquiryOptions.budgets.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Expected timeline *
                    </label>
                    <select
                      id="contact-timeline"
                      value={values.timeline}
                      onChange={(event) => handleChange("timeline", event.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-accent focus:outline-none"
                    >
                      {siteConfig.inquiryOptions.timelines.map((timeline) => (
                        <option key={timeline} value={timeline}>
                          {timeline}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="mb-1.5 block text-xs font-semibold text-foreground"
                  >
                    Project description *
                  </label>
                  <textarea
                    id="contact-description"
                    rows={5}
                    required
                    value={values.description}
                    onChange={(event) => handleChange("description", event.target.value)}
                    placeholder="Describe your idea, the problem you want to solve, key features, or any reference links..."
                    aria-invalid={Boolean(errors.description)}
                    className={cn(
                      "w-full resize-y rounded-xl border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle transition-colors focus:border-accent focus:outline-none",
                      errors.description ? "border-red-500" : "border-border"
                    )}
                  />
                  {errors.description ? (
                    <p className="mt-1 text-xs text-red-500">{errors.description}</p>
                  ) : null}
                </div>

                {submitState.kind === "sent" ? (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-emerald/35 bg-emerald/10 p-4 text-sm text-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald" />
                    <div>
                      <p className="font-semibold">Inquiry delivered</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {submitState.message}
                      </p>
                    </div>
                  </div>
                ) : null}

                {submitState.kind === "unconfigured" ? (
                  <div
                    role="status"
                    className="rounded-xl border border-cyan/35 bg-cyan/10 p-4 text-sm text-foreground"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">
                          Brief validated — email backend pending setup
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {submitState.message}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            href={submitState.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent/90"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Send via WhatsApp
                          </a>
                          <a
                            href={submitState.mailtoHref}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground hover:border-border-strong"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Open Email App
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy("brief", submitState.briefText)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground hover:border-border-strong"
                          >
                            {copiedId === "brief" ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy brief
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}

                {submitState.kind === "error" ? (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-500/35 bg-red-500/10 p-4 text-sm text-foreground"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                    <p className="text-xs leading-relaxed text-muted">{submitState.message}</p>
                  </div>
                ) : null}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={liveWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan transition-colors hover:text-foreground"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Or chat on WhatsApp ({siteConfig.whatsappDisplay})
                  </a>

                  <button
                    type="submit"
                    disabled={submitState.kind === "submitting"}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitState.kind === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Send Inquiry
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
