"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  FileText,
  Loader2,
  LockKeyhole,
  MapPin,
  Send,
  UserRound,
} from "lucide-react";

type SafetyConcernFormState = {
  name: string;
  email: string;
  phone: string;
  role: string;
  concernType: string;
  urgency: string;
  reference: string;
  incidentDate: string;
  city: string;
  state: string;
  description: string;
  contactedEmergencyServices: string;
  privacyConsent: boolean;
  website: string;
};

const initialForm: SafetyConcernFormState = {
  name: "",
  email: "",
  phone: "",
  role: "Rider",
  concernType: "Trip safety concern",
  urgency: "Non-emergency",
  reference: "",
  incidentDate: "",
  city: "",
  state: "",
  description: "",
  contactedEmergencyServices: "Not applicable",
  privacyConsent: false,
  website: "",
};

const roles = [
  "Rider",
  "Driver",
  "Courier",
  "Business",
  "Recipient",
  "Website visitor",
  "Other",
];

const concernTypes = [
  "Trip safety concern",
  "Delivery safety concern",
  "Driver conduct",
  "Rider conduct",
  "Courier conduct",
  "Unsafe pickup or drop-off",
  "Harassment or discrimination",
  "Threat or violence",
  "Suspicious account activity",
  "Privacy or data concern",
  "Website safety question",
  "Other",
];

const urgencyOptions = [
  "Non-emergency",
  "Needs prompt review",
  "Follow-up to an emergency",
];

const emergencyServiceOptions = [
  "Yes",
  "No",
  "Not applicable",
];

