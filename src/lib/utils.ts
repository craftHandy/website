import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(price);
}

export function calculateDiscount(price: number, discountPrice: number): number {
  return Math.round(((price - discountPrice) / price) * 100);
}

export function getDiscountedPrice(price: number, discountPercent: number): number {
  return Math.round(price * (1 - discountPercent / 100));
}

export function getPublicSiteUrl(): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return (siteUrl || "http://localhost:3000").replace(/\/$/, "");
}

export function resolvePublicAssetUrl(
  value?: string,
  baseUrl = process.env.NEXT_PUBLIC_API_URL,
): string | undefined {
  const normalized = value?.trim();
  if (!normalized) return undefined;

  if (/^https?:\/\//i.test(normalized)) return normalized;

  const base = baseUrl?.trim().replace(/\/$/, "") || getPublicSiteUrl();
  return `${base}${normalized.startsWith("/") ? "" : "/"}${normalized}`;
}