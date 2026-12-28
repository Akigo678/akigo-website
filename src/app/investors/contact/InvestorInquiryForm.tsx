
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import styles from "../investors.module.css";

export default function InvestorInquiryForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    setBusy(true);
    setMessage("");
    setSuccess(false);

    try {
      const response = await fetch("/api/investor-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data.entries()),
          privacyConsent: data.get("privacyConsent") === "on",
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Unable to submit inquiry.");
      }

      setSuccess(true);
      setMessage(
        "Your inquiry was received. Reference: " + result.referenceId
      );
      form.reset();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={styles.inquiryForm} onSubmit={submit}>
      <div className={styles.formGrid}>
        <label>
          Full name *
          <input name="name" required minLength={2}
            maxLength={120} autoComplete="name"
            placeholder="Enter your full name" />
        </label>

        <label>
          Email address *
          <input name="email" type="email" required
            maxLength={254} autoComplete="email"
            placeholder="you@example.com" />
        </label>

        <label>
          Phone number
          <input name="phone" type="tel" maxLength={32}
            autoComplete="tel" placeholder="Optional" />
        </label>

        <label>
          Company or investment firm
          <input name="organization" maxLength={180}
            autoComplete="organization" placeholder="Optional" />
        </label>

        <label>
          Investor type *
          <select name="investorType" required defaultValue="">
            <option value="" disabled>Select investor type</option>
            <option>Individual investor</option>
            <option>Angel investor</option>
            <option>Venture capital firm</option>
            <option>Family office</option>
            <option>Strategic partner</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          Area of interest *
          <select name="interest" required defaultValue="">
            <option value="" disabled>Select your interest</option>
            <option>Company information</option>
            <option>Pitch deck request</option>
            <option>Financial information</option>
            <option>Strategic partnership</option>
            <option>Leadership meeting</option>
            <option>Other</option>
          </select>
        </label>

        <label className={styles.fullField}>
          Tell us about your inquiry *
          <textarea name="message" required minLength={20}
            maxLength={3000} rows={6}
            placeholder="Tell us what you would like to learn about AkiGO." />
        </label>

        <div hidden aria-hidden="true">
          <input name="website" tabIndex={-1}
            autoComplete="off" />
        </div>

        <label className={styles.consent}>
          <input type="checkbox" name="privacyConsent" required />
          <span>
            I agree that AkiGO may use this information to review
            my inquiry and contact me in accordance with its{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </span>
        </label>
      </div>

      <button type="submit" disabled={busy}
        className={styles.primary}>
        {busy ? "Submitting..." : "Submit investor inquiry"}
        {busy ? <Loader2 size={18}/> : <ArrowRight size={18}/>}
      </button>

      {message && (
        <p role={success ? "status" : "alert"}
          className={success ? styles.formSuccess : styles.formError}>
          {message}
        </p>
      )}
    </form>
  );
}
