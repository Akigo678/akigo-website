"use client";

import { useEffect } from "react";

// The server renders the entire FAQ. Search, bulk actions and fragment focus
// enhance the same native disclosures without duplicating the answers.
export function bindRiderFaq() {
  const node = document.querySelector<HTMLElement>("#rider-faq");
  if (!node) return;
  const root = node;
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const input = get<HTMLInputElement>("#rf-query");
  const guide = get(".rf-guide");
  const heading = get("#questions");
  const original = heading.textContent;
  const view = get<HTMLAnchorElement>(".rf-view");
  const showAll = get<HTMLButtonElement>(".rf-showall");
  const expand = get<HTMLButtonElement>(".rf-expand");
  const print = get<HTMLButtonElement>(".rf-print");
  const clear = get<HTMLButtonElement>(".rf-clear");
  const live = get("#rf-status");
  const group = new AbortController();
  const config = { signal: group.signal };
  const clean = (s: string) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ")
    .replace(/\b(refund|ride|animal|fee|fare|payment|estimate|card|price|quote|trip|charge|option|vehicle|dog|bag)s\b/g, "$1").trim();
  const aliases: Record<string, string> = {
    "support-sign-in": "login log in password locked out signin",
    "payments-charge": "pending hold charged",
    "payments-refunds": "reimbursement money back",
    "payments-activity": "receipt statement history",
    "pricing-estimate": "cost how much price rate",
    "booking-schedule": "reserve reservation future later prebook",
    "booking-change": "address edit location drop off dropoff",
    "safety-emergency": "urgent police ambulance accident danger",
    "accessibility-service-animal": "service dog assistance animal",
    "accessibility-mobility-device": "wheel chair walker",
    "long-distance-return": "round trip bags baggage suitcase",
  };
  const topics = Array.from(root.querySelectorAll<HTMLElement>(".rf-section"), (section) => {
    const link = get<HTMLAnchorElement>(`.rf-index a[href="#${section.id}"]`);
    const rows = Array.from(section.querySelectorAll("details"), (el) => {
      const text = clean([el.dataset.category, el.querySelector("summary")?.textContent,
        el.querySelector("p")?.textContent, aliases[el.id]].join(" "));
      return { el, text };
    });
    return { section, link, rows };
  });
  const all = topics.flatMap(({ rows }) => rows.map(({ el }) => el));
  const visible = () => all.filter((el) => !el.hidden);
  function syncExpand() {
    const shown = visible();
    expand.textContent = shown.length && shown.every(el => el.open) ? "Collapse all" : "Expand all";
  }
  let frame = 0;
  function activeTopic() {
    frame = 0;
    const shown = topics.filter(({ section }) => !section.hidden);
    const current = shown.filter(({ section }) => section.getBoundingClientRect().top <= 154).pop() || shown[0];
    for (const topic of topics) {
      if (topic === current) topic.link.setAttribute("aria-current", "location");
      else topic.link.removeAttribute("aria-current");
    }
  }
  const track = () => { if (!frame) frame = requestAnimationFrame(activeTopic); };
  function filter() {
    const raw = input.value.trim();
    const tokens = clean(raw).split(" ").filter(Boolean);
    const searching = raw.length > 0;
    const ignored = new Set(["can","i","do","a","an","the","my","how","is","get","to","for","what","are","on","me","and"]);
    const keywords = tokens.filter(s => !ignored.has(s));
    const words = keywords.length ? keywords : tokens;
    let count = 0;
    for (const { section, link, rows } of topics) {
      let hits = 0;
      for (const { el, text } of rows) {
        el.hidden = searching && (!words.length || !words.every(word => text.includes(word)));
        if (!el.hidden) hits++;
      }
      section.hidden = link.hidden = !hits;
      link.querySelector("span")!.textContent = String(hits);
      count += hits;
    }
    guide.hidden = get(".rf-shortcuts").hidden = searching;
    view.hidden = showAll.hidden = !searching;
    clear.hidden = !input.value;
    get(".rf-columns").hidden = expand.hidden = count === 0;
    get(".rf-empty").hidden = count !== 0;
    const message = count === 0 ? "No matching questions" : count === 1 ? "1 matching question" : count + " matching questions";
    heading.textContent = searching ? message : original;
    view.querySelector("span")!.textContent = count ? "View " + message : "No matches. See search tips";
    live.textContent = searching ? message : "Showing all " + all.length + " questions";
    syncExpand();
    track();
  }
  function focusSearch() {
    input.focus({ preventScroll: true });
    root.scrollIntoView({ block: "start", behavior: "instant" });
    if (input.getBoundingClientRect().bottom > window.innerHeight - 8) {
      input.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }
  function reset() {
    input.value = "";
    filter();
    focusSearch();
  }
  function jump(hash: string) {
    const target = document.getElementById(hash.slice(1));
    if (!target || !root.contains(target)) return;
    if (target === root) return focusSearch();
    if (hash === "#topics" || target.closest("[hidden]")) {
      input.value = "";
      filter();
    }
    if (target instanceof HTMLDetailsElement) target.open = true;
    const focus = target instanceof HTMLDetailsElement ? target.querySelector("summary") : target;
    focus?.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start", behavior: "instant" });
    syncExpand();
  }
  const fragment = () => jump(location.hash);
  window.addEventListener("hashchange", fragment, config);
  root.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (link.hash === location.hash) {
      event.preventDefault();
      jump(link.hash);
    }
  }, config);
  function search() {
    filter();
    if (location.hash === "#questions") jump("#questions");
    else location.hash = "questions";
  }
  get(".rf-search").addEventListener("submit", (event) => { event.preventDefault(); search(); }, config);
  input.addEventListener("input", filter, config);
  input.addEventListener("keydown", e => {
    if (e.key === "Escape" && input.value) { e.preventDefault(); reset(); }
  }, config);
  for (const button of [clear, showAll]) button.addEventListener("click", reset, config);
  for (const el of all) el.addEventListener("toggle", () => { syncExpand(); track(); }, config);
  expand.addEventListener("click", () => {
    const list = visible();
    const open = !list.every(el => el.open);
    for (const el of list) el.open = open;
    syncExpand();
  }, config);

  // Temporarily reveal filtered rows too. A browser may enforce the hidden
  // attribute even when print styles explicitly request display: block.
  let printed: { open: boolean[]; hidden: HTMLElement[] } | undefined;
  window.addEventListener("beforeprint", () => {
    if (printed) return;
    const hidden = Array.from(root.querySelectorAll<HTMLElement>(".rf-columns[hidden], .rf-section[hidden], .rf-answers details[hidden]"));
    printed = { open: all.map(el => el.open), hidden };
    for (const el of hidden) el.hidden = false;
    for (const el of all) el.open = true;
  }, config);
  window.addEventListener("afterprint", () => {
    if (!printed) return;
    const { open, hidden } = printed;
    for (const el of hidden) el.hidden = true;
    all.forEach((el, index) => { el.open = open[index]; });
    printed = undefined;
    syncExpand();
  }, config);
  print.addEventListener("click", () => window.print(), config);
  window.addEventListener("scroll", track, { passive: true, ...config });
  window.addEventListener("resize", track, config);
  root.classList.add("rf-ready");
  filter();
  if (location.hash) fragment();
  return () => {
    group.abort();
    if (frame) cancelAnimationFrame(frame);
    root.classList.remove("rf-ready");
  };
}

export default function RiderFaq() {
  useEffect(() => bindRiderFaq(), []);
  return null;
}
