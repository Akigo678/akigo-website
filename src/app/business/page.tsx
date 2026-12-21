import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Check,
  ClipboardList,
  FileText,
  HeartPulse,
  Hotel,
  MapPinned,
  PackageCheck,
  Route,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  Users,
  UtensilsCrossed,
} from "lucide-react";

import {
  MarketingLayout,
  primaryButton,
  secondaryButton,
} from "@/components/marketing";
import { BusinessInterestForm } from "./BusinessInterestForm";
import { getPublishedHomepage } from "@/lib/website/homepage";

const industries = [
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    text: "Arrange pickup and delivery for eligible meals as orders come in.",
    image: "/images/business-solutions/restaurants.webp",
    alt: "A chef hands a packed meal to a courier at the restaurant counter.",
  },
  {
    icon: Store,
    title: "Retail",
    text: "Send online and in-store orders from your shop to nearby customers.",
    image: "/images/business-solutions/retail.webp",
    alt: "A boutique owner packs a sweater for a customer.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    text: "Coordinate approved rides and deliveries for your clinic or care team.",
    image: "/images/business-solutions/healthcare.webp",
    alt: "A healthcare worker walks with a visitor to a waiting car.",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    text: "Schedule guest rides and arrange deliveries to and from your hotel.",
    image: "/images/business-solutions/hospitality.webp",
    alt: "A hotel attendant helps a guest with her luggage beside an SUV.",
  },
  {
    icon: FileText,
    title: "Professional services",
    text: "Send approved documents and time-sensitive materials between offices.",
    image: "/images/business-solutions/professional-services.webp",
    alt: "An office manager hands a sealed envelope to a courier.",
  },
  {
    icon: Building2,
    title: "Local organizations",
    text: "Plan regular supply runs or request a ride for a community event.",
    image: "/images/business-solutions/local-organizations.webp",
    alt: "Volunteers unload boxes of school supplies at a community center.",
  },
];

const capabilities = [
  {
    icon: PackageCheck,
    title: "On-demand delivery",
    text: "Request a local pickup as soon as an eligible order is ready.",
    image: "/images/business-capabilities/on-demand-delivery.webp",
    alt: "A courier carries a parcel on a lime-green scooter.",
  },
  {
    icon: CalendarClock,
    title: "Scheduled service",
    text: "Plan rides and deliveries around appointments and business hours.",
    image: "/images/business-capabilities/scheduled-service.webp",
    alt: "A desk calendar with a date checked off beside a clock.",
  },
  {
    icon: MapPinned,
    title: "Live visibility",
    text: "Check pickup status, follow the route, and see when the trip is complete.",
    image: "/images/business-capabilities/live-visibility.webp",
    alt: "A car follows a highlighted route to a pin on a city map.",
  },
  {
    icon: Users,
    title: "Team access",
    text: "Manage access for approved team members by role and location.",
    image: "/images/business-capabilities/team-access.webp",
    alt: "Three coworkers stand behind a padlock that represents team permissions.",
  },
];

const onboardingSteps = [
  {
    number: "01",
    title: "Share your needs",
    text: "Tell us what your business does, where you operate, and which services you need.",
    image: "/images/business-onboarding/business.webp",
    alt: "A florist fills out a business interest form on her laptop at the shop.",
  },
  {
    number: "02",
    title: "We review your plan",
    text: "We check whether AkiGO can cover your routes and meet your pickup and delivery times.",
    image: "/images/business-onboarding/review.webp",
    alt: "An AkiGO team member traces a delivery route on a local map.",
  },
  {
    number: "03",
    title: "Set up your account",
    text: "Add approved team members, locations, request types, and support contacts.",
    image: "/images/business-onboarding/setup.webp",
    alt: "The florist chooses which team members can access the account.",
  },
  {
    number: "04",
    title: "Start using AkiGO",
    text: "Once your account is active and your market is open, request your first ride or delivery.",
    image: "/images/business-onboarding/launch.webp",
    alt: "The florist hands a bouquet to a courier outside her shop.",
  },
];

const managementItems = [
  "Request and order visibility",
  "Pickup and drop-off progress",
  "Scheduled service tracking",
  "Team and location organization",
  "Support and issue reporting",
  "Business account activity",
];

