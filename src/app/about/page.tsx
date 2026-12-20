import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CarFront,
  Check,
  Compass,
  PackageCheck,
  Store,
  Target,
  Users,
} from "lucide-react";

import {
  MarketingLayout,
  primaryButton,
  secondaryButton,
} from "@/components/marketing";

const platformAreas = [
  {
    image: "/images/about-platform/ride.webp",
    title: "Ride",
    text: "A rider experience for requesting trips, comparing options, reviewing pricing, and following progress.",
    href: "/ride",
  },
  {
    image: "/images/about-platform/drive.webp",
    title: "Drive",
    text: "A driver platform focused on flexibility, trip clarity, safety, and earnings visibility.",
    href: "/drive",
  },
  {
    image: "/images/about-platform/deliver.webp",
    title: "Deliver",
    text: "Local delivery tools for meals, packages, documents, retail items, and everyday essentials.",
    href: "/deliver",
  },
  {
    image: "/images/about-platform/business.webp",
    title: "Business",
    text: "Mobility, delivery, and logistics solutions designed around practical local operations.",
    href: "/business",
  },
  {
    image: "/images/about-platform/safety.webp",
    title: "Safety",
    text: "Visibility, reporting, communication, support, and protected platform workflows.",
    href: "/safety",
  },
];

const values = [
  {
    image: "/images/about-values/clarity.webp",
    imageAlt: "A rider follows the pickup route on her phone as her car arrives.",
    title: "Clarity",
    text: "People should understand what is happening, what comes next, and what information matters.",
  },
  {
    image: "/images/about-values/responsibility.webp",
    imageAlt: "A reviewer checks a driver profile and its access permissions.",
    title: "Responsibility",
    text: "Safety, permissions, review processes, and controlled access belong in the core product.",
  },
  {
    image: "/images/about-values/respect.webp",
    imageAlt: "A driver holds the car door open for an older passenger.",
    title: "Respect",
    text: "Riders, drivers, couriers, businesses, and communities should all be treated with dignity.",
  },
  {
    image: "/images/about-values/practical-innovation.webp",
    imageAlt: "A courier on an electric bike uses a bike lane beside slow traffic.",
    title: "Practical innovation",
    text: "Technology should solve real transportation and delivery problems without unnecessary complexity.",
  },
  {
    image: "/images/about-values/local-partnership.webp",
    imageAlt: "A café owner and a courier shake hands beside a takeaway order.",
    title: "Local partnership",
    text: "AkiGO is being built to work with local businesses, organizations, drivers, and communities.",
  },
  {
    image: "/images/about-values/long-term-thinking.webp",
    imageAlt: "Two planners study a map of possible routes across the city.",
    title: "Long-term thinking",
    text: "Growth should follow product readiness, operational discipline, and responsible market preparation.",
  },
];

const technologyPrinciples = [
  "Real-time ride and delivery visibility",
  "Clear role-based experiences",
  "Protected backend actions",
  "Driver and business review workflows",
  "Payment and earnings separation",
  "Support and incident-management tools",
];

const roadmap = [
  {
    number: "01",
    title: "Rides and deliveries",
    text: "AkiGO connects riders with drivers and helps local shops and restaurants deliver orders to their customers.",
    image: "/images/about-growth/rides-and-deliveries.webp",
    imageAlt: "A rider waves to her driver as a courier cycles past a local shop.",
  },
  {
    number: "02",
    title: "Trip support",
    text: "Riders and drivers can review trip details, report a problem, and reach support directly from the app.",
    image: "/images/about-growth/trip-support.webp",
    imageAlt: "A support specialist reviews a trip route on her screen.",
  },
  {
    number: "03",
    title: "Local feedback",
    text: "Feedback from drivers and shop owners helps us give riders clearer directions, like which entrance to use for pickup.",
    image: "/images/about-growth/local-feedback.webp",
    imageAlt: "A driver and a shop owner share ideas with a team member at a café.",
  },
  {
    number: "04",
    title: "New markets",
    text: "Before we enter a new city, we assess driver availability, plan for customer support, and review local requirements.",
    image: "/images/about-growth/new-markets.webp",
    imageAlt: "A car heads toward a city skyline beneath two connected map pins.",
  },
];

