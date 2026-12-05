"use client";

import { useEffect } from "react";
import { DENMARK_PATH } from "../../content/event-pages";

export function LegacyEventLink() {
  useEffect(() => {
    function relocate() {
      const { pathname, search, hash } = window.location;
      if (pathname === "/" && /^(#(?:lineup|info|programme|tickets|faq)|#artist-[a-z0-9-]+)$/.test(hash)) {
        window.location.replace(`${DENMARK_PATH}${search}${hash}`);
      }
    }

    relocate();
    window.addEventListener("hashchange", relocate);
    return () => window.removeEventListener("hashchange", relocate);
  }, []);

  return null;
}
