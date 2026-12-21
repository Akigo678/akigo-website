"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Loader2,
  Send,
} from "lucide-react";

type DriverInterestFormState = {
  name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  ageConfirmation: boolean;
  licensedYears: string;
  vehicleAccess: string;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  serviceInterest: string;
  availability: string;
  notes: string;
  privacyConsent: boolean;
  marketingConsent: boolean;
  website: string;
};

const initialForm: DriverInterestFormState = {
  name: "",
  email: "",
  phone: "",
  city: "",
  state: "",
  ageConfirmation: false,
  licensedYears: "",
  vehicleAccess: "I have access to a vehicle",
  vehicleYear: "",
  vehicleMake: "",
  vehicleModel: "",
  serviceInterest: "Passenger rides",
  availability: "",
  notes: "",
  privacyConsent: false,
  marketingConsent: false,
  website: "",
};

const vehicleAccessOptions = [
  "I have access to a vehicle",
  "I plan to obtain a vehicle",
  "I am interested in delivery only",
  "Not sure yet",
];

const serviceOptions = [
  "Passenger rides",
  "Delivery",
  "Passenger rides and delivery",
  "Premium ride categories",
  "Accessible transportation",
  "Scheduled transportation",
  "Not sure yet",
];

const availabilityOptions = [
  "Full-time",
  "Part-time",
  "Weekdays",
  "Weekends",
  "Evenings",
  "Flexible",
  "Not sure yet",
];

