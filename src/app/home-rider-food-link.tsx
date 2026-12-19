"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";

const riderStore = "https://apps.apple.com/us/app/akigo/id6802560351";

function isAppleMobile(nav: Navigator) {
  return /iPhone|iPad|iPod/i.test(nav.userAgent) ||
    (nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
}

function launchRider() {
  let timer: number | undefined;
  const close = () => {
    if (timer !== undefined) window.clearTimeout(timer);
    timer = undefined;
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pagehide", close);
  };
  const onVisibility = () => {
    if (document.visibilityState === "hidden") close();
  };
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("pagehide", close);
  timer = window.setTimeout(() => {
    close();
    if (document.visibilityState === "visible" && document.hasFocus()) {
      window.location.assign(riderStore);
    }
  }, 2200);
  try {
    window.location.assign("akigo://");
  } catch {
    close();
    window.location.assign(riderStore);
  }
  return close;
}

export default function AkiGoHomeRiderLink({
  children, className, serviceTitle = "Restaurant Food",
}: {
  children: ReactNode;
  className: string;
  serviceTitle?: string;
}) {
  const [href, setHref] = useState(riderStore);
  const cancel = useRef<null | (() => void)>(null);
  useEffect(() => {
    if (/Android/i.test(navigator.userAgent)) setHref("/download");
    return () => cancel.current?.();
  }, []);

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey || !isAppleMobile(navigator)
    ) return;
    event.preventDefault();
    cancel.current?.();
    cancel.current = launchRider();
  }

  return (
    <a href={href} onClick={onClick} className={className} aria-label={serviceTitle + ": open AkiGO Rider"}>
      {children}
    </a>
  );
}
