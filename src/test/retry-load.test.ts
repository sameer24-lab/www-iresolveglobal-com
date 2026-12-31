import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const html = readFileSync("index.html", "utf8");
const code = html.match(/<script id="retry-load">([\s\S]*?)<\/script>/)![1];
const origin = "https://iresolveglobal.com";

/** Opens the page once: runs the script, fails the given file, then finishes loading. */
const open = (failedFile?: string, storage: unknown = sessionStorage) => {
  const page = new EventTarget();
  const reload = vi.fn();
  document.body.innerHTML = "";
  new Function("window", "location", "sessionStorage", code)(page, { origin, reload }, storage);
  if (failedFile) {
    const event = new Event("error");
    Object.defineProperty(event, "target", { value: { tagName: "SCRIPT", src: failedFile } });
    page.dispatchEvent(event);
  }
  page.dispatchEvent(new Event("load"));
  vi.runAllTimers();
  return { reloaded: reload.mock.calls.length === 1, text: document.body.textContent };
};

describe("page opened during a publish", () => {
  beforeEach(() => { vi.useFakeTimers(); sessionStorage.clear(); });
  afterEach(() => { vi.useRealTimers(); });

  it("does nothing when the files load", () => {
    expect(open()).toEqual({ reloaded: false, text: "" });
  });

  it("ignores a blocked file from another site, such as the visit counter", () => {
    expect(open("https://cloud.umami.is/script.js")).toEqual({ reloaded: false, text: "" });
  });

  it("loads again 5 times, then stops and gives the email address", () => {
    const file = `${origin}/assets/index-new.js`;
    for (let i = 0; i < 5; i++) expect(open(file).reloaded).toBe(true);
    const last = open(file);
    expect(last.reloaded).toBe(false);
    expect(last.text).toContain("info@iresolveglobal.com");
  });

  it("loads again when the style file is empty", () => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.setAttribute("href", "/assets/index-new.css");
    const rules: string[] = [];
    Object.defineProperty(link, "sheet", { value: { cssRules: rules } });
    document.head.appendChild(link);
    expect(open().reloaded).toBe(true);
    rules.push("body {}");
    expect(open().reloaded).toBe(false);
    link.remove();
  });

  it("starts counting again after a good load", () => {
    open(`${origin}/assets/index-new.js`);
    open();
    expect(sessionStorage.getItem("load-tries")).toBeNull();
  });

  it("never reloads when the browser blocks storage", () => {
    const blocked = { getItem() { throw new Error("blocked"); }, removeItem() { throw new Error("blocked"); } };
    expect(open(`${origin}/assets/index-new.js`, blocked).reloaded).toBe(false);
    expect(open(undefined, blocked).text).toBe("");
  });
});
