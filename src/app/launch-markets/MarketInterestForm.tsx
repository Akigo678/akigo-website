"use client";

import Link from "next/link";
import { useEffect, useRef, FormEvent, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Check,
  ChevronDown,
  Loader2,
  Send,
} from "lucide-react";

type MarketInterestFormState = {
  name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  zipCode: string;
  audience: string;
  organization: string;
  serviceInterest: string;
  expectedUse: string;
  needs: string;
  privacyConsent: boolean;
  marketingConsent: boolean;
  companyWebsiteField: string;
};

const initialForm: MarketInterestFormState = {
  name: "",
  email: "",
  phone: "",
  city: "",
  state: "",
  zipCode: "",
  audience: "Rider",
  organization: "",
  serviceInterest: "Passenger rides",
  expectedUse: "",
  needs: "",
  privacyConsent: false,
  marketingConsent: false,
  companyWebsiteField: "",
};

const audienceOptions = [
  "Rider",
  "Driver",
  "Courier",
  "Business",
  "Restaurant",
  "Retailer",
  "Healthcare organization",
  "Hospitality business",
  "Community organization",
  "Local government or agency",
  "Other",
];

const serviceOptions = [
  "Passenger rides",
  "Driver opportunities",
  "Local delivery",
  "Restaurant delivery",
  "Retail fulfillment",
  "Scheduled transportation",
  "Healthcare transportation",
  "Business transportation",
  "Community mobility",
  "Multiple services",
  "Other",
];

const expectedUseOptions = [
  "Occasional",
  "Weekly",
  "Several times per week",
  "Daily",
  "High volume",
  "Not sure",
];