const companyDetails = [
  { label: "Company", value: "AkiGO Technologies LLC" },
  { label: "Primary market", value: "Orlando, Florida" },
  { label: "Focus", value: "Rideshare, delivery, and local business mobility" },
];

const whyChooseAkigo = [
  {
    title: "Ride choices",
    text: "Compare estimated fares and see how many people each vehicle seats before you book.",
    image: "/images/about-approach/ride-choices.webp",
    imageAlt: "A rider compares a sedan and an SUV on her phone.",
  },
  {
    title: "Flexible driving",
    text: "Choose when to go online, review trip offers, and see what you earned after each trip.",
    image: "/images/about-approach/flexible-driving.webp",
    imageAlt: "A driver checks his watch beside his parked car.",
  },
  {
    title: "Local delivery",
    text: "Send a meal, a package, or everyday essentials across town. Choose where the courier picks up and drops off your items.",
    image: "/images/about-approach/local-delivery.webp",
    imageAlt: "A courier hands a bag of groceries to a customer at his door.",
  },
  {
    title: "Business services",
    text: "Arrange rides for your team and local deliveries for your customers, from lunch orders to fresh flowers.",
    image: "/images/about-approach/business-services.webp",
    imageAlt: "A florist reviews orders on a tablet as a delivery van waits outside.",
  },
];

