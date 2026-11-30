"use client";

import { REQUIREMENTS } from "@/lib/site";
import { usePlatform } from "@/lib/platform";

/** The small line under each download button, for the visitor's own system. */
export function Requirements() {
  return <p className="text-xs text-faint">{REQUIREMENTS[usePlatform()]}</p>;
}