export function MarketInterestForm() {
  const [form, setForm] =
    useState<MarketInterestFormState>(initialForm);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  // AkiGO market interest form, two steps.
  const [step, setStep] = useState<1 | 2>(1);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const focusOnChange = useRef(false);

  useEffect(() => {
    if (!focusOnChange.current && status !== "success") return;
    focusOnChange.current = false;
    const heading = stepHeading.current;
    if (heading) {
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: "start" });
    }
  }, [step, status]);

  function goToStep(next: 1 | 2) {
    if (status === "submitting") return;
    setMessage("");
    setStatus("idle");
    setReferenceId("");
    focusOnChange.current = true;
    setStep(next);
  }

  function updateField<K extends keyof MarketInterestFormState>(
    field: K,
    value: MarketInterestFormState[K],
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

    if (status === "submitting" || status === "success") return;

    // Native validation handles required controls, email format and length limits.
    // Reject values that only meet the length requirement because of spaces.
    const requiredText = event.currentTarget.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      'fieldset:not(:disabled) input[type="text"][required], fieldset:not(:disabled) textarea[required]',
    );
    for (const control of Array.from(requiredText)) {
      const min = Math.max(1, control.minLength);
      if (control.value.trim().length < min) {
        control.setCustomValidity(min === 1 ? "Please complete this field." : `Please enter at least ${min} characters.`);
        control.reportValidity();
        return;
      }
    }
    if (step === 1) {
      goToStep(2);
      return;
    }

    if (form.needs.trim().length < 15) {
      setStatus("error");
      setMessage("Please explain how AkiGO can help you in at least 15 characters.");
      return;
    }

    setStatus("submitting");
    setMessage("");
    setReferenceId("");

    try {
      const response = await fetch("/api/market-interest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          source: "launch_markets_page",
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(
          result.message ??
            "Your market-interest request could not be submitted.",
        );
      }

      setStatus("success");
      setMessage(
        result.message ??
          "Your market-interest request was submitted successfully.",
      );
      setReferenceId(result.referenceId ?? "");
      setForm(initialForm);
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
    "mt-2 block min-h-12 w-full min-w-0 scroll-mt-32 rounded-xl border border-white/20 bg-[#080a08] px-3.5 text-base font-normal text-white outline-none transition placeholder:text-white/55 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/20";
  const sending = status === "submitting";
  const actionClass =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#96ed08] text-[0.9375rem] font-extrabold text-black transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] disabled:cursor-wait disabled:opacity-70";

  return (
    <form
      onSubmit={handleSubmit}
      onInputCapture={(event) => {
        const input = event.target;
        if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
          input.setCustomValidity("");
        }
      }}
      aria-labelledby="market-interest-step"
      aria-busy={sending}
      className="relative mx-auto w-full min-w-0 max-w-2xl rounded-[1.65rem] border border-white/[0.14] bg-[#0d100d] p-5 text-white sm:p-8 lg:max-xl:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          ref={stepHeading}
          id="market-interest-step"
          tabIndex={-1}
          className="font-display scroll-mt-32 text-[1.375rem] leading-tight font-extrabold tracking-[-0.04em] outline-none sm:text-2xl"
        >
          {status === "success" ? "Request received" : step === 1 ? "Your details" : "Service needs"}
          {status !== "success" && <span className="sr-only">, step {step} of 2</span>}
        </h3>
        {status !== "success" && (
          <span aria-hidden="true" className="text-xs font-bold tracking-[0.1em] uppercase text-[#96ed08]">
            Step {step} of 2
          </span>
        )}
      </div>
      {status !== "success" && (
        <div aria-hidden="true" className="mt-4 mb-6 grid grid-cols-2 gap-2">
          <span className="h-1 rounded-full bg-[#96ed08]" />
          <span className={step === 2 ? "h-1 rounded-full bg-[#96ed08]" : "h-1 rounded-full bg-white/15"} />
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="market-company-website-field">
          Leave this field empty
        </label>
        <input
          id="market-company-website-field"
          name="companyWebsiteField"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsiteField ?? ""}
          onChange={(event) =>
            updateField(
              "companyWebsiteField",
              event.target.value,
            )
          }
        />
      </div>

      {status !== "success" && (
        <>
          <fieldset hidden={step !== 1} disabled={step !== 1 || sending} className="min-w-0">
            <legend className="sr-only">Contact and location</legend>
            <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Full name <span className="text-[#96ed08]">*</span>
                </span>
                <input
                  required
                  type="text"
                  autoComplete="name"
                  minLength={2}
                  maxLength={120}
                  value={form.name}
                  onChange={(event) =>
                    updateField("name", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Full name"
                />
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Email address <span className="text-[#96ed08]">*</span>
                </span>
                <input
                  required
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={form.email}
                  onChange={(event) =>
                    updateField("email", event.target.value)
                  }
                  className={inputClass}
                  placeholder="you@example.com"
                />
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Phone number
                </span>
                <input
                  type="tel"
                  autoComplete="tel"
                  maxLength={32}
                  value={form.phone}
                  onChange={(event) =>
                    updateField("phone", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  I am registering as{" "}
                  <span className="text-[#96ed08]">*</span>
                </span>

                <span className="relative block">
                  <select
                    required
                    value={form.audience}
                    onChange={(event) =>
                      updateField("audience", event.target.value)
                    }
                    className={`${inputClass} appearance-none truncate pr-9`}
                  >
                    {audienceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    aria-hidden="true" size={17}
                    className="pointer-events-none absolute right-4 top-[calc(50%+4px)] -translate-y-1/2 text-white/65"
                  />
                </span>
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  City <span className="text-[#96ed08]">*</span>
                </span>
                <input
                  required
                  type="text"
                  autoComplete="address-level2"
                  minLength={2}
                  maxLength={100}
                  value={form.city}
                  onChange={(event) =>
                    updateField("city", event.target.value)
                  }
                  className={inputClass}
                  placeholder="City"
                />
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  State <span className="text-[#96ed08]">*</span>
                </span>
                <input
                  required
                  type="text"
                  autoComplete="address-level1"
                  minLength={2}
                  maxLength={100}
                  value={form.state}
                  onChange={(event) =>
                    updateField("state", event.target.value)
                  }
                  className={inputClass}
                  placeholder="State"
                />
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  ZIP code
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={10}
                  value={form.zipCode}
                  onChange={(event) =>
                    updateField("zipCode", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Organization
                </span>
                <input
                  type="text"
                  autoComplete="organization"
                  maxLength={180}
                  value={form.organization}
                  onChange={(event) =>
                    updateField("organization", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </label>
            </div>
          </fieldset>

          <fieldset hidden={step !== 2} disabled={step !== 2 || sending} className="min-w-0">
            <legend className="sr-only">Local services and consent</legend>
            <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Service interest{" "}
                  <span className="text-[#96ed08]">*</span>
                </span>

                <span className="relative block">
                  <select
                    required
                    value={form.serviceInterest}
                    onChange={(event) =>
                      updateField("serviceInterest", event.target.value)
                    }
                    className={`${inputClass} appearance-none truncate pr-9`}
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    aria-hidden="true" size={17}
                    className="pointer-events-none absolute right-4 top-[calc(50%+4px)] -translate-y-1/2 text-white/65"
                  />
                </span>
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Expected use
                </span>

                <span className="relative block">
                  <select
                    value={form.expectedUse}
                    onChange={(event) =>
                      updateField("expectedUse", event.target.value)
                    }
                    className={`${inputClass} appearance-none truncate pr-9`}
                  >
                    <option value="">Select frequency</option>
                    {expectedUseOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    aria-hidden="true" size={17}
                    className="pointer-events-none absolute right-4 top-[calc(50%+4px)] -translate-y-1/2 text-white/65"
                  />
                </span>
              </label>

              <label className="block sm:col-span-2">
                <span className="text-sm font-bold text-white/90">
                  Tell us exactly how AkiGO can help you <span className="text-[#96ed08]">*</span>
                </span>
                <textarea
                  required
                  minLength={15}
                  rows={4}
                  maxLength={4000}
                  value={form.needs}
                  onChange={(event) =>
                    updateField("needs", event.target.value)
                  }
                  className={`${inputClass} resize-y py-3 leading-6`}
                  placeholder="I need a ride to work in downtown Orlando three mornings a week."
                />
              </label>

              <label className="flex cursor-pointer items-start gap-3 sm:col-span-2">
                <input
                  required
                  type="checkbox"
                  checked={form.privacyConsent}
                  onChange={(event) =>
                    updateField("privacyConsent", event.target.checked)
                  }
                  className="mt-0.5 size-[18px] shrink-0 scroll-mt-32 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96ed08] accent-[#96ed08]"
                />

                <span className="text-sm leading-[1.55] text-white/80">
                  I agree that AkiGO may use this information to evaluate
                  market interest and contact me in accordance with the{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#96ed08] underline-offset-4 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  . <span className="text-[#96ed08]">*</span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={form.marketingConsent}
                  onChange={(event) =>
                    updateField("marketingConsent", event.target.checked)
                  }
                  className="mt-0.5 size-[18px] shrink-0 scroll-mt-32 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96ed08] accent-[#96ed08]"
                />

                <span className="text-sm leading-[1.55] text-white/75">
                  I would also like to receive relevant AkiGO launch-market
                  and availability updates. This is optional.
                </span>
              </label>
            </div>
          </fieldset>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.12] pt-5">
            {step === 1 ? (
              <>
                <span className="text-sm text-white/75">
                  <span className="font-bold text-[#96ed08]">*</span> Required fields
                </span>
                <button type="submit" className={`${actionClass} w-full px-5 min-[370px]:w-auto sm:px-6`}>
                  Continue <ArrowRight aria-hidden="true" size={18} />
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  disabled={sending}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full pr-3 text-sm font-bold text-white/85 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] disabled:opacity-60"
                >
                  <ArrowLeft aria-hidden="true" size={17} /> Back
                </button>
                <button type="submit" disabled={sending} className={`${actionClass} w-full px-2 sm:w-auto sm:px-6`}>
                  {sending ? (
                    <><Loader2 aria-hidden="true" size={18} className="motion-safe:animate-spin" /> Submitting…</>
                  ) : (
                    <>Register Market Interest <Send aria-hidden="true" size={17} /></>
                  )}
                </button>
              </>
            )}
          </div>
        </>
      )}

      <div aria-live="polite" aria-atomic="true">
        {status === "success" && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#96ed08]/20 bg-[#96ed08]/[0.05] p-4" role="status">
            <Check aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-[#96ed08]" />
            <div className="min-w-0 text-base leading-6 wrap-anywhere text-white/85">
              <p>{message}</p>
              {referenceId && <p className="mt-2">Reference <strong className="text-white">{referenceId}</strong></p>}
            </div>
          </div>
        )}
        {status === "error" && (
          <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-red-400/25 bg-red-400/[0.05] p-4 text-sm leading-6 wrap-anywhere text-red-100">
            <AlertTriangle aria-hidden="true" size={17} className="mt-0.5 shrink-0" />
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
