import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  CalendarClock,
  Check,
  FileCheck2,
  Headphones,
  MapPinned,
  Navigation,
  Route,
  ShieldCheck,
  Sparkles,
  WalletCards,
  Zap,
} from "lucide-react";

import { MarketingLayout, primaryButton, secondaryButton } from "@/components/marketing";
import { getPublishedHomepage } from "@/lib/website/homepage";

export const revalidate = 60;

import driverBenefitPhotos from "./driver-benefit-photos.module.css";
import driverJourneyPhotos from "./driver-journey-photos.module.css";

const driverBenefits = [
  {
    image: "drive-on-your-schedule.webp",
    title: "Drive on your schedule",
    text: "Go online when you are ready and manage your availability from the driver app.",
  },
  {
    image: "clear-trip-details.webp",
    title: "Clear trip details",
    text: "Review pickup, destination, route, and driver-pay information before accepting.",
  },
  {
    image: "driver-safety-tools.webp",
    title: "Driver safety tools",
    text: "Access support, reporting, trip sharing, and safety features designed for the road.",
  },
  {
    image: "earnings-visibility.webp",
    title: "Earnings visibility",
    text: "Track completed trips, earnings activity, incentives, and payout progress in one place.",
  },
];

const onboardingSteps = [
  {
    number: "01",
    image: "create-profile.webp",
    title: "Create your profile",
    text: "Provide your contact information and set up your AkiGO Driver account.",
  },
  {
    number: "02",
    image: "submit-documents.webp",
    title: "Submit your documents",
    text: "Upload the required driver, vehicle, insurance, and eligibility documents.",
  },
  {
    number: "03",
    image: "complete-review.webp",
    title: "Complete review",
    text: "AkiGO reviews your information and confirms whether your account is ready.",
  },
  {
    number: "04",
    image: "start-driving.webp",
    title: "Start driving",
    text: "Go online when your market is active and begin receiving eligible trip offers.",
  },
];

const requirements = [
  {
    label: "Driver’s license",
    detail: "Make sure your driver’s license is valid.",
    image: "/images/driver-requirements/license.webp",
    alt: "A driver holding up his license.",
  },
  {
    label: "Vehicle registration",
    detail: "Provide the registration for the car you’ll drive.",
    image: "/images/driver-requirements/registration.webp",
    alt: "A white SUV beside its registration document.",
  },
  {
    label: "Insurance",
    detail: "Show proof of current auto insurance.",
    image: "/images/driver-requirements/insurance.webp",
    alt: "A sedan in front of a green shield.",
  },
  {
    label: "Identity verification",
    detail: "Confirm your identity during onboarding.",
    image: "/images/driver-requirements/identity.webp",
    alt: "A driver looking at her phone to verify her identity.",
  },
  {
    label: "Background review",
    detail: "Complete the required background screening.",
    image: "/images/driver-requirements/background.webp",
    alt: "A reviewer examining a file with a magnifying glass.",
  },
  {
    label: "Local requirements",
    detail: "Submit any required local documents.",
    image: "/images/driver-requirements/local.webp",
    alt: "A location pin on a map beside local paperwork.",
  },
];

const driverJourney = [
  {
    number: "01",
    image: "go-online.webp",
    title: "Go online",
    text: "Choose when you are available to receive eligible trip opportunities.",
  },
  {
    number: "02",
    image: "review-the-offer.webp",
    title: "Review the offer",
    text: "See pickup, destination, route, and driver-pay details before accepting.",
  },
  {
    number: "03",
    image: "navigate-to-pickup.webp",
    title: "Navigate to pickup",
    text: "Use live navigation and trip progress tools inside the driver app.",
  },
  {
    number: "04",
    image: "complete-the-trip.webp",
    title: "Complete the trip",
    text: "Follow the ride workflow from pickup through safe completion.",
  },
  {
    number: "05",
    image: "view-your-earnings.webp",
    title: "View your earnings",
    text: "Review recorded driver pay and completed-trip activity in one place.",
  },
];

