"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Sends call, WhatsApp, email and share taps to Google Analytics.
// Event names match the /packages pages so both parts of the site report the same way.
// click_call = phone tap, whatsapp_click = direct WhatsApp chat tap (packages uses whatsapp_open after a lead).

// Both studios share one number, so the studio comes from the link (data-studio) or the studio page it is on.
function studioOf(a: Element, page: string) {
  const picked = a.closest("[data-studio]")?.getAttribute("data-studio");
  if (picked) return picked;
  if (page.startsWith("/locations/dubai")) return "dubai";
  if (page.startsWith("/locations/abu-dhabi")) return "abu_dhabi";
  return "any";
}

// Meta names match the /packages pages: call taps are a custom event, WhatsApp taps are Contact.
const META: Record<string, [string, string]> = {
  click_call: ["trackCustom", "Call_Button_Tapped"],
  whatsapp_click: ["track", "Contact"],
};

function send(name: string, params: Record<string, string>) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") w.gtag("event", name, { ...params, site_section: "main_site" });
  const m = META[name];
  if (m && typeof w.fbq === "function") w.fbq(m[0], m[1], { content_category: params.studio || "", page_path: params.page_path || "" });
}

export function AnalyticsEvents() {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    // Meta counts the first page view from the base code; later in-app page changes are sent here.
    if (first.current) { first.current = false; return; }
    const w = window as unknown as { fbq?: (...args: unknown[]) => void };
    if (typeof w.fbq === "function") w.fbq("track", "PageView");
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const text = (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 80);
      const page = location.pathname;

      if (href.startsWith("tel:")) {
        send("click_call", { studio: studioOf(a, page), link_text: text, page_path: page });
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//.test(href)) {
        const num = (href.match(/wa\.me\/(\d+)/) || href.match(/phone=(\d+)/) || [])[1] || "";
        if (!num) {
          send("share", { method: "whatsapp", content_type: "blog", item_id: page });
        } else {
          send("whatsapp_click", { studio: studioOf(a, page), link_text: text, page_path: page });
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
