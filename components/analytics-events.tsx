"use client";

import { useEffect } from "react";

// Sends call, WhatsApp, email and share taps to Google Analytics.
// Event names match the /packages pages so both parts of the site report the same way.
// click_call = phone tap, whatsapp_click = direct WhatsApp chat tap (packages uses whatsapp_open after a lead).

const STUDIO_BY_NUMBER: Record<string, string> = {
  "971504670081": "dubai",
  "971506321408": "abu_dhabi",
};

function send(name: string, params: Record<string, string>) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") w.gtag("event", name, { ...params, site_section: "main_site" });
}

export function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const text = (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 80);
      const page = location.pathname;

      if (href.startsWith("tel:")) {
        const num = href.replace(/[^0-9]/g, "");
        send("click_call", { studio: STUDIO_BY_NUMBER[num] || "other", link_text: text, page_path: page });
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//.test(href)) {
        const num = (href.match(/wa\.me\/(\d+)/) || href.match(/phone=(\d+)/) || [])[1] || "";
        if (!num) {
          send("share", { method: "whatsapp", content_type: "blog", item_id: page });
        } else {
          send("whatsapp_click", { studio: STUDIO_BY_NUMBER[num] || "other", link_text: text, page_path: page });
        }
      } else if (href.startsWith("mailto:")) {
        send("email_click", { link_text: text, page_path: page });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
