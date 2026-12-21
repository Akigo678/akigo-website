import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BellRing,
  CarFront,
  Check,
  FileWarning,
  Headphones,
  HeartHandshake,
  LockKeyhole,
  MapPinned,
  MessageCircle,
  PackageCheck,
  PhoneCall,
  Route,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Users,
} from "lucide-react";

import {
  MarketingLayout,
  primaryButton,
  secondaryButton,
} from "@/components/marketing";
import { SafetyConcernForm } from "./SafetyConcernForm";
import { SafetyHero } from "./SafetyHero";

const safetyPillars = [
  {
    icon: UserCheck,
    image: "/images/safety-pillars/identity.webp",
    alt: "A reviewer compares a driver’s ID with his profile photo.",
    title: "Driver checks",
    text: "AkiGO reviews drivers’ documents and checks that they meet local eligibility requirements.",
  },
  {
    icon: MapPinned,
    image: "/images/safety-pillars/progress.webp",
    alt: "A car follows a marked route toward a pickup location.",
    title: "Trip updates",
    text: "Follow your ride or delivery from pickup to drop-off when trip updates are available.",
  },
  {
    icon: BellRing,
    image: "/images/safety-pillars/tools.webp",
    alt: "A passenger shares her trip with trusted contacts from the back seat.",
    title: "Safety tools",
    text: "Use available tools to share your trip, report a concern, or find emergency guidance.",
  },
  {
    icon: Headphones,
    image: "/images/safety-pillars/support.webp",
    alt: "An AkiGO support agent wears a headset at his desk.",
    title: "Trip support",
    text: "Contact support for help with a ride, delivery, driver, payment, or safety concern.",
  },
  {
    icon: LockKeyhole,
    image: "/images/safety-pillars/access.webp",
    alt: "A phone displays a lock symbol beside a set of car keys.",
    title: "Account permissions",
    text: "AkiGO uses permissions to help limit who can see your account and trip details.",
  },
  {
    icon: ShieldCheck,
    image: "/images/safety-pillars/review.webp",
    alt: "Two teammates review feedback together at a desk.",
    title: "Ongoing safety reviews",
    text: "We review our safety tools to spot problems and make them easier to use.",
  },
];

const riderSafety = [
  "Trip sharing with trusted contacts",
  "Driver and vehicle information",
  "In-app rider-driver communication",
  "Trip progress and status visibility",
  "Incident reporting",
  "Support access",
];

const driverSafety = [
  "Rider and trip information before pickup",
  "Emergency and incident workflows",
  "Trip sharing and check-in tools",
  "Unsafe pickup reporting",
  "Support during active trips",
  "Document and eligibility review",
];

const deliverySafety = [
  "Pickup and drop-off status",
  "Courier progress visibility",
  "Delivery issue reporting",
  "Customer-courier communication",
  "Completion confirmation",
  "Support when a delivery needs attention",
];

const responseFlow = [
  {
    number: "01",
    image: "/images/safety-reporting/recognize.webp",
    alt: "A rider checks the trip on her phone beside a waiting car.",
    icon: AlertTriangle,
    title: "Recognize the issue",
    text: "Use the relevant safety, support, or reporting option available in the app.",
  },
  {
    number: "02",
    image: "/images/safety-reporting/share.webp",
    alt: "A phone shows a trip route next to two message bubbles.",
    icon: MessageCircle,
    title: "Share the details",
    text: "Provide accurate trip, delivery, rider, driver, or incident information.",
  },
  {
    number: "03",
    image: "/images/safety-reporting/escalate.webp",
    alt: "The rider makes a call from the sidewalk as an ambulance approaches.",
    icon: ShieldAlert,
    title: "Escalate when needed",
    text: "Use emergency services for immediate danger and AkiGO support for platform-related follow-up.",
  },
  {
    number: "04",
    image: "/images/safety-reporting/document.webp",
    alt: "A hand fills out a report beside a photo of the car.",
    icon: FileWarning,
    title: "Document the concern",
    text: "Reports can support review, investigation, and account or trip follow-up.",
  },
];

