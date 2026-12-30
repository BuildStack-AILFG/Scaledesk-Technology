"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

/**
 * Sends a Vercel Analytics custom event when anything with `data-track="event_name"`
 * is clicked (trial, demo and sales buttons). Cookieless; only the event name, the
 * page path and the link target are recorded.
 */
export default function TrackClicks() {
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target instanceof Element ? e.target.closest("[data-track]") : null;
      if (!el) return;
      track(el.getAttribute("data-track"), { path: window.location.pathname, href: el.getAttribute("href") || "" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
