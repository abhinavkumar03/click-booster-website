
"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function MetaPixelPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const previousUrl = useRef<string | null>(null);

  const queryString = searchParams.toString();

  useEffect(() => {
    const currentUrl = queryString
      ? `${pathname}?${queryString}`
      : pathname;

    // The initial PageView is already sent by the Pixel base code.
    if (previousUrl.current === null) {
      previousUrl.current = currentUrl;
      return;
    }

    if (previousUrl.current !== currentUrl) {
      previousUrl.current = currentUrl;

      if (typeof window.fbq === "function") {
        window.fbq("track", "PageView");
      }
    }
  }, [pathname, queryString]);

  return null;
}
