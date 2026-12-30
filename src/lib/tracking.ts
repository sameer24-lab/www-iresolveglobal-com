import { UMAMI_WEBSITE_ID } from "@/lib/site";

const LIVE_HOSTS = ["iresolveglobal.com", "www.iresolveglobal.com"];

declare global {
  interface Window {
    umami?: { track: (event: string) => void };
  }
}

const clean = (value: string | null) => (value ?? "").replace(/[^\w.-]/g, "").slice(0, 60);

/** Says where a visit came from: the post link (utm), else the website before this one. */
export const describeSource = (href: string, referrer: string) => {
  const url = new URL(href);
  const source = clean(url.searchParams.get("utm_source"));
  const campaign = clean(url.searchParams.get("utm_campaign"));
  let from = [source, campaign].filter(Boolean).join(" / ");
  if (!from && referrer) {
    try {
      const host = new URL(referrer).hostname;
      if (host !== url.hostname) from = host;
    } catch {
      // Not a web address: leave it out.
    }
  }
  return `${from || "direct or unknown"}, first page ${url.pathname}`;
};

// Kept in memory only, so nothing is stored on the visitor's device.
let visitSource = "";
export const getVisitSource = () => visitSource || "unknown";

export const track = (event: string) => {
  try {
    window.umami?.track(event);
  } catch {
    // Counting must never break the website.
  }
};

export const linkEvent = (href: string) => {
  if (href.startsWith("mailto:")) return "email-click";
  if (href.startsWith("https://wa.me/")) return "whatsapp-click";
  if (href.startsWith("https://calendly.com/")) return "call-link-click";
  return null;
};

export const startTracking = (websiteId = UMAMI_WEBSITE_ID, host = window.location.hostname) => {
  visitSource = describeSource(window.location.href, document.referrer);
  if (!websiteId || !LIVE_HOSTS.includes(host)) return;

  const script = document.createElement("script");
  script.defer = true;
  script.src = "https://cloud.umami.is/script.js";
  script.dataset.websiteId = websiteId;
  document.head.appendChild(script);

  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    const name = link && linkEvent(link.href);
    if (name) track(name);
  });

  // The booking calendar inside the contact section reports a finished booking this way.
  window.addEventListener("message", (event) => {
    if (event.origin === "https://calendly.com" && event.data?.event === "calendly.event_scheduled") track("call-booked");
  });
};