export function SafetyConcernForm() {
  const [form, setForm] =
    useState<SafetyConcernFormState>(initialForm);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  function updateField<K extends keyof SafetyConcernFormState>(
    field: K,
    value: SafetyConcernFormState[K],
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

    if (status === "submitting") {
      return;
    }

    setStatus("submitting");
    setMessage("");
    setReferenceId("");

    try {
      const response = await fetch("/api/safety-concern", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          source: "safety_page",
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(
          result.message ?? "Your safety concern could not be submitted.",
        );
      }

      setStatus("success");
      setMessage(
        result.message ??
          "Your safety concern was submitted successfully.",
      );
      setReferenceId(result.referenceId ?? "");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Your safety concern could not be submitted. Please try again.",
      );
    }
  }

  const inputClass =
    "mt-1.5 block min-h-12 w-full min-w-0 max-w-full rounded-xl border border-white/25 bg-[#070807] px-3.5 text-base text-white outline-none transition-colors placeholder:text-white/55 hover:border-white/40 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/20 sm:text-[0.9375rem]";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Report a safety concern"
      className="relative min-w-0 rounded-[1.625rem] border border-white/[0.14] bg-[#0d0e0d] px-4 py-6 sm:p-7 xl:p-8"
    >
      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="safety-website">Website</label>
        <input
          id="safety-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => updateField("website", event.target.value)}
        />
      </div>

      <fieldset className="min-w-0">
        <legend className="w-full">
          <span className="flex w-full items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#96ed08]/10 text-[#96ed08]">
              <UserRound size={20} aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-bold leading-tight tracking-[-0.035em] text-white sm:text-[1.45rem]">
              Your information
            </span>
            <span className="ml-auto text-sm font-bold tabular-nums tracking-[0.08em] text-[#96ed08]" aria-hidden="true">
              01
            </span>
          </span>
        </legend>
        <div className="mt-4 grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2">
          <label className="block min-w-0">
            <span className="text-sm font-semibold leading-5 text-white/90">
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
              placeholder="Your full name"
            />
          </label>

          <label className="block min-w-0">
            <span className="text-sm font-semibold leading-5 text-white/90">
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
            <span className="text-sm font-semibold leading-5 text-white/90">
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
            <span className="text-sm font-semibold leading-5 text-white/90">
              Your role <span className="text-[#96ed08]">*</span>
            </span>
            <span className="relative block">
              <select
                required
                value={form.role}
                onChange={(event) =>
                  updateField("role", event.target.value)
                }
                className={`${inputClass} appearance-none truncate pr-10`}
              >
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-4 top-[calc(50%+4px)] -translate-y-1/2 text-white/60"
              />
            </span>
          </label>
        </div>
      </fieldset>

      <div className="my-6 h-px bg-white/[0.12]" />

      <fieldset className="min-w-0">
        <legend className="w-full">
          <span className="flex w-full items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#96ed08]/10 text-[#96ed08]">
              <MapPin size={20} aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-bold leading-tight tracking-[-0.035em] text-white sm:text-[1.45rem]">
              Incident details
            </span>
            <span className="ml-auto text-sm font-bold tabular-nums tracking-[0.08em] text-[#96ed08]" aria-hidden="true">
              02
            </span>
          </span>
        </legend>
        <div className="mt-4 grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2">
          <label className="block min-w-0">
            <span className="text-sm font-semibold leading-5 text-white/90">
              Concern type <span className="text-[#96ed08]">*</span>
            </span>
            <span className="relative block">
              <select
                required
                value={form.concernType}
                onChange={(event) =>
                  updateField("concernType", event.target.value)
                }
                className={`${inputClass} appearance-none truncate pr-10`}
              >
                {concernTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-4 top-[calc(50%+4px)] -translate-y-1/2 text-white/60"
              />
            </span>
          </label>

          <label className="block min-w-0">
            <span className="text-sm font-semibold leading-5 text-white/90">
              Urgency <span className="text-[#96ed08]">*</span>
            </span>
            <span className="relative block">
              <select
                required
                value={form.urgency}
                onChange={(event) =>
                  updateField("urgency", event.target.value)
                }
                className={`${inputClass} appearance-none truncate pr-10`}
              >
                {urgencyOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-4 top-[calc(50%+4px)] -translate-y-1/2 text-white/60"
              />
            </span>
          </label>

          <label className="block min-w-0 sm:col-span-2">
            <span className="text-sm font-semibold leading-5 text-white/90">
              Trip, delivery, driver, rider or account reference
            </span>
            <input
              type="text"
              maxLength={180}
              value={form.reference}
              onChange={(event) =>
                updateField("reference", event.target.value)
              }
              className={inputClass}
              placeholder="Optional reference"
            />
          </label>

          <label className="block min-w-0">
            <span className="text-sm font-semibold leading-5 text-white/90">
              Incident date
            </span>
            <input
              type="date"
              value={form.incidentDate}
              onChange={(event) =>
                updateField("incidentDate", event.target.value)
              }
              className={inputClass}
            />
          </label>

          <label className="block min-w-0">
            <span className="text-sm font-semibold leading-5 text-white/90">
              Emergency services contacted?
            </span>
            <span className="relative block">
              <select
                value={form.contactedEmergencyServices}
                onChange={(event) =>
                  updateField(
                    "contactedEmergencyServices",
                    event.target.value,
                  )
                }
                className={`${inputClass} appearance-none truncate pr-10`}
              >
                {emergencyServiceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-4 top-[calc(50%+4px)] -translate-y-1/2 text-white/60"
              />
            </span>
          </label>

          <label className="block min-w-0">
            <span className="text-sm font-semibold leading-5 text-white/90">
              City
            </span>
            <input
              type="text"
              autoComplete="address-level2"
              maxLength={100}
              value={form.city}
              onChange={(event) => updateField("city", event.target.value)}
              className={inputClass}
              placeholder="Optional"
            />
          </label>

          <label className="block min-w-0">
            <span className="text-sm font-semibold leading-5 text-white/90">
              State
            </span>
            <input
              type="text"
              autoComplete="address-level1"
              maxLength={100}
              value={form.state}
              onChange={(event) => updateField("state", event.target.value)}
              className={inputClass}
              placeholder="Optional"
            />
          </label>
        </div>
      </fieldset>

      <div className="my-6 h-px bg-white/[0.12]" />

      <fieldset className="min-w-0">
        <legend className="w-full">
          <span className="flex w-full items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#96ed08]/10 text-[#96ed08]">
              <FileText size={20} aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-bold leading-tight tracking-[-0.035em] text-white sm:text-[1.45rem]">
              Your report
            </span>
            <span className="ml-auto text-sm font-bold tabular-nums tracking-[0.08em] text-[#96ed08]" aria-hidden="true">
              03
            </span>
          </span>
        </legend>
        <div className="mt-4 grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2">
          <label className="block min-w-0 sm:col-span-2">
            <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="text-sm font-semibold leading-5 text-white/90">
                Describe what happened <span className="text-[#96ed08]">*</span>
              </span>
              <span id="safety-description-hint" className="text-[0.8125rem] leading-5 text-white/65">
                At least 30 characters
              </span>
            </span>
            <textarea
              required
              rows={5}
              aria-describedby="safety-description-hint"
              minLength={30}
              maxLength={7000}
              value={form.description}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              className={inputClass + " resize-y py-3 leading-6"}
              placeholder="Tell us what happened, when and where, who was involved, and how we can help."
            />
          </label>

          <div className="flex items-start gap-2.5 text-sm leading-[1.55] text-white/70 sm:col-span-2">
            <LockKeyhole className="mt-0.5 shrink-0 text-[#96ed08]" size={16} aria-hidden="true" />
            <p>Leave out passwords, verification codes and full payment card numbers.</p>
          </div>

          <label className="flex cursor-pointer items-start gap-3 sm:col-span-2">
            <input
              required
              type="checkbox"
              checked={form.privacyConsent}
              onChange={(event) =>
                updateField("privacyConsent", event.target.checked)
              }
              className="mt-0.5 size-[1.125rem] shrink-0 accent-[#96ed08]"
            />

            <span className="text-sm leading-[1.55] text-white/75">
              I agree that AkiGO may use this information to review and respond
              to the safety concern in accordance with the{" "}
              <Link
                href="/privacy"
                className="font-semibold text-[#96ed08] underline-offset-4 hover:underline"
              >
                Privacy Policy
              </Link>
              . <span className="text-[#96ed08]">*</span>
            </span>
          </label>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#96ed08] px-7 font-extrabold text-black transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#96ed08] focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-55"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Submitting report…
                </>
              ) : (
                <>
                  Submit Safety Report
                  <Send size={18} />
                </>
              )}
            </button>

            <div aria-live="polite" aria-atomic="true">
              {status === "success" ? (
                <div
                  className="mt-5 rounded-2xl border border-[#96ed08]/20 bg-[#96ed08]/[0.05] p-4"
                  role="status"
                >
                  <p className="flex items-start gap-2 text-sm leading-6 text-white/70">
                    <Check
                      size={17}
                      className="mt-0.5 shrink-0 text-[#96ed08]"
                    />
                    <span>
                      {message}
                      {referenceId ? (
                        <>
                          {" "}
                          Reference:{" "}
                          <strong className="text-white">{referenceId}</strong>
                        </>
                      ) : null}
                    </span>
                  </p>
                </div>
              ) : null}

              {status === "error" ? (
                <p
                  className="mt-5 flex items-start gap-2 rounded-2xl border border-red-400/20 bg-red-400/[0.05] p-4 text-sm leading-6 text-red-100/80"
                  role="alert"
                >
                  <AlertTriangle
                    size={17}
                    className="mt-0.5 shrink-0"
                  />
                  {message}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </fieldset>
    </form>
  );
}
