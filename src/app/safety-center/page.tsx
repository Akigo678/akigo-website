import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BellRing,
  CarFront,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  Eye,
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
} from "@/components/marketing";

const quickActions = [
  {
    icon: PhoneCall,
    title: "Emergency assistance",
    text: "Contact local emergency services when immediate help is required.",
    href: "#emergency-guidance",
  },
  {
    icon: Route,
    title: "Share your journey",
    text: "Share active trip or delivery details with a trusted contact.",
    href: "#journey-sharing",
  },
  {
    icon: FileWarning,
    title: "Report a concern",
    text: "Document a safety, conduct, pickup, delivery, or account concern.",
    href: "#incident-reporting",
  },
  {
    icon: Headphones,
    title: "Contact support",
    text: "Reach AkiGO for non-emergency platform support and follow-up.",
    href: "mailto:akigo678@gmail.com?subject=AkiGO%20Safety%20Support",
  },
];

const riderTools = [
  "Driver and vehicle information",
  "Pickup and trip progress",
  "Rider-driver communication",
  "Trip sharing",
  "Emergency safety workflow",
  "Incident and conduct reporting",
];

const driverTools = [
  "Trip and rider information",
  "Unsafe pickup reporting",
  "Emergency assistance workflow",
  "Active-trip sharing",
  "Safety check-in tools",
  "Incident reporting and support",
];

const deliveryTools = [
  "Pickup and courier visibility",
  "Customer-courier communication",
  "Drop-off confirmation",
  "Delivery issue reporting",
  "Journey sharing",
  "Support escalation",
];

const reportingSteps = [
  {
    number: "01",
    icon: AlertTriangle,
    title: "Choose the concern",
    text: "Select the safety, conduct, trip, delivery, payment, or account issue that best matches the situation.",
  },
  {
    number: "02",
    icon: FileWarning,
    title: "Provide accurate details",
    text: "Include relevant journey information, messages, photos, locations, and a clear description.",
  },
  {
    number: "03",
    icon: ShieldAlert,
    title: "Submit for review",
    text: "The report enters the appropriate AkiGO safety or support workflow.",
  },
  {
    number: "04",
    icon: MessageCircle,
    title: "Continue follow-up",
    text: "Respond to requests for additional information and preserve relevant evidence.",
  },
];

const trustedContactTools = [
  {
    icon: Users,
    title: "Trusted contacts",
    text: "Choose people who may receive journey information when sharing is enabled.",
  },
  {
    icon: Route,
    title: "Journey details",
    text: "Share available pickup, destination, driver, vehicle, and progress information.",
  },
  {
    icon: BellRing,
    title: "Safety check-ins",
    text: "Use available check-in workflows when a journey needs additional attention.",
  },
  {
    icon: LockKeyhole,
    title: "Controlled sharing",
    text: "Journey information should be shared only through intended safety and support workflows.",
  },
];

const privacyControls = [
  "Authenticated account access",
  "Role-based platform permissions",
  "Restricted trip and delivery information",
  "Protected backend actions",
  "Controlled document access",
  "Support and safety audit activity",
];

const faqItems = [
  {
    question: "What should I do during an immediate emergency?",
    answer:
      "Move to a safer location when possible and contact the appropriate local emergency service. AkiGO support is not a replacement for police, fire, ambulance, or other emergency responders.",
  },
  {
    question: "How do I report a rider, driver, courier, or delivery concern?",
    answer:
      "Use the available in-app report or support workflow and provide accurate journey details. Before active app support is available, contact AkiGO using the safety-support email on this page.",
  },
  {
    question: "Can I share my trip with another person?",
    answer:
      "AkiGO is designed to support journey sharing through the rider and driver experiences. Availability can depend on the app version, journey type, and launch market.",
  },
  {
    question: "Does AkiGO guarantee that every journey will be risk-free?",
    answer:
      "No platform can eliminate every risk. AkiGO is designed to provide visibility, controls, support, reporting, and continuous safety improvements.",
  },
  {
    question: "How is driver eligibility reviewed?",
    answer:
      "Driver activation depends on required identity, document, vehicle, insurance, background, and market-specific eligibility reviews.",
  },
];

