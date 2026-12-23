"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import "./about-menu.css";

const links = [
  ["About AkiGO", "/about"],
  ["Our services", "/#services"],
  ["Founder’s letter", "/about/founder-letter"],
  ["Newsroom", "/newsroom"],
  ["Press", "/press"],
  ["Careers", "/careers"],
  ["Partner with us", "/partners"],
  ["Contact us", "/contact"],
] as const;

// Native details preserves tap, Enter, Space and normal links without JavaScript.
function bindAboutMenu(menu: HTMLDetailsElement) {
  const trigger = menu.querySelector("summary")!;
  const parent = menu.parentElement?.closest("details");
  const scrollArea = parent?.querySelector<HTMLElement>(".ak-about-scroll");
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const desktop = window.matchMedia("(min-width: 64rem)");
  let hoverOnly = false;
  let leaveTimer: number | undefined;

  function close() {
    window.clearTimeout(leaveTimer);
    hoverOnly = false;
    menu.open = false;
  }

  function reset() {
    close();
    if (parent) parent.open = false;
    if (scrollArea) scrollArea.scrollTop = 0;
  }

  if (parent && scrollArea) {
    parent.addEventListener("toggle", () => {
      if (!parent.open) {
        close();
        scrollArea.scrollTop = 0;
      }
    }, options);
    menu.addEventListener("toggle", () => {
      if (!menu.open || !parent.open) return;
      const row = trigger.getBoundingClientRect();
      const area = scrollArea.getBoundingClientRect();
      const offset = row.top - area.top - 10;
      if (offset > 0 && menu.getBoundingClientRect().bottom > area.bottom - 8) {
        scrollArea.scrollTop += offset;
      }
    }, options);
  } else {
    menu.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse") return;
      window.clearTimeout(leaveTimer);
      if (!menu.open) {
        hoverOnly = true;
        menu.open = true;
      }
    }, options);
    menu.addEventListener("pointerleave", event => {
      if (event.pointerType !== "mouse") return;
      leaveTimer = window.setTimeout(() => {
        if (!menu.querySelector(":focus-visible")) close();
      }, 160);
    }, options);
    trigger.addEventListener("click", event => {
      // Let the first mouse click keep an already hovered panel open.
      if (hoverOnly && event.detail > 0 && menu.open) event.preventDefault();
      hoverOnly = false;
    }, options);
  }

  trigger.addEventListener("keydown", event => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    menu.open = true;
    menu.querySelector("a")?.focus();
  }, options);

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (menu.open) {
      const within = menu.contains(document.activeElement);
      close();
      if (within) trigger.focus({ preventScroll: true });
      event.preventDefault();
    } else if (parent?.open) {
      reset();
      parent.querySelector("summary")?.focus({ preventScroll: true });
      event.preventDefault();
    }
  }, options);

  document.addEventListener("focusin", event => {
    const node = event.target;
    if (!(node instanceof Element)) return;
    if (parent?.open && !parent.contains(node)) reset();
    else if (menu.open && !menu.contains(node) && node.matches(":focus-visible")) close();
  }, options);

  document.addEventListener("click", event => {
    const node = event.target;
    if (!(node instanceof Element)) return;
    if (parent?.open && (!parent.contains(node) || node.closest("a"))) reset();
    else if (menu.open && (!menu.contains(node) || node.closest("a"))) close();
  }, options);
  desktop.addEventListener("change", reset, options);
  window.addEventListener("pagehide", reset, options);
  return () => {
    window.clearTimeout(leaveTimer);
    controller.abort();
  };
}

export function AboutMenu({ mobile = false }: { mobile?: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const path = usePathname();
  useEffect(() => {
    if (ref.current) return bindAboutMenu(ref.current);
  }, []);
  return (
    <details ref={ref} className={mobile ? "ak-about ak-about-mobile" : "ak-about ak-about-wide"}>
      <summary>About <ChevronDown size={mobile ? 17 : 14} aria-hidden="true" /></summary>
      <div className="ak-about-drop">
        <div className="ak-about-links">
          {links.map(([label, href]) => (
            <Link key={href} href={href} prefetch={false} aria-current={path === href ? "page" : undefined}>
              {label}
              {href === "/contact" && <ArrowRight size={15} aria-hidden="true" />}
            </Link>
          ))}
        </div>
      </div>
    </details>
  );
}