const platformControls = [
  {
    icon: BadgeCheck,
    image: "/images/safety-protection/driver.webp",
    alt: "A driver stands beside a car and an ID card with a check mark.",
    title: "Driver review",
    text: "Driver activation depends on identity, document, vehicle, and eligibility review.",
  },
  {
    icon: LockKeyhole,
    image: "/images/safety-protection/access.webp",
    alt: "A woman stands beside a large padlock, key, and servers.",
    title: "Access control",
    text: "Platform permissions are designed to limit access to authorized users and systems.",
  },
  {
    icon: Smartphone,
    image: "/images/safety-protection/app.webp",
    alt: "A green shield with a check mark sits above a smartphone.",
    title: "Protected app flows",
    text: "Sensitive actions are routed through authenticated app and backend workflows.",
  },
  {
    icon: Route,
    image: "/images/safety-protection/activity.webp",
    alt: "A delivery van follows a route between two map pins.",
    title: "Activity visibility",
    text: "Trip and delivery status information supports clearer platform accountability.",
  },
];

const emergencyGuidance = [
  {
    title: "During an emergency",
    icon: ShieldAlert,
    items: [
      "Call emergency services right away.",
      "Move to a safer place if you can.",
      "Tell the dispatcher where you are and what happened.",
    ],
  },
  {
    title: "After you are safe",
    icon: ShieldCheck,
    items: [
      "Report the incident in the app or use the form below.",
      "Save relevant messages and trip or delivery details.",
      "Follow up with AkiGO support about your report.",
    ],
  },
];

