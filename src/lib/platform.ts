"use client";

import { useSyncExternalStore } from "react";
import type { Platform } from "./subscribe";

// Visitors see the build for their own system: the button label, the requirements line
// and the platform the download modal opens on all come from here.
export function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  if (ua.includes("Windows")) return "windows";
  if (ua.includes("Linux") && !ua.includes("Android")) return "linux";
  return "macos";
}

const noSubscribe = () => () => {};

// WHY: the server renders macOS (it can't see the visitor's system); the client swaps in
// the real platform after hydration, without a hydration mismatch.
export function usePlatform(): Platform {
  return useSyncExternalStore(noSubscribe, detectPlatform, () => "macos");
}
