import { LATEST_RELEASE } from "./releases";

// Single source of truth for URLs and release info used by metadata, SEO routes and UI.
// www is the primary domain: Vercel redirects tubo.you -> www.tubo.you, so canonical must match.
export const SITE_URL = "https://www.tubo.you";
export const SITE_NAME = "Tubo";

// The signed + notarized DMG is copied here by the release flow (not committed by hand).
export const DOWNLOAD_URL = "/download/Tubo.dmg";
// The version comes from the newest entry in src/data/releases.json.
export const APP_VERSION = LATEST_RELEASE.version;
// The Linux AppImage (~116 MB) is too big for git and Vercel, so it lives on a GitHub release
// of this public repo (tag linux-v<version>). Built from Tubo/linux with `npm run dist`.
export const LINUX_DOWNLOAD_URL =
  `https://github.com/AlekDob/tubo-landing/releases/download/linux-v${APP_VERSION}/Tubo-x86_64.AppImage`;
export const CHANGELOG_URL = `${SITE_URL}/changelog`;
export const REQUIREMENTS = {
  macos: `Requires macOS 13 Ventura or later · Apple Silicon & Intel · v${APP_VERSION}`,
  linux: `64-bit Linux (x86_64) · AppImage · v${APP_VERSION}`,
  windows: "Windows version coming soon · available now for macOS and Linux",
} as const;

// "Buy Tubo a coffee": Stripe Payment Links on the Studio Futuro account, EUR. Each one
// redirects to /support/thanks. The app's Support button opens SUPPORT_URL.
export const SUPPORT_URL = `${SITE_URL}/support`;
export const SUPPORT = {
  tiers: [
    { cups: 1, amount: 3, label: "A coffee", url: "https://buy.stripe.com/14A4gt2y00il3Sn4b70Ba00" },
    { cups: 3, amount: 8, label: "Three coffees", url: "https://buy.stripe.com/8x25kx7Skfdf60v0YV0Ba01" },
    { cups: 5, amount: 12, label: "A week of coffee", url: "https://buy.stripe.com/8x2bIV1tW9SV0Gbazv0Ba02" },
  ],
  customUrl: "https://buy.stripe.com/7sY14ha0s9SVdsXgXT0Ba03",
} as const;

export const AUTHOR = { name: "Alek Dobrohotov", url: "https://alekdob.com" } as const;
// The studio behind Tubo: credited in the footer, JSON-LD and llms.txt.
export const STUDIO = { name: "Studio Futuro", url: "https://www.studiofuturo.ai" } as const;

// OpenPanel analytics: self-hosted in the EU, cookieless. The clientId is a write-only web
// client (no secret), so the public default is safe; the env var lets Vercel override it.
export const OPENPANEL = {
  apiUrl: "https://analytics.studiofuturo.ai/api",
  // Load the SDK from our own instance, so no request goes to a third-party CDN.
  scriptUrl: "https://analytics.studiofuturo.ai/op1.js",
  clientId: process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID || "e537f5e4-f542-4fcb-b7fd-048fab9959ac",
} as const;
