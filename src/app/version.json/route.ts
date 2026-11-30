import { LATEST_RELEASE } from "@/lib/releases";
import { CHANGELOG_URL, DOWNLOAD_URL, LINUX_DOWNLOAD_URL, SITE_URL } from "@/lib/site";

// Read by the apps once a day (Mac: Features/Updates, Linux: update.js) to show "Update".
// Keep the shape stable: older app versions parse it. Built once per deploy, served from the CDN.
export const dynamic = "force-static";

export function GET() {
  return Response.json({
    version: LATEST_RELEASE.version,
    date: LATEST_RELEASE.date,
    notes: LATEST_RELEASE.notes,
    changelog: CHANGELOG_URL,
    downloads: { mac: `${SITE_URL}${DOWNLOAD_URL}`, linux: LINUX_DOWNLOAD_URL },
  });
}
