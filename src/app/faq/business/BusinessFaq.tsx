"use client";

import { useEffect } from "react";

// The server renders the entire FAQ. Search, bulk actions and fragment focus
// enhance the same native disclosures without duplicating the answers.
export function bindBusinessFaq() {
  const node = document.querySelector<HTMLElement>("#business-faq");
  if (!node) return;
  const root = node;
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const input = get<HTMLInputElement>("#bf-query");
  const guide = get(".bf-guide");
  const heading = get("#questions");
  const original = heading.textContent;
  const view = get<HTMLAnchorElement>(".bf-view");
  const showAll = get<HTMLButtonElement>(".bf-showall");
  const expand = get<HTMLButtonElement>(".bf-expand");
  const print = get<HTMLButtonElement>(".bf-print");
  const clear = get<HTMLButtonElement>(".bf-clear");
  const live = get("#bf-status");
  const group = new AbortController();
  const config = { signal: group.signal };
  const clean = (s: string) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ")
    .replace(/\bdeliveries\b/g, "delivery").replace(/\bcancel(?:led|ed|lation|lations|ling|ing)\b/g, "cancel")
    .replace(/\b(application|partner|partnership|request|item|order|payment|invoice|charge|receipt|fee|card|location|account|role|employee|user|permission|trip|ride|market|password)s\b/g, "$1").trim();
  const aliases: Record<string, string> = {
    "partnership-process-start": "signup sign up apply onboarding begin registration application join form become partner",
    "partnership-process-review": "follow up application status pending submitted approval",
    "partnership-process-time": "approval wait response time status delay",
    "partnership-process-market": "waitlist city launch",
    "account-setup-info": "create setup requirements registration documents",
    "account-setup-locations": "multiple stores offices branches addresses",
    "account-setup-edit": "update profile edit address",
    "delivery-requests-track": "track order shipment tracking status location package courier",
    "delivery-requests-proof": "pod proof of delivery confirmation receipt signature",
    "delivery-requests-prohibited": "restricted banned allowed items rules",
    "delivery-requests-failed": "late missing failed delivery problem not delivered",
    "scheduled-transportation-advance": "scheduling schedule a ride book ahead trip booking",
    "scheduled-transportation-recurring": "repeat regular daily weekly monthly scheduling",
    "scheduled-transportation-change": "cancel reschedule modify edit booking scheduling",
    "billing-methods": "payment card pay for order",
    "billing-invoices": "monthly invoice receipt statement billing records download",
    "billing-disputes": "payment dispute wrong charge refund overcharged duplicate",
    "team-access-roles": "admin permissions role manage",
    "team-access-manage": "invite add remove employee new user",
    "team-access-leaves": "remove employee revoke delete offboarding former staff",
    "support-contact": "business support contact customer service partnership",
    "support-safety": "urgent emergency police incident report accident danger 911",
    "support-sign-in": "login log in forgot lost reset password locked out signin cant cannot sign in",
    "support-hours": "hours weekend response time",
  };
  const topics = Array.from(root.querySelectorAll<HTMLElement>(".bf-section"), (section) => {
    const link = get<HTMLAnchorElement>(`.bf-index a[href="#${section.id}"]`);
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
    const ignored = new Set(["can","i","do","a","an","the","my","how","is","get","to","for","what","are","on","me","and","in","with","it","does","why","did","take","akigo"]);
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
    guide.hidden = get(".bf-shortcuts").hidden = searching;
    view.hidden = showAll.hidden = !searching;
    clear.hidden = !input.value;
    get(".bf-columns").hidden = expand.hidden = count === 0;
    get(".bf-empty").hidden = count !== 0;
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
  get(".bf-search").addEventListener("submit", (event) => { event.preventDefault(); search(); }, config);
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
    const hidden = Array.from(root.querySelectorAll<HTMLElement>(".bf-columns[hidden], .bf-section[hidden], .bf-answers details[hidden]"));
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
  root.classList.add("bf-ready");
  filter();
  if (location.hash) fragment();
  return () => {
    group.abort();
    if (frame) cancelAnimationFrame(frame);
    root.classList.remove("bf-ready");
  };
}

export default function BusinessFaq() {
  useEffect(() => bindBusinessFaq(), []);
  return null;
}
