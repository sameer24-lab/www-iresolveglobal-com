import { afterEach, describe, expect, it, vi } from "vitest";
import { describeSource, getVisitSource, linkEvent, startTracking } from "@/lib/tracking";

const scripts = () => document.querySelectorAll('script[src="https://cloud.umami.is/script.js"]');

describe("visit counting", () => {
  afterEach(() => {
    document.head.innerHTML = "";
    document.body.innerHTML = "";
    delete window.umami;
  });

  it("names the post, the website before, or neither", () => {
    const page = "https://iresolveglobal.com/blog/what-to-automate-first";
    expect(describeSource(`${page}?utm_source=youtube&utm_medium=social&utm_campaign=what-to-automate`, "")).toBe(
      "youtube / what-to-automate, first page /blog/what-to-automate-first",
    );
    expect(describeSource(page, "https://www.linkedin.com/feed/")).toContain("www.linkedin.com");
    expect(describeSource(page, "https://iresolveglobal.com/")).toContain("direct or unknown");
    expect(describeSource(page, "not a web address")).toContain("direct or unknown");
    expect(describeSource(`${page}?utm_source=<script>${"x".repeat(200)}`, "").length).toBeLessThan(120);
  });

  it("recognises the contact links only", () => {
    expect(linkEvent("https://wa.me/917620054388?text=Hi")).toBe("whatsapp-click");
    expect(linkEvent("https://calendly.com/someone")).toBe("call-link-click");
    expect(linkEvent("mailto:info@iresolveglobal.com")).toBe("email-click");
    expect(linkEvent("https://iresolveglobal.com/blog")).toBeNull();
  });

  it("loads nothing without an ID or on a test address, but still knows the source", () => {
    startTracking("", "iresolveglobal.com");
    startTracking("test-id", "localhost");
    expect(scripts()).toHaveLength(0);
    expect(getVisitSource()).toContain("first page /");
  });

  it("counts clicks and bookings on the live address", () => {
    startTracking("test-id", "iresolveglobal.com");
    expect(scripts()).toHaveLength(1);
    const track = vi.fn();
    window.umami = { track };
    document.body.innerHTML = '<a href="https://wa.me/1"><span>Chat</span></a>';
    document.querySelector("span")!.click();
    window.dispatchEvent(new MessageEvent("message", { origin: "https://calendly.com", data: { event: "calendly.event_scheduled" } }));
    window.dispatchEvent(new MessageEvent("message", { origin: "https://example.com", data: { event: "calendly.event_scheduled" } }));
    expect(track.mock.calls.flat()).toEqual(["whatsapp-click", "call-booked"]);
  });
});
