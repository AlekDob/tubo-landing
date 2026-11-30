import data from "@/data/releases.json";

// The changelog lives in ONE file, src/data/releases.json (newest first). It feeds the site
// version, /version.json (read by the apps to show "Update"), /changelog and the release email.
// Mac and Linux ship together: add an entry only once both builds are published.
export interface Release {
  version: string;
  date: string;
  notes: string[];
}

export const RELEASES: Release[] = data;
export const LATEST_RELEASE = RELEASES[0];
