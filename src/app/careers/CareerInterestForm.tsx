"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, LockKeyhole } from "lucide-react";

const areas = ["Technology & product", "Operations & support", "Safety & trust", "Growth & partnerships", "Other"];

export function CareerAreaLink({ area, children }: { area: string; children: ReactNode }) {
  return (
    <a href="#interest-form" className="ak-area" aria-label={`Share your interest in ${area}`}
      onClick={(event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
        const select = document.querySelector<HTMLSelectElement>('#interest-form select[name="area"]');
        if (select && areas.includes(area) && !select.matches(":disabled")) {
          select.value = area;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }}>
      {children}
    </a>
  );
}

export default function CareerInterestForm() {
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [received, setReceived] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setFeedback("");
    setReferenceId("");
    setReceived(false);
    if (!privacyConsent) {
      setFeedback("Please agree to the privacy notice before sending.");
      return;
    }
    if (String(payload.name || "").trim().length < 2 || String(payload.experience || "").trim().length < 20) {
      setFeedback("Enter your name and at least 20 characters about your experience.");
      return;
    }
    if (payload.workLink) {
      try {
        const link = new URL(String(payload.workLink).trim());
        if (link.protocol !== "https:" || link.username || link.password) throw new Error();
      } catch {
        setFeedback("Use a full https:// link without a username or password.");
        return;
      }
    }
    setBusy(true);
    try {
      const response = await fetch("/api/career-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, privacyConsent }),
      });
      const result = await response.json().catch(() => null) as { ok?: boolean; message?: string; referenceId?: string } | null;
      if (!response.ok || !result?.ok) {
        setFeedback(result?.message || "We couldn’t send your interest. Please try again.");
        return;
      }
      setReceived(true);
      setReferenceId(result.referenceId || "");
      setFeedback(result.message || "Your career interest has been received.");
      form.reset();
      setPrivacyConsent(false);
    } catch {
      setFeedback("We couldn’t confirm your submission. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form id="interest-form" method="post" tabIndex={-1} aria-labelledby="interest-heading" onSubmit={submit}
      aria-busy={busy} className="ak-form">
      <h3 id="interest-heading">Introduce yourself</h3>
      <p className="ak-form-note">For future opportunities. To apply for a posted job, use <a href="#open-positions">Apply now</a> on the listing.</p>
      <fieldset className="ak-fields" disabled={busy}>
        <label>Full name <span>*</span>
          <input name="name" required minLength={2} maxLength={120} autoComplete="name" />
        </label>
        <label>Email <span>*</span>
          <input type="email" name="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" />
        </label>
        <label>City
          <input name="city" maxLength={100} autoComplete="address-level2" />
        </label>
        <label>State
          <input name="state" maxLength={100} autoComplete="address-level1" />
        </label>
        <label className="ak-wide">Area of interest <span>*</span>
          <select name="area" required defaultValue="" onChange={() => { setFeedback(""); setReferenceId(""); }}>
            <option value="" disabled>Choose an area</option>
            {areas.map((area) => <option key={area} value={area}>{area}</option>)}
          </select>
        </label>
        <label className="ak-wide">Relevant experience and interests <span>*</span>
          <textarea name="experience" required minLength={20} maxLength={2000} rows={4}
            aria-describedby="ak-experience-hint" placeholder="Tell us what you do and how you’d like to contribute." />
          <small id="ak-experience-hint">20 to 2,000 characters</small>
        </label>
        <label className="ak-wide">Portfolio or résumé link <em>(optional)</em>
          <input name="workLink" type="url" maxLength={500} autoComplete="url" placeholder="https://" />
        </label>
        <div className="ak-website" aria-hidden="true">
          <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <label className="ak-wide ak-consent">
          <input type="checkbox" checked={privacyConsent} onChange={(event) => setPrivacyConsent(event.target.checked)} required />
          <span>I agree to AkiGO using this information to review and respond to my career interest as described in the <Link href="/privacy">Privacy Policy</Link>.</span>
        </label>
      </fieldset>
      <button type="submit" disabled={busy} className="ak-cta">
        {busy ? "Sending…" : "Submit career interest"} <ArrowRight aria-hidden="true" size={18} />
      </button>
      <div role="status" aria-live="polite" aria-atomic="true">
        {feedback && <p className={received ? "ak-success" : "ak-error"}>
          {received && <CheckCircle2 aria-hidden="true" size={19} />}
          <span>{feedback}{referenceId && <strong>Reference {referenceId}</strong>}</span>
        </p>}
      </div>
      <p className="ak-safe"><LockKeyhole aria-hidden="true" size={16} />
        <span>Do not submit Social Security numbers, identity documents, passwords, or banking details. There is no fee to express interest.</span>
      </p>
    </form>
  );
}