export function DriverInterestForm() {
  const [form, setForm] =
    useState<DriverInterestFormState>(initialForm);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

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

  function updateField<K extends keyof DriverInterestFormState>(
    field: K,
    value: DriverInterestFormState[K],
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

    // Match trimmed text, email and integer checks before moving to the next step.
    const active = event.currentTarget.querySelectorAll<HTMLInputElement>(
      'fieldset:not(:disabled) input',
    );
    for (const input of Array.from(active)) {
      const value = input.value.trim();
      if (input.type === "text" && input.required && value.length < input.minLength) {
        input.setCustomValidity(`Enter at least ${input.minLength} characters.`);
      } else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        input.setCustomValidity("Enter a valid email address.");
      } else if (input.type === "number" && value && (!/^\d+$/.test(value) || value.length > (input.max === "80" ? 3 : 4))) {
        input.setCustomValidity("Enter a whole number without extra leading zeros.");
      }
      if (!input.reportValidity()) return;
    }

    if (step === 1) {
      goToStep(2);
      return;
    }

    setStatus("submitting");
    setMessage("");
    setReferenceId("");

    try {
      const response = await fetch("/api/driver-interest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          source: "driver_requirements_page",
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(
          result.message ?? "Your driver-interest request could not be submitted.",
        );
      }

      setStatus("success");
      setMessage(
        result.message ??
          "Your driver-interest request was submitted successfully.",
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
    "mt-2 block min-h-12 w-full min-w-0 scroll-mt-32 rounded-xl border border-white/20 bg-[#080a08] px-3 sm:px-3.5 text-base font-normal text-white outline-none transition placeholder:text-white/55 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/20";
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
      aria-labelledby="driver-interest-step"
      aria-busy={sending}
      className="relative mx-auto w-full min-w-0 max-w-2xl rounded-[1.65rem] border border-white/[0.14] bg-[#0d100d] p-4 text-white min-[370px]:p-5 sm:p-8 lg:max-xl:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          ref={stepHeading}
          id="driver-interest-step"
          tabIndex={-1}
          className="font-display scroll-mt-32 text-xl min-[370px]:text-[1.375rem] leading-tight font-extrabold tracking-[-0.04em] outline-none sm:text-2xl"
        >
          {status === "success" ? "Request received" : step === 1 ? "Driver details" : "Vehicle & availability"}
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

      <div aria-hidden="true" className="absolute left-0 top-0 h-px w-px overflow-hidden opacity-0 pointer-events-none">
        <label htmlFor="driver-website">Website</label>
        <input
          id="driver-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => updateField("website", event.target.value)}
        />
      </div>

      {status !== "success" && (
        <>
          <fieldset hidden={step !== 1} disabled={step !== 1 || sending} className="min-w-0">
            <legend className="sr-only">Contact, location and service preference</legend>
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
                  onChange={(event) => updateField("name", event.target.value)}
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
                  onChange={(event) => updateField("email", event.target.value)}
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
                  onChange={(event) => updateField("phone", event.target.value)}
                  className={inputClass}
                  placeholder="Optional"
                />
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
                  onChange={(event) => updateField("city", event.target.value)}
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
                  onChange={(event) => updateField("state", event.target.value)}
                  className={inputClass}
                  placeholder="State"
                />
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Years licensed
                </span>
                <input
                  type="number"
                  min="0"
                  max="80"
                  inputMode="numeric"
                  value={form.licensedYears}
                  onChange={(event) =>
                    updateField("licensedYears", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </label>

              <label className="block min-w-0 sm:col-span-2">
                <span className="text-sm font-bold text-white/90">
                  Vehicle access <span className="text-[#96ed08]">*</span>
                </span>
                <span className="relative block">
                  <select
                    required
                    value={form.vehicleAccess}
                    onChange={(event) =>
                      updateField("vehicleAccess", event.target.value)
                    }
                    className={`${inputClass} appearance-none pr-8 text-ellipsis sm:pr-10`}
                  >
                    {vehicleAccessOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true" size={17}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/65"
                  />
                </span>
              </label>

              <label className="block min-w-0 sm:col-span-2">
                <span className="text-sm font-bold text-white/90">
                  Service interest <span className="text-[#96ed08]">*</span>
                </span>
                <span className="relative block">
                  <select
                    required
                    value={form.serviceInterest}
                    onChange={(event) =>
                      updateField("serviceInterest", event.target.value)
                    }
                    className={`${inputClass} appearance-none pr-8 text-ellipsis sm:pr-10`}
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true" size={17}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/65"
                  />
                </span>
              </label>
            </div>
          </fieldset>

          <fieldset hidden={step !== 2} disabled={step !== 2 || sending} className="min-w-0">
            <legend className="sr-only">Vehicle, availability and consent</legend>
            <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Vehicle year
                </span>
                <input
                  type="number"
                  min="1980"
                  max="2100"
                  inputMode="numeric"
                  value={form.vehicleYear}
                  onChange={(event) =>
                    updateField("vehicleYear", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Vehicle make
                </span>
                <input
                  type="text"
                  maxLength={80}
                  value={form.vehicleMake}
                  onChange={(event) =>
                    updateField("vehicleMake", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Vehicle model
                </span>
                <input
                  type="text"
                  maxLength={80}
                  value={form.vehicleModel}
                  onChange={(event) =>
                    updateField("vehicleModel", event.target.value)
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </label>

              <label className="block min-w-0">
                <span className="text-sm font-bold text-white/90">
                  Expected availability
                </span>
                <span className="relative block">
                  <select
                    value={form.availability}
                    onChange={(event) =>
                      updateField("availability", event.target.value)
                    }
                    className={`${inputClass} appearance-none pr-8 text-ellipsis sm:pr-10`}
                  >
                    <option value="">Select an option</option>
                    {availabilityOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true" size={17}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/65"
                  />
                </span>
              </label>

              <label className="block sm:col-span-2">
                <span className="text-sm font-bold text-white/90">
                  Additional information
                </span>
                <textarea
                  rows={3}
                  maxLength={3000}
                  value={form.notes}
                  onChange={(event) =>
                    updateField("notes", event.target.value)
                  }
                  className={`${inputClass} resize-y py-3 leading-6`}
                  placeholder="Optional information about your vehicle, service interests, or market."
                />
              </label>

              <label className="flex cursor-pointer items-start gap-3 sm:col-span-2">
                <input
                  required
                  type="checkbox"
                  checked={form.ageConfirmation}
                  onChange={(event) =>
                    updateField("ageConfirmation", event.target.checked)
                  }
                  className="mt-0.5 size-[18px] shrink-0 scroll-mt-32 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96ed08] accent-[#96ed08]"
                />
                <span className="text-sm leading-[1.5] text-white/80">
                  I confirm that I meet the minimum legal age to submit driver
                  interest in my jurisdiction.{" "}
                  <span className="text-[#96ed08]">*</span>
                </span>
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
                <span className="text-sm leading-[1.5] text-white/80">
                  I agree that AkiGO may use this information to evaluate driver
                  interest and contact me in accordance with the{" "}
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
                <span className="text-sm leading-[1.5] text-white/75">
                  I would also like to receive driver and launch-market updates.
                  This is optional.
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
                <button type="submit" className={`${actionClass} w-full px-5 min-[385px]:w-auto sm:px-6`}>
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
                <button type="submit" disabled={sending} className={`${actionClass} w-full px-2 min-[460px]:w-auto min-[460px]:px-6`}>
                  {sending ? (
                    <><Loader2 aria-hidden="true" size={18} className="motion-safe:animate-spin" /> Submitting…</>
                  ) : (
                    <>Register Driver Interest <Send aria-hidden="true" size={17} /></>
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
