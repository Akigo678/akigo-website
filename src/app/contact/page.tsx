"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  FileText,
  Headphones,
  Mail,
  MapPinned,
  MessageCircle,
  Newspaper,
  PackageCheck,
  Send,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";

import {
  MarketingLayout,
  primaryButton,
  secondaryButton,
} from "@/components/marketing";


const contactDepartments = [
  {
    icon: Headphones,
    image: "/images/contact-departments/general.webp",
    inquiryType: "General support",
    title: "General support",
    text: "Questions about AkiGO accounts, rides, deliveries, or the website.",
    subject: "AkiGO General Support",
  },
  {
    icon: UserCheck,
    image: "/images/contact-departments/driver.webp",
    inquiryType: "Driver support",
    title: "Driver support",
    text: "Driver onboarding, documents, eligibility, trips, earnings, or payouts.",
    subject: "AkiGO Driver Support",
  },
  {
    icon: PackageCheck,
    image: "/images/contact-departments/delivery.webp",
    inquiryType: "Delivery support",
    title: "Delivery support",
    text: "Pickup, tracking, courier, drop-off, or delivery-related questions.",
    subject: "AkiGO Delivery Support",
  },
  {
    icon: Building2,
    image: "/images/contact-departments/business.webp",
    inquiryType: "Business partnership",
    title: "Business partnerships",
    text: "Restaurant, retail, healthcare, hospitality, and logistics inquiries.",
    subject: "AkiGO Business Partnership",
  },
  {
    icon: ShieldCheck,
    image: "/images/contact-departments/safety.webp",
    inquiryType: "Safety support",
    title: "Safety support",
    text: "Non-emergency safety questions, reports, and platform follow-up.",
    subject: "AkiGO Safety Support",
  },
  {
    icon: Newspaper,
    image: "/images/contact-departments/media.webp",
    inquiryType: "Media or press",
    title: "Media and press",
    text: "Company information, press inquiries, and media requests.",
    subject: "AkiGO Media Inquiry",
  },
];

const inquiryOptions = [
  "General support",
  "Rider support",
  "Driver support",
  "Delivery support",
  "Business partnership",
  "Safety support",
  "Privacy Request",
  "Media or press",
  "Careers",
  "Other",
];

const contactGuidance = [
  "Select the inquiry type that best matches your request",
  "Include relevant account, trip, delivery, or business details",
  "Describe what happened and what assistance you need",
  "Do not include passwords or complete payment-card numbers",
];

type ContactFormState = {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  reference: string;
  message: string;
  privacyConsent: boolean;
  website: string;
};

const initialForm: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  inquiryType: "General support",
  reference: "",
  message: "",
  privacyConsent: false,
  website: "",
};


