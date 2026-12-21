"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  MessageSquareText,
  Send,
  UserRound,
} from "lucide-react";
import { httpsCallable } from "firebase/functions";
import { FormEvent, useState } from "react";

import { functions } from "@/lib/firebase";

type SupportFormState = {
  name: string;
  email: string;
  phone: string;
  audience: string;
  category: string;
  subject: string;
  message: string;
  city: string;
  state: string;
  privacyConsent: boolean;
};

const INITIAL_STATE: SupportFormState = {
  name: "",
  email: "",
  phone: "",
  audience: "",
  category: "",
  subject: "",
  message: "",
  city: "",
  state: "",
  privacyConsent: false,
};

type SupportResponse = {
  success: boolean;
  referenceId: string;
  documentId: string;
};

export default function SupportRequestForm() {
  const [form, setForm] =
    useState<SupportFormState>(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [referenceId, setReferenceId] = useState("");

  function updateField<K extends keyof SupportFormState>(
    field: K,
    value: SupportFormState[K],
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setReferenceId("");

    if (!form.privacyConsent) {
      setError(
        "You must agree to the Privacy Policy before submitting.",
      );
      return;
    }

    setSubmitting(true);

    try {
      const submitSupport = httpsCallable<
        SupportFormState & { source: string },
        SupportResponse
      >(functions, "submitWebsiteSupportRequest");

      const result = await submitSupport({
        ...form,
        source: "website_help_page",
      });

      setReferenceId(result.data.referenceId);
      setForm(INITIAL_STATE);
    } catch (submitError) {
      console.error(
        "Website support request failed:",
        submitError,
      );

      setError(
        submitError instanceof Error
          ? submitError.message.replace(
              /^Firebase:\s*/i,
              "",
            )
          : "Your support request could not be submitted. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "block min-h-12 w-full min-w-0 rounded-xl border border-white/20 bg-[#060806] px-3.5 py-2 text-base text-white outline-none placeholder:text-white/55 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/20";
  const labelClass =
    "mb-2 block text-sm font-bold leading-5 text-white/90";
  const requiredMark = <span aria-hidden="true" className="text-[#96ed08]"> *</span>;

  return (
    <section
      id="support-request"
      aria-labelledby="support-request-title"
      className="scroll-mt-28 border-y border-white/[0.08] bg-[#070807] py-12 sm:py-16 lg:py-20"
    >
      <div className="site-container grid items-start gap-7 md:gap-9 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:gap-10 xl:gap-14">
        <div className="grid min-w-0 gap-5 sm:gap-6 md:grid-cols-2 md:items-center lg:grid-cols-1 lg:gap-7">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
              Support request
            </p>
            <h2
              id="support-request-title"
              className="font-display mt-3 text-balance text-[2rem] font-extrabold leading-[1.06] tracking-[-0.045em] text-white sm:text-[2.5rem] lg:text-[2.875rem]"
            >
              Send your request directly to AkiGO Support.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/75">
              Your request will be stored securely and added to the
              Website Operations support queue for review.
            </p>
          </div>

          <Image
            src="/images/help-request/rider-support.webp"
            alt=""
            width={1050}
            height={700}
            unoptimized
            loading="lazy"
            className="block h-auto w-full rounded-[1.35rem] ring-1 ring-inset ring-white/10"
          />

          <div className="rounded-2xl border border-amber-300/25 bg-amber-300/[0.045] p-5 md:col-span-2 lg:col-span-1">
            <h3 className="flex items-center gap-2.5 text-base font-bold text-amber-200">
              <AlertTriangle size={19} className="shrink-0" aria-hidden="true" />
              For immediate danger
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/80">
              <strong className="text-white">Contact local emergency services first.</strong>{" "}
              This form is for platform, account, payment, delivery, and
              non-emergency safety support.
            </p>
          </div>
        </div>

        <form
          onSubmit={submit}
          aria-labelledby="support-request-title"
          aria-busy={submitting}
          className="min-w-0 rounded-[1.6rem] border border-white/[0.14] bg-[#0d100e] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.28)] sm:p-7 xl:p-8"
        >
          <fieldset className="min-w-0">
            <legend className="mb-5 w-full">
              <span className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2.5 text-xl font-bold tracking-[-0.025em] text-white">
                  <UserRound size={21} className="text-[#96ed08]" aria-hidden="true" />
                  Your details
                </span>
                <span className="text-xs font-medium text-white/70">
                  <span className="text-[#96ed08]">*</span> Required
                </span>
              </span>
            </legend>
            <div className="grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2">
              <label className="block min-w-0">
                <span className={labelClass}>Full name{requiredMark}</span>
                <input
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) =>
                    updateField("name", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Your full name"
                />
              </label>

              <label className="block min-w-0">
                <span className={labelClass}>Email{requiredMark}</span>
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) =>
                    updateField("email", event.target.value)
                  }
                  className={inputClass}
                  placeholder="you@example.com"
                />
              </label>

              <label className="block min-w-0">
                <span className={labelClass}>Phone</span>
                <input
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) =>
                    updateField("phone", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </label>

              <label className="block min-w-0">
                <span className={labelClass}>Who needs help?{requiredMark}</span>
                <span className="relative block">
                  <select
                    required
                    value={form.audience}
                    onChange={(event) =>
                      updateField("audience", event.target.value)
                    }
                    className={`${inputClass} appearance-none pr-9`}
                  >
                    <option value="">Select an option</option>
                    <option value="Rider">Rider</option>
                    <option value="Driver">Driver</option>
                    <option value="Delivery customer">
                      Delivery customer
                    </option>
                    <option value="Business">Business</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown size={17} aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/70" />
                </span>
              </label>

              <label className="block min-w-0">
                <span className={labelClass}>City</span>
                <input
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(event) =>
                    updateField("city", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </label>

              <label className="block min-w-0">
                <span className={labelClass}>State</span>
                <input
                  autoComplete="address-level1"
                  value={form.state}
                  onChange={(event) =>
                    updateField("state", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </label>
            </div>
          </fieldset>

          <div className="my-6 h-px bg-white/10" />
          <fieldset className="min-w-0">
            <legend className="mb-5 flex items-center gap-2.5 text-xl font-bold tracking-[-0.025em] text-white">
              <MessageSquareText size={21} className="text-[#96ed08]" aria-hidden="true" />
              Your request
            </legend>
            <div className="grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2">
              <label className="block min-w-0">
                <span className={labelClass}>Category{requiredMark}</span>
                <span className="relative block">
                  <select
                    required
                    value={form.category}
                    onChange={(event) =>
                      updateField("category", event.target.value)
                    }
                    className={`${inputClass} appearance-none pr-9`}
                  >
                    <option value="">Select a category</option>
                    <option value="Account access">
                      Account access
                    </option>
                    <option value="Ride or trip">
                      Ride or trip
                    </option>
                    <option value="Delivery">Delivery</option>
                    <option value="Payment or refund">
                      Payment or refund
                    </option>
                    <option value="Driver earnings or payout">
                      Driver earnings or payout
                    </option>
                    <option value="Safety concern">
                      Safety concern
                    </option>
                    <option value="Business support">
                      Business support
                    </option>
                    <option value="Technical issue">
                      Technical issue
                    </option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown size={17} aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/70" />
                </span>
              </label>

              <label className="block min-w-0">
                <span className={labelClass}>Subject{requiredMark}</span>
                <input
                  required
                  value={form.subject}
                  onChange={(event) =>
                    updateField("subject", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Brief summary"
                />
              </label>
              <label className="block min-w-0 sm:col-span-2">
                <span className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span className="text-sm font-bold text-white/90">Details{requiredMark}</span>
                  <span className="text-xs text-white/65">At least 10 characters</span>
                </span>
                <textarea
                  required
                  minLength={10}
                  rows={4}
                  value={form.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  className={`${inputClass} resize-y leading-6`}
                  placeholder="Describe what happened and what help you need."
                />
              </label>
            </div>
          </fieldset>

          <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-6 text-white/80">
            <input
              required
              type="checkbox"
              checked={form.privacyConsent}
              onChange={(event) =>
                updateField("privacyConsent", event.target.checked)
              }
              className="mt-0.5 size-5 shrink-0 accent-[#96ed08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96ed08]"
            />
            <span>
              I agree that AkiGO may use this information to evaluate and
              respond to my support request in accordance with the{" "}
              <Link
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#96ed08] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Privacy Policy
              </Link>.{requiredMark}
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#96ed08] px-3 py-3 text-base font-extrabold text-black hover:bg-[#a7ff22] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 size={18} className="shrink-0 motion-safe:animate-spin" aria-hidden="true" />
            ) : (
              <Send size={18} className="shrink-0" aria-hidden="true" />
            )}
            {submitting
              ? "Submitting request"
              : "Submit Support Request"}
          </button>

          {error ? (
            <div
              role="alert"
              className="mt-5 flex [overflow-wrap:anywhere] items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm leading-6 text-red-200"
            >
              <AlertTriangle
                size={18}
                className="mt-0.5 shrink-0"
              />
              {error}
            </div>
          ) : null}

          {referenceId ? (
            <div
              role="status"
              className="mt-5 flex [overflow-wrap:anywhere] items-start gap-3 rounded-2xl border border-[#96ed08]/30 bg-[#96ed08]/10 p-4 text-sm leading-6 text-white"
            >
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-[#96ed08]"
              />
              <span>
                Your support request was submitted. Reference:{" "}
                <strong>{referenceId}</strong>
              </span>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
