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
    title: "Local deliveries",
    text: "Arrange delivery from your shop to a customer when an eligible order is ready.",
    image: "/images/business-operations/orders.webp",
    alt: "A baker packs a customer’s order of fresh pastries.",
  },
  {
    icon: Route,
    title: "Recurring routes",
    text: "Plan regular pickups, like a pastry delivery to the same office every Friday.",
    image: "/images/business-operations/routes.webp",
    alt: "A delivery van follows a neighborhood route past the bakery.",
  },
  {
    icon: ClipboardList,
    title: "Business requests",
    text: "Manage rides for your team and deliveries for customers from one account.",
    image: "/images/business-operations/requests.webp",
    alt: "The bakery owner reviews ride and delivery requests on her laptop.",
  },
  {
    icon: ShieldCheck,
    title: "Business support",
    text: "Contact AkiGO for help with a missed pickup, a delayed order, or a ride issue.",
    image: "/images/business-operations/support.webp",
    alt: "An AkiGO support agent wearing a headset helps a business customer.",
  },
];

export default async function BusinessPage() {
  const published = await getPublishedHomepage();
  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        {/* HERO */}
        <section aria-labelledby="business-hero-heading" className="bg-[#050505] pt-[88px] text-white">
          <div className="relative mx-auto max-w-[1680px] overflow-hidden">
            <div className="relative aspect-[1.6] w-full md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[60%]">
              <Image
                src={published.businessHeroImage && published.businessHeroImage !== "/images/business-visuals/business-partnership.png"
                  ? published.businessHeroImage
                  : "/images/business-visuals/business-pickup.webp"}
                alt="An AkiGO courier and a restaurant owner coordinating a local delivery."
                width={1536}
                height={1024}
                priority
                unoptimized
                className="absolute inset-0 size-full object-cover object-[55%_42%] md:object-[53%_45%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#050505,transparent_19%)] md:bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,.93)_7%,rgba(5,5,5,.65)_16%,rgba(5,5,5,.16)_29%,transparent_38%)]"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[12%] bg-[linear-gradient(270deg,#050505,transparent)] min-[105rem]:block" />
            </div>

            <div className="site-container relative md:flex md:min-h-[clamp(26rem,42vw,42.5rem)] md:items-center">
              <div className="px-1 pb-9 pt-3 sm:pb-12 md:w-[49%] md:px-0 md:py-12">
                <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08] sm:text-[0.8125rem]">
                  <span aria-hidden="true" className="h-0.5 w-8 bg-[#96ed08]" />
                  AkiGO for business
                </p>
                <h1
                  id="business-hero-heading"
                  className="font-display mt-4 text-[clamp(1.75rem,9.5vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.055em] md:mt-5 md:text-[clamp(2.375rem,4.85vw,4rem)]"
                >
                  Rides and deliveries <span className="block text-[#96ed08]">for your business.</span>
                </h1>
                <p className="mt-5 max-w-[30rem] text-pretty text-base leading-relaxed text-white/80 lg:mt-6 lg:text-lg xl:text-xl xl:leading-8">
                  Schedule rides for guests, send packages across town, and deliver meals to your customers.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 lg:mt-8 xl:gap-x-7">
                  <Link
                    href="/partners"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#96ed08] px-5 py-3.5 text-base font-extrabold text-black transition-colors hover:bg-[#afff2c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto lg:min-h-14 xl:px-6"
                  >
                    Partner with AkiGO
                    <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
                  </Link>
                  <div className="flex w-full flex-wrap items-center justify-center gap-4 sm:w-auto lg:gap-5">
                    <Link
                      href="/deliver"
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:text-[#96ed08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] xl:text-base"
                    >
                      Explore delivery
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <span aria-hidden="true" className="h-4 w-px bg-white/25" />
                    <Link
                      href="/faq/business"
                      className="inline-flex min-h-11 items-center text-sm font-semibold text-white/75 hover:text-[#96ed08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] xl:text-base"
                    >
                      Business FAQ
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-y border-white/10 bg-[#0a0c0a]">
            <ul role="list" aria-label="Business services" className="site-container grid grid-cols-2 gap-x-7 gap-y-7 py-8 sm:gap-x-12 md:py-10 lg:grid-cols-4 lg:gap-x-14 lg:py-12 xl:gap-x-16">
              {[
                { icon: ShoppingBag, title: "Local delivery", text: "Send meals, packages, and documents." },
                { icon: CalendarClock, title: "Scheduled rides", text: "Plan pickups around appointments and events." },
                { icon: MapPinned, title: "Live tracking", text: "Follow each request from pickup to drop-off." },
                { icon: Users, title: "Team access", text: "Choose who can book rides and deliveries." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="relative before:absolute before:inset-y-0 before:-left-3.5 before:w-px before:bg-white/15 first:before:hidden max-lg:odd:before:hidden sm:before:-left-6 lg:before:-left-7 xl:before:-left-8">
                  <Icon size={32} strokeWidth={1.8} className="text-[#96ed08]" aria-hidden="true" />
                  <h2 className="font-display mt-3 text-base font-bold leading-tight tracking-[-0.025em] sm:text-xl xl:text-[1.375rem]">{title}</h2>
                  <p className="mt-2 max-w-[16rem] text-pretty text-sm leading-[1.5] text-white/70 sm:text-base">{text}</p>
                </li>
              ))}
            </ul>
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
        <section
          aria-labelledby="business-operations-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16"
        >
          <div className="site-container">
            <div className="mx-auto max-w-5xl text-center">
              <p className="flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                Local operations
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
              </p>
              <h2
                id="business-operations-heading"
                className="font-display mt-3 text-balance text-[2.125rem] font-extrabold leading-[1.07] tracking-[-0.05em] sm:text-[clamp(2.5rem,4vw,3.25rem)]"
              >
                From one order to <span className="text-[#96ed08]">a weekly route.</span>
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 min-[72rem]:grid-cols-4">
              {useCases.map(({ icon: Icon, image, alt, title, text }) => (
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

        {/* PARTNER PAGE CTA */}
        <section
          aria-labelledby="business-partnerships-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16"
        >
          <div className="site-container">
            <div className="grid overflow-hidden rounded-[1.5rem] border border-white/[0.13] bg-[#0c110d] sm:rounded-[2rem] md:grid-cols-2">
              <div className="min-w-0 self-center px-5 pb-7 pt-5 sm:px-9 sm:pb-10 sm:pt-7 md:py-10 md:pl-8 md:pr-4 lg:py-12 lg:pl-12 xl:pl-14">
                <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.16em] text-[#96ed08] sm:text-xs">
                  <span aria-hidden="true" className="h-0.5 w-7 shrink-0 bg-[#96ed08]" />
                  Business partnerships
                </p>
                <h2
                  id="business-partnerships-heading"
                  className="font-display mt-4 text-balance text-[clamp(2rem,8vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.05em] md:text-[clamp(2.125rem,4.3vw,3.25rem)]"
                >
                  Let’s work <span className="text-[#96ed08]">together.</span>
                </h2>
                <p className="mt-4 max-w-[28rem] text-pretty text-base leading-relaxed text-white/80 lg:mt-5 lg:text-lg lg:leading-7">
                  Need a courier for customer orders or rides for your guests? Tell us where you operate and how often you need service.
                </p>
                <Link
                  href="/partners"
                  className={`${primaryButton} mt-6 w-full sm:w-auto lg:mt-7`}
                >
                  Partner with AkiGO
                  <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
                </Link>
              </div>
              <div className="relative order-first aspect-[3/2] md:order-last md:aspect-auto md:min-h-[min(33vw,25rem)]">
                <Image
                  src="/images/business-partnerships/florist.webp"
                  alt="A florist hands a box of flowers to a courier for delivery."
                  width={1440}
                  height={960}
                  loading="lazy"
                  unoptimized
                  className="absolute inset-0 size-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#0c110d,transparent_14%)] md:bg-[linear-gradient(90deg,#0c110d,transparent_18%)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* BUSINESS FAQ CTA */}
        <section
          aria-labelledby="business-faq-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16"
        >
          <div className="site-container grid items-center gap-7 sm:gap-9 md:grid-cols-2 md:gap-8 lg:gap-14 xl:gap-16">
            <Image
              src="/images/business-faq/shop-owner.webp"
              alt="A shop owner looks up answers on a tablet at the counter."
              width={1440}
              height={960}
              loading="lazy"
              unoptimized
              className="block h-auto w-full rounded-[1.5rem] object-cover sm:rounded-[2rem] md:h-[clamp(22rem,35vw,25rem)]"
            />
            <div className="min-w-0">
              <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.16em] text-[#96ed08] sm:text-xs">
                <span aria-hidden="true" className="h-0.5 w-7 shrink-0 bg-[#96ed08]" />
                Business questions
              </p>
              <h2
                id="business-faq-heading"
                className="font-display mt-3 text-balance text-[clamp(2rem,8vw,3.25rem)] font-extrabold leading-[1.07] tracking-[-0.05em] md:text-[clamp(2.125rem,4.2vw,3.25rem)]"
              >
                Before you <span className="text-[#96ed08]">get started.</span>
              </h2>
              <div className="mt-5 border-t border-white/15 lg:mt-7">
                {[
                  {
                    question: "What do I need to set up an account?",
                    answer: "Have your business name, locations, main contact, and billing details ready. AkiGO may also ask which services you need and who will use the account.",
                  },
                  {
                    question: "Can I schedule rides or deliveries?",
                    answer: "Scheduling depends on your location, service, and account. You may be able to request recurring pickups. Scheduling a ride does not guarantee a driver.",
                  },
                  {
                    question: "Can my team use one business account?",
                    answer: "Yes, if your account includes team access. Each approved employee uses their own login and has an assigned role.",
                  },
                ].map(({ question, answer }) => (
                  <details
                    key={question}
                    name="akigo-business-quick-answers"
                    className="group border-b border-white/15"
                  >
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-3.5 text-base font-bold leading-snug tracking-[-0.015em] hover:text-[#96ed08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] lg:min-h-16 lg:text-lg [&::-webkit-details-marker]:hidden">
                      {question}
                      <span
                        aria-hidden="true"
                        className="relative grid size-7 shrink-0 place-items-center rounded-full bg-[#96ed08]/10 text-[#96ed08]"
                      >
                        <span className="absolute h-0.5 w-3 rounded-full bg-current" />
                        <span className="absolute h-3 w-0.5 rounded-full bg-current group-open:hidden" />
                      </span>
                    </summary>
                    <p className="max-w-[32rem] pt-2 pb-5 pr-2 text-pretty text-base leading-relaxed text-white/80">
                      {answer}
                    </p>
                  </details>
                ))}
              </div>
              <Link
                href="/faq/business"
                className={`${primaryButton} mt-6 w-full sm:w-auto lg:mt-7`}
              >
                View Business FAQ
                <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* BUSINESS INTEREST */}
        <section
          id="business-interest"
          aria-labelledby="business-interest-heading"
          className="scroll-mt-28 border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container grid items-start gap-7 sm:gap-9 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 xl:gap-16">
            <div className="grid min-w-0 gap-6 sm:grid-cols-2 sm:items-center sm:gap-7 lg:grid-cols-1 lg:gap-8 lg:pt-2">
              <div>
                <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.16em] text-[#96ed08] sm:text-xs">
                  <span aria-hidden="true" className="h-0.5 w-7 shrink-0 bg-[#96ed08]" />
                  Partner with AkiGO
                </p>
                <h2
                  id="business-interest-heading"
                  className="font-display mt-4 text-[clamp(2.125rem,9vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.05em] sm:text-[clamp(2.25rem,5vw,3.5rem)]"
                >
                  Tell us about <span className="block text-[#96ed08]">your business.</span>
                </h2>
                <p className="mt-4 max-w-[29rem] text-pretty text-base leading-relaxed text-white/80 lg:mt-5 lg:text-lg lg:leading-7">
                  Need regular deliveries or rides for your team? Tell us where you operate so we can review your request and check local availability.
                </p>
              </div>
              <Image
                src="/images/business-interest/bakery.webp"
                alt="A baker hands off a boxed order to an AkiGO courier outside her shop."
                width={1440}
                height={960}
                loading="lazy"
                unoptimized
                className="block h-auto w-full rounded-[1.375rem] object-cover sm:aspect-[5/4] sm:rounded-[1.75rem] lg:aspect-[7/5]"
              />
            </div>
            <BusinessInterestForm />
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
