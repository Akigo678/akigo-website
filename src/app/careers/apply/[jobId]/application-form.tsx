"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";

type Verification = {
  render(node: HTMLElement, options: {
    sitekey: string; action: string; theme: "dark"; size: "compact" | "normal";
    callback: (token: string) => void; "expired-callback": () => void; "error-callback": () => void;
  }): string;
  reset(id: string): void;
  remove(id: string): void;
};
const verificationApi = () => (window as Window & { turnstile?: Verification }).turnstile;
const PDF_LIMIT = 5 * 1024 * 1024;
const input = "min-h-11 w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2.5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#96ed08]";

export default function ApplicationForm({ jobId, endpoint, siteKey }: {
  jobId: string; endpoint: string | null; siteKey: string | null;
}) {
  const holder = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const submission = useRef<string | null>(null);
  const inFlight = useRef(false);
  const [ready, setReady] = useState(false);
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [feedback, setFeedback] = useState("");
  const confirmation = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ready || !siteKey || !holder.current || sent) return;
    const api = verificationApi();
    if (!api) return;
    try {
      widget.current = api.render(holder.current, {
        sitekey: siteKey, action: "careers_apply", theme: "dark",
        size: holder.current.offsetWidth < 300 ? "compact" : "normal",
        callback: value => { setToken(value); },
        "expired-callback": () => setToken(""),
        "error-callback": () => { setToken(""); setFeedback("Verification could not load. Refresh and try again."); },
      });
    } catch { setFeedback("Verification could not load. Refresh and try again."); }
    return () => {
      if (widget.current !== null) { api.remove(widget.current); widget.current = null; }
    };
  }, [ready, siteKey, sent]);

  useEffect(() => { if (sent) confirmation.current?.focus(); }, [sent]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint || !token || inFlight.current) return;
    const data = new FormData(event.currentTarget);
    const file = data.get("resume");
    if (!(file instanceof File) || !file.size || file.size > PDF_LIMIT || !file.name.toLowerCase().endsWith(".pdf")) {
      setFeedback("Choose one PDF résumé, 5 MB or smaller.");
      return;
    }
    // Keep the same submission ID on a retry if the server response was lost.
    submission.current ??= crypto.randomUUID();
    data.set("jobId", jobId);
    data.set("submissionId", submission.current);
    data.set("verification", token);
    inFlight.current = true;
    setBusy(true);
    setFeedback("");
    let accepted = false;
    try {
      const response = await fetch(endpoint, {
        method: "POST", body: data, credentials: "omit", redirect: "error",
        cache: "no-store", signal: AbortSignal.timeout(45_000),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.accepted !== true) {
        setFeedback(typeof result.error === "string" ? result.error : "We could not confirm your application. Please try again.");
        return;
      }
      accepted = true;
      setSent(true);
    } catch {
      setFeedback("We could not confirm your application. Please try again.");
    } finally {
      inFlight.current = false;
      setBusy(false);
      if (!accepted) {
        setToken("");
        if (widget.current !== null) {
          try { verificationApi()?.reset(widget.current); }
          catch { setFeedback("Verification could not restart. Refresh and try again."); }
        }
      }
    }
  }

  if (sent) return (
    <section className="mt-7 rounded-xl border border-[#96ed08]/35 bg-[#96ed08]/5 p-5" aria-live="polite">
      <h2 tabIndex={-1} ref={confirmation} className="text-xl font-bold text-[#c8fa83]">Application submitted</h2>
      <p className="mt-2 text-white/80">Thank you for applying to AkiGO.</p>
    </section>
  );

  return (
    <form method="post" encType="multipart/form-data" onChange={() => { submission.current = null; }} onSubmit={submit} className="mt-7 rounded-xl border border-white/15 bg-white/[0.045] p-4 sm:p-6">
      {siteKey && <Script id="akigo-careers-verification"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)} onError={() => setFeedback("Verification could not load. Refresh and try again.")} />}
      {!endpoint && <p className="mb-4 text-sm font-semibold text-[#c8fa83]">Local preview: try the fields with sample information. Submissions are disabled.</p>}
      <fieldset disabled={busy} className="grid min-w-0 gap-4">
        <legend className="sr-only">Your application</legend>
        <label className="grid gap-1.5 text-sm font-medium">Full name
          <input className={input} name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">Email address
          <input className={input} name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">Résumé
          <input className={input + " file:mr-3 file:rounded file:border-0 file:bg-white/10 file:px-3 file:py-1 file:text-white"}
            name="resume" type="file" accept=".pdf,application/pdf" aria-describedby="resume-file-instructions" required />
          <span id="resume-file-instructions" className="font-normal text-white/70">PDF only, up to 5 MB. Please leave out sensitive details such as your Social Security number.</span>
        </label>
      </fieldset>
      <p className="mt-4 text-sm text-white/70">Your application and PDF résumé will be emailed to AkiGO’s hiring inbox. <a href="/privacy" className="underline underline-offset-2">Privacy policy</a></p>
      {siteKey && <div ref={holder} className="mt-4 min-h-[65px]" />}
      {feedback && <p role="alert" className="mt-3 text-sm text-[#ffb6a8]">{feedback}</p>}
      <button type="submit" disabled={!endpoint || !token || busy} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#96ed08] px-5 font-bold text-black hover:bg-[#b4ff46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] disabled:cursor-not-allowed disabled:opacity-50">
        {busy ? "Submitting…" : "Submit application"}
      </button>
    </form>
  );
}
