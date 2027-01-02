"use client";

import { useEffect } from "react";

export function MetaPixelEvents() {
  useEffect(() => {
    const handleLeadSubmitted = () => {
      if (typeof window.fbq !== "function") {
        console.warn(
          "Meta Pixel is not available. Lead event was not sent."
        );
        return;
      }

      window.fbq("track", "Lead");
    };

    window.addEventListener("lead-submitted", handleLeadSubmitted);

    return () => {
      window.removeEventListener(
        "lead-submitted",
        handleLeadSubmitted
      );
    };
  }, []);

  return null;
}