"use client";

import { useEffect, useRef, useState } from "react";

const local = process.env.NODE_ENV === "development";
const configUrl = "/api/ride-estimates/public";

export default function HomeRidePlanner({ autocomplete = false, browserMapsKey = "", hero = false }: {
  autocomplete?: boolean;
  hero?: boolean;
  browserMapsKey?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [publicReady, setPublicReady] = useState(false);

  useEffect(() => {
    if (local) return;
    const controller = new AbortController();
    void (async () => {
      try {
        const response = await fetch(configUrl, {
          cache: "no-store", credentials: "omit", redirect: "error",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
        });
        if (!response.ok) return;
        const config: unknown = await response.json();
        if (!controller.signal.aborted && config && typeof config === "object" && "siteKey" in config &&
            typeof config.siteKey === "string" && /^[a-zA-Z0-9_-]{10,100}$/.test(config.siteKey)) {
          setPublicReady(true);
        }
      } catch { /* Leave the ride and quote links available. */ }
    })();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!local && !publicReady) return;
    const element = host.current;
    if (!element) return;
    const planner = document.createElement("akigo-ride-planner");
    planner.setAttribute(local ? "local-pilot" : "public-planner", "");
    if (hero) planner.setAttribute("home-hero", "");
    if (local && browserMapsKey) planner.setAttribute("browser-maps-key", browserMapsKey);
    if (local && autocomplete) planner.setAttribute("autocomplete-enabled", "");
    element.append(planner);
    const script = document.createElement("script");
    script.type = "module";
    script.src = "/ride-planner/planner.mjs?v=home-static-hero-1";
    let fallback: HTMLAnchorElement | undefined;
    script.onerror = () => {
      if (planner.isConnected) {
        if (!local) {
          setPublicReady(false);
        } else {
          fallback = document.createElement("a");
          fallback.href = "/ride";
          fallback.textContent = "Explore AkiGO rides";
          planner.replaceWith(fallback);
        }
      }
    };
    element.append(script);
    return () => {
      fallback?.remove();
      script.remove();
      planner.remove();
    };
  }, [autocomplete, browserMapsKey, publicReady, hero]);

  return (
    <div className={hero ? "min-w-0 scroll-mt-28" : "site-container scroll-mt-28"} id={local && !hero ? undefined : "ride-planner"} ref={host}>
      {!local && !publicReady && (
        <div className={hero ? "flex flex-col gap-3 py-2" : "flex flex-wrap gap-x-6 gap-y-3 py-6"}>
          <a className="font-semibold text-[#96ed08] hover:underline" href="/ride">Explore AkiGO rides</a>
          <a className="font-semibold text-white hover:underline" href="/long-distance-quote#quote-form">Request a long-distance quote</a>
        </div>
      )}
    </div>
  );
}
