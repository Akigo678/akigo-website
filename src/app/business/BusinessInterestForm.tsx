"use client";

import Link from "next/link";
import { type FormEvent, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Loader2,
  Send,
} from "lucide-react";

type BusinessFormState = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  industry: string;
  city: string;
  state: string;
  locations: string;
  primaryNeed: string;
  requestFrequency: string;
  teamSize: string;
  details: string;
  privacyConsent: boolean;
  marketingConsent: boolean;
  website: string;
};

const initialForm: BusinessFormState = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  industry: "Restaurant",
  city: "",
  state: "",
  locations: "",
  primaryNeed: "On-demand delivery",
  requestFrequency: "",
  teamSize: "",
  details: "",
  privacyConsent: false,
  marketingConsent: false,
  website: "",
};

const industries = [
  "Restaurant",
  "Retail",
  "Healthcare",
  "Hospitality",
  "Professional services",
  "Local organization",
  "Government or public agency",
  "Other",
];

const primaryNeeds = [
  "On-demand delivery",
  "Scheduled delivery",
  "Scheduled transportation",
  "Recurring transportation",
  "Retail fulfillment",
  "Meal delivery",
  "Document delivery",
  "Guest transportation",
  "Employee transportation",
  "Healthcare transportation",
  "Team account access",
  "Other",
];

const requestFrequencies = [
  "Occasional",
  "Weekly",
  "Several times per week",
  "Daily",
  "High volume",
  "Not sure",
];

const teamSizes = [
  "1–5",
  "6–20",
  "21–50",
  "51–200",
  "201+",
  "Not sure",
];

