import { useEffect, useState } from "react";
import { continueRender, delayRender } from "remotion";

const FONTS_CSS =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=block";

// Same fonts as tubo.you. Rendering waits until they are loaded, or frames would use a fallback.
export function useFonts() {
  const [handle] = useState(() => delayRender("Loading fonts"));
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTS_CSS;
    link.onload = () => {
      const loads = ["400 20px Inter", "600 20px Inter", "italic 400 20px 'Instrument Serif'"].map((f) => document.fonts.load(f));
      Promise.all(loads).then(() => continueRender(handle));
    };
    link.onerror = () => continueRender(handle);
    document.head.appendChild(link);
  }, [handle]);
}
