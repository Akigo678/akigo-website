"use client";

import { useEffect } from "react";

// The whole statement and its anchors are rendered by the server. This module
// only enhances the navigation. A search never hides any part of the statement.
export function bindAccessibility() {
  const reader = document.querySelector<HTMLElement>(".aka-reader");
  if (!reader) return;
  const side = reader.querySelector<HTMLElement>(".aka-side")!;
  const index = side.querySelector<HTMLElement>(".aka-index")!;
  const toggle = side.querySelector<HTMLButtonElement>(".aka-toggle")!;
  const input = side.querySelector<HTMLInputElement>("input")!;
  const clear = side.querySelector<HTMLButtonElement>(".aka-clear")!;
  const results = side.querySelector<HTMLElement>(".aka-results")!;
  const place = side.querySelector<HTMLElement>(".aka-place span")!;
  const links = Array.from(index.querySelectorAll<HTMLAnchorElement>("a"));
  const entries = links.map((link, i) => {
    const section = document.getElementById(link.hash.slice(1))!;
    const label = link.getAttribute("aria-label") || "";
    const blocks = Array.from(section.querySelectorAll("h2, .aka-body p, .aka-body li"));
    const text = blocks.map(b => b.textContent).join(" ");
    return {link, section, number: String(i+1).padStart(2,"0"),
      text: (label + " " + text).toLowerCase().replace(/\s+/g, " ")};
  });
  if (!entries.length) return;
  const compact = window.matchMedia("(max-width: 959px)");
  const events = new AbortController();
  const options = {signal: events.signal};
  let current = -1;
  let frame = 0;

  function showCurrent() {
    if (current < 0 || input.value.trim()) return;
    const bounds = index.getBoundingClientRect();
    const item = links[current].getBoundingClientRect();
    if (item.top < bounds.top || item.bottom > bounds.bottom) {
      index.scrollTop += item.top - bounds.top - (bounds.height - item.height) / 2;
    }
  }
  function measure() {
    frame = 0;
    const edge = compact.matches ? 178 : 132;
    let next = 0;
    for (let i = 1; i < entries.length; ++i) {
      if (entries[i].section.getBoundingClientRect().top > edge) break;
      next = i;
    }
    // A short final section may never reach the top of the viewport.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      const visibleTarget = entries.findIndex(({link,section}) =>
        window.location.hash === link.hash && section.getBoundingClientRect().top >= edge - 26);
      next = visibleTarget >= 0 ? visibleTarget : entries.length - 1;
    }
    if (next === current) return;
    if (current >= 0) links[current].removeAttribute("aria-current");
    current = next;
    links[next].setAttribute("aria-current","location");
    place.textContent = entries[next].number;
    if (!index.matches(":focus-within")) showCurrent();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(measure);
  }

  function setOpen(open: boolean) {
    toggle.setAttribute("aria-expanded", String(open));
    side.classList.toggle("aka-open",open);
    if (open) showCurrent();
  }

  // Highlight literal matches without rewriting any statement text or links.
  const canHighlight = typeof CSS !== "undefined" && "highlights" in CSS && typeof Highlight !== "undefined";
  function filter() {
    const query = input.value.trim().toLowerCase().replace(/\s+/g," ");
    clear.hidden = !input.value;
    let count = 0;
    for (const item of entries) {
      const hit = item.text.includes(query) || item.number === query;
      item.link.hidden = !hit;
      if (hit) count++;
    }
    results.textContent = !query ? "" : !count ? "No matching sections. Try another word."
      : count === 1 ? "1 matching section" : count + " matching sections";
    if (query) index.scrollTop = 0;
    else showCurrent();
    if (!canHighlight) return;
    CSS.highlights.delete("akigo-accessibility-match");
    if (query.length < 2) return;
    const marks = new Highlight();
    for (const {section, link} of entries) {
      if (link.hidden) continue;
      const nodes = document.createTreeWalker(section.querySelector(".aka-content")!, NodeFilter.SHOW_TEXT);
      for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
        const text = (node.textContent || "").toLowerCase();
        for (let at = text.indexOf(query); at >= 0; at = text.indexOf(query, at + query.length)) {
          if (at + query.length > (node.textContent || "").length) break;
          const range = document.createRange();
          range.setStart(node, at);
          range.setEnd(node, at + query.length);
          marks.add(range);
        }
      }
    }
    CSS.highlights.set("akigo-accessibility-match", marks);
  }

  function resetSearch() {
    input.value = "";
    filter();
    input.focus({preventScroll:true});
  }
  side.classList.add("aka-ready");
  const size = side.querySelector<HTMLButtonElement>(".aka-size")!;
  size.addEventListener("click", () => {
    const section = entries[current]?.section;
    const top = section?.getBoundingClientRect().top;
    const large = reader.classList.toggle("aka-large");
    size.setAttribute("aria-pressed", String(large));
    if (section && top !== undefined && top < window.innerHeight) {
      window.scrollBy({top:section.getBoundingClientRect().top - top, behavior:"instant"});
    }
    schedule();
  }, options);
  toggle.addEventListener("click", () => setOpen(!side.classList.contains("aka-open")), options);
  side.querySelector(".aka-print")!.addEventListener("click", () => window.print(), options);
  input.addEventListener("input", filter, options);
  clear.addEventListener("click", resetSearch, options);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      entries.find(item => !item.link.hidden)?.link.click();
    }
  }, options);
  side.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (input.value) { e.preventDefault(); resetSearch(); }
    else if (compact.matches) { setOpen(false); toggle.focus({preventScroll:true}); }
  }, options);
  document.addEventListener("pointerdown", e => {
    if (!side.contains(e.target as Node)) setOpen(false);
  }, options);
  side.addEventListener("focusout", e => {
    if (e.relatedTarget && !side.contains(e.relatedTarget as Node)) setOpen(false);
  }, options);
  index.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const match = entries.find(item => item.link.contains(e.target as Node));
    if (!match) return;
    setOpen(false);
    match.section.focus({preventScroll:true});
  }, options);
  window.addEventListener("scroll", schedule, {passive:true, ...options});
  window.addEventListener("resize", schedule, options);
  window.addEventListener("hashchange", schedule, options);
  compact.addEventListener("change", () => setOpen(false), options);
  measure();
  if (input.value) filter();
  return () => {
    cancelAnimationFrame(frame);
    events.abort();
    if (canHighlight) CSS.highlights.delete("akigo-accessibility-match");
    side.classList.remove("aka-ready","aka-open");
  };
}

export default function AccessibilityReader() {
  useEffect(bindAccessibility, []);
  return null;
}
