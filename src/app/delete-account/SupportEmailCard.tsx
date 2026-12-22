"use client";

import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type SupportEmailCardProps = {
  email: string;
  subject?: string;
};

export async function copySupportEmail(address: HTMLAnchorElement) {
  const email = address.textContent?.trim();
  if (!email) return false;
  try {
    await navigator.clipboard.writeText(email);
    return true;
  } catch {
    // Leave the address selected if the browser also blocks the fallback.
    try {
      const selection = window.getSelection();
      if (!selection) return false;
      const range = document.createRange();
      range.selectNodeContents(address);
      selection.removeAllRanges();
      selection.addRange(range);
      if (!document.execCommand("copy")) return false;
      selection.removeAllRanges();
      return true;
    } catch {
      return false;
    }
  }
}

export function SupportEmailCard({
  email,
  subject = "AkiGO Account Deletion Request",
}: SupportEmailCardProps) {
  const link = useRef<HTMLAnchorElement>(null);
  const [state, setState] = useState<"ready" | "copied" | "manual">("ready");
  useEffect(() => {
    if (state !== "copied") return;
    const timer = setTimeout(() => setState("ready"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  const encoded = encodeURIComponent(subject);
  const mailto = `mailto:${email}?subject=${encoded}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encoded}`;

  return (
    <div className="akd-email">
      <div className="akd-label">Or email AkiGO Support</div>
      <div className="akd-address">
        <a href={mailto} ref={link} title="Open your email app">{email}</a>
        <button
          type="button"
          data-copy=""
          onClick={async () => {
            if (!link.current) return;
            setState(await copySupportEmail(link.current) ? "copied" : "manual");
          }}
        >
          <Copy size={15} aria-hidden="true" style={{display: state === "copied" ? "none" : "block"}} />
          <Check size={16} aria-hidden="true" style={{display: state !== "copied" ? "none" : "block"}} />
          <span>{state === "copied" ? "Copied" : "Copy Email"}</span>
        </button>
      </div>
      <p data-copy-status="" role="status" aria-live="polite" className={state === "manual" ? "akd-manual" : "sr-only"}>
        {state === "copied" ? "Support email copied." : state === "manual" ? "Please copy the email address manually." : ""}
      </p>
      <div className="akd-email-actions">
        <a href={mailto}><Mail size={17} aria-hidden="true" /> Open email app</a>
        <a href={gmail} target="_blank" rel="noopener noreferrer">
          Open in Gmail <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
      <p className="akd-note">
        If the email button does not open on your device, copy the support email above and send your request manually.
      </p>
    </div>
  );
}
