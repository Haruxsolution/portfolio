import { NextResponse } from "next/server";
import { z } from "zod";

const contactPayloadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(160).optional(),
  projectType: z.string().trim().min(1).max(120),
  budget: z.string().trim().min(1).max(120),
  timeline: z.string().trim().min(1).max(120),
  description: z.string().trim().min(20).max(5000),
  website: z.string().optional(), // honeypot
});

function isDeliveryConfigured(): boolean {
  const hasResend = Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_TO_EMAIL?.trim()
  );
  const hasWebhook = Boolean(process.env.CONTACT_WEBHOOK_URL?.trim());
  return hasResend || hasWebhook;
}

export async function GET() {
  return NextResponse.json({
    configured: isDeliveryConfigured(),
    providers: {
      resend: Boolean(
        process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_TO_EMAIL?.trim()
      ),
      webhook: Boolean(process.env.CONTACT_WEBHOOK_URL?.trim()),
    },
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        delivered: false,
        message: "Please check all required inquiry fields and try again.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Reject hidden honeypot submissions
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      { delivered: false, message: "Unable to accept automated submission." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  // Never pretend a submission was delivered if no provider is configured.
  if (!((resendKey && toEmail) || webhookUrl)) {
    return NextResponse.json(
      {
        delivered: false,
        configured: false,
        message:
          "Server-side email delivery is not configured yet. Add RESEND_API_KEY + CONTACT_TO_EMAIL (or CONTACT_WEBHOOK_URL) to enable direct submission, or send your validated brief instantly using WhatsApp or Email below.",
      },
      { status: 503 }
    );
  }

  const summaryText = [
    "New Project Inquiry — ARULRAJ.DEV",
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

  try {
    if (resendKey && toEmail) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: data.email,
          subject: `[ARULRAJ.DEV] ${data.projectType} inquiry from ${data.name}`,
          text: summaryText,
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            delivered: false,
            configured: true,
            message:
              "The email provider rejected this request. Check your RESEND_API_KEY and verified sender address.",
          },
          { status: 502 }
        );
      }
    }

    if (webhookUrl) {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "ARULRAJ.DEV",
          receivedAt: new Date().toISOString(),
          inquiry: {
            name: data.name,
            email: data.email,
            company: data.company ?? "",
            projectType: data.projectType,
            budget: data.budget,
            timeline: data.timeline,
            description: data.description,
          },
          text: summaryText,
        }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            delivered: false,
            configured: true,
            message:
              "Failed to forward your inquiry to the configured webhook. Please contact directly via Email or WhatsApp.",
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      delivered: true,
      configured: true,
      message: "Thank you — your project inquiry has been delivered successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        configured: true,
        message:
          "A network error occurred while delivering your inquiry. Please try again or reach out via Email or WhatsApp.",
      },
      { status: 502 }
    );
  }
}
