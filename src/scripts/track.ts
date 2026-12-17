// Outbound link clicks, one delegated listener for every page. Links with their own data-umami-event (downloads, CTAs,
// contribute links) are counted by the tracker itself and skipped here, so a click is never counted twice.
import { track } from "./umami";

document.addEventListener(
  "click",
  (e) => {
    const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
    if (!(a instanceof HTMLAnchorElement) || a.closest("[data-umami-event]")) return;
    const url = new URL(a.href);
    if ((url.protocol !== "https:" && url.protocol !== "http:") || url.host === location.host) return;
    const data: Record<string, string> = { host: url.host, location: a.closest("header, footer, main")?.localName ?? "other" };
    // org/repo only (first two path segments): low cardinality, no file paths or issue numbers.
    if (url.host === "github.com") data["repo"] = url.pathname.split("/").filter(Boolean).slice(0, 2).join("/");
    track("outbound-click", data);
  },
  { capture: true },
);