const tripWorkflow = [
  {
    icon: Zap,
    title: "Get a trip offer",
    text: "When you’re online, you can receive offers for trips you’re eligible to take.",
    image: "/images/drive-on-the-road/offer.webp",
    alt: "A driver sees a new trip alert on his dashboard phone.",
  },
  {
    icon: MapPinned,
    title: "Review the details",
    text: "Check the pickup, destination, route, and pay. You decide whether to accept.",
    image: "/images/drive-on-the-road/details.webp",
    alt: "The driver’s view of a route between two stops on a mounted phone.",
  },
  {
    icon: Navigation,
    title: "Complete the ride",
    text: "Use navigation and update the trip status from pickup to drop-off.",
    image: "/images/drive-on-the-road/ride.webp",
    alt: "A rider waves goodbye to the driver at her destination.",
  },
  {
    icon: WalletCards,
    title: "See your earnings",
    text: "After you complete the ride, your trip pay appears in your earnings activity.",
    image: "/images/drive-on-the-road/earnings.webp",
    alt: "The driver checks his earnings on his phone after the ride.",
  },
];

const approvalStages = [
  {
    title: "Identity and license verification",
    detail: "We check that your license is valid and matches your profile.",
  },
  {
    title: "Vehicle and insurance review",
    detail: "We review your registration, vehicle eligibility, and insurance coverage.",
  },
  {
    title: "Background and eligibility screening",
    detail: "We review your screening results against local requirements.",
  },
  {
    title: "Market activation and final approval",
    detail: "You can go online once you’re approved and AkiGO is active in your area.",
  },
];