export default function AboutPage() {
  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        <section className="bg-[#050505] pt-[88px]" aria-label="About AkiGO introduction">
          <div className="mx-auto grid max-w-[1920px] grid-cols-1 lg:grid-cols-[31%_11%_58%]">
            <div className="relative min-w-0 self-center lg:col-start-2 lg:col-end-4 lg:row-start-1">
              <Image
                src="/images/about/akigo-about-pickup.webp"
                alt="An AkiGO driver helps a rider load her suitcase into an SUV."
                width={1536}
                height={1024}
                priority
                unoptimized
                className="block h-auto w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#050505,transparent_24%)] lg:bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,.9)_8%,rgba(5,5,5,.6)_18%,transparent_36%)]"
              />
            </div>

            <div className="relative min-w-0 self-center px-5 pb-10 pt-4 sm:px-10 sm:pb-14 lg:col-start-1 lg:col-end-3 lg:row-start-1 lg:py-9 lg:pl-[min(5vw,96px)] lg:pr-0">
              <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.23em] text-[#96ed08] xl:text-sm">
                <span aria-hidden="true" className="size-2 rounded-full bg-[#96ed08]" />
                About AkiGO
              </p>
              <h1 className="font-display mt-5 text-[clamp(2.25rem,11vw,4rem)] font-extrabold leading-[1.03] tracking-[-0.055em] text-white lg:text-[clamp(3rem,4.85vw,5.8rem)]">
                Moving people.
                <br />
                Connecting
                <br />
                <span className="text-[#96ed08]">communities.</span>
              </h1>
              <p className="mt-5 max-w-[32rem] text-base leading-relaxed text-white/80 xl:mt-6 xl:text-lg 2xl:text-xl">
                AkiGO brings rides, deliveries, drivers, and local businesses
                together through one connected platform.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap xl:mt-9 xl:gap-4">
                <Link href="/ride" className={`${primaryButton} max-sm:px-2 max-sm:text-sm`}>
                  Explore AkiGO
                </Link>
                <Link href="/partners" className={`${secondaryButton} max-sm:px-2 max-sm:text-sm`}>
                  Partner with us
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="AkiGO services" className="border-t border-white/10 bg-[#030904]">
          <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-x-5 gap-y-9 px-5 py-9 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:px-[min(5vw,96px)] xl:gap-x-7 xl:py-12">
            {[
              {
                title: "Rides",
                text: "Find a ride for your morning commute, an airport pickup, or a night out.",
                href: "/ride",
                image: "/images/about-services/rides.webp",
                icon: CarFront,
              },
              {
                title: "Driver opportunities",
                text: "Choose when to drive and see what you earn on each trip.",
                href: "/drive",
                image: "/images/about-services/drive.webp",
                icon: Users,
              },
              {
                title: "Local delivery",
                text: "Send meals, documents, and packages across town with a local courier.",
                href: "/deliver",
                image: "/images/about-services/delivery.webp",
                icon: PackageCheck,
              },
              {
                title: "Business solutions",
                text: "Arrange rides for your team and deliveries for your customers.",
                href: "/business",
                image: "/images/about-services/business.webp",
                icon: Store,
              },
            ].map(({ title, text, href, image, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group min-w-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]"
              >
                <Image
                  src={image}
                  alt=""
                  width={768}
                  height={432}
                  loading="lazy"
                  unoptimized
                  className="block h-auto w-full rounded-2xl"
                />
                <h2 className="mt-4 flex items-center gap-2 text-lg font-bold leading-tight tracking-tight text-white transition-colors group-hover:text-[#96ed08] group-focus-visible:text-[#96ed08] lg:text-base xl:text-xl 2xl:text-2xl">
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-[#96ed08] xl:size-6" strokeWidth={1.8} />
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/75 xl:text-base">
                  {text}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* WHY AKIGO */}
        <section aria-labelledby="about-why-title" className="border-t border-white/[0.07] bg-[#050805] py-14 sm:py-20 lg:py-24">
          <div className="site-container grid items-center gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 xl:gap-20">
            <div className="max-w-[36rem]">
              <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-[#96ed08]">Why AkiGO</p>
              <h2 id="about-why-title" className="font-display mt-5 text-[clamp(2.65rem,5.2vw,4.75rem)] font-extrabold leading-[1.03] tracking-[-0.055em] text-white">
                One morning. <span className="block text-[#96ed08]">Two trips.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/80 sm:text-xl sm:leading-relaxed">
                At sunrise, a baker catches a ride to open her shop. A courier delivers her first order of croissants across town while she serves customers at the counter.
              </p>
              <p className="mt-4 text-lg font-semibold leading-relaxed text-white sm:text-xl sm:leading-relaxed">
                With AkiGO, she can arrange both trips in one place.
              </p>
              <Link href="/launch-markets#market-interest" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm text-base font-bold text-[#96ed08] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] sm:text-lg">
                Bring AkiGO to your city <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </div>

            <fieldset className="relative grid min-w-0 grid-cols-2 gap-x-2 gap-y-3 border-0 p-0 sm:gap-x-3 sm:gap-y-4">
              <legend className="sr-only">Choose a scene from the baker’s morning</legend>
              <input type="radio" name="about-bakery" id="why-ride" value="ride" className="peer/ride sr-only" defaultChecked />
              <input type="radio" name="about-bakery" id="why-delivery" value="delivery" className="peer/delivery sr-only" />
              <Image
                src="/images/about-why/ride.webp"
                alt="A baker waves goodbye to her driver outside the bakery at sunrise."
                width={960}
                height={640}
                loading="lazy"
                unoptimized
                className="col-start-1 col-end-3 row-start-1 block h-auto w-full rounded-3xl peer-checked/delivery:invisible"
              />
              <Image
                src="/images/about-why/delivery.webp"
                alt="The baker hands a box of fresh croissants to a courier at the counter."
                width={960}
                height={640}
                loading="lazy"
                unoptimized
                className="invisible col-start-1 col-end-3 row-start-1 block h-auto w-full rounded-3xl peer-checked/delivery:visible"
              />
              <label htmlFor="why-ride" className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-2 py-2 text-center text-sm font-bold text-white hover:border-[#96ed08] peer-checked/ride:border-[#96ed08] peer-checked/ride:bg-[#96ed08] peer-checked/ride:text-black peer-focus-visible/ride:outline-2 peer-focus-visible/ride:outline-offset-4 peer-focus-visible/ride:outline-white sm:text-base">
                <CarFront aria-hidden="true" size={19} className="shrink-0" /> Ride to work
              </label>
              <label htmlFor="why-delivery" className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-2 py-2 text-center text-sm font-bold text-white hover:border-[#96ed08] peer-checked/delivery:border-[#96ed08] peer-checked/delivery:bg-[#96ed08] peer-checked/delivery:text-black peer-focus-visible/delivery:outline-2 peer-focus-visible/delivery:outline-offset-4 peer-focus-visible/delivery:outline-white sm:text-base">
                <PackageCheck aria-hidden="true" size={19} className="shrink-0" /> First delivery
              </label>
            </fieldset>
          </div>
        </section>

        {/* COMPANY PROFILE */}
        <section aria-labelledby="about-company-title" className="border-t border-white/[0.07] bg-[#050505] py-12 sm:py-16">
          <div className="site-container">
            <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b0e0c]">
              <div className="relative isolate bg-[#070c0b]">
                <div className="relative aspect-[2/1] sm:aspect-[5/2] lg:absolute lg:inset-0 lg:aspect-auto">
                  <Image
                    src="/images/about-profile/orlando.webp"
                    alt="The Orlando skyline and Lake Eola fountain at dusk."
                    width={1240}
                    height={620}
                    unoptimized
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover object-[center_73%]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,#070c0b,transparent_32%)] lg:bg-[linear-gradient(90deg,#060b0a_0%,rgba(6,11,10,0.96)_24%,rgba(6,11,10,0.90)_43%,rgba(6,11,10,0.69)_52%,transparent_69%)]" />
                </div>
                <div className="relative px-6 pb-8 pt-2 sm:px-10 sm:pb-10 lg:flex lg:min-h-[360px] lg:flex-col lg:justify-center lg:py-12 xl:min-h-[398px] xl:px-12">
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#96ed08]">Who we are</p>
                  <h2 id="about-company-title" className="font-display mt-4 text-balance text-[clamp(2rem,3.8vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.05em] text-white">
                    Rooted in <span className="text-[#96ed08]">Orlando.</span>
                    <span className="block">Built for local communities.</span>
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 lg:max-w-[46%] xl:text-lg xl:leading-relaxed">
                    AkiGO brings rides and local delivery together in one app. We design it around everyday needs, from getting to an early shift to sending flowers across town.
                  </p>
                </div>
              </div>
              <dl className="grid gap-5 border-t border-white/10 px-6 py-6 sm:grid-cols-[1fr_0.9fr_1.6fr] sm:gap-0 sm:px-10 sm:py-7 xl:px-12">
                {companyDetails.map(({ label, value }) => (
                  <div key={label} className="sm:border-l sm:border-white/15 sm:px-5 sm:first:border-0 sm:first:pl-0 sm:last:pr-0 lg:px-8">
                    <dt className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">{label}</dt>
                    <dd className="mt-1.5 text-base font-semibold leading-snug text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* MISSION + VISION */}
            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <article className="grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b0e0c] sm:grid-cols-[1fr_40%]">
                <div className="self-center p-6 lg:self-start xl:p-8">
                  <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.17em] text-[#96ed08]">
                    <Target size={20} aria-hidden="true" /> Our mission
                  </p>
                  <h3 className="font-display mt-4 text-balance text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-white">
                    Make everyday trips easier.
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-white/75">
                    We help riders compare fares and give drivers and couriers the details they need before they accept a trip.
                  </p>
                </div>
                <div className="relative row-start-1 aspect-[1.5] sm:col-start-2 sm:aspect-auto sm:min-h-[240px]">
                  <Image
                    src="/images/about-profile/mission.webp"
                    alt="A driver greets a rider through the window of his parked car."
                    width={620}
                    height={620}
                    unoptimized
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover object-[center_42%]"
                  />
                </div>
              </article>
              <article className="grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b0e0c] sm:grid-cols-[1fr_40%]">
                <div className="self-center p-6 lg:self-start xl:p-8">
                  <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.17em] text-[#96ed08]">
                    <Compass size={20} aria-hidden="true" /> Our vision
                  </p>
                  <h3 className="font-display mt-4 text-balance text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-white">
                    More opportunity close to home.
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-white/75">
                    We want local shops to reach more customers and couriers to find work that fits their day.
                  </p>
                </div>
                <div className="relative row-start-1 aspect-[1.5] sm:col-start-2 sm:aspect-auto sm:min-h-[240px]">
                  <Image
                    src="/images/about-profile/vision.webp"
                    alt="A neighborhood florist hands a bouquet to a courier."
                    width={620}
                    height={620}
                    unoptimized
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover object-[center_23%]"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* WHAT MAKES AKIGO DIFFERENT */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                The AkiGO approach
              </p>
              <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] text-balance sm:text-5xl">
                Rides and deliveries that fit your day.
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-white/65">
                With AkiGO, you can find a ride within your budget, earn on your
                schedule, or get an order to a customer’s door. Services vary
                by location.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {whyChooseAkigo.map(({ title, text, image, imageAlt }) => (
                <article
                  key={title}
                  className="min-w-0 overflow-hidden rounded-[1.65rem] border border-white/[0.09] bg-[#0b0b0b] transition duration-300 hover:border-[#96ed08]/30 motion-safe:hover:-translate-y-1"
                >
                  <Image
                    src={image}
                    alt={imageAlt}
                    width={716}
                    height={537}
                    loading="lazy"
                    unoptimized
                    className="block h-auto w-full"
                  />
                  <div className="p-5 xl:p-6">
                    <h3 className="font-display text-xl font-bold">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-white/65">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FOUNDER LETTER */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="relative min-h-[560px] overflow-hidden bg-[#080808] sm:min-h-[620px] lg:min-h-[680px]">
            <Image
              src="/images/founder/sunday-akinnusi-founder-wide.png"
              alt="Sunday Akinnusi, Founder of AkiGO Technologies"
              fill
              sizes="100vw"
              className="object-cover object-[68%_center] sm:object-[64%_center] lg:object-center"
            />

            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.97)_0%,rgba(0,0,0,0.92)_30%,rgba(0,0,0,0.58)_52%,rgba(0,0,0,0.08)_78%,transparent_100%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.02)_58%,rgba(0,0,0,0.48)_100%)]" />

            <div className="site-container relative z-10 flex min-h-[560px] items-center py-16 sm:min-h-[620px] sm:py-20 lg:min-h-[680px]">
              <div className="max-w-[650px]">
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#96ed08]">
                  From the Founder
                </p>

                <h2 className="font-display mt-5 text-5xl font-extrabold leading-[0.94] tracking-[-0.055em] text-white sm:text-6xl lg:text-[5rem]">
                  A Letter from
                  <br />
                  our <span className="text-[#96ed08]">Founder</span>
                </h2>

                <p className="mt-7 max-w-[590px] text-base leading-7 text-white/68 sm:text-lg sm:leading-8">
                  Learn why AkiGO was created, the vision behind the company,
                  and our commitment to building one connected platform for
                  transportation, delivery, businesses, drivers, and communities.
                </p>

                <Link
                  href="/about/founder-letter"
                  className={`${primaryButton} mt-9 inline-flex`}
                >
                  Read Founder&apos;s Letter
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>


        {/* PLATFORM */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                The AkiGO platform
              </p>

              <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                Separate experiences. One connected system.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/55">
                Each part of AkiGO is designed around a distinct user need while
                remaining connected through shared operations, support, safety,
                and platform infrastructure.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-5">
              {platformAreas.map(({ image, title, text, href }) => (
                <Link
                  key={title}
                  href={href}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-[1.65rem] border border-white/[0.09] bg-[#0b0b0b] transition duration-300 hover:border-[#96ed08]/35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] motion-safe:hover:-translate-y-1 sm:col-span-2 sm:max-lg:last:col-start-2 lg:max-xl:nth-4:col-start-2 xl:col-span-1"
                >
                  <Image
                    src={image}
                    alt=""
                    width={584}
                    height={438}
                    loading="lazy"
                    unoptimized
                    className="block h-auto w-full"
                  />

                  <div className="flex flex-1 flex-col p-5 sm:p-6 xl:p-5">
                    <h3 className="font-display text-2xl font-bold">{title}</h3>

                    <p className="mt-3 text-sm leading-6 text-white/65">
                      {text}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[#96ed08]">
                      Explore {title}
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition motion-safe:group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  Our values
                </p>

                <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                  Principles that shape how AkiGO is built.
                </h2>
              </div>

              <p className="max-w-2xl text-base leading-7 text-white/55 lg:justify-self-end">
                Product decisions, operational choices, and growth plans should
                reflect the needs of the people and communities the platform is
                intended to serve.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {values.map(({ image, imageAlt, title, text }) => (
                <article
                  key={title}
                  className="min-w-0 overflow-hidden rounded-[1.65rem] border border-white/[0.09] bg-[#0b0b0b] transition duration-300 hover:border-[#96ed08]/30 motion-safe:hover:-translate-y-1"
                >
                  <Image
                    src={image}
                    alt={imageAlt}
                    width={584}
                    height={438}
                    loading="lazy"
                    unoptimized
                    className="block h-auto w-full"
                  />
                  <div className="p-5 sm:p-6 xl:p-7">
                    <h3 className="font-display text-2xl font-bold">{title}</h3>
                    <p className="mt-3 leading-7 text-white/65">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNOLOGY */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Technology and operations
              </p>

              <h2 className="font-display mt-4 max-w-xl text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                Built as a connected production platform.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-white/55">
                AkiGO is being developed as more than a collection of marketing
                pages. The platform includes rider, driver, delivery, business,
                admin, payment, dispatch, safety, and support systems.
              </p>

              <p className="mt-4 max-w-xl text-base leading-7 text-white/55">
                Production readiness depends on secure permissions, reliable
                backend workflows, monitoring, operational processes, and
                responsible launch preparation.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#0b0b0b] p-7">
              <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] size-72 rounded-full bg-[#96ed08]/[0.08] blur-[110px]" />

              <div className="relative">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  Platform principles
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {technologyPrinciples.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-black/45 p-4"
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

                <p className="mt-5 text-xs leading-5 text-white/30">
                  Platform features and availability can change as development,
                  testing, compliance, and market preparation continue.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ROADMAP */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Responsible growth
              </p>

              <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] text-balance sm:text-5xl">
                Reliable service starts locally.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/65">
                Orlando is AkiGO’s home market. What we learn from riders,
                drivers, couriers, and local businesses guides how we improve
                service and where we grow next.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {roadmap.map(({ number, title, text, image, imageAlt }) => (
                <article
                  key={number}
                  className="min-w-0 overflow-hidden rounded-[1.65rem] border border-white/[0.09] bg-[#0b0b0b] transition duration-300 hover:border-[#96ed08]/30 motion-safe:hover:-translate-y-1"
                >
                  <Image
                    src={image}
                    alt={imageAlt}
                    width={716}
                    height={537}
                    loading="lazy"
                    unoptimized
                    className="block h-auto w-full"
                  />
                  <div className="relative -mt-5 px-5 pb-6 xl:px-6">
                    <span className="grid size-10 place-items-center rounded-xl bg-[#96ed08] text-sm font-extrabold text-black ring-4 ring-[#0b0b0b]">
                      {number}
                    </span>
                    <h3 className="font-display mt-4 text-xl font-bold">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/65">
                      {text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>


        {/* PARTNERSHIP CTA */}
        <section className="border-t border-white/[0.06] py-16 sm:py-20">
          <div className="site-container">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[#96ed08]/25 bg-[#050505] px-7 py-9 shadow-[0_0_70px_rgba(150,237,8,0.04)] sm:px-10">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#050505_0%,#091103_50%,#050505_100%)]" />

              <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                    Connect with AkiGO
                  </p>

                  <h2 className="font-display mt-2 text-3xl font-bold">
                    Interested in partnerships or launch updates?
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-6 text-white/48">
                    Contact AkiGO Technologies about business partnerships,
                    community opportunities, or general company information.
                  </p>
                </div>

                <Link href="/contact" className={`${primaryButton} shrink-0`}>
                  Contact AkiGO
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