export default function SafetyCenterPage() {
  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        {/* HERO */}
        <section
          aria-labelledby="safety-center-title"
          className="bg-[#060806] pt-[88px]"
        >
          <div className="relative isolate mx-auto max-w-[2200px]">
            <div className="relative aspect-[1672/941] w-full overflow-hidden sm:aspect-[2.15] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[62%]">
              <Image
                src="/images/safety-center/akigo-safety-verification.png"
                alt="A rider checks the AkiGO car’s plate while a driver shows his ID. A courier confirms a nearby delivery."
                width={1672}
                height={941}
                sizes="(min-width: 2200px) 1364px, (min-width: 1024px) 72vw, 100vw"
                preload
                className="block h-full w-full object-cover object-[right_35%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#060806_0%,rgba(6,8,6,.66)_8%,transparent_25%)] lg:bg-[linear-gradient(90deg,#060806_0%,rgba(6,8,6,.94)_5%,rgba(6,8,6,.68)_11%,transparent_19%)]"
              />
            </div>

            <div className="site-container relative lg:flex lg:min-h-[clamp(24rem,38vw,46rem)] lg:items-center">
              <div className="min-w-0 pt-3 pb-8 sm:pb-10 lg:w-[43%] lg:py-5 xl:py-8 2xl:py-10">
                <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[.18em] text-[#96ed08]">
                  <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                  AkiGO Safety Center
                </p>
                <h1
                  id="safety-center-title"
                  className="font-display mt-4 text-[clamp(2.25rem,10.6vw,3.875rem)] font-extrabold leading-[1.01] tracking-[-.055em] text-white lg:max-xl:mt-3 lg:max-xl:text-[4.5vw] xl:text-[min(4.8vw,4.5rem)]"
                >
                  Your safety.{" "}
                  <span className="block">Our priority.</span>{" "}
                  <span className="block text-[#96ed08]">Every journey.</span>
                </h1>
                <p className="mt-4 max-w-[36rem] text-pretty text-base leading-[1.55] text-[#d4d8d3] lg:max-w-[98%] lg:max-xl:mt-3 lg:max-xl:leading-[1.45] xl:mt-5 xl:text-[1.0625rem]">
                  Find emergency guidance, journey-sharing tools, reporting
                  workflows, platform protections, and support information for
                  riders, drivers, couriers, and businesses.
                </p>
                <p className="mt-4 flex max-w-[34rem] items-start gap-2.5 text-pretty text-sm font-semibold leading-[1.5] text-white lg:max-xl:mt-3">
                  <AlertTriangle size={18} aria-hidden="true" className="mt-px shrink-0 text-[#96ed08]" />
                  In immediate danger, contact local emergency services.
                </p>
                <div className="mt-6 flex flex-col gap-3 min-[33rem]:flex-row min-[33rem]:flex-wrap lg:max-xl:mt-4">
                  <a
                    href="mailto:akigo678@gmail.com?subject=AkiGO%20Safety%20Support"
                    className={`${primaryButton} lg:px-4 lg:text-sm xl:px-6 xl:text-base motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                  >
                    Contact safety support
                    <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                  </a>
                  <Link
                    href="/help"
                    className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/45 bg-[#111511] px-6 py-3 font-bold text-white hover:border-[#96ed08] hover:bg-[#192115] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] motion-safe:transition-colors lg:px-4 lg:text-sm xl:px-6 xl:text-base"
                  >
                    <CircleHelp size={18} aria-hidden="true" className="shrink-0" />
                    Visit Help Center
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/[.12] bg-[#0b0e0b]">
            <nav
              aria-label="Safety Center topics"
              className="site-container grid grid-cols-2 gap-px bg-white/[.12] lg:grid-cols-4"
            >
              {[
                { icon: PhoneCall, label: "Emergency guidance", href: "#emergency-guidance" },
                { icon: Route, label: "Journey sharing", href: "#journey-sharing" },
                { icon: FileWarning, label: "Incident reporting", href: "#incident-reporting" },
                { icon: Headphones, label: "Safety support", href: "#safety-support" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="group relative flex min-w-0 flex-col items-start gap-2 bg-[#0b0e0b] px-3 py-4 text-sm font-bold leading-snug text-white hover:bg-[#141b10] focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#96ed08] min-[35rem]:flex-row min-[35rem]:items-center min-[35rem]:gap-3 min-[35rem]:px-4 min-[35rem]:py-6 min-[35rem]:text-base lg:py-7 lg:text-[.9375rem] xl:px-5 xl:text-base"
                >
                  <Icon className="size-[1.375rem] shrink-0 text-[#96ed08] sm:size-6" aria-hidden="true" />
                  <span>{label}</span>
                  <ArrowRight
                    aria-hidden="true"
                    size={17}
                    className="absolute top-4 right-3 shrink-0 rotate-90 text-white/60 group-hover:text-[#96ed08] motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5 min-[35rem]:static min-[35rem]:ml-auto"
                  />
                </a>
              ))}
            </nav>

            {/* SAFETY DASHBOARD */}
            <div className="hidden">
              <div className="pointer-events-none absolute inset-12 rounded-full bg-[#96ed08]/10 blur-[120px]" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[linear-gradient(145deg,#0d0f0c_0%,#070707_68%)] p-6 shadow-[0_30px_100px_rgba(0,0,0,.58)]">
                <div className="pointer-events-none absolute right-[-6rem] top-[-6rem] size-72 rounded-full bg-[#96ed08]/[0.08] blur-[100px]" />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                        Active journey safety
                      </p>
                      <h2 className="font-display mt-2 text-3xl font-bold">
                        Important actions, clearly organized.
                      </h2>
                    </div>

                    <div className="grid size-13 shrink-0 place-items-center rounded-full bg-[#96ed08] text-black">
                      <ShieldCheck size={25} />
                    </div>
                  </div>

                  <div className="mt-6 rounded-[1.5rem] border border-[#96ed08]/18 bg-black/55 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#96ed08]">
                          Journey status
                        </p>
                        <p className="mt-2 text-lg font-bold text-white">
                          Safety tools available
                        </p>
                      </div>

                      <span className="rounded-full border border-[#96ed08]/25 bg-[#96ed08]/10 px-3 py-1.5 text-xs font-bold text-[#96ed08]">
                        Active
                      </span>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {[
                        { icon: PhoneCall, label: "Emergency" },
                        { icon: Route, label: "Share journey" },
                        { icon: MessageCircle, label: "Contact" },
                        { icon: FileWarning, label: "Report issue" },
                      ].map(({ icon: Icon, label }) => (
                        <div
                          key={label}
                          className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"
                        >
                          <div className="grid size-10 place-items-center rounded-xl bg-[#96ed08]/10 text-[#96ed08]">
                            <Icon size={19} />
                          </div>
                          <span className="text-sm font-semibold text-white/68">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-white/[0.08] bg-black/45 p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        className="mt-0.5 shrink-0 text-[#96ed08]"
                        size={19}
                      />
                      <p className="text-sm leading-6 text-white/55">
                        For immediate danger, contact the appropriate local
                        emergency service first.
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-center text-xs text-white/28">
                    Illustrative Safety Center preview. Available actions can
                    vary by app, journey type, and market.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section
          id="quick-actions"
          aria-labelledby="actions-title"
          className="scroll-mt-28 border-t border-white/[0.08] py-12 sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto max-w-[46rem] text-center">
              <p className="flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span className="h-px w-7 bg-current" />
                Quick safety actions
                <span className="h-px w-7 bg-current" />
              </p>
              <h2 id="actions-title" className="font-display mt-3 text-3xl font-bold tracking-[-0.045em] text-balance sm:text-4xl lg:text-5xl">
                Choose the action that matches the situation.
              </h2>
            </div>
            <div className="mt-8 grid gap-3 sm:mt-11 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {quickActions.map(({ title, text, href }, index) => {
                const [image, action] = [
                  ["emergency-assistance.webp", "View emergency guidance"],
                  ["share-journey.webp", "See how sharing works"],
                  ["report-concern.webp", "View reporting steps"],
                  ["contact-support.webp", "Email support"],
                ][index];
                return (
                  <a
                    key={href}
                    href={href}
                    className="group grid min-w-0 grid-cols-[28%_1fr] items-start overflow-hidden rounded-2xl border border-white/10 bg-[#0e110f] p-3 transition-colors hover:border-[#96ed08]/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] sm:flex sm:flex-col sm:rounded-3xl sm:p-0"
                  >
                    <Image
                      src={`/images/safety-center/guide/${image}`}
                      width={756}
                      height={504}
                      alt=""
                      unoptimized
                      className="aspect-square w-full rounded-xl object-cover sm:aspect-[3/2] sm:rounded-none"
                    />
                    <div className="flex min-w-0 flex-1 flex-col self-stretch py-0.5 pl-3 sm:p-5 lg:max-xl:p-4">
                      <h3 className="font-display text-lg leading-tight font-bold tracking-[-0.025em] sm:text-[1.35rem] lg:max-xl:text-[1.15rem]">
                        {title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-5 text-[#c2cac6] sm:text-[0.975rem] sm:leading-6">{text}</p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-[0.82rem] leading-5 font-bold text-[#96ed08] sm:mt-6 sm:text-sm lg:max-xl:text-[0.81rem]">
                        {action}
                        <ArrowRight aria-hidden="true" size={16} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* RIDER DRIVER DELIVERY */}
        <section aria-labelledby="tools-title" className="border-y border-white/[0.07] bg-[#0a0d0b] py-14 sm:py-20">
          <div className="site-container">
            <div className="grid items-end gap-4 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
              <div>
                <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  <span className="h-px w-7 bg-current" />
                  Safety across AkiGO
                </p>
                <h2 id="tools-title" className="font-display mt-3 text-3xl font-bold tracking-[-0.045em] text-balance sm:text-4xl lg:text-5xl">
                  Tools for riders, drivers, and deliveries.
                </h2>
              </div>
              <p className="max-w-2xl text-base leading-7 text-[#c2cac6] sm:text-lg sm:leading-8">
                Each AkiGO experience has different safety needs, but all are
                designed around visibility, communication, reporting, and
                responsible access.
              </p>
            </div>
            <div className="mt-9 grid gap-8 sm:mt-12 lg:grid-cols-3 lg:gap-6">
              {[
                { label: "Rider safety", title: "Stay informed throughout the ride.", image: "rider-safety.webp", tools: riderTools },
                { label: "Driver safety", title: "Support for real driving situations.", image: "driver-safety.webp", tools: driverTools },
                { label: "Delivery safety", title: "Visibility from pickup to drop-off.", image: "delivery-safety.webp", tools: deliveryTools },
              ].map(({ label, title, image, tools }) => (
                <article key={label} className="grid content-start gap-6 sm:grid-cols-[42%_1fr] lg:grid-cols-1">
                  <Image
                    src={`/images/safety-center/guide/${image}`}
                    width={756}
                    height={504}
                    alt=""
                    unoptimized
                    className="w-full rounded-2xl object-cover sm:sticky sm:top-28 lg:static"
                  />
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#96ed08]">{label}</p>
                    <h3 className="font-display mt-2 text-2xl leading-tight font-bold tracking-[-0.035em] text-balance sm:text-[1.65rem]">{title}</h3>
                    <ul className="mt-5 space-y-2.5">
                      {tools.map((tool) => (
                        <li key={tool} className="flex items-start gap-3 text-base leading-6 text-[#d6ddd8]">
                          <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-1 shrink-0 text-[#96ed08]" />
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* REPORTING */}
        <section
          id="incident-reporting"
          aria-labelledby="report-title"
          className="scroll-mt-28 py-14 sm:py-20"
        >
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span className="h-px w-7 bg-current" />
                Incident reporting
                <span className="h-px w-7 bg-current" />
              </p>
              <h2 id="report-title" className="font-display mt-3 text-3xl font-bold tracking-[-0.045em] text-balance sm:text-4xl lg:text-5xl">
                Report concerns clearly and accurately.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-pretty text-[#c2cac6]">
                Reports should include enough information to support appropriate
                review and follow-up without exposing passwords or complete
                payment-card details.
              </p>
            </div>
            <ol className="mt-9 grid gap-x-5 gap-y-9 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
              {reportingSteps.map(({ number, title, text }, index) => (
                <li key={number}>
                  <Image
                    src={`/images/safety-center/guide/${["choose-concern.webp", "gather-details.webp", "submit-report.webp", "follow-up.webp"][index]}`}
                    width={756}
                    height={504}
                    alt=""
                    unoptimized
                    className="w-full rounded-2xl"
                  />
                  <div className="mt-5 flex items-center gap-3" aria-hidden="true">
                    <span className="flex size-9 items-center justify-center rounded-full bg-[#96ed08] text-sm font-extrabold text-black tabular-nums">{number}</span>
                    <span className="h-px flex-1 bg-[#96ed08]/30" />
                  </div>
                  <h3 className="font-display mt-4 text-xl leading-tight font-bold tracking-[-0.025em] lg:max-xl:text-lg">{title}</h3>
                  <p className="mt-2 text-[0.975rem] leading-6 text-[#c2cac6]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* JOURNEY SHARING */}
        <section
          id="journey-sharing"
          aria-labelledby="sharing-title"
          className="scroll-mt-28 border-y border-white/[0.07] bg-[#090c0a] py-14 sm:py-20"
        >
          <div className="site-container grid items-center gap-10 lg:grid-cols-[1fr_1.07fr] lg:gap-14 xl:gap-20">
            <div>
              <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span className="h-px w-7 bg-current" />
                Journey sharing
              </p>
              <h2 id="sharing-title" className="font-display mt-3 text-3xl font-bold tracking-[-0.045em] text-balance sm:text-4xl lg:text-5xl">
                Keep trusted people informed.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#c2cac6]">
                Journey-sharing tools are designed to help riders and drivers
                share relevant trip or delivery information with trusted
                contacts.
              </p>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                {trustedContactTools.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex items-start gap-4">
                    <Icon size={24} aria-hidden="true" className="mt-0.5 shrink-0 text-[#96ed08]" />
                    <div>
                      <h3 className="text-lg leading-6 font-bold">{title}</h3>
                      <p className="mt-1 text-[0.975rem] leading-6 text-[#c2cac6]">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="overflow-hidden rounded-3xl border border-white/10 bg-[#101512]">
              <Image
                src="/images/safety-center/guide/trusted-contact.webp"
                width={756}
                height={504}
                alt=""
                unoptimized
                className="aspect-[2.15/1] w-full object-cover object-[center_34%]"
              />
              <div className="p-5 sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#96ed08]">Trusted contact preview</p>
                <h3 className="font-display mt-2 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">Shared only when enabled.</h3>
                <ol className="mt-4 divide-y divide-white/10">
                  {[
                    "Active journey status",
                    "Pickup and destination information",
                    "Driver or courier progress",
                    "Vehicle and account information where applicable",
                    "Important safety updates",
                    "Journey completion status",
                  ].map((item, index) => (
                    <li key={item} className="flex items-start gap-3 py-3 text-[0.95rem] leading-6 text-[#e0e7e0] last:pb-0">
                      <span aria-hidden="true" className="w-5 shrink-0 text-sm leading-6 font-bold text-[#96ed08] tabular-nums">{index + 1}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </section>

        {/* PRIVACY */}
        <section className="py-14 sm:py-20">
          <div className="site-container grid gap-6 lg:grid-cols-2">
            {[
              {
                label: "Privacy and access",
                title: "Safety information should remain protected.",
                text: "Safety, journey, document, and account information should be available only to authorized participants and systems.",
                image: "privacy.webp",
                items: privacyControls,
                icon: LockKeyhole,
              },
              {
                label: "Eligibility and review",
                title: "Access depends on responsible review.",
                text: "Driver and business participation can depend on identity, document, vehicle, eligibility, compliance, and market requirements.",
                image: "eligibility.webp",
                items: [
                  "Identity and account review",
                  "Driver-license and vehicle review",
                  "Insurance and required documents",
                  "Background and eligibility checks",
                  "Business and operational review",
                ],
                icon: BadgeCheck,
              },
            ].map(({ label, title, text, image, items, icon: Icon }) => (
              <article key={label} className="overflow-hidden rounded-3xl border border-white/10 bg-[#0d100e]">
                <Image
                  src={`/images/safety-center/guide/${image}`}
                  width={756}
                  height={504}
                  alt=""
                  unoptimized
                  className="aspect-[1.65/1] w-full object-cover object-center"
                />
                <div className="p-5 sm:p-8">
                  <p className="flex items-center gap-2.5 text-xs leading-5 font-extrabold uppercase tracking-[0.15em] text-[#96ed08]">
                    <Icon aria-hidden="true" size={19} className="shrink-0" />
                    {label}
                  </p>
                  <h2 className="font-display mt-3 text-[1.7rem] leading-[1.12] font-bold tracking-[-0.035em] text-balance sm:text-[2rem]">{title}</h2>
                  <p className="mt-4 text-base leading-7 text-[#c2cac6]">{text}</p>
                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[0.975rem] leading-6 text-[#e0e7e0]">
                        <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-1 shrink-0 text-[#96ed08]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EMERGENCY */}
        <section
          id="emergency-guidance"
          aria-labelledby="emergency-title"
          className="scroll-mt-28 border-y border-[#ff956c]/20 bg-[#130f0d] py-12 sm:py-16"
        >
          <div className="site-container grid gap-y-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-16">
            <div>
              <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#ffab89]">
                <AlertTriangle aria-hidden="true" size={21} className="shrink-0" />
                Emergency guidance
              </p>
              <h2 id="emergency-title" className="font-display mt-3 text-3xl leading-[1.06] font-bold tracking-[-0.04em] text-balance sm:text-[2.6rem]">
                Immediate danger requires immediate action.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-[#ddd5ce]">
                AkiGO support is not a replacement for police, fire,
                ambulance, or other local emergency services.
              </p>
            </div>
            <ul className="divide-y divide-white/15 border-y border-white/15 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
              {[
                "Move to a safer location when possible",
                "Contact the appropriate local emergency service",
                "Use the in-app safety workflow when available",
                "Share accurate journey and location information",
                "Preserve relevant messages or evidence",
                "Contact AkiGO afterward for platform follow-up",
              ].map((item, index) => (
                <li
                  key={item}
                  className={`flex items-start gap-3 py-3.5 text-base leading-6 sm:gap-4 sm:py-5 sm:text-lg sm:leading-7 ${index < 2 ? "font-bold text-white" : "text-[#e5ded7]"}`}
                >
                  <Check aria-hidden="true" size={21} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#ffab89]" />
                  {item}
                </li>
              ))}
            </ul>
            <Image
              src="/images/safety-center/guide/emergency-guidance.webp"
              width={756}
              height={504}
              alt=""
              unoptimized
              className="aspect-[2.28/1] w-full rounded-2xl object-cover object-[center_58%] lg:col-start-1"
            />
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="questions-title" className="py-14 sm:py-20 lg:py-24">
          <div className="site-container grid items-start gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
            <div>
              <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span className="h-px w-7 bg-current" />
                Safety questions
              </p>
              <h2 id="questions-title" className="font-display mt-3 text-3xl font-bold tracking-[-0.045em] text-balance sm:text-4xl lg:text-5xl">
                Important answers about AkiGO safety.
              </h2>
            </div>
            <div className="divide-y divide-white/15 border-y border-white/15">
              {faqItems.map(({ question, answer }) => (
                <details key={question} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 text-base leading-6 font-bold hover:text-[#96ed08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] sm:text-lg sm:leading-7 [&::-webkit-details-marker]:hidden">
                    {question}
                    <ChevronRight size={20} aria-hidden="true" className="shrink-0 text-[#96ed08] group-open:rotate-90 motion-safe:transition-transform" />
                  </summary>
                  <p className="pb-6 text-base leading-7 text-[#c2cac6] sm:pr-9">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="safety-support"
          className="scroll-mt-28 border-t border-white/[0.06] py-16 sm:py-20"
        >
          <div className="site-container">
            <div className="relative isolate grid items-center overflow-hidden rounded-3xl border border-[#96ed08]/25 bg-[#0b150f] lg:grid-cols-[55%_45%]">
              <div className="relative z-10 px-5 py-7 sm:px-10 sm:py-10 lg:pr-2 xl:py-12 xl:pl-12">
                <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  <span className="h-px w-7 bg-current" />
                  Safety support
                </p>
                <h2 className="font-display mt-3 text-3xl leading-[1.08] font-bold tracking-[-0.04em] text-balance sm:text-[2.6rem]">
                  Have a non-emergency safety concern?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-[#d2dcd6]">
                  Contact AkiGO with the relevant account, trip, delivery, or
                  incident details. Do not include passwords or complete
                  payment-card information.
                </p>
                <a
                  href="mailto:akigo678@gmail.com?subject=AkiGO%20Safety%20Support"
                  className={`${primaryButton} mt-6 max-w-full text-center text-sm sm:text-base`}
                >
                  Contact safety support
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                </a>
              </div>
              <div className="relative self-stretch">
                <Image
                  src="/images/safety-center/guide/safety-support.webp"
                  width={756}
                  height={504}
                  alt=""
                  unoptimized
                  className="aspect-[1.9/1] w-full object-cover object-[center_28%] lg:absolute lg:inset-0 lg:h-full"
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0b150f,transparent_18%)] lg:bg-[linear-gradient(90deg,#0b150f,transparent_27%)]" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
