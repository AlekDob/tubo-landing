"use client";

import { usePlatform } from "@/lib/platform";

/**
 * Shows the Linux copy to Linux visitors and the Mac copy to everyone else.
 * The server (and so search engines) always renders the Mac copy; SEO that names both
 * platforms lives in layout metadata, the Download section and /llms.txt.
 */
export function ForPlatform({ mac, linux }: { mac: React.ReactNode; linux: React.ReactNode }) {
  return <>{usePlatform() === "linux" ? linux : mac}</>;
}
