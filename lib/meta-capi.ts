import { createHash } from "crypto";
import type { NextRequest } from "next/server";

// Sends the contact-form lead to Meta from the server (Conversions API), so it is counted
// even when the visitor's browser blocks the Meta pixel. The browser sends the same Lead
// with the same event ID, and Meta keeps only one of the two.
// Settings: META_PIXEL_ID and META_CAPI_TOKEN in .env.production. Empty token = switched off.

const sha = (v: string) => createHash("sha256").update(v.trim().toLowerCase()).digest("hex");

function phoneE164Digits(raw: string): string {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.length === 10 && d.startsWith("05")) d = "971" + d.slice(1);
  if (d.length === 9 && d.startsWith("5")) d = "971" + d;
  return d;
}

export async function sendMetaLead(
  req: NextRequest,
  lead: { eventId?: string; name?: string; email?: string; phone?: string; studio?: string; service?: string; internal?: boolean; pageUrl?: string; testCode?: string }
): Promise<boolean | null> {
  const token = process.env.META_CAPI_TOKEN || "";
  const pixel = process.env.META_PIXEL_ID || "";
  if (!token || !pixel) return null;
  if (lead.internal && !lead.testCode) return null; // team and test visits stay out of Meta

  const parts = String(lead.name || "").trim().split(/\s+/);
  const ph = phoneE164Digits(lead.phone || "");
  const email = String(lead.email || "").trim();
  const ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  const ua = req.headers.get("user-agent") || "";
  const fbp = req.cookies.get("_fbp")?.value || "";
  const fbc = req.cookies.get("_fbc")?.value || "";

  const user_data: Record<string, unknown> = { country: [sha("ae")] };
  if (ph.length >= 9) user_data.ph = [sha(ph)];
  if (email.includes("@")) user_data.em = [sha(email)];
  if (parts[0]) user_data.fn = [sha(parts[0])];
  if (parts.length > 1) user_data.ln = [sha(parts.slice(1).join(" "))];
  if (ip) user_data.client_ip_address = ip;
  if (ua) user_data.client_user_agent = ua;
  if (fbp) user_data.fbp = fbp;
  if (fbc) user_data.fbc = fbc;

  const payload: Record<string, unknown> = {
    data: [{
      event_name: "Lead",
      event_id: lead.eventId || undefined,
      event_time: Math.floor(Date.now() / 1000),
      action_source: "website",
      event_source_url: lead.pageUrl || "https://autoglow.ae/contact",
      user_data,
      custom_data: { currency: "AED", content_name: lead.service || "General enquiry", content_category: lead.studio || "" },
    }],
  };
  if (lead.testCode) payload.test_event_code = lead.testCode;

  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(`https://graph.facebook.com/v23.0/${pixel}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    clearTimeout(t);
    if (!res.ok) console.error("Meta CAPI error:", res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (e) {
    console.error("Meta CAPI exception:", e);
    return false;
  }
}
