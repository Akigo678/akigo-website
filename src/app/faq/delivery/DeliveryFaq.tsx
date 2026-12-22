"use client";

import { useEffect } from "react";

// The server renders the entire FAQ. Search, bulk actions and fragment focus
// enhance the same native disclosures without duplicating the answers.
export function bindDeliveryFaq() {
  const node = document.querySelector<HTMLElement>("#delivery-faq");
  if (!node) return;
  const root = node;
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const input = get<HTMLInputElement>("#dl-query");
  const guide = get(".dl-guide");
  const heading = get("#questions");
  const original = heading.textContent;
  const view = get<HTMLAnchorElement>(".dl-view");
  const showAll = get<HTMLButtonElement>(".dl-showall");
  const expand = get<HTMLButtonElement>(".dl-expand");
  const print = get<HTMLButtonElement>(".dl-print");
  const clear = get<HTMLButtonElement>(".dl-clear");
  const live = get("#dl-status");
  const group = new AbortController();
  const config = { signal: group.signal };
  const clean = (s: string) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ")
    .replace(/\bdeliveries\b/g, "delivery").replace(/\bcancel(?:led|ed|lation|lations|ling|ing)\b/g, "cancel")
    .replace(/\bpick up\b/g, "pickup").replace(/\bdrop off\b/g, "dropoff")
    .replace(/\b(item|package|parcel|document|request|order|charge|fee|refund|payment|card|delay|issue|update|courier|location|limit|photo|meal|restriction)s\b/g, "$1")
    .replace(/\baddresses\b/g, "address").trim();
  const aliases: Record<string, string> = {
    "eligible-items-send": "allowed eligible permitted send ship package parcel delivery options items can be delivered",
    "eligible-items-meals": "food takeaway takeout restaurant order meals",
    "eligible-items-documents": "paperwork envelope letters send files business mail",
    "eligible-items-limits": "too large heavy maximum dimensions weight size limits big box",
    "eligible-items-fragile": "cold frozen ice cream hot food breakable glass fragile temperature",
    "eligible-items-packaging": "pack parcel box packing label packaging seal",
    "prohibited-items-restrictions": "prohibited restricted banned rules what cant cannot send not allowed dangerous",
    "prohibited-items-medication": "medicine medication prescriptions pharmacy drugs",
    "prohibited-items-age-checks": "alcohol beer wine age restricted id check",
    "prohibited-items-valuables": "gift card cash money valuables high value",
    "prohibited-items-discovery": "refused rejected declined order restricted",
    "tracking-status": "track my order where is my package delivery parcel live gps tracking map status find courier driver",
    "tracking-start": "when tracking available assigned courier",
    "tracking-location": "driver location stopped not updating stuck delayed tracking late gps map frozen",
    "tracking-proof": "proof of delivery pod delivered photo signature confirmation",
    "tracking-updates": "recipient notification sender share updates",
    "scheduling-advance": "schedule a pickup future date book ahead later",
    "scheduling-window": "pickup times available dates slots booking window",
    "scheduling-change": "cancel delivery edit reschedule change time date",
    "scheduling-recurring": "repeat daily weekly recurring business",
    "failed-delivery-reasons": "missing order not delivered never arrived lost package failed delivery late missed dropoff",
    "failed-delivery-unavailable": "recipient absent nobody home cannot reach missed delivery",
    "failed-delivery-return": "return package to sender pickup",
    "failed-delivery-unattended": "leave at door contactless porch unattended",
    "failed-delivery-damage": "broken package damaged goods spilled damage photos report",
    "failed-delivery-wrong-address": "edit change wrong address incorrect dropoff typo fix",
    "refunds-request": "ask for request refund money back review payment",
    "refunds-unassigned": "no driver no courier payment hold pending authorization",
    "refunds-fees": "cancel fee charge cost",
    "refunds-timing": "when refund pending delay how long waiting refund time",
    "refunds-dispute": "wrong charge dispute billed twice double overcharged payment issue",
    "support-contact": "customer service contact help email delivery support talk agent phone",
    "support-details": "reference order number details evidence",
    "support-emergency": "incident report emergency safety unsafe urgent accident danger 911",
    "support-address": "change address active order redirect new location",
    "support-hours": "opening hours weekend 24 7 availability",
  };
  const topics = Array.from(root.querySelectorAll<HTMLElement>(".dl-section"), (section) => {
    const link = get<HTMLAnchorElement>(`.dl-index a[href="#${section.id}"]`);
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
    const ignored = new Set(["can","i","do","a","an","the","my","how","is","get","to","for","what","are","on","me","and","in","with","it","does","why","did","take","akigo","please","you","we","of"]);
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
    guide.hidden = get(".dl-shortcuts").hidden = searching;
    view.hidden = showAll.hidden = !searching;
    clear.hidden = !input.value;
    get(".dl-columns").hidden = expand.hidden = count === 0;
    get(".dl-empty").hidden = count !== 0;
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
    if (hash === "#topics" || hash === "#delivery-topics" || target.closest("[hidden]")) {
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
  get(".dl-search").addEventListener("submit", (event) => { event.preventDefault(); search(); }, config);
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
    const hidden = Array.from(root.querySelectorAll<HTMLElement>(".dl-columns[hidden], .dl-section[hidden], .dl-answers details[hidden]"));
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
  root.classList.add("dl-ready");
  filter();
  if (location.hash) fragment();
  return () => {
    group.abort();
    if (frame) cancelAnimationFrame(frame);
    root.classList.remove("dl-ready");
  };
}

export default function DeliveryFaq() {
  useEffect(() => bindDeliveryFaq(), []);
  return null;
}
