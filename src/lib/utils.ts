import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "https://arulraj.dev";
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

export function buildWhatsAppUrl(digits: string, message?: string): string {
  const cleanDigits = digits.replace(/\D/g, "");
  const base = `https://wa.me/${cleanDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
