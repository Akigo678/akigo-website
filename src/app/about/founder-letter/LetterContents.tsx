"use client";

import { useEffect, useRef } from "react";
import { Printer } from "lucide-react";

type Section = { id: string; label: string };

// Keep all three links usable as ordinary anchors, even before hydration.
function bindContents(nav: HTMLElement) {
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  const headings = links.map((link) => document.getElementById(link.hash.slice(1)));
  let current = -1;
  let frame = 0;
  function update() {
    frame = 0;
    const edge = Math.max(156, Math.min(240, window.innerHeight * 0.3));
    let active = -1;
    headings.forEach((heading, index) => {
      if (heading && heading.getBoundingClientRect().top <= edge) active = index;
    });
    if (active === current) return;
    links[current]?.removeAttribute("aria-current");
    links[active]?.setAttribute("aria-current", "location");
    current = active;
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("pageshow", schedule);
    cancelAnimationFrame(frame);
  };
}

export function LetterContents({ sections }: { sections: Section[] }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (ref.current) return bindContents(ref.current);
  }, []);
  return (
    <aside className="akfl-side">
      <nav ref={ref} aria-label="In this letter">
        <p>In this letter</p>
        <ol>
          {sections.map(({ id, label }, index) => (
            <li key={id}>
              <a href={'#' + id}><span aria-hidden>{String(index + 1).padStart(2, "0")}</span>{label}</a>
            </li>
          ))}
        </ol>
      </nav>
      <button type="button" onClick={() => window.print()}><Printer size={16} aria-hidden />Print letter</button>
    </aside>
  );
}