export default function SafetyPage() {
  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        <SafetyHero />
        {/* HERO */}
        <section className="hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_73%_23%,rgba(150,237,8,0.10),transparent_34%)]" />
          <div className="pointer-events-none absolute left-[-15rem] top-16 h-[34rem] w-[34rem] rounded-full bg-[#96ed08]/[0.04] blur-[145px]" />

          <div className="site-container relative z-10 grid min-h-[700px] items-center gap-14 py-14 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.025] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#96ed08]">
                <span className="size-2 rounded-full bg-[#96ed08] shadow-[0_0_14px_rgba(150,237,8,.9)]" />
                Safety by design
              </div>

              <h1 className="font-display mt-6 max-w-[760px] text-5xl font-extrabold leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-[5.1rem]">
                Thoughtful protection for
                <br />
                <span className="text-[#96ed08]">every journey.</span>
              </h1>

              <p className="mt-6 max-w-[610px] text-lg leading-8 text-white/60">
                AkiGO is being designed with safety tools, support workflows,
                visibility, reporting, and platform controls for riders,
                drivers, couriers, and businesses.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#safety-concern" className={primaryButton}>
                  Report a Safety Concern
                  <ArrowRight size={18} />
                </a>

                <Link href="/about" className={secondaryButton}>
                  Learn about AkiGO
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: ShieldCheck, label: "Safety workflows" },
                  { icon: MapPinned, label: "Trip visibility" },
                  { icon: MessageCircle, label: "Communication" },
                  { icon: Headphones, label: "Support access" },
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

            {/* SAFETY CONTROL CENTER */}
            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="pointer-events-none absolute inset-12 rounded-full bg-[#96ed08]/10 blur-[120px]" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[linear-gradient(145deg,#0d0f0c_0%,#070707_68%)] p-6 shadow-[0_30px_100px_rgba(0,0,0,.58)]">
                <div className="pointer-events-none absolute right-[-6rem] top-[-6rem] size-72 rounded-full bg-[#96ed08]/[0.08] blur-[100px]" />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                        Safety control center
                      </p>
                      <h2 className="font-display mt-2 text-3xl font-bold">
                        Help when a journey needs attention.
                      </h2>
                    </div>

                    <div className="grid size-13 shrink-0 place-items-center rounded-full bg-[#96ed08] text-black">
                      <ShieldCheck size={25} />
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[
                      {
                        icon: PhoneCall,
                        title: "Emergency",
                        text: "Use local emergency services for immediate danger.",
                      },
                      {
                        icon: Route,
                        title: "Share journey",
                        text: "Share trip or delivery details with trusted contacts.",
                      },
                      {
                        icon: FileWarning,
                        title: "Report concern",
                        text: "Document safety or conduct issues for review.",
                      },
                      {
                        icon: Headphones,
                        title: "Contact support",
                        text: "Reach platform support for follow-up and assistance.",
                      },
                    ].map(({ icon: Icon, title, text }) => (
                      <article
                        key={title}
                        className="rounded-2xl border border-white/[0.08] bg-black/50 p-5"
                      >
                        <div className="grid size-10 place-items-center rounded-xl bg-[#96ed08]/10 text-[#96ed08]">
                          <Icon size={20} />
                        </div>

                        <h3 className="mt-4 font-bold text-white">{title}</h3>
                        <p className="mt-2 text-sm leading-6 text-white/44">
                          {text}
                        </p>
                      </article>
                    ))}
                  </div>

                  <div className="mt-4 rounded-2xl border border-[#96ed08]/18 bg-[#96ed08]/[0.05] p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        className="mt-0.5 shrink-0 text-[#96ed08]"
                        size={19}
                      />

                      <p className="text-sm leading-6 text-white/58">
                        AkiGO safety tools do not replace local emergency
                        services. Call the appropriate emergency number when
                        immediate help is required.
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-center text-xs text-white/28">
                    Illustrative safety-center preview. Available options can
                    vary by app, journey type, and launch market.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SAFETY PILLARS */}
        <section
          id="safety-pillars"
          aria-labelledby="safety-pillars-heading"
          className="scroll-mt-[88px] border-t border-white/[0.06] bg-[#050705] py-10 sm:py-12"
        >
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#96ed08]">
                AkiGO safety
              </p>
              <h2
                id="safety-pillars-heading"
                className="font-display mt-3 text-balance text-[clamp(2rem,3.5vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.05em] text-white"
              >
                Safety at <span className="text-[#96ed08]">every step.</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-balance text-base leading-6 text-white/75">
                Here’s how AkiGO supports riders, drivers, and couriers before,
                during, and after a trip.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-5">
              {safetyPillars.map(({ icon: Icon, image, alt, title, text }) => (
                <article
                  key={title}
                  className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0e100e]"
                >
                  <div className="aspect-[2.18] overflow-hidden">
                    <Image
                      src={image}
                      alt={alt}
                      width={680}
                      height={340}
                      loading="lazy"
                      unoptimized
                      className="size-full object-cover object-[center_35%]"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display flex items-center gap-2.5 text-xl font-bold leading-6 tracking-[-0.025em] text-white">
                      <Icon size={21} aria-hidden="true" className="shrink-0 text-[#96ed08]" />
                      {title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-[1.5] text-white/75">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* RIDER DRIVER DELIVERY */}
        <section
          aria-labelledby="safety-roles-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 lg:py-16"
        >
          <div className="site-container">
            <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-10">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#96ed08]">
                  Across the platform
                </p>
                <h2
                  id="safety-roles-heading"
                  className="font-display mt-3 text-balance text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.07] tracking-[-0.05em] text-white"
                >
                  Safety for riders, drivers, and deliveries.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-white/75 lg:pb-1 lg:text-lg">
                Different journeys need different tools, but they should all
                support visibility, communication, reporting, and access to
                help.
              </p>
            </div>

            <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-3">
              {[
                {
                  label: "Rider safety",
                  title: "Stay connected throughout the trip.",
                  image: "/images/safety-roles/rider.webp",
                  alt: "A passenger wearing a seat belt checks her phone in the back seat.",
                  icon: CarFront,
                  items: riderSafety,
                },
                {
                  label: "Driver safety",
                  title: "Tools built for real driving situations.",
                  image: "/images/safety-roles/driver.webp",
                  alt: "A driver looks ahead with both hands on the steering wheel.",
                  icon: UserCheck,
                  items: driverSafety,
                },
                {
                  label: "Delivery safety",
                  title: "Clear progress from pickup to drop-off.",
                  image: "/images/safety-roles/delivery.webp",
                  alt: "A courier hands a parcel to a customer at his front door.",
                  icon: PackageCheck,
                  items: deliverySafety,
                },
              ].map(({ label, title, image, alt, icon: Icon, items }) => (
                <article
                  key={label}
                  className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0e100e] sm:grid sm:grid-cols-2 sm:items-center lg:block"
                >
                  <div>
                    <Image
                      src={image}
                      alt={alt}
                      width={960}
                      height={480}
                      loading="lazy"
                      unoptimized
                      className="block h-auto w-full"
                    />
                    <div className="px-5 pt-5 sm:pb-5 lg:pb-0 xl:px-6 xl:pt-6">
                      <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#96ed08]">
                        <Icon size={19} aria-hidden="true" />
                        {label}
                      </p>
                      <h3 className="font-display mt-2.5 text-balance text-2xl font-bold leading-[1.14] tracking-[-0.035em] text-white xl:text-[1.7rem]">
                        {title}
                      </h3>
                    </div>
                  </div>
                  <ul className="mx-5 mt-5 space-y-3 border-t border-white/10 py-5 sm:mt-0 sm:border-t-0 lg:mt-5 lg:border-t xl:mx-6 xl:pb-6">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.4rem] text-white/80 xl:text-[0.9375rem]">
                        <span aria-hidden="true" className="mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full bg-[#96ed08] text-black">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* RESPONSE FLOW */}
        <section
          aria-labelledby="safety-reporting-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 lg:py-16"
        >
          <div className="site-container">
            <div className="mx-auto max-w-5xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#96ed08]">
                When something goes wrong
              </p>
              <h2
                id="safety-reporting-heading"
                className="font-display mt-3 text-balance text-[clamp(2rem,3.55vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.05em] text-white"
              >
                A clear path for reporting and <span className="whitespace-nowrap text-[#96ed08]">follow-up.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-[40rem] text-balance text-base leading-6 text-white/75">
                <strong className="mb-1 block font-bold text-white">
                  Immediate danger should be handled through local emergency services.
                </strong>{" "}
                Platform concerns can be documented through the appropriate AkiGO support or reporting workflow.
              </p>
            </div>

            <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-4 xl:gap-5">
              {responseFlow.map(({ number, icon: Icon, title, text, image, alt }) => (
                <li key={number} className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0e100e]">
                  <Image
                    src={image}
                    alt={alt}
                    width={756}
                    height={504}
                    loading="lazy"
                    unoptimized
                    className="block h-auto w-full"
                  />
                  <div className="p-5 lg:px-4 xl:px-5">
                    <div aria-hidden="true" className="flex items-center gap-3 text-[#96ed08]">
                      <span className="font-display text-2xl font-extrabold leading-none tracking-[-0.04em]">{number}</span>
                      <span className="h-px flex-1 bg-white/15" />
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display mt-4 text-balance text-xl font-bold leading-tight tracking-[-0.03em] text-white lg:text-lg xl:text-xl">
                      {title}
                    </h3>
                    <p className="mt-2 text-balance text-[0.9375rem] leading-[1.55] text-white/75">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PLATFORM PROTECTION */}
        <section
          aria-labelledby="safety-protection-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 lg:py-14"
        >
          <div className="site-container">
            <div className="grid gap-4 lg:grid-cols-[1.14fr_1fr] lg:items-end lg:gap-10">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#96ed08]">
                  Platform protection
                </p>
                <h2
                  id="safety-protection-heading"
                  className="font-display mt-3 text-balance text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.07] tracking-[-0.05em] text-white"
                >
                  Safety also depends on <span className="text-[#96ed08]">secure systems.</span>
                </h2>
              </div>
              <p className="max-w-xl text-pretty text-base leading-7 text-white/75 lg:pb-1 lg:text-lg">
                Account safety, access controls, protected backend workflows,
                document review, and activity visibility all contribute to a
                safer platform.
              </p>
            </div>

            <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-[1.55fr_1fr] lg:gap-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {platformControls.map(({ icon: Icon, title, text, image, alt }) => (
                  <article
                    key={title}
                    className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0c0f14]"
                  >
                    <Image
                      src={image}
                      alt={alt}
                      width={800}
                      height={400}
                      loading="lazy"
                      unoptimized
                      className="block h-auto w-full"
                    />
                    <div className="p-5">
                      <h3 className="font-display flex items-center gap-2.5 text-xl font-bold leading-6 tracking-[-0.025em] text-white">
                        <Icon size={20} aria-hidden="true" className="shrink-0 text-[#96ed08]" />
                        {title}
                      </h3>
                      <p className="mt-2 text-pretty text-[0.9375rem] leading-[1.5] text-white/75">{text}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex flex-col rounded-[1.5rem] border border-white/[0.12] bg-[linear-gradient(150deg,#161d0e,#0d0f0d_45%)] p-5 sm:p-7 xl:p-8">
                <div className="flex items-center gap-3">
                  <LockKeyhole size={21} aria-hidden="true" className="shrink-0 text-[#96ed08]" />
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                    Protected workflows
                  </p>
                </div>
                <h3 className="font-display mt-3 max-w-sm text-balance text-[1.75rem] font-bold leading-[1.12] tracking-[-0.04em] text-white xl:text-[2rem]">
                  Controlled access at every level.
                </h3>

                <ol className="my-5 grid flex-1 divide-y divide-white/10 border-y border-white/10">
                  {[
                    "Authenticated account access",
                    "Role and permission controls",
                    "Protected backend actions",
                    "Document and eligibility review",
                    "Restricted trip and delivery data",
                    "Audit and support workflows",
                  ].map((item, index) => (
                    <li key={item} className="flex items-center gap-3.5 py-3 text-[0.9375rem] font-semibold leading-6 text-white/90 sm:text-base">
                      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-[#96ed08]/35 bg-[#96ed08]/[0.04] text-sm font-bold text-[#96ed08]">
                        {index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>

                <p className="text-pretty text-sm leading-[1.55] text-white/70">
                  This section describes AkiGO’s intended safety architecture
                  and does not claim that risk can be eliminated completely.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EMERGENCY GUIDANCE */}
        <section
          aria-labelledby="immediate-safety-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 lg:py-14"
        >
          <div className="site-container">
            <div className="grid overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0d0e0d] lg:grid-cols-[0.96fr_1.04fr]">
              <div className="self-center px-5 py-7 sm:p-9 lg:px-7 lg:py-8 xl:p-10">
                <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  <AlertTriangle size={19} aria-hidden="true" />
                  Immediate safety
                </p>
                <h2
                  id="immediate-safety-heading"
                  className="font-display mt-5 text-[clamp(2.25rem,9vw,3.75rem)] font-extrabold leading-[1.03] tracking-[-0.055em] text-white"
                >
                  Your safety <span className="block text-[#96ed08]">comes first.</span>
                </h2>
                <p className="mt-5 max-w-lg text-base leading-[1.55] text-white/85 sm:text-lg">
                  In immediate danger? <strong className="text-white">Call 911 in the U.S.</strong>{" "}
                  Outside the U.S., call your local emergency number.
                </p>
                <p className="mt-2 max-w-lg text-pretty text-base leading-6 text-white/70">
                  AkiGO support is for non-emergency reports.
                </p>
                <div className="mt-6 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
                  <a
                    href="tel:911"
                    className="inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full bg-[#c82837] px-5 py-3 text-center lg:max-xl:px-4 text-[0.95rem] font-bold text-white transition-colors hover:bg-[#ad1e30] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <PhoneCall size={18} aria-hidden="true" />
                    Call 911 (U.S.)
                  </a>
                  <a
                    href="#safety-concern"
                    className="inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full bg-[#96ed08] px-5 py-3 text-center lg:max-xl:px-4 text-[0.95rem] font-bold text-black transition-colors hover:bg-[#adff28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Report a safety concern
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="relative aspect-[3/2] lg:aspect-auto">
                <Image
                  src="/images/safety/akigo-immediate-safety.webp"
                  alt="A rider calls for help on the sidewalk beside an AkiGO car as paramedics stand nearby."
                  width={1401}
                  height={934}
                  loading="lazy"
                  unoptimized
                  className="absolute inset-0 size-full object-cover"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#0d0e0d,transparent_12%)] lg:bg-[linear-gradient(to_right,#0d0e0d,transparent_13%)]" />
              </div>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {emergencyGuidance.map(({ title, icon: Icon, items }, index) => (
                <article key={title} className="rounded-[1.5rem] border border-white/10 bg-[#0d0e0d] p-5 sm:px-8 sm:py-7">
                  <h3 className="font-display flex items-center gap-3 text-[1.25rem] font-bold leading-tight tracking-[-0.035em] text-white sm:text-[1.55rem]">
                    <Icon
                      aria-hidden="true"
                      size={27}
                      className={index === 0 ? "shrink-0 text-[#ff717a]" : "shrink-0 text-[#96ed08]"}
                    />
                    {title}
                  </h3>
                  <ol className="mt-5 space-y-3.5">
                    {items.map((item, step) => (
                      <li key={item} className="flex items-start gap-3 text-base leading-6 text-white/80">
                        <span
                          aria-hidden="true"
                          className={index === 0
                            ? "grid size-6 shrink-0 place-items-center rounded-full bg-[#ff717a]/10 text-sm font-bold text-[#ff858d]"
                            : "grid size-6 shrink-0 place-items-center rounded-full bg-[#96ed08]/10 text-sm font-bold text-[#96ed08]"}
                        >
                          {step + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SAFETY CONCERN FORM */}
        <section
          id="safety-concern"
          aria-labelledby="safety-concern-heading"
          className="scroll-mt-28 border-t border-white/[0.06] bg-[#050505] py-10 sm:py-14 lg:py-16"
        >
          <div className="site-container grid items-start gap-6 sm:gap-8 lg:grid-cols-[0.83fr_1.17fr] lg:gap-10 xl:gap-14">
            <div className="grid min-w-0 grid-cols-[1fr_auto] items-center gap-x-4 gap-y-4 sm:gap-x-7 lg:block lg:pt-2">
              <div className="col-span-2 sm:col-span-1">
                <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.17em] text-[#96ed08]">
                  <ShieldCheck size={19} aria-hidden="true" />
                  Your safety matters
                </p>
                <h2
                  id="safety-concern-heading"
                  className="font-display mt-3 text-[clamp(2rem,9vw,3.2rem)] font-extrabold leading-[1.06] tracking-[-0.055em] text-white lg:text-[clamp(2.65rem,4.3vw,3.55rem)]"
                >
                  We’re here to <span className="text-[#96ed08]">help.</span>
                </h2>
              </div>

              <p className="col-start-1 text-[0.95rem] leading-6 text-white/75 sm:text-[1.0625rem] sm:leading-7 lg:mt-4">
                Use this form for non-emergency safety concerns. Tell us what happened so our team can review your report and help.
              </p>

              <div className="col-span-2 flex items-start gap-3 rounded-2xl border border-[#ff727b]/25 bg-[#ff5360]/[0.055] p-4 sm:col-span-1 lg:mt-6 lg:p-5">
                <AlertTriangle size={21} className="mt-0.5 shrink-0 text-[#ff8189]" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-bold tracking-[-0.01em] text-[#ff939a]">
                    In immediate danger?
                  </h3>
                  <p className="mt-1 text-[0.9375rem] leading-6 text-white/80">
                    Contact local emergency services now. Don’t wait for a reply from AkiGO.
                  </p>
                </div>
              </div>

              <Image
                src="/images/safety/akigo-safety-support.webp"
                alt="An AkiGO support specialist wearing a headset reviews a trip route."
                width={1080}
                height={1080}
                loading="lazy"
                unoptimized
                className="col-start-2 row-start-2 aspect-square h-auto w-[clamp(5.5rem,29vw,10rem)] rounded-2xl object-cover sm:row-span-3 sm:row-start-1 sm:w-[clamp(10rem,28vw,16rem)] sm:rounded-[1.5rem] lg:mt-6 lg:w-full"
              />

              <details className="col-span-2 border-b border-white/15 pb-3 text-[0.9375rem] leading-6 lg:hidden">
                <summary className="cursor-pointer rounded py-1 font-semibold text-[#96ed08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96ed08]">
                  Before you submit
                </summary>
                <p className="mt-2 text-white/75">
                  Add a trip, delivery or account reference if you have one. Describe what happened in order and what help you need. Keep relevant messages, photos or receipts for follow-up.
                </p>
              </details>

              <div className="mt-6 hidden rounded-[1.5rem] border border-white/10 bg-[#0d0e0d] p-6 lg:block">
                <h3 className="font-display text-[1.375rem] font-bold tracking-[-0.03em] text-white">
                  Before you submit
                </h3>
                <ul className="mt-4 space-y-3.5 text-base leading-6 text-white/75">
                  {[
                    "Include a trip, delivery or account reference if you have one.",
                    "Describe what happened in order, including when, where and who was involved.",
                    "Let us know what help you need.",
                    "Keep relevant messages, photos or receipts for follow-up.",
                  ].map((tip) => (
                    <li key={tip} className="flex items-start gap-3">
                      <Check size={18} strokeWidth={2.5} aria-hidden="true" className="mt-0.5 shrink-0 text-[#96ed08]" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <SafetyConcernForm />
          </div>
        </section>

        {/* CONTACT CTA */}
        <section
          aria-labelledby="safety-contact-title"
          className="border-t border-white/[0.06] bg-[#050505] py-10 text-white sm:py-14 lg:py-16"
        >
          <div className="site-container">
            <div className="relative isolate mx-auto max-w-xl overflow-hidden rounded-[1.5rem] border border-white/[0.14] bg-[#090e0b] sm:rounded-[2rem] lg:max-w-none">
              <div className="relative z-10 px-5 pt-7 pb-5 sm:px-10 sm:pt-10 sm:pb-8 lg:w-[55%] lg:p-11 lg:pr-3 xl:p-14 xl:pr-4">
                <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.18em] text-[#96ed08] sm:text-xs">
                  <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                  Contact AkiGO
                </p>
                <h2
                  id="safety-contact-title"
                  className="font-display mt-4 text-[clamp(1.625rem,7.8vw,3.125rem)] leading-[1.05] font-extrabold tracking-[-0.055em] lg:text-[clamp(2.875rem,4.55vw,3.5rem)]"
                >
                  Have a safety <span className="block text-[#96ed08]">question or concern?</span>
                </h2>
                <p className="mt-5 max-w-[29rem] text-base leading-6 text-pretty text-white/80 sm:text-lg sm:leading-7">
                  Use the form to ask a safety question or report a non-emergency issue with a ride or delivery.
                </p>
                <p className="mt-5 flex max-w-[31rem] items-start gap-2.5 text-[0.9375rem] leading-6 text-white/80">
                  <AlertTriangle aria-hidden="true" size={18} className="mt-[3px] shrink-0 text-[#ff939a]" />
                  <span><strong className="font-bold text-[#ffadaf]">In immediate danger?</strong> Call local emergency services now.</span>
                </p>
                <div className="mt-7 flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3">
                  <a
                    href="#safety-concern"
                    className={`${primaryButton} w-full text-center max-sm:px-3 max-sm:text-[0.9375rem] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto`}
                  >
                    Report a Safety Concern
                    <ArrowRight aria-hidden="true" size={18} className="shrink-0 -rotate-90" />
                  </a>
                  <Link
                    href="/launch-markets"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md text-[0.9375rem] font-bold text-white/90 underline-offset-4 hover:text-[#96ed08] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]"
                  >
                    View launch markets
                    <ArrowRight aria-hidden="true" size={17} />
                  </Link>
                </div>
              </div>
              <div className="relative aspect-[3/2] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[55%]">
                <Image
                  src="/images/safety/contact-rider.webp"
                  alt="A rider checks her phone on the sidewalk beside a parked AkiGO vehicle."
                  width={1536}
                  height={1024}
                  loading="lazy"
                  unoptimized
                  className="absolute inset-0 size-full object-cover object-[53%_center]"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#090e0b,transparent_14%)] lg:bg-[linear-gradient(90deg,#090e0b_0%,rgba(9,14,11,0.94)_9%,rgba(9,14,11,0.5)_22%,transparent_40%)]" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