const useCases = [
  {
    icon: Truck,
    title: "Local fulfillment",
    text: "Coordinate eligible customer orders and last-mile delivery needs.",
  },
  {
    icon: Route,
    title: "Recurring logistics",
    text: "Support repeat routes and scheduled operational activity.",
  },
  {
    icon: ClipboardList,
    title: "Business requests",
    text: "Organize transportation and delivery requests from one account.",
  },
  {
    icon: ShieldCheck,
    title: "Operational support",
    text: "Access business support and issue-resolution workflows when needed.",
  },
];

export default async function BusinessPage() {
  const published = await getPublishedHomepage();
  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        {/* HERO */}
        <section className="relative overflow-hidden pt-[88px]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_73%_23%,rgba(150,237,8,0.09),transparent_34%)]" />
          <div className="pointer-events-none absolute left-[-15rem] top-16 h-[34rem] w-[34rem] rounded-full bg-[#96ed08]/[0.04] blur-[145px]" />

          <div className="site-container relative z-10 grid min-h-[680px] items-center gap-14 py-14 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.025] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#96ed08]">
                <span className="size-2 rounded-full bg-[#96ed08] shadow-[0_0_14px_rgba(150,237,8,.9)]" />
                AkiGO for business
              </div>

              <h1 className="font-display mt-6 max-w-[760px] text-5xl font-extrabold leading-[0.96] tracking-[-0.06em] sm:text-6xl lg:text-[5.1rem]">
                Mobility and delivery,
                <br />
                <span className="text-[#96ed08]">built for business.</span>
              </h1>

              <p className="mt-6 max-w-[610px] text-lg leading-8 text-white/60">
                Partner with AkiGO for restaurant delivery, courier services,
                scheduled transportation, and flexible local logistics.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link href="/partners" className={primaryButton}>
                  Partner with AkiGO
                  <ArrowRight size={18} />
                </Link>

                <Link href="/deliver" className={secondaryButton}>
                  Explore delivery
                  <ArrowRight size={18} />
                </Link>

                <Link href="/faq/business" className={secondaryButton}>
                  Business FAQ
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: PackageCheck, label: "Delivery workflows" },
                  { icon: CalendarClock, label: "Scheduled service" },
                  { icon: MapPinned, label: "Live visibility" },
                  { icon: Users, label: "Team access" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4"
                  >
                    <Icon className="text-[#96ed08]" size={21} />
                    <p className="mt-3 text-sm font-semibold text-white/72">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[560px]">
              <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-[#111] shadow-[0_30px_100px_rgba(0,0,0,.4)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={published.businessHeroImage || "/images/business-visuals/business-partnership.png"}
                    alt="AkiGO courier and local restaurant owner partnering for deliveries"
                    fill
                    unoptimized
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 560px"
                  />
                </div>
                <div className="border-t border-white/10 bg-[#0e0e0e] p-6 sm:p-7">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">Built for local business</p>
                  <h2 className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl">One platform. More possibilities.</h2>
                  <p className="mt-3 text-sm leading-6 text-white/60">Support your team, serve your customers, and keep eligible deliveries and transportation organized.</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Restaurants", "Retail", "Healthcare", "Hospitality", "Local business"].map((industry) => (
                      <span key={industry} className="rounded-full border border-[#96ed08]/25 bg-[#96ed08]/10 px-3 py-1.5 text-xs font-semibold text-[#b8fb61]">{industry}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section
          aria-labelledby="business-solutions-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-10 text-white sm:py-12"
        >
          <div className="site-container">
            <div className="mx-auto max-w-5xl text-center">
              <p className="flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                Business solutions
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
              </p>
              <h2
                id="business-solutions-heading"
                className="font-display mt-3 text-balance text-[2.125rem] font-extrabold leading-[1.07] tracking-[-0.05em] sm:text-[clamp(2.5rem,4vw,3.25rem)]"
              >
                Built for organizations that <span className="text-[#96ed08]">move locally.</span>
              </h2>
              <p className="mx-auto mt-3 max-w-3xl text-balance text-base leading-7 text-white/75 sm:text-lg">
                See how AkiGO can help your team arrange rides, deliver orders, and move supplies.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map(({ icon: Icon, image, alt, title, text }) => (
                <article
                  key={title}
                  className="min-w-0 overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#101110]"
                >
                  <div className="relative">
                    <Image
                      src={image}
                      alt={alt}
                      width={1008}
                      height={504}
                      loading="lazy"
                      unoptimized
                      className="block h-auto w-full"
                    />
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[15%] bg-[linear-gradient(transparent,#101110)]" />
                  </div>
                  <div className="px-5 pb-5 pt-4 xl:px-6 xl:pb-6">
                    <h3 className="font-display flex items-center gap-2.5 text-[1.35rem] font-bold leading-tight tracking-[-0.03em] xl:text-2xl">
                      <Icon size={22} aria-hidden="true" className="shrink-0 text-[#96ed08]" />
                      {title}
                    </h3>
                    <p className="mt-2 text-pretty text-base leading-6 text-white/75">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section
          aria-labelledby="business-capabilities-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16"
        >
          <div className="site-container">
            <div className="grid gap-4 lg:grid-cols-[1fr_0.94fr] lg:items-end lg:gap-12">
              <div>
                <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                  Platform capabilities
                </p>
                <h2
                  id="business-capabilities-heading"
                  className="font-display mt-3 text-balance text-[2.125rem] font-extrabold leading-[1.07] tracking-[-0.05em] sm:text-5xl xl:text-[3.25rem]"
                >
                  Flexible tools for <span className="text-[#96ed08]">local operations.</span>
                </h2>
              </div>
              <p className="max-w-2xl text-pretty text-base leading-7 text-white/75 sm:text-lg lg:pb-1">
                Available services and account features depend on your market
                and what AkiGO has approved for your business.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 min-[72rem]:grid-cols-4">
              {capabilities.map(({ icon: Icon, image, alt, title, text }) => (
                <article
                  key={title}
                  className="min-w-0 overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#101110]"
                >
                  <Image
                    src={image}
                    alt={alt}
                    width={762}
                    height={508}
                    loading="lazy"
                    unoptimized
                    className="block h-auto w-full"
                  />
                  <div className="p-5">
                    <h3 className="font-display flex items-center gap-2 text-xl font-bold leading-tight tracking-[-0.03em] xl:text-[1.3125rem]">
                      <Icon size={21} aria-hidden="true" className="shrink-0 text-[#96ed08]" />
                      {title}
                    </h3>
                    <p className="mt-2.5 text-pretty text-base leading-6 text-white/75">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ONBOARDING */}
        <section
          aria-labelledby="business-onboarding-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-10 text-white sm:py-12"
        >
          <div className="site-container">
            <div className="mx-auto max-w-5xl text-center">
              <p className="flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                Business onboarding
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
              </p>
              <h2
                id="business-onboarding-heading"
                className="font-display mt-3 text-balance text-[2.125rem] font-extrabold leading-[1.07] tracking-[-0.05em] sm:text-[clamp(2.5rem,4vw,3.25rem)]"
              >
                A clear path from <span className="text-[#96ed08]">interest to launch.</span>
              </h2>
              <p className="mx-auto mt-3 max-w-3xl text-balance text-base leading-7 text-white/75 sm:text-lg">
                Getting started depends on the services you need, how your business
                operates, and what’s available in your area.
              </p>
            </div>

            <ol role="list" className="mt-8 grid gap-5 sm:grid-cols-2 min-[72rem]:grid-cols-4">
              {onboardingSteps.map(({ number, title, text, image, alt }) => (
                <li
                  key={number}
                  className="min-w-0 overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#101110]"
                >
                  <div className="relative">
                    <Image
                      src={image}
                      alt={alt}
                      width={762}
                      height={508}
                      loading="lazy"
                      unoptimized
                      className="block h-auto w-full"
                    />
                    <span className="absolute -bottom-5 left-5 grid size-10 place-items-center rounded-full bg-[#96ed08] text-base font-extrabold tabular-nums text-black ring-4 ring-[#101110]">
                      <span className="sr-only">Step </span>{number}
                    </span>
                  </div>
                  <div className="px-5 pb-5 pt-8">
                    <h3 className="font-display text-xl font-bold leading-tight tracking-[-0.03em] xl:text-[1.3125rem]">
                      {title}
                    </h3>
                    <p className="mt-2 text-pretty text-base leading-6 text-white/75">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex justify-center">
              <a
                href="#business-interest"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#96ed08] px-6 py-3 text-center text-base font-bold text-black transition-colors hover:bg-[#afff2c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]"
              >
                Share your business needs
                <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
              </a>
            </div>
          </div>
        </section>

        {/* MANAGEMENT */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#0b0b0b]">
              <div className="relative aspect-[16/9] w-full">
                <Image src={published.businessManagementImage || "/images/business-visuals/business-operations.png"} alt="AkiGO business partner reviewing local logistics with a team member" fill unoptimized className="object-cover" sizes="(max-width: 1024px) 100vw, 700px" />
              </div>
              <div className="p-7">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  Business management
                </p>

                <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em]">
                  Keep local activity organized.
                </h2>

                <div className="mt-8 space-y-4">
                  {managementItems.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-black/45 p-4"
                    >
                      <div className="grid size-9 shrink-0 place-items-center rounded-full border border-[#96ed08]/35 text-sm font-extrabold text-[#96ed08]">
                        {index + 1}
                      </div>

                      <p className="font-semibold text-white/72">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Visibility and control
              </p>

              <h2 className="font-display mt-4 max-w-xl text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                One place for approved business activity.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-white/55">
                AkiGO is being built to help participating businesses organize
                requests, delivery progress, transportation activity, support,
                and account information.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "Clear request status",
                  "Pickup and route visibility",
                  "Scheduled activity",
                  "Team access controls",
                  "Issue reporting",
                  "Account activity",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4"
                  >
                    <div className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-[#96ed08] text-black">
                      <Check size={15} strokeWidth={3} />
                    </div>

                    <p className="font-semibold leading-6 text-white/72">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* USE CASES */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Local operations
              </p>

              <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                Practical tools for recurring business needs.
              </h2>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {useCases.map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="rounded-[1.6rem] border border-white/[0.09] bg-[#0b0b0b] p-7 transition hover:border-[#96ed08]/30"
                >
                  <Icon className="text-[#96ed08]" size={31} />

                  <h3 className="font-display mt-7 text-2xl font-bold">
                    {title}
                  </h3>

                  <p className="mt-3 leading-7 text-white/50">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PARTNER PAGE CTA */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#96ed08]/20 bg-[#0b0b0b] px-7 py-10 text-center shadow-[0_0_70px_rgba(150,237,8,0.04)] sm:px-10 sm:py-12">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#050505_0%,#091103_50%,#050505_100%)]" />
              <div className="pointer-events-none absolute right-[-8rem] top-1/2 size-72 -translate-y-1/2 rounded-full bg-[#96ed08]/10 blur-[120px]" />

              <div className="relative z-10 mx-auto max-w-3xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  Business partnerships
                </p>

                <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                  Explore AkiGO partnership opportunities.
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/55">
                  Learn how restaurants, retailers, healthcare providers,
                  hospitality businesses, and local organizations can share their
                  transportation, delivery, and local logistics needs with AkiGO.
                </p>

                <Link
                  href="/partners"
                  className={`${primaryButton} mt-8 inline-flex`}
                >
                  Visit Partner Page
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* BUSINESS FAQ CTA */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.10] bg-[#0b0b0b] px-8 py-10 text-center shadow-[0_0_70px_rgba(150,237,8,0.035)] sm:px-10 sm:py-12">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#050505_0%,#0a1005_50%,#050505_100%)]" />
              <div className="pointer-events-none absolute left-1/2 top-[-9rem] size-72 -translate-x-1/2 rounded-full bg-[#96ed08]/[0.08] blur-[120px]" />

              <div className="relative z-10 mx-auto max-w-3xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  Business questions
                </p>

                <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                  Find answers before setting up your account.
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/55">
                  Review partnership, account setup, delivery requests, scheduled
                  transportation, billing, team access, and business-support
                  guidance.
                </p>

                <Link
                  href="/faq/business"
                  className={`${primaryButton} mt-8 inline-flex`}
                >
                  View Business FAQ
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* BUSINESS INTEREST */}
        <section
          id="business-interest"
          className="scroll-mt-28 border-t border-white/[0.06] py-16 sm:py-20"
        >
          <div className="site-container">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[#96ed08]/25 bg-[#050505] px-7 py-8 shadow-[0_0_70px_rgba(150,237,8,0.04)] sm:px-10">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#050505_0%,#091103_50%,#050505_100%)]" />

              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_1.15fr]">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                    Partner with AkiGO
                  </p>

                  <h2 className="font-display mt-2 text-2xl font-bold">
                    Tell us about your business needs.
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-white/48">
                    Join the business-interest list for partnership,
                    launch-market, and account-availability updates.
                  </p>
                </div>

                <BusinessInterestForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