export default function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(initialForm);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("inquiry") === "privacy") {
      setForm((current) => ({ ...current, inquiryType: "Privacy Request" }));
    }
  }, []);

  function updateField<K extends keyof ContactFormState>(
    field: K,
    value: ContactFormState[K],
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (status !== "idle") {
      setStatus("idle");
      setErrorMessage("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "submitting") {
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(
          result.message ?? "Your message could not be submitted.",
        );
      }

      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Your message could not be submitted. Please try again.",
      );
    }
  }

  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        {/* HERO */}
        <section className="relative overflow-hidden pt-[88px]">
          <div className="relative h-[980px] w-full overflow-hidden sm:h-[860px] lg:h-[800px]">
            <img
              src="/images/contact/akigo-contact-office.png"
              alt="AkiGO customer support representatives helping riders, drivers, and businesses from a bright modern support office"
              className="h-full w-full object-cover object-[65%_center] lg:object-center"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_73%_23%,rgba(150,237,8,0.11),transparent_34%)]" />
          <div className="pointer-events-none absolute left-[-15rem] top-16 h-[34rem] w-[34rem] rounded-full bg-[#96ed08]/[0.04] blur-[145px]" />

          <div className="site-container relative z-10 -mt-[980px] grid min-h-[980px] items-center gap-14 py-12 sm:-mt-[860px] sm:min-h-[860px] lg:-mt-[800px] lg:min-h-[800px] lg:grid-cols-[1.02fr_0.98fr]">
            <div className="max-w-[700px] text-[#080808] [text-shadow:0_2px_16px_rgba(255,255,255,.55)]">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-black/85 px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#96ed08]">
                <span className="size-2 rounded-full bg-[#96ed08] shadow-[0_0_14px_rgba(150,237,8,.9)]" />
                Contact AkiGO
              </div>

              <h1 className="font-display mt-6 max-w-[760px] text-5xl font-extrabold leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-[5.1rem]">
                We’re here to help.
                <br />
                <span className="text-[#518500]">Let’s talk.</span>
              </h1>

              <p className="mt-6 max-w-[620px] text-lg font-semibold leading-8 text-white [text-shadow:0_2px_5px_rgba(0,0,0,.95),0_0_18px_rgba(0,0,0,.7)]">
                Contact AkiGO for support, driver questions, delivery concerns,
                business partnerships, safety follow-up, media inquiries, and
                general company information.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#contact-form" className={primaryButton}>
                  Send a message
                  <ArrowRight size={18} />
                </a>

                <Link href="/help" className={secondaryButton}>
                  Visit Help Center
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: Headphones, label: "Customer support" },
                  { icon: UserCheck, label: "Driver support" },
                  { icon: Building2, label: "Partnerships" },
                  { icon: ShieldCheck, label: "Safety support" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/15 bg-black/85 p-4 text-white shadow-lg transition hover:border-[#96ed08]/60 hover:bg-black/95"
                  >
                    <Icon className="text-[#96ed08]" size={21} />
                    <p className="mt-3 text-sm font-semibold text-white/72">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CONTACT PREVIEW */}
            <div className="hidden">
              <div className="pointer-events-none absolute inset-12 rounded-full bg-[#96ed08]/10 blur-[120px]" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[linear-gradient(145deg,#0d0f0c_0%,#070707_68%)] p-6 shadow-[0_30px_100px_rgba(0,0,0,.58)]">
                <div className="pointer-events-none absolute right-[-6rem] top-[-6rem] size-72 rounded-full bg-[#96ed08]/[0.08] blur-[100px]" />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                        AkiGO contact center
                      </p>
                      <h2 className="font-display mt-2 text-3xl font-bold">
                        Route your question to the right team.
                      </h2>
                    </div>

                    <div className="grid size-13 shrink-0 place-items-center rounded-full bg-[#96ed08] text-black">
                      <MessageCircle size={24} />
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    {[
                      {
                        icon: CircleHelp,
                        title: "Support questions",
                        text: "Accounts, rides, deliveries, and payments",
                      },
                      {
                        icon: BriefcaseBusiness,
                        title: "Business inquiries",
                        text: "Partnerships and local operations",
                      },
                      {
                        icon: ShieldCheck,
                        title: "Safety follow-up",
                        text: "Non-emergency platform concerns",
                      },
                      {
                        icon: Newspaper,
                        title: "Company inquiries",
                        text: "Media, careers, and general information",
                      },
                    ].map(({ icon: Icon, title, text }) => (
                      <div
                        key={title}
                        className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-black/50 p-4"
                      >
                        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#96ed08]/10 text-[#96ed08]">
                          <Icon size={20} />
                        </div>

                        <div>
                          <h3 className="font-bold text-white">{title}</h3>
                          <p className="mt-1 text-sm leading-6 text-white/42">
                            {text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#96ed08]/18 bg-[#96ed08]/[0.05] p-4">
                    <Mail
                      className="mt-0.5 shrink-0 text-[#96ed08]"
                      size={19}
                    />
                    <div>
                      <p className="font-semibold text-white">
                        Secure online submission
                      </p>
                      <p className="mt-1 text-xs leading-5 text-white/38">
                        Your message is sent directly to AkiGO, stored for review,
                        and followed by an email confirmation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DEPARTMENTS */}
        <section
          aria-labelledby="contact-departments-title"
          className="border-t border-white/[0.06] py-12 sm:py-16"
        >
          <div className="site-container">
            <div className="text-center">
              <p className="flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-6 bg-[#96ed08]" />
                Contact departments
                <span aria-hidden="true" className="h-0.5 w-6 bg-[#96ed08]" />
              </p>
              <h2
                id="contact-departments-title"
                className="font-display mx-auto mt-4 max-w-[23ch] text-balance text-[clamp(2rem,4.4vw,3rem)] font-extrabold leading-[1.12] tracking-[-.045em] text-white"
              >
                Choose the team that matches your request.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-balance text-base leading-6 text-white/70">
                Selecting the right contact path helps provide clearer context for your inquiry.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
              {contactDepartments.map(({ image, title, text, inquiryType }) => (
                <article
                  key={title}
                  className="group relative flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-white/[.14] bg-[#0e100f] transition-colors hover:border-[#96ed08]/65 focus-within:ring-2 focus-within:ring-[#96ed08] focus-within:ring-offset-4 focus-within:ring-offset-[#050505]"
                >
                  <Image
                    src={image}
                    alt=""
                    width={762}
                    height={335}
                    unoptimized
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                  <div className="flex flex-1 flex-col p-5 xl:p-6">
                    <h3 className="font-display text-[1.375rem] font-bold leading-tight tracking-[-.035em] text-white xl:text-2xl">
                      {title}
                    </h3>
                    <p className="mt-2 mb-5 text-pretty text-[.9375rem] leading-6 text-white/75 xl:text-base">
                      {text}
                    </p>
                    <button
                      type="button"
                      aria-controls="contact-form"
                      aria-label={`Contact this team — ${title}`}
                      onClick={() => {
                        updateField("inquiryType", inquiryType);
                        const target = document.getElementById("contact-form");
                        const select = target?.querySelector("select");
                        const compact = window.matchMedia("(max-width: 1023px)").matches;
                        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                        select?.focus({ preventScroll: true });
                        const destination = compact && select ? select : target;
                        destination?.scrollIntoView({
                          behavior: reduceMotion ? "instant" : "smooth",
                          block: destination === select ? "center" : "start",
                        });
                      }}
                      className="mt-auto inline-flex w-fit cursor-pointer items-center gap-2 text-[.9375rem] font-bold text-[#96ed08] after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                    >
                      Contact this team
                      <ArrowRight
                        aria-hidden="true"
                        size={17}
                        className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT FORM */}
        <section
          id="contact-form"
          aria-labelledby="contact-form-title"
          className="scroll-mt-28 border-t border-white/[.08] bg-[#070807] py-12 sm:py-16 lg:py-20"
        >
          <div className="site-container grid min-w-0 items-start gap-y-6 lg:grid-cols-[minmax(0,0.87fr)_minmax(0,1.13fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-10 xl:gap-x-14">
            <div className="grid min-w-0 items-center gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-1">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  Send a message
                </p>
                <h2
                  id="contact-form-title"
                  className="font-display mt-3 text-balance text-[2.125rem] font-extrabold leading-[1.1] tracking-[-.045em] text-white sm:text-[2.5rem] lg:text-[clamp(2.625rem,3.75vw,3rem)]"
                >
                  Tell us how we can help.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-[1.6] text-white/75">
                  AkiGO will save your message for review and notify our team.
                  We’ll use the email address you provide for confirmations and replies.
                </p>
              </div>
              <Image
                src="/images/contact-message/send-message.webp"
                alt=""
                width={1200}
                height={500}
                loading="lazy"
                unoptimized
                className="block h-auto w-full rounded-[1.25rem] ring-1 ring-white/10"
              />
            </div>

            <ul className="grid min-w-0 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-1">
              {contactGuidance.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[.9375rem] font-medium leading-[1.5] text-white/85">
                  <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#96ed08]/15 text-[#96ed08]">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <form
              onSubmit={handleSubmit}
              aria-labelledby="contact-form-title"
              aria-busy={status === "submitting"}
              className="relative min-w-0 overflow-hidden rounded-[1.6rem] border border-white/[.14] bg-[#0e100f] p-4 shadow-[0_20px_60px_rgba(0,0,0,.25)] sm:p-7 lg:col-start-2 lg:row-span-3 lg:row-start-1 xl:p-8"
            >
              <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(event) =>
                    updateField("website", event.target.value)
                  }
                />
              </div>
              <fieldset className="min-w-0">
                <legend className="mb-5 w-full">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2.5 text-xl font-bold tracking-[-.025em] text-white">
                      <UserCheck aria-hidden="true" size={21} className="text-[#96ed08]" />
                      Your details
                    </span>
                    <span className="text-xs font-medium text-white/75">
                      <span className="text-[#96ed08]">*</span> Required
                    </span>
                  </span>
                </legend>
                <div className="grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2">
                  <label className="block min-w-0">
                    <span className="mb-2 block text-sm font-bold text-white/90">
                      Full name <span aria-hidden="true" className="text-[#96ed08]">*</span>
                    </span>
                    <input
                      required
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      maxLength={120}
                      placeholder="Your full name"
                      className="block min-h-12 w-full min-w-0 rounded-xl border border-white/25 bg-[#060706] px-3.5 py-2 text-base text-white outline-none placeholder:text-white/55 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/20"
                    />
                  </label>
                  <label className="block min-w-0">
                    <span className="mb-2 block text-sm font-bold text-white/90">
                      Email address <span aria-hidden="true" className="text-[#96ed08]">*</span>
                    </span>
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      maxLength={254}
                      placeholder="you@example.com"
                      className="block min-h-12 w-full min-w-0 rounded-xl border border-white/25 bg-[#060706] px-3.5 py-2 text-base text-white outline-none placeholder:text-white/55 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/20"
                    />
                  </label>
                  <label className="block min-w-0">
                    <span className="mb-2 block text-sm font-bold text-white/90">
                      Phone number
                    </span>
                    <input
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(event) =>
                        updateField("phone", event.target.value)
                      }
                      maxLength={32}
                      placeholder="Optional"
                      className="block min-h-12 w-full min-w-0 rounded-xl border border-white/25 bg-[#060706] px-3.5 py-2 text-base text-white outline-none placeholder:text-white/55 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/20"
                    />
                  </label>
                  <label className="block min-w-0">
                    <span className="mb-2 block text-sm font-bold text-white/90">
                      Inquiry type <span aria-hidden="true" className="text-[#96ed08]">*</span>
                    </span>
                    <span className="relative block min-w-0">
                      <select
                        required
                        aria-describedby={form.inquiryType !== "Privacy Request" ? undefined : "contact-privacy-note"}
                        value={form.inquiryType}
                        onChange={(event) =>
                          updateField("inquiryType", event.target.value)
                        }
                        className="block min-h-12 w-full min-w-0 rounded-xl border border-white/25 bg-[#060706] px-3.5 py-2 text-base text-white outline-none placeholder:text-white/55 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/20 appearance-none pr-10"
                      >
                        {inquiryOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown aria-hidden="true" size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/70" />
                    </span>
                  </label>
                  {form.inquiryType === "Privacy Request" && (
                    <p id="contact-privacy-note" className="rounded-xl border border-[#96ed08]/20 bg-[#96ed08]/[.04] px-4 py-3 text-sm leading-6 text-white/80 sm:col-span-2">
                      Tell us whether you want to access, correct, delete, or ask a question about your personal information. We may need to verify your identity before acting on a request. Do not submit passwords, authentication codes, or complete payment-card details.
                    </p>
                  )}
                </div>
              </fieldset>

              <div className="my-6 h-px bg-white/[.12]" />
              <fieldset className="min-w-0">
                <legend className="mb-5">
                  <span className="flex items-center gap-2.5 text-xl font-bold tracking-[-.025em] text-white">
                    <MessageCircle aria-hidden="true" size={21} className="text-[#96ed08]" />
                    Your message
                  </span>
                </legend>
                <label className="block min-w-0">
                  <span className="mb-2 block text-sm font-bold text-white/90">
                    Trip, delivery, driver, or business reference
                  </span>
                  <input
                    type="text"
                    value={form.reference}
                    onChange={(event) =>
                      updateField("reference", event.target.value)
                    }
                    maxLength={160}
                    placeholder="Optional reference"
                    className="block min-h-12 w-full min-w-0 rounded-xl border border-white/25 bg-[#060706] px-3.5 py-2 text-base text-white outline-none placeholder:text-white/55 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/20"
                  />
                </label>
                <label className="mt-4 block min-w-0">
                  <span className="mb-2 block text-sm font-bold text-white/90">
                    How can we help? <span aria-hidden="true" className="text-[#96ed08]">*</span>
                  </span>
                  <textarea
                    required
                    rows={4}
                    minLength={20}
                    maxLength={5000}
                    aria-describedby="contact-message-length"
                    value={form.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    placeholder="Describe your question, concern, or partnership request"
                    className="block min-h-32 resize-y w-full min-w-0 rounded-xl border border-white/25 bg-[#060706] px-3.5 py-3 text-base text-white outline-none placeholder:text-white/55 focus:border-[#96ed08] focus:ring-2 focus:ring-[#96ed08]/20"
                  />
                </label>
                <div className="mt-2 flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs leading-5 text-white/70">
                  <span id="contact-message-length">At least 20 characters</span>
                  <span aria-hidden="true" className="tabular-nums">{form.message.length} / 5,000</span>
                </div>
              </fieldset>

              <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-[1.55] text-white/80">
                <input
                  required
                  type="checkbox"
                  checked={form.privacyConsent}
                  onChange={(event) =>
                    updateField("privacyConsent", event.target.checked)
                  }
                  className="mt-0.5 size-[1.125rem] shrink-0 cursor-pointer accent-[#96ed08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96ed08]"
                />
                <span>
                  I agree that AkiGO may use the information submitted to
                  respond to this request in accordance with the{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Privacy Policy (opens in a new tab)"
                    className="font-bold text-[#96ed08] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                  . <span aria-hidden="true" className="text-[#96ed08]">*</span>
                </span>
              </label>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-6 inline-flex min-h-[3.25rem] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#96ed08] px-4 py-3 text-base font-extrabold text-black transition-colors hover:bg-[#acff24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? "Sending message..." : "Send Message"}
                <Send aria-hidden="true" size={18} />
              </button>

              <div aria-live="polite" aria-atomic="true">
                {status === "success" ? (
                  <p
                    className="mt-4 flex items-start gap-2 rounded-xl border border-[#96ed08]/25 bg-[#96ed08]/[.05] p-4 text-sm leading-6 text-white/90"
                    role="status"
                  >
                    <Check aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-[#96ed08]" />
                    Your message was submitted successfully.
                  </p>
                ) : null}
                {status === "error" ? (
                  <p
                    className="mt-4 flex items-start gap-2 rounded-xl border border-red-400/25 bg-red-400/[.05] p-4 text-sm leading-6 text-red-100"
                    role="alert"
                  >
                    <AlertTriangle aria-hidden="true" size={17} className="mt-0.5 shrink-0" />
                    {errorMessage}
                  </p>
                ) : null}
              </div>
            </form>

            <div className="rounded-2xl border border-white/[.12] bg-white/[.028] p-5 lg:col-start-1 lg:row-start-3">
              <h3 className="flex items-center gap-2.5 text-base font-bold text-white">
                <Clock3 aria-hidden="true" className="shrink-0 text-[#96ed08]" size={19} />
                Response expectations
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-white/75">
                Response timing depends on inquiry type, message volume,
                and the information required for review. No guaranteed
                response time is claimed.
              </p>
            </div>
          </div>
        </section>

        {/* LOCATION + COMPANY */}
        <section
          aria-label="Service availability and privacy"
          className="border-t border-white/[.08] pt-10 sm:pt-14 lg:pt-16"
        >
          <div className="site-container grid gap-5 md:grid-cols-2 lg:gap-6">
            <article
              aria-labelledby="contact-availability-title"
              className="flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-white/[.14] bg-[#0e100f]"
            >
              <Image
                src="/images/contact-guidance/service-availability.webp"
                alt=""
                width={1160}
                height={408}
                loading="lazy"
                unoptimized
                className="block h-auto w-full"
              />
              <div className="flex flex-1 flex-col px-5 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5 lg:px-8 lg:pt-7">
                <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.16em] text-[#96ed08]">
                  <MapPinned aria-hidden="true" size={18} className="shrink-0" />
                  Service availability
                </p>
                <h2
                  id="contact-availability-title"
                  className="font-display mt-3 text-balance text-[clamp(1.625rem,2.55vw,1.875rem)] font-extrabold leading-[1.14] tracking-[-.04em] text-white"
                >
                  AkiGO is preparing for launch.
                </h2>
                <p className="mt-3 mb-3 text-pretty text-base leading-[1.6] text-white/75">
                  Ride, delivery, driver, and business availability depends on
                  confirmed market, operational, compliance, and platform
                  readiness.
                </p>
                <Link
                  href="/about"
                  className="group mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-md font-bold text-[#96ed08] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]"
                >
                  Learn about AkiGO
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </div>
            </article>

            <article
              aria-labelledby="contact-privacy-title"
              className="flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-white/[.14] bg-[#0e100f]"
            >
              <Image
                src="/images/contact-guidance/privacy-reminder.webp"
                alt=""
                width={1160}
                height={408}
                loading="lazy"
                unoptimized
                className="block h-auto w-full"
              />
              <div className="flex flex-1 flex-col px-5 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5 lg:px-8 lg:pt-7">
                <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.16em] text-[#96ed08]">
                  <FileText aria-hidden="true" size={18} className="shrink-0" />
                  Privacy reminder
                </p>
                <h2
                  id="contact-privacy-title"
                  className="font-display mt-3 text-balance text-[clamp(1.625rem,2.55vw,1.875rem)] font-extrabold leading-[1.14] tracking-[-.04em] text-white"
                >
                  Share only the information needed.
                </h2>
                <p className="mt-3 mb-3 text-pretty text-base leading-[1.6] text-white/75">
                  Never send passwords, authentication codes, complete
                  payment-card numbers, or other unnecessary sensitive
                  information through email.
                </p>
                <Link
                  href="/privacy"
                  className="group mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-md font-bold text-[#96ed08] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]"
                >
                  Read the Privacy Policy
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </div>
            </article>

            <div
              role="note"
              className="flex min-w-0 items-start gap-3 rounded-2xl border border-[#efbb65]/25 bg-[#17140e] p-4 sm:px-6 sm:py-5 md:col-span-2 lg:justify-center"
            >
              <AlertTriangle aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-[#ffcc79]" />
              <p className="text-pretty text-[.9375rem] leading-6 text-[#f3ebde] sm:text-base">
                <strong className="font-bold text-[#ffcf82]">For immediate danger,</strong>{" "}
                contact the appropriate local emergency service rather than using this contact form.
              </p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          aria-labelledby="contact-help-title"
          className="pt-5 pb-10 sm:pb-14 lg:pt-6 lg:pb-16"
        >
          <div className="site-container relative isolate overflow-hidden rounded-[1.5rem] border border-[#96ed08]/25 bg-[#0d140a]">
            <div className="pointer-events-none relative md:absolute md:inset-y-0 md:right-0 md:w-[57%]">
              <Image
                src="/images/contact-guidance/help-center.webp"
                alt=""
                width={1248}
                height={408}
                loading="lazy"
                unoptimized
                className="block aspect-[2.45] h-auto w-full object-cover object-[62%_center] md:absolute md:inset-0 md:h-full"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,#0d140a,transparent_25%)] md:bg-[linear-gradient(90deg,#0d140a_0%,rgba(13,20,10,.96)_10%,rgba(13,20,10,.75)_22%,transparent_47%)]" />
            </div>
            <div className="relative px-5 pt-4 pb-6 sm:px-7 sm:pb-8 md:w-[58%] md:py-8 lg:px-10 lg:py-9">
              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#96ed08]">
                Need guidance first?
              </p>
              <h2
                id="contact-help-title"
                className="font-display mt-3 text-balance text-[clamp(1.75rem,3.1vw,2.25rem)] font-extrabold leading-[1.1] tracking-[-.04em] text-white"
              >
                Explore the AkiGO Help Center.
              </h2>
              <p className="mt-3 max-w-[32rem] text-pretty text-base leading-[1.6] text-white/80">
                Review rider, driver, delivery, business, payment, and
                safety information before contacting support.
              </p>
              <Link href="/help" className={`${primaryButton} mt-6 max-w-full text-center motion-reduce:transition-none motion-reduce:hover:translate-y-0`}>
                Open Help Center
                <ArrowRight aria-hidden="true" size={18} className="shrink-0" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
