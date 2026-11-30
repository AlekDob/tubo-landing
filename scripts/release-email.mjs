// Creates a DRAFT broadcast in Resend. It never sends: Alek reads it in Resend and sends it.
//
//   npm run release-email -- 0.4.0        "Tubo 0.4.0 is out" to the newsletter (segment Tubo)
//   npm run release-email -- linux-launch "Tubo for Linux is here" to the Linux waitlist
//
// Needs RESEND_API_KEY (full access) and the segment ids, in the shell or in .env.local.
// Notes come from src/data/releases.json: the same text as /changelog and the in-app prompt.
import releases from "../src/data/releases.json" with { type: "json" };
import theme from "../src/emails/theme.json" with { type: "json" };

const SITE = "https://www.tubo.you";
const FROM = process.env.RESEND_FROM || "Tubo <noreply@studiofuturo.ai>";
const REPLY_TO = "gmail@alekdob.com";

function releasePreset(version) {
  const release = releases.find((r) => r.version === version);
  if (!release) throw new Error(`No release ${version} in src/data/releases.json`);
  return {
    segmentEnv: "RESEND_TUBO_SEGMENT_ID",
    subject: `Tubo ${version} is out`,
    eyebrow: "New version",
    intro: "A new version of Tubo is ready. Here is what changed:",
    notes: release.notes,
    cta: { label: `Get Tubo ${version}`, url: `${SITE}/?ref=newsletter-${version}#download` },
  };
}

// One-off: the people who joined the Linux waitlist before the AppImage shipped.
function linuxLaunchPreset() {
  return {
    segmentEnv: "RESEND_TUBO_LINUX_SEGMENT_ID",
    subject: "Tubo for Linux is here",
    eyebrow: "Linux",
    intro: "You asked us to tell you when Tubo came to Linux. It is out, and it is free:",
    notes: [
      "Tabs for YouTube and YouTube Music, in one window.",
      "Mini player: a small video window, or audio only (Ctrl+Shift+M).",
      "Media keys and your desktop's player controls work with Tubo.",
      "One file for 64-bit Linux: download it, run chmod +x Tubo-x86_64.AppImage, open it.",
    ],
    cta: { label: "Download for Linux", url: `${SITE}/?ref=linux-waitlist#download` },
  };
}

const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function noteRows(notes) {
  const cell = "padding:8px 0;font-size:15px;line-height:1.5;";
  return notes.map((n) => `<tr><td style="${cell}width:18px;color:${theme.accent};vertical-align:top;">&bull;</td><td style="${cell}color:${theme.text};">${escapeHtml(n)}</td></tr>`).join("");
}

function ctaButton({ label, url }) {
  return `<a href="${url}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:${theme.accent};color:#fff;font-size:15px;font-weight:600;text-decoration:none;">${escapeHtml(label)}</a>`;
}

// Same layout as src/emails/notify.ts; bgcolor attributes paint the whole window in Gmail.
function html(p) {
  const t = theme;
  return `<!doctype html><html lang="en"><body style="margin:0;padding:0;background:${t.bg};" bgcolor="${t.bg}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${t.bg}"><tr><td align="center" style="padding:56px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:480px;background:${t.card};border:1px solid ${t.border};border-radius:16px;font-family:${t.font};">
    <tr><td style="padding:28px 28px 0;">
      <p style="margin:0;color:${t.text};font-size:18px;font-weight:700;letter-spacing:-.02em;">Tubo</p>
      <p style="margin:18px 0 0;color:${t.accent};font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;">${p.eyebrow}</p>
      <h1 style="margin:8px 0 0;color:${t.text};font-size:24px;font-weight:600;line-height:1.3;">${escapeHtml(p.subject)}</h1>
      <p style="margin:14px 0 0;color:${t.muted};font-size:15px;line-height:1.5;">${escapeHtml(p.intro)}</p>
    </td></tr>
    <tr><td style="padding:12px 28px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${noteRows(p.notes)}</table></td></tr>
    <tr><td style="padding:20px 28px 28px;">${ctaButton(p.cta)}
      <p style="margin:18px 0 0;font-size:13px;"><a href="${SITE}/changelog" style="color:${t.muted};">Everything that changed</a></p></td></tr>
  </table>
  <p style="margin:16px 0 0;color:${t.muted};font-size:11px;font-family:${t.font};">tubo.you &middot; <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:${t.muted};">Unsubscribe</a></p>
</td></tr></table></body></html>`;
}

function text(p) {
  const notes = p.notes.map((n) => `- ${n}`);
  return [p.subject, "", p.intro, "", ...notes, "", `${p.cta.label}: ${p.cta.url}`, "", "Unsubscribe: {{{RESEND_UNSUBSCRIBE_URL}}}"].join("\n");
}

function requireEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name} (shell or .env.local)`);
  return value;
}

async function createDraft(p) {
  const body = { name: p.subject, segment_id: requireEnv(p.segmentEnv), from: FROM, reply_to: REPLY_TO, subject: p.subject, html: html(p), text: text(p) };
  const res = await fetch("https://api.resend.com/broadcasts", {
    method: "POST",
    headers: { Authorization: `Bearer ${requireEnv("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = await res.json();
  if (!res.ok) throw new Error(`Resend ${res.status}: ${JSON.stringify(result)}`);
  return result.id;
}

const arg = process.argv[2];
if (!arg) throw new Error("Usage: npm run release-email -- <version> | linux-launch");
const preset = arg === "linux-launch" ? linuxLaunchPreset() : releasePreset(arg);
const id = await createDraft(preset);
console.log(`Draft created: "${preset.subject}" -> https://resend.com/broadcasts/${id}`);