export default async function DrivePage() {
  const published = await getPublishedHomepage();
  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        {/* HERO */}
        <section className="relative isolate overflow-hidden pt-[88px]">
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
            style={{backgroundImage:`url("${published.driveHeroBackgroundImage || "/images/drive-hero/driver-recruitment.png"}")`}}
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,.91)_0%,rgba(0,0,0,.78)_40%,rgba(0,0,0,.66)_100%),linear-gradient(0deg,#050505_0%,transparent_25%,transparent_75%,#050505_100%)]" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_73%_24%,rgba(150,237,8,0.10),transparent_34%)]" />
          <div className="pointer-events-none absolute left-[-15rem] top-16 h-[34rem] w-[34rem] rounded-full bg-[#96ed08]/[0.04] blur-[145px]" />

          <div className="site-container relative z-10 grid min-h-[720px] items-center gap-14 py-14 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.025] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#96ed08]">
                <span className="size-2 rounded-full bg-[#96ed08] shadow-[0_0_14px_rgba(150,237,8,.9)]" />
                Drive with AkiGO
              </div>

              <h1 className="font-display mt-6 max-w-[720px] text-5xl font-extrabold leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-[5.15rem]">
                Opportunity that
                <br />
                <span className="text-[#96ed08]">moves with you.</span>
              </h1>

              <p className="mt-6 max-w-[600px] text-lg leading-8 text-white/60">
                A driver experience built around flexibility, clear trip
                information, driver safety, and practical tools for the road.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <a href="https://apps.apple.com/us/app/akigo-driver/id6802773874" data-akigo-driver-download="hero" className={primaryButton}>Download AkiGO Driver <span aria-hidden="true">→</span></a>

                <Link href="/driver-requirements" className={secondaryButton}>
                  Driver Requirements
                  <ArrowRight size={18} />
                </Link>

                <Link href="/faq/drivers" className={secondaryButton}>
                  Driver FAQ
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: CalendarClock, label: "Flexible schedule" },
                  { icon: Route, label: "Clear trip details" },
                  { icon: ShieldCheck, label: "Driver safety" },
                  { icon: WalletCards, label: "Earnings tools" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-[#96ed08]/25 hover:bg-white/[0.035]"
                  >
                    <Icon className="text-[#96ed08]" size={21} />
                    <p className="mt-3 text-sm font-semibold text-white/72">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* REAL DRIVER APP PREVIEW */}
            <div className="relative mx-auto flex w-full max-w-[560px] flex-col items-center justify-center overflow-hidden rounded-[2.5rem] border border-[#96ed08]/15 bg-[radial-gradient(ellipse_at_50%_45%,rgba(150,237,8,0.13),transparent_67%)] px-6 pb-6 pt-8 sm:px-10">
              <div className="flex w-full items-center justify-between gap-3">
                <span className="text-[11px] font-black uppercase tracking-[0.19em] text-[#96ed08]">AkiGO Driver · App preview</span>
                <span className="flex items-center gap-2 rounded-full border border-[#96ed08]/25 bg-[#96ed08]/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#96ed08]"><span className="size-1.5 rounded-full bg-[#96ed08]"/> Online</span>
              </div>
              <img src={published.driveHeroPhoneImage || "/images/drive-phones/offer.png"} alt="AkiGO Driver trip offer preview on a realistic smartphone" className="relative mt-5 h-[470px] w-auto max-w-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,.85)] sm:h-[555px]" />
              <p className="mt-3 max-w-sm text-center text-xs leading-5 text-white/40">Illustrative app preview. Trip details and displayed earnings are examples, not live offers.</p>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Driver experience
              </p>

              <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                Tools that support you on the road.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/55">
                AkiGO is building a driver experience that keeps trip details,
                availability, safety, earnings, and support in one place.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {driverBenefits.map(({ image, title, text }) => (
                <article key={title} className={driverBenefitPhotos.card}>
                  {/* Locally optimized WebP; the adjacent text explains the feature. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/driver-benefit-photos/${image}`}
                    alt=""
                    width={720}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className={driverBenefitPhotos.photo}
                  />
                  <div className={driverBenefitPhotos.copy}>
                    <h3 className="font-display">{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DRIVER JOURNEY */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  Driver journey
                </p>

                <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                  From online to earnings.
                </h2>
              </div>

              <p className="max-w-2xl text-base leading-7 text-white/55 lg:justify-self-end">
                The driver app is designed to keep every major step visible,
                from receiving a trip opportunity through recorded driver pay.
              </p>
            </div>

            <div className="relative mt-12">
              <div className="pointer-events-none absolute left-6 top-6 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-[#96ed08] via-[#96ed08]/45 to-white/10 xl:block" />

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
                {driverJourney.map(({ number, image, title, text }) => (
                  <article key={number} className={driverJourneyPhotos.card}>
                    {/* Locally optimized photo; the step text describes the action. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/driver-journey-photos/${image}`}
                      alt=""
                      width={600}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className={driverJourneyPhotos.image}
                    />
                    <span className={driverJourneyPhotos.number}>{number}</span>
                    <div className={driverJourneyPhotos.copy}>
                      <h3 className="font-display">{title}</h3>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ONBOARDING */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  Driver onboarding
                </p>

                <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                  A clear path to getting started.
                </h2>
              </div>

              <p className="max-w-2xl text-base leading-7 text-white/55 lg:justify-self-end">
                Driver approval depends on completed documents, eligibility,
                vehicle readiness, and the requirements of the market where you
                plan to drive.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {onboardingSteps.map(({ number, image, title, text }) => (
                <article key={number} className={driverJourneyPhotos.card}>
                  {/* These WebP photos illustrate the steps described in the adjacent text. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/driver-onboarding-photos/${image}`}
                    alt=""
                    width={762}
                    height={508}
                    loading="lazy"
                    decoding="async"
                    className={driverJourneyPhotos.image}
                  />
                  <span className={driverJourneyPhotos.number}>{number}</span>
                  <div className={driverJourneyPhotos.copy}>
                    <h3 className="font-display">{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* REQUIREMENTS */}
        <section
          aria-labelledby="driver-requirements-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16"
        >
          <div className="site-container">
            <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
              <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
              Driver requirements
            </p>
            <h2
              id="driver-requirements-heading"
              className="font-display mt-3 text-balance text-4xl font-extrabold leading-[1.06] tracking-[-0.05em] sm:text-5xl lg:text-[3.25rem]"
            >
              What you need to drive with <span className="text-[#96ed08]">AkiGO.</span>
            </h2>
            <p className="mt-4 max-w-[46rem] text-pretty text-base leading-7 text-white/75 sm:text-lg">
              Requirements vary by state and market. During onboarding, we’ll confirm which
              documents you need and what it takes to qualify in your area.
            </p>

            <div className="mt-8 grid gap-5 lg:grid-cols-[1.68fr_1fr] lg:gap-6">
              <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:grid-cols-3 xl:gap-4">
                {requirements.map(({ label, detail, image, alt }) => (
                  <article
                    key={label}
                    className="group flex min-w-0 items-center gap-3 rounded-[1.35rem] border border-white/10 bg-[#101110] p-3 transition-colors hover:border-[#96ed08]/40 min-[480px]:flex-col min-[480px]:justify-center min-[480px]:gap-0 min-[480px]:px-3 min-[480px]:pb-5 min-[480px]:pt-4 min-[480px]:text-center"
                  >
                    <Image
                      src={image}
                      alt={alt}
                      width={512}
                      height={512}
                      loading="lazy"
                      unoptimized
                      className="size-20 shrink-0 object-contain mix-blend-lighten motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 min-[375px]:size-24 min-[480px]:mb-3 min-[480px]:size-36 xl:size-40"
                    />
                    <div>
                      <h3 className="font-display text-[17px] font-bold leading-[1.2] tracking-[-0.025em] xl:text-[19px]">
                        {label}
                      </h3>
                      <p className="mt-1.5 max-w-[23ch] text-sm min-[480px]:text-balance leading-5 text-white/70">
                        {detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex min-w-0 flex-col rounded-[1.65rem] border border-[#96ed08]/20 bg-[radial-gradient(ellipse_at_top_right,#19220e,transparent_55%)] bg-[#0d0f0c] p-5 sm:p-7 xl:p-8">
                <div className="flex items-center gap-2.5 text-[#96ed08]">
                  <BadgeCheck size={22} aria-hidden="true" />
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em]">
                    Review process
                  </p>
                </div>
                <h3 className="font-display mt-3 text-[1.75rem] font-bold leading-tight tracking-[-0.04em] xl:text-[2rem]">
                  Your path to approval
                </h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-white/75">
                  All four steps are required before you can start driving.
                </p>
                <ol className="my-6 flex flex-1 flex-col">
                  {approvalStages.map(({ title, detail }, index) => (
                    <li key={title} className="relative flex flex-1 items-start gap-3.5 pb-5 last:flex-none last:pb-0">
                      {index < approvalStages.length - 1 && (
                        <span aria-hidden="true" className="absolute bottom-0 left-[19px] top-10 w-px bg-[#96ed08]/35" />
                      )}
                      <span
                        aria-hidden="true"
                        className="grid size-10 shrink-0 place-items-center rounded-full border border-[#96ed08]/50 bg-[#96ed08]/[0.07] text-sm font-bold tabular-nums text-[#96ed08]"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h4 className="font-display text-base font-bold leading-5 tracking-[-0.015em] xl:text-[17px]">
                          {title}
                        </h4>
                        <p className="mt-1.5 text-pretty text-sm leading-5 text-white/70">
                          {detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="flex items-start gap-2.5 border-t border-white/10 pt-4 text-[13px] leading-5 text-white/65">
                  <FileCheck2 size={17} className="mt-0.5 shrink-0 text-[#96ed08]" aria-hidden="true" />
                  This overview explains the process. It doesn’t show your application status.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TRIP WORKFLOW */}
        <section
          aria-labelledby="drive-on-the-road-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-14 text-white sm:py-20"
        >
          <div className="site-container">
            <div className="mx-auto text-center">
              <p className="flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                On the road
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
              </p>
              <h2
                id="drive-on-the-road-heading"
                className="font-display mt-4 text-balance text-4xl font-extrabold leading-[1.06] tracking-[-0.05em] sm:text-5xl xl:text-[3.25rem]"
              >
                See the route and pay <span className="text-[#96ed08]">before you accept.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-balance text-base leading-7 text-white/75 sm:text-lg">
                Here’s how a trip works in the AkiGO Driver app, from offer to earnings.
              </p>
            </div>

            <ol className="mx-auto mt-9 grid isolate max-w-md gap-5 sm:mt-12 sm:max-w-none sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-5">
              {tripWorkflow.map(({ icon: Icon, title, text, image, alt }, index) => (
                <li
                  key={title}
                  className="group relative min-w-0 rounded-[1.45rem] border border-white/10 bg-[#101110] transition-colors hover:border-[#96ed08]/40"
                >
                  <div className="relative overflow-hidden rounded-t-[1.4rem]">
                    <Image
                      src={image}
                      alt={alt}
                      width={762}
                      height={508}
                      loading="lazy"
                      unoptimized
                      className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1/4 bg-[linear-gradient(transparent,#101110)]"
                    />
                  </div>
                  <div className="relative -mt-5 px-5 pb-6 xl:px-6 xl:pb-7">
                    {index < tripWorkflow.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-[2.5rem] left-6 top-5 z-10 hidden h-px bg-[#96ed08]/40 lg:block xl:-right-[2.875rem]"
                      />
                    )}
                    <div className="relative z-20 grid size-10 place-items-center rounded-full bg-[#96ed08] text-black ring-4 ring-[#101110]">
                      <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.15em] text-[#96ed08]">
                      Step {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-display mt-2 text-[1.375rem] font-bold leading-tight tracking-[-0.035em] xl:text-2xl">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-pretty text-[15px] leading-6 text-white/75 xl:text-base">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SAFETY + EARNINGS */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container grid gap-5 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-[1.8rem] border border-white/[0.09] bg-[linear-gradient(145deg,#0c0d0b_0%,#070707_70%)] flex flex-col pt-8">
              <div className="pointer-events-none absolute right-[-5rem] top-[-5rem] size-56 rounded-full bg-[#96ed08]/[0.08] blur-[95px]" />

              <div className="relative px-8">
                <div className="grid size-13 place-items-center rounded-2xl border border-[#96ed08]/20 bg-[#96ed08]/10 text-[#96ed08]">
                  <ShieldCheck size={29} />
                </div>

                <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  Driver safety
                </p>

                <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.04em]">
                  Safety and support for the road.
                </h2>

                <p className="mt-4 max-w-xl leading-7 text-white/52">
                  Access incident reporting, emergency workflows, rider
                  communication, trip sharing, and support from the driver app.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {[
                    "Emergency workflows",
                    "Trip sharing",
                    "Incident reporting",
                    "Driver support",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
                    >
                      <Check className="text-[#96ed08]" size={16} />
                      <span className="text-sm font-semibold text-white/65">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/safety"
                  className="mt-7 inline-flex items-center gap-2 font-bold text-[#96ed08]"
                >
                  Explore driver safety
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none relative aspect-square w-full overflow-hidden sm:aspect-[5/4] lg:aspect-auto lg:min-h-64 lg:grow"
                style={{
                  WebkitMaskImage: "linear-gradient(to bottom, transparent, black 20%)",
                  maskImage: "linear-gradient(to bottom, transparent, black 20%)",
                }}
              >
                {/* The decorative photo is already optimized as a local WebP. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/drive-safety/driver-safety.webp?v=2"
                  alt=""
                  width={1254}
                  height={1254}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[57%_50%]"
                />
              </div>
            </article>

            <article className="relative overflow-hidden rounded-[1.8rem] border border-white/[0.09] bg-[linear-gradient(145deg,#0c0d0b_0%,#070707_70%)] p-8">
              <div className="pointer-events-none absolute right-[-5rem] top-[-5rem] size-56 rounded-full bg-[#96ed08]/[0.08] blur-[95px]" />

              <div className="relative">
                <div className="grid size-13 place-items-center rounded-2xl border border-[#96ed08]/20 bg-[#96ed08]/10 text-[#96ed08]">
                  <WalletCards size={29} />
                </div>

                <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  Earnings visibility
                </p>

                <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.04em]">
                  Your driver pay, clearly presented.
                </h2>

                <p className="mt-4 max-w-xl leading-7 text-white/52">
                  AkiGO is designed to show driver pay and earnings activity
                  without exposing rider fare, platform margin, or internal
                  commission details.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {[
                    "Trip pay activity",
                    "Completed trips",
                    "Incentive activity",
                    "Payout progress",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
                    >
                      <Sparkles className="text-[#96ed08]" size={16} />
                      <span className="text-sm font-semibold text-white/65">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-3 rounded-xl border border-[#96ed08]/15 bg-[#96ed08]/[0.05] p-4 text-sm font-semibold text-white/62">
                  <Banknote className="shrink-0 text-[#96ed08]" size={18} />
                  Driver pay and earnings information remain separate from rider
                  fare.
                </div>
                <div className="relative mt-7 flex flex-col items-center overflow-hidden rounded-[1.5rem] border border-[#96ed08]/15 bg-[radial-gradient(ellipse_at_center,rgba(150,237,8,.13),transparent_72%)] py-6">
                  <img
                    src={published.driveEarningsPhoneImage || "/images/drive-phones/earnings.png"}
                    alt="Illustrative AkiGO Driver earnings dashboard on an iPhone"
                    className="h-[400px] w-auto max-w-full object-contain drop-shadow-[0_22px_40px_rgba(0,0,0,.8)]"
                  />
                  <p className="mt-3 px-5 text-center text-xs text-white/40">Illustrative preview. Actual earnings vary by completed trips.</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* DRIVER RESOURCES */}
        <section
          aria-labelledby="drive-resources-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16"
        >
          <div className="site-container">
            <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
              <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
              Before you get started
            </p>
            <h2
              id="drive-resources-heading"
              className="font-display mt-3 text-balance text-[2.125rem] font-extrabold leading-[1.07] tracking-[-0.05em] sm:text-5xl xl:text-[3.25rem]"
            >
              Everything you need to <span className="text-[#96ed08]">drive with confidence.</span>
            </h2>
            <p className="mt-4 max-w-3xl text-pretty text-base leading-7 text-white/75 sm:text-lg">
              Check who can drive with AkiGO, what to prepare, and how trips and payments work.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-6">
              <article
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-[1.65rem] border border-white/[0.12] bg-[#101110] transition-colors hover:border-[#96ed08]/60 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-[#96ed08]"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src="/images/drive-resources/requirements.webp"
                    alt="A driver checks her license and vehicle documents beside her SUV."
                    width={1200}
                    height={600}
                    loading="lazy"
                    unoptimized
                    className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                  />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/5 bg-[linear-gradient(transparent,#101110)]" />
                </div>
                <div className="flex flex-1 flex-col items-start px-5 pb-6 pt-4 sm:px-7 sm:pb-7 lg:px-8 lg:pb-8">
                  <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#96ed08] sm:text-xs">
                    <FileCheck2 size={20} aria-hidden="true" />
                    Eligibility &amp; documents
                  </p>
                  <h3 className="font-display mt-3 text-balance text-2xl font-bold leading-tight tracking-[-0.035em] sm:text-[1.625rem] md:text-[clamp(1.375rem,2.9vw,2rem)]">
                    Driver requirements
                  </h3>
                  <p className="mb-6 mt-2.5 text-pretty text-base leading-7 text-white/75">
                    See how approval works and check local rules for your license, vehicle registration, and insurance.
                  </p>
                  <Link
                    href="/driver-requirements"
                    className="mt-auto inline-flex min-h-12 items-center gap-3 rounded-full bg-[#96ed08] px-5 py-3 text-[15px] font-bold text-black transition-colors after:absolute after:inset-0 after:z-10 group-hover:bg-[#afff2c] focus-visible:outline-none"
                  >
                    Explore requirements
                    <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>

              <article
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-[1.65rem] border border-white/[0.12] bg-[#101110] transition-colors hover:border-[#96ed08]/60 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-[#96ed08]"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src="/images/drive-resources/faq.webp"
                    alt="A driver support specialist wearing a headset at his laptop."
                    width={1200}
                    height={600}
                    loading="lazy"
                    unoptimized
                    className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                  />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/5 bg-[linear-gradient(transparent,#101110)]" />
                </div>
                <div className="flex flex-1 flex-col items-start px-5 pb-6 pt-4 sm:px-7 sm:pb-7 lg:px-8 lg:pb-8">
                  <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#96ed08] sm:text-xs">
                    <Headphones size={20} aria-hidden="true" />
                    We’re here to help
                  </p>
                  <h3 className="font-display mt-3 text-balance text-2xl font-bold leading-tight tracking-[-0.035em] sm:text-[1.625rem] md:text-[clamp(1.375rem,2.9vw,2rem)]">
                    Driver questions, answered.
                  </h3>
                  <p className="mb-6 mt-2.5 text-pretty text-base leading-7 text-white/75">
                    Find answers about signing up, reviewing trip offers, getting paid, and contacting driver support.
                  </p>
                  <Link
                    href="/faq/drivers"
                    className="mt-auto inline-flex min-h-12 items-center gap-3 rounded-full bg-[#96ed08] px-5 py-3 text-[15px] font-bold text-black transition-colors after:absolute after:inset-0 after:z-10 group-hover:bg-[#afff2c] focus-visible:outline-none"
                  >
                    View driver FAQs
                    <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* WAITLIST */}
        <section
          id="driver-waitlist"
          aria-labelledby="driver-app-title"
          className="scroll-mt-28 border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="relative isolate mx-auto max-w-xl overflow-hidden rounded-[1.5rem] border border-white/[0.14] bg-[#0a0e09] sm:rounded-[2rem] lg:max-w-none">
              <div className="relative z-10 px-5 pt-7 pb-6 sm:px-10 sm:pt-10 sm:pb-8 lg:w-[51%] lg:p-11 lg:pr-4 xl:p-14 xl:pr-5">
                <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.18em] text-[#96ed08] sm:text-xs">
                  <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                  Drive with AkiGO
                </p>
                <h2
                  id="driver-app-title"
                  className="font-display mt-4 text-[clamp(2rem,9.3vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.055em] lg:text-[clamp(3.25rem,5.2vw,4rem)]"
                >
                  Get the AkiGO <span className="block text-[#96ed08]">Driver app.</span>
                </h2>
                <p className="mt-5 max-w-[27rem] text-base leading-6 text-pretty text-white/80 sm:text-lg sm:leading-7">
                  Download the app on your iPhone to create your profile and submit your documents for review.
                </p>
                <div className="mt-6 flex items-center gap-6 sm:mt-8">
                  <svg
                    aria-hidden="true"
                    width="123"
                    height="123"
                    viewBox="0 0 41 41"
                    shapeRendering="crispEdges"
                    className="hidden shrink-0 rounded-xl bg-white lg:block"
                  >
                    <path fill="#fff" d="M0 0h41v41H0z" />
                    <path fill="#000" d="M4 4h7v1h-7zM16 4h1v1h-1zM21 4h5v1h-5zM27 4h1v1h-1zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM15 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM24 5h3v1h-3zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h3v1h-3zM18 6h2v1h-2zM22 6h4v1h-4zM27 6h1v1h-1zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h4v1h-4zM19 7h1v1h-1zM21 7h4v1h-4zM27 7h2v1h-2zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h1v1h-1zM15 8h7v1h-7zM23 8h1v1h-1zM25 8h3v1h-3zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h4v1h-4zM17 9h2v1h-2zM24 9h2v1h-2zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM12 11h2v1h-2zM15 11h1v1h-1zM18 11h1v1h-1zM20 11h1v1h-1zM23 11h1v1h-1zM25 11h2v1h-2zM28 11h1v1h-1zM4 12h1v1h-1zM6 12h5v1h-5zM16 12h3v1h-3zM20 12h3v1h-3zM26 12h3v1h-3zM30 12h5v1h-5zM4 13h1v1h-1zM6 13h2v1h-2zM9 13h1v1h-1zM12 13h2v1h-2zM17 13h1v1h-1zM20 13h1v1h-1zM22 13h7v1h-7zM30 13h2v1h-2zM33 13h2v1h-2zM36 13h1v1h-1zM4 14h4v1h-4zM10 14h1v1h-1zM16 14h4v1h-4zM21 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM30 14h1v1h-1zM32 14h1v1h-1zM34 14h2v1h-2zM4 15h2v1h-2zM7 15h2v1h-2zM11 15h1v1h-1zM13 15h2v1h-2zM16 15h2v1h-2zM19 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM27 15h3v1h-3zM32 15h4v1h-4zM7 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM18 16h5v1h-5zM24 16h1v1h-1zM28 16h2v1h-2zM31 16h3v1h-3zM36 16h1v1h-1zM4 17h1v1h-1zM8 17h1v1h-1zM11 17h3v1h-3zM15 17h1v1h-1zM19 17h1v1h-1zM21 17h1v1h-1zM23 17h1v1h-1zM25 17h3v1h-3zM29 17h2v1h-2zM33 17h4v1h-4zM4 18h2v1h-2zM7 18h2v1h-2zM10 18h2v1h-2zM13 18h9v1h-9zM24 18h2v1h-2zM29 18h5v1h-5zM35 18h1v1h-1zM4 19h1v1h-1zM6 19h1v1h-1zM11 19h1v1h-1zM13 19h3v1h-3zM18 19h2v1h-2zM23 19h3v1h-3zM27 19h1v1h-1zM29 19h3v1h-3zM33 19h2v1h-2zM4 20h1v1h-1zM7 20h1v1h-1zM10 20h2v1h-2zM15 20h7v1h-7zM26 20h2v1h-2zM29 20h1v1h-1zM31 20h2v1h-2zM36 20h1v1h-1zM6 21h2v1h-2zM9 21h1v1h-1zM12 21h1v1h-1zM14 21h2v1h-2zM18 21h1v1h-1zM20 21h1v1h-1zM23 21h2v1h-2zM26 21h2v1h-2zM30 21h2v1h-2zM33 21h2v1h-2zM36 21h1v1h-1zM5 22h2v1h-2zM8 22h1v1h-1zM10 22h1v1h-1zM12 22h2v1h-2zM17 22h4v1h-4zM25 22h1v1h-1zM28 22h2v1h-2zM31 22h2v1h-2zM34 22h2v1h-2zM4 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM12 23h1v1h-1zM14 23h1v1h-1zM19 23h1v1h-1zM22 23h4v1h-4zM28 23h1v1h-1zM30 23h7v1h-7zM5 24h2v1h-2zM9 24h5v1h-5zM16 24h1v1h-1zM18 24h2v1h-2zM22 24h3v1h-3zM28 24h2v1h-2zM32 24h2v1h-2zM36 24h1v1h-1zM4 25h1v1h-1zM6 25h3v1h-3zM11 25h2v1h-2zM19 25h2v1h-2zM22 25h2v1h-2zM25 25h4v1h-4zM30 25h1v1h-1zM33 25h1v1h-1zM36 25h1v1h-1zM4 26h1v1h-1zM6 26h6v1h-6zM13 26h1v1h-1zM16 26h1v1h-1zM18 26h1v1h-1zM24 26h2v1h-2zM28 26h1v1h-1zM31 26h1v1h-1zM33 26h1v1h-1zM35 26h1v1h-1zM4 27h1v1h-1zM7 27h2v1h-2zM11 27h1v1h-1zM13 27h1v1h-1zM16 27h1v1h-1zM20 27h1v1h-1zM23 27h3v1h-3zM27 27h3v1h-3zM34 27h3v1h-3zM4 28h1v1h-1zM7 28h1v1h-1zM9 28h2v1h-2zM13 28h3v1h-3zM17 28h2v1h-2zM21 28h1v1h-1zM26 28h1v1h-1zM28 28h5v1h-5zM35 28h1v1h-1zM12 29h2v1h-2zM15 29h3v1h-3zM20 29h2v1h-2zM23 29h1v1h-1zM25 29h1v1h-1zM27 29h2v1h-2zM32 29h1v1h-1zM34 29h1v1h-1zM36 29h1v1h-1zM4 30h7v1h-7zM13 30h2v1h-2zM16 30h2v1h-2zM19 30h3v1h-3zM24 30h2v1h-2zM27 30h2v1h-2zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h2v1h-2zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h3v1h-3zM16 31h2v1h-2zM20 31h3v1h-3zM24 31h2v1h-2zM27 31h2v1h-2zM32 31h4v1h-4zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM12 32h2v1h-2zM15 32h2v1h-2zM18 32h1v1h-1zM20 32h1v1h-1zM24 32h1v1h-1zM28 32h6v1h-6zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM12 33h4v1h-4zM19 33h1v1h-1zM22 33h2v1h-2zM26 33h1v1h-1zM28 33h2v1h-2zM32 33h2v1h-2zM35 33h2v1h-2zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM12 34h2v1h-2zM16 34h2v1h-2zM19 34h4v1h-4zM25 34h2v1h-2zM28 34h4v1h-4zM33 34h2v1h-2zM4 35h1v1h-1zM10 35h1v1h-1zM13 35h2v1h-2zM16 35h1v1h-1zM19 35h1v1h-1zM23 35h1v1h-1zM25 35h1v1h-1zM27 35h1v1h-1zM29 35h1v1h-1zM32 35h3v1h-3zM4 36h7v1h-7zM12 36h2v1h-2zM16 36h1v1h-1zM18 36h2v1h-2zM21 36h2v1h-2zM26 36h4v1h-4zM31 36h1v1h-1zM35 36h1v1h-1z" />
                  </svg>
                  <div className="min-w-0 max-lg:w-full">
                    <p aria-hidden="true" className="mb-3 hidden text-base font-semibold text-white/85 lg:block">
                      Scan to open the App Store
                    </p>
                    <a
                      href="https://apps.apple.com/us/app/akigo-driver/id6802773874"
                      data-akigo-driver-download="section"
                      className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#96ed08] px-4 py-3 text-center text-[0.9375rem] font-extrabold text-[#070b03] transition-colors hover:bg-[#b0fb36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] sm:w-fit sm:gap-3 sm:px-6 sm:text-base"
                    >
                      Download AkiGO Driver
                      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                        <path d="M5 19 19 5M5 5h14v14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div className="relative aspect-[3/2] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[60%]">
                <Image
                  src="/images/driver-app/driver-signup.webp"
                  alt="An AkiGO driver using his iPhone beside his parked SUV."
                  width={1536}
                  height={1024}
                  unoptimized
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover object-[58%_top]"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0a0e09,transparent_16%)] lg:bg-[linear-gradient(90deg,#0a0e09_0%,rgba(10,14,9,0.94)_8%,rgba(10,14,9,0.5)_23%,transparent_43%)]" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