export function BusinessInterestForm() {
  const [form, setForm] = useState<BusinessFormState>(initialForm);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const [step, setStep] = useState<1 | 2>(1);
  const heading = useRef<HTMLHeadingElement>(null);
  const submitting = status === "submitting";

  function focusHeading() {
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "nearest" });
    });
  }

  function moveTo(next: 1 | 2) {
    setStep(next);
    setStatus("idle");
    setMessage("");
    setReferenceId("");
    focusHeading();
  }

  function validateStep(element: HTMLFormElement) {
    const checks: [string, boolean, string][] = step === 1
      ? [
          ["name", form.name.trim().length >= 2, "Enter your full name."],
          ["email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()), "Enter a valid business email address."],
          ["organization", form.organization.trim().length >= 2, "Enter your organization name."],
          ["city", form.city.trim().length >= 2, "Enter your primary city."],
          ["state", form.state.trim().length >= 2, "Enter your state or region."],
        ]
      : [
          ["details", form.details.trim().length >= 30, "Describe your business needs in at least 30 characters."],
        ];

    for (const [name, valid, reason] of checks) {
      const field = element.elements.namedItem(name);
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.setCustomValidity(valid ? "" : reason);
      }
    }
    return element.reportValidity();
  }

  function updateField<K extends keyof BusinessFormState>(
    field: K,
    value: BusinessFormState[K],
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (status !== "idle") {
      setStatus("idle");
      setMessage("");
      setReferenceId("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting || !validateStep(event.currentTarget)) {
      return;
    }

    if (step === 1) {
      moveTo(2);
      return;
    }

    setStatus("submitting");
    setMessage("");
    setReferenceId("");

    try {
      const response = await fetch("/api/business-interest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          source: "business_page",
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(
          result.message ?? "Your business inquiry could not be submitted.",
        );
      }

      setStatus("success");
      setMessage(
        result.message ??
          "Your business-interest request was submitted successfully.",
      );
      setReferenceId(result.referenceId ?? "");
      setForm(initialForm);
      focusHeading();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Your request could not be submitted. Please try again.",
      );
    }
  }

  const inputClass =
    "mt-1.5 block min-h-12 w-full min-w-0 scroll-mt-32 rounded-xl border border-white/[0.17] bg-[#060706] px-3.5 text-base text-white outline-none transition placeholder:text-white/55 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/15";
  const panelClass =
    "relative min-w-0 rounded-[1.5rem] border border-white/[0.14] bg-[#0d0f0d] px-4 py-6 sm:rounded-[1.75rem] sm:p-8";
  const buttonClass =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#96ed08] px-6 py-3 text-base font-extrabold text-black transition-colors hover:bg-[#afff2c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-60";

  if (status === "success") {
    return (
      <div className={panelClass} role="status">
        <Check className="size-10 rounded-full bg-[#96ed08] p-2 text-black" aria-hidden="true" />
        <h3 ref={heading} tabIndex={-1} className="mt-5 scroll-mt-32 text-2xl font-bold tracking-tight outline-none">
          Request received
        </h3>
        <p className="mt-3 leading-relaxed text-white/80">{message}</p>
        {referenceId && (
          <p className="mt-4 break-words text-sm leading-6 text-white/75">
            Keep this reference for your records.
            <strong className="block text-white">{referenceId}</strong>
          </p>
        )}
        <button type="button" onClick={() => moveTo(1)} className="mt-6 min-h-11 font-bold text-[#96ed08] hover:underline">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      onInput={(event) => {
        const field = event.target;
        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
          field.setCustomValidity("");
        }
      }}
      className={panelClass}
      aria-labelledby="business-step"
      aria-busy={submitting}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          ref={heading}
          tabIndex={-1}
          id="business-step"
          className="scroll-mt-32 text-xl font-bold tracking-tight outline-none sm:text-2xl"
        >
          {step === 1 ? "Business details" : "Service needs"}
        </h3>
        <span className="text-xs font-bold tracking-[0.08em] text-[#96ed08] uppercase">
          Step {step} of 2
        </span>
      </div>
      <div aria-hidden="true" className="mt-4 flex gap-2">
        <span className="h-1 flex-1 rounded-full bg-[#96ed08]" />
        <span className={`h-1 flex-1 rounded-full ${step === 2 ? "bg-[#96ed08]" : "bg-white/15"}`} />
      </div>
      <div aria-hidden="true" className="absolute left-0 top-0 h-px w-px overflow-hidden opacity-0 pointer-events-none">
        <label htmlFor="business-website">Website</label>
        <input
          id="business-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => updateField("website", event.target.value)}
        />
      </div>
      <fieldset key={step} disabled={submitting} className="mt-6 min-w-0">
        <legend className="sr-only">{step === 1 ? "Business details" : "Service needs"}</legend>
        {step === 1 ? (
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-5">
            <label className="block min-w-0">
              <span className="text-sm font-bold text-white/90">
                Full name <span className="text-[#96ed08]">*</span>
              </span>
              <input
                name="name"
                required
                type="text"
                autoComplete="name"
                minLength={2}
                maxLength={120}
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                className={inputClass}
                placeholder="Full name"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-sm font-bold text-white/90">
                Business email <span className="text-[#96ed08]">*</span>
              </span>
              <input
                name="email"
                required
                type="email"
                autoComplete="email"
                maxLength={254}
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                className={inputClass}
                placeholder="you@company.com"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-sm font-bold text-white/90">
                Organization <span className="text-[#96ed08]">*</span>
              </span>
              <input
                name="organization"
                required
                type="text"
                autoComplete="organization"
                minLength={2}
                maxLength={180}
                value={form.organization}
                onChange={(event) =>
                  updateField("organization", event.target.value)
                }
                className={inputClass}
                placeholder="Organization name"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-sm font-bold text-white/90">
                Phone number
              </span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={32}
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                className={inputClass}
                placeholder="Optional"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-sm font-bold text-white/90">
                Industry <span className="text-[#96ed08]">*</span>
              </span>
              <span className="relative block mt-1.5">
                <select
                  name="industry"
                  required
                  value={form.industry}
                  onChange={(event) =>
                    updateField("industry", event.target.value)
                  }
                  className={`${inputClass} appearance-none truncate pr-10`}
                >
                  {industries.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  size={18}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/70"
                />
              </span>
            </label>
            <label className="block min-w-0">
              <span className="text-sm font-bold text-white/90">
                Number of locations
              </span>
              <input
                name="locations"
                type="number"
                min="1"
                max="100000"
                inputMode="numeric"
                value={form.locations}
                onChange={(event) =>
                  updateField("locations", event.target.value)
                }
                className={inputClass}
                placeholder="Optional"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-sm font-bold text-white/90">
                Primary city <span className="text-[#96ed08]">*</span>
              </span>
              <input
                name="city"
                required
                type="text"
                autoComplete="address-level2"
                minLength={2}
                maxLength={100}
                value={form.city}
                onChange={(event) => updateField("city", event.target.value)}
                className={inputClass}
                placeholder="City"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-sm font-bold text-white/90">
                State or region <span className="text-[#96ed08]">*</span>
              </span>
              <input
                name="state"
                required
                type="text"
                autoComplete="address-level1"
                minLength={2}
                maxLength={100}
                value={form.state}
                onChange={(event) => updateField("state", event.target.value)}
                className={inputClass}
                placeholder="State or region"
              />
            </label>
          </div>
        ) : (
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-x-5">
            <label className="block min-w-0 sm:col-span-2">
              <span className="text-sm font-bold text-white/90">
                Primary need <span className="text-[#96ed08]">*</span>
              </span>
              <span className="relative block mt-1.5">
                <select
                  name="primaryNeed"
                  required
                  value={form.primaryNeed}
                  onChange={(event) =>
                    updateField("primaryNeed", event.target.value)
                  }
                  className={`${inputClass} appearance-none truncate pr-10`}
                >
                  {primaryNeeds.map((need) => (
                    <option key={need} value={need}>
                      {need}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  size={18}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/70"
                />
              </span>
            </label>
            <label className="block min-w-0">
              <span className="text-sm font-bold text-white/90">
                Request frequency
              </span>
              <span className="relative block mt-1.5">
                <select
                  name="requestFrequency"
                  value={form.requestFrequency}
                  onChange={(event) =>
                    updateField("requestFrequency", event.target.value)
                  }
                  className={`${inputClass} appearance-none truncate pr-10`}
                >
                  <option value="">Select an option</option>
                  {requestFrequencies.map((frequency) => (
                    <option key={frequency} value={frequency}>
                      {frequency}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  size={18}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/70"
                />
              </span>
            </label>
            <label className="block min-w-0">
              <span className="text-sm font-bold text-white/90">
                Team size
              </span>
              <span className="relative block mt-1.5">
                <select
                  name="teamSize"
                  value={form.teamSize}
                  onChange={(event) =>
                    updateField("teamSize", event.target.value)
                  }
                  className={`${inputClass} appearance-none truncate pr-10`}
                >
                  <option value="">Select an option</option>
                  {teamSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  size={18}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/70"
                />
              </span>
            </label>
            <label className="block min-w-0 sm:col-span-2">
              <span className="text-sm font-bold text-white/90">
                How can we help?{" "}
                <span className="text-[#96ed08]">*</span>
              </span>
              <textarea
                name="details"
                required
                rows={4}
                aria-describedby="business-details-hint"
                minLength={30}
                maxLength={5000}
                value={form.details}
                onChange={(event) =>
                  updateField("details", event.target.value)
                }
                className={`${inputClass} resize-y py-3 leading-6`}
                placeholder="For example, we need a courier to pick up bakery orders in Orlando every weekday at 8 a.m."
              />
              <span id="business-details-hint" className="mt-1.5 block text-sm text-white/70">
                At least 30 characters
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer sm:col-span-2">
              <input
                name="privacyConsent"
                required
                type="checkbox"
                checked={form.privacyConsent}
                onChange={(event) =>
                  updateField("privacyConsent", event.target.checked)
                }
                className="mt-0.5 size-5 scroll-mt-32 shrink-0 accent-[#96ed08]"
              />
              <span className="text-sm leading-6 text-white/80">
                I agree that AkiGO may use the information submitted to evaluate
                this business request and contact me in accordance with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#96ed08] underline-offset-4 hover:underline"
                >
                  Privacy Policy
                </Link>
                . <span className="text-[#96ed08]">*</span>
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer sm:col-span-2">
              <input
                name="marketingConsent"
                type="checkbox"
                checked={form.marketingConsent}
                onChange={(event) =>
                  updateField("marketingConsent", event.target.checked)
                }
                className="mt-0.5 size-5 scroll-mt-32 shrink-0 accent-[#96ed08]"
              />
              <span className="text-sm leading-6 text-white/75">
                I would also like to receive relevant AkiGO business and
                launch-market updates. This is optional.
              </span>
            </label>
          </div>
        )}
      </fieldset>
      {status === "error" && (
        <p role="alert" className="mt-5 flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm leading-6 text-red-100">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          {message}
        </p>
      )}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.12] pt-5">
        {step === 1 ? (
          <p className="text-sm text-white/75">
            <span className="font-bold text-[#96ed08]">*</span> Required fields
          </p>
        ) : (
          <button
            type="button"
            onClick={() => moveTo(1)}
            disabled={submitting}
            className="inline-flex min-h-12 items-center gap-2 rounded-lg px-1 font-bold text-white/90 hover:text-[#96ed08] focus-visible:outline-2 focus-visible:outline-[#96ed08]"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back
          </button>
        )}
        <button type="submit" disabled={submitting} className={`${buttonClass} flex-auto sm:flex-none`}>
          {submitting ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : step === 1 ? (
            <>
              Continue
              <ArrowRight size={18} aria-hidden="true" />
            </>
          ) : (
            <>
              Send request
              <Send size={17} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
