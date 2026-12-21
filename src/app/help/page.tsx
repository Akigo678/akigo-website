import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CarFront,
  ChevronRight,
  CircleHelp,
  Check,
  CreditCard,
  FileText,
  Headphones,
  LockKeyhole,
  MapPinned,
  MessageCircle,
  PackageCheck,
  Search,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Users,
  WalletCards,
} from "lucide-react";

import {
  MarketingLayout,
  primaryButton,
  secondaryButton,
} from "@/components/marketing";

import SupportRequestForm from "./SupportRequestForm";
import HelpHero from "./HelpHero";

const supportCategories = [
  {
    image: "/images/help-categories/rider.webp",
    title: "Rider help",
    text: "Get help with booking, trip status, payments, cancellations, refunds, and rider safety.",
    href: "#rider-help",
  },
  {
    image: "/images/help-categories/driver.webp",
    title: "Driver help",
    text: "Find guidance for onboarding, trip offers, navigation, earnings, payouts, and driver safety.",
    href: "#driver-help",
  },
  {
    image: "/images/help-categories/delivery.webp",
    title: "Delivery help",
    text: "Review pickup, courier, tracking, drop-off, and delivery issue guidance.",
    href: "#delivery-help",
  },
  {
    image: "/images/help-categories/business.webp",
    title: "Business help",
    text: "Get support for business accounts, orders, delivery activity, teams, and partnerships.",
    href: "#business-help",
  },
  {
    image: "/images/help-categories/payments.webp",
    title: "Payments",
    text: "Understand payment methods, wallet activity, refunds, driver pay, and payout support.",
    href: "#payments-help",
  },
  {
    image: "/images/help-categories/safety.webp",
    title: "Safety",
    text: "Access safety guidance, reporting, emergency information, and support workflows.",
    href: "#safety-help",
  },
];

const riderTopics = [
  "Requesting and confirming a ride",
  "Ride options and trip requirements",
  "Driver assignment and pickup progress",
  "Changing or canceling a ride",
  "Payment methods and wallet balance",
  "Refund and cancellation questions",
  "Trip sharing and rider safety",
  "Reporting a rider-app issue",
];

const driverTopics = [
  "Creating a driver account",
  "Submitting required documents",
  "Approval and eligibility review",
  "Going online and receiving trip offers",
  "Accepting, declining, and completing trips",
  "Navigation and active-trip support",
  "Earnings and payout activity",
  "Driver safety and incident reporting",
];

const deliveryTopics = [
  "Creating a delivery request",
  "Eligible items and delivery instructions",
  "Pickup and courier progress",
  "Live delivery tracking",
  "Changing or canceling a delivery",
  "Drop-off and completion confirmation",
  "Reporting missing or damaged items",
  "Delivery support and safety",
];

const businessTopics = [
  "Business account interest",
  "Restaurant and merchant onboarding",
  "Team and location access",
  "Creating business delivery requests",
  "Scheduled and recurring activity",
  "Order and delivery visibility",
  "Business billing and account questions",
  "Partnership and operational support",
];

const paymentTopics = [
  {
    icon: CreditCard,
    image: "/images/help-payments/rider-payments.webp",
    title: "Rider payments",
    text: "Supported payment methods can include eligible cards, wallet balance, and device-based payment options.",
  },
  {
    icon: WalletCards,
    image: "/images/help-payments/wallet-activity.webp",
    title: "Wallet activity",
    text: "Review eligible top-ups, ride payments, refunds, and account activity inside the rider experience.",
  },
  {
    icon: CircleHelp,
    image: "/images/help-payments/refund-questions.webp",
    title: "Refund questions",
    text: "Refund eligibility depends on trip status, cancellation timing, payment method, and the applicable policy.",
  },
  {
    icon: Users,
    image: "/images/help-payments/driver-pay.webp",
    title: "Driver pay",
    text: "Drivers see driver-pay and earnings activity without rider fare or internal platform-margin information.",
  },
];

const safetyGuidance = [
  {
    text: "Use local emergency services when there is immediate danger",
    image: "/images/help-safety/emergency-services.webp",
  },
  {
    text: "Move to a safer location when possible",
    image: "/images/help-safety/safer-location.webp",
  },
  {
    text: "Use the in-app safety or support workflow",
    image: "/images/help-safety/in-app-support.webp",
  },
  {
    text: "Share accurate trip, delivery, or account details",
    image: "/images/help-safety/trip-details.webp",
  },
  {
    text: "Preserve relevant messages, photos, and information",
    image: "/images/help-safety/save-records.webp",
  },
  {
    text: "Follow up through the correct AkiGO support path",
    image: "/images/help-safety/follow-up.webp",
  },
];

const commonQuestions = [
  {
    image: "/images/help-faq/city-availability.webp",
    question: "Is AkiGO available in my city?",
    answer:
      "Availability depends on launch-market readiness. AkiGO will share confirmed availability through official launch updates.",
  },
  {
    image: "/images/help-faq/launch-list.webp",
    question: "How do I join the rider or driver launch list?",
    answer:
      "Use the launch-list form on the Ride page or the driver waitlist form on the Drive page.",
  },
  {
    image: "/images/help-faq/contact-support.webp",
    question: "How do I contact AkiGO support?",
    answer:
      "For now, use the contact options on this page. In-app support workflows will be available within active AkiGO experiences.",
  },
  {
    image: "/images/help-faq/ride-booking.webp",
    question: "Can I book a live ride from this website?",
    answer:
      "The marketing website does not currently provide live web booking. Ride requests are intended to be handled through the AkiGO rider experience when available.",
  },
  {
    image: "/images/help-faq/safety-concerns.webp",
    question: "How are safety concerns handled?",
    answer:
      "Immediate danger should be reported to local emergency services. Platform-related concerns can be documented through AkiGO safety and support workflows.",
  },
  {
    image: "/images/help-faq/business-partnership.webp",
    question: "Where can businesses request a partnership?",
    answer:
      "Use the Business page or contact AkiGO directly with your organization and operational needs.",
  },
];

export default function HelpPage() {
  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        <HelpHero />

        {/* CATEGORIES */}
        <section aria-labelledby="support-categories-title" className="border-t border-white/[0.06] py-12 sm:py-14">
          <div className="site-container">
            <div className="text-center">
              <p className="flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-6 bg-[#96ed08]" />
                Support categories
                <span aria-hidden="true" className="h-0.5 w-6 bg-[#96ed08]" />
              </p>
              <h2 id="support-categories-title" className="font-display mx-auto mt-4 max-w-[25ch] text-balance text-[clamp(2rem,4.3vw,3rem)] font-extrabold leading-[1.06] tracking-[-.05em] text-white">
                Start with the area that matches your question.
              </h2>
            </div>

            <div className="mt-8 grid gap-4 sm:mt-9 sm:gap-5 md:grid-cols-2">
              {supportCategories.map(({ image, title, text, href }) => (
                <a
                  key={href}
                  href={href}
                  className="group isolate grid min-w-0 grid-cols-[minmax(0,1fr)_28%] grid-rows-[auto_1fr_auto] items-center gap-x-3 rounded-[1.5rem] border border-white/[.14] bg-[#0d100e] bg-[radial-gradient(ellipse_at_90%_48%,rgba(150,237,8,.065),transparent_60%)] p-5 transition-colors hover:border-[#96ed08]/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] min-[480px]:grid-cols-[minmax(0,1fr)_34%] min-[480px]:gap-x-5 min-[480px]:p-6 md:grid-cols-[minmax(0,1fr)_28%] md:gap-x-3 lg:grid-cols-[minmax(0,1fr)_36%] lg:gap-x-5 xl:p-7"
                >
                  <h3 className="font-display text-[1.375rem] font-bold leading-tight tracking-[-.035em] text-white lg:text-2xl">
                    {title}
                  </h3>
                  <Image
                    src={image}
                    alt=""
                    width={512}
                    height={512}
                    unoptimized
                    loading="lazy"
                    className="col-start-2 row-start-1 h-auto w-full max-w-48 justify-self-end mix-blend-screen motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04] min-[480px]:row-span-3 min-[480px]:-my-4 md:row-span-1 md:my-0 lg:row-span-3 lg:-my-4 xl:-my-5"
                  />
                  <p className="col-span-2 mt-2 self-start text-pretty text-[.9375rem] leading-6 text-white/75 min-[480px]:col-span-1 md:col-span-2 lg:col-span-1 xl:text-base">
                    {text}
                  </p>
                  <span className="col-start-1 mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#96ed08]">
                    View help
                    <ArrowRight aria-hidden="true" size={17} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* RIDER + DRIVER */}
        <section className="border-t border-white/[0.06] py-12 sm:py-14">
          <div className="site-container grid gap-6 md:grid-cols-2">
            <article
              id="rider-help"
              aria-labelledby="rider-help-title"
              className="flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-[1.6rem] border border-white/[.14] bg-[#0d100e]"
            >
              <div className="relative">
                <Image
                  src="/images/help-rider-driver/rider.webp"
                  alt=""
                  width={1024}
                  height={510}
                  unoptimized
                  loading="lazy"
                  className="aspect-[2/1] h-auto w-full object-cover object-top sm:aspect-[2.28/1]"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[40%] bg-[linear-gradient(transparent,#0d100e)]" />
              </div>
              <div className="relative -mt-3 flex flex-1 flex-col px-5 pb-6 sm:-mt-5 sm:px-7 sm:pb-7 lg:px-8 lg:pb-8">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  <CarFront aria-hidden="true" size={19} />
                  Rider help
                </p>
                <h2 id="rider-help-title" className="font-display mt-3 max-w-[24ch] text-balance text-[1.6rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-white sm:text-[1.875rem] lg:text-[2rem]">
                  Help before, during, and after your ride.
                </h2>

                <ul className="mb-5 mt-4 divide-y divide-white/[0.09]">
                  {riderTopics.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-2.5 text-[.9375rem] leading-6 text-white/80 lg:text-base">
                      <Check aria-hidden="true" size={17} strokeWidth={2.5} className="mt-1 shrink-0 text-[#96ed08]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/ride"
                  className="group mt-auto inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-[#96ed08] px-6 py-3 text-[.9375rem] font-extrabold text-black transition-colors hover:bg-[#b1ff3b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Visit the Ride page
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </div>
            </article>

            <article
              id="driver-help"
              aria-labelledby="driver-help-title"
              className="flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-[1.6rem] border border-white/[.14] bg-[#0d100e]"
            >
              <div className="relative">
                <Image
                  src="/images/help-rider-driver/driver.webp"
                  alt=""
                  width={1024}
                  height={510}
                  unoptimized
                  loading="lazy"
                  className="aspect-[2/1] h-auto w-full object-cover object-top sm:aspect-[2.28/1]"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[40%] bg-[linear-gradient(transparent,#0d100e)]" />
              </div>
              <div className="relative -mt-3 flex flex-1 flex-col px-5 pb-6 sm:-mt-5 sm:px-7 sm:pb-7 lg:px-8 lg:pb-8">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  <UserCheck aria-hidden="true" size={19} />
                  Driver help
                </p>
                <h2 id="driver-help-title" className="font-display mt-3 max-w-[24ch] text-balance text-[1.6rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-white sm:text-[1.875rem] lg:text-[2rem]">
                  Support for onboarding and the road.
                </h2>

                <ul className="mb-5 mt-4 divide-y divide-white/[0.09]">
                  {driverTopics.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-2.5 text-[.9375rem] leading-6 text-white/80 lg:text-base">
                      <Check aria-hidden="true" size={17} strokeWidth={2.5} className="mt-1 shrink-0 text-[#96ed08]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/drive"
                  className="group mt-auto inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-[#96ed08] px-6 py-3 text-[.9375rem] font-extrabold text-black transition-colors hover:bg-[#b1ff3b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Visit the Drive page
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* DELIVERY + BUSINESS */}
        <section className="border-t border-white/[0.06] py-12 sm:py-14">
          <div className="site-container grid gap-6 md:grid-cols-2">
            <article
              id="delivery-help"
              aria-labelledby="delivery-help-title"
              className="flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-[1.6rem] border border-white/[.14] bg-[#0d100e]"
            >
              <div className="relative">
                <Image
                  src="/images/help-delivery-business/delivery.webp"
                  alt=""
                  width={1024}
                  height={510}
                  unoptimized
                  loading="lazy"
                  className="aspect-[2/1] h-auto w-full object-cover object-top sm:aspect-[2.28/1]"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[36%] bg-[linear-gradient(transparent,#0d100e_98%)]" />
              </div>
              <div className="relative -mt-3 flex flex-1 flex-col px-5 pb-6 sm:-mt-5 sm:px-7 sm:pb-7 lg:px-8 lg:pb-8">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  <PackageCheck aria-hidden="true" size={19} />
                  Delivery help
                </p>
                <h2 id="delivery-help-title" className="font-display mt-3 max-w-[24ch] text-balance text-[1.6rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-white sm:text-[1.875rem] lg:text-[2rem]">
                  Guidance from pickup to drop-off.
                </h2>

                <ul className="mb-5 mt-4 divide-y divide-white/[0.09]">
                  {deliveryTopics.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-2.5 text-[.9375rem] leading-6 text-white/80 lg:text-base">
                      <Check aria-hidden="true" size={17} strokeWidth={2.5} className="mt-1 shrink-0 text-[#96ed08]" />
                      <span className="text-pretty">{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/deliver"
                  className="group mt-auto inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-[#96ed08] px-5 py-3 sm:px-6 text-[.9375rem] font-extrabold text-black transition-colors hover:bg-[#b1ff3b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Visit the Deliver page
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </div>
            </article>

            <article
              id="business-help"
              aria-labelledby="business-help-title"
              className="flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-[1.6rem] border border-white/[.14] bg-[#0d100e]"
            >
              <div className="relative">
                <Image
                  src="/images/help-delivery-business/business.webp"
                  alt=""
                  width={1024}
                  height={510}
                  unoptimized
                  loading="lazy"
                  className="aspect-[2/1] h-auto w-full object-cover object-top sm:aspect-[2.28/1]"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[36%] bg-[linear-gradient(transparent,#0d100e_98%)]" />
              </div>
              <div className="relative -mt-3 flex flex-1 flex-col px-5 pb-6 sm:-mt-5 sm:px-7 sm:pb-7 lg:px-8 lg:pb-8">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  <Building2 aria-hidden="true" size={19} />
                  Business help
                </p>
                <h2 id="business-help-title" className="font-display mt-3 max-w-[24ch] text-balance text-[1.6rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-white sm:text-[1.875rem] lg:text-[2rem]">
                  Support for organizations and partners.
                </h2>

                <ul className="mb-5 mt-4 divide-y divide-white/[0.09]">
                  {businessTopics.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-2.5 text-[.9375rem] leading-6 text-white/80 lg:text-base">
                      <Check aria-hidden="true" size={17} strokeWidth={2.5} className="mt-1 shrink-0 text-[#96ed08]" />
                      <span className="text-pretty">{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/business"
                  className="group mt-auto inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-[#96ed08] px-5 py-3 sm:px-6 text-[.9375rem] font-extrabold text-black transition-colors hover:bg-[#b1ff3b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Visit the Business page
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* PAYMENTS */}
        <section
          id="payments-help"
          aria-labelledby="payments-help-title"
          className="scroll-mt-28 border-t border-white/[0.06] py-12 sm:py-14"
        >
          <div className="site-container">
            <div className="text-center">
              <p className="flex items-center justify-center gap-3 text-balance text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-6 shrink-0 bg-[#96ed08]" />
                Payments and account activity
                <span aria-hidden="true" className="h-0.5 w-6 shrink-0 bg-[#96ed08]" />
              </p>
              <h2 id="payments-help-title" className="font-display mx-auto mt-4 max-w-[28ch] text-balance text-[clamp(1.625rem,8vw,2rem)] sm:text-[clamp(2rem,4.3vw,3rem)] font-extrabold leading-[1.06] tracking-[-.05em] text-white">
                Understand payment, refund, and earnings support.
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:mt-9 sm:grid-cols-2 min-[70rem]:grid-cols-4">
              {paymentTopics.map(({ icon: Icon, title, text, image }) => (
                <article
                  key={title}
                  className="min-w-0 overflow-hidden rounded-[1.5rem] border border-white/[.14] bg-[#0d100e]"
                >
                  <div className="relative">
                    <Image
                      src={image}
                      alt=""
                      width={720}
                      height={480}
                      unoptimized
                      loading="lazy"
                      className="h-auto w-full"
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[23%] bg-[linear-gradient(transparent,#0d100e)]" />
                  </div>
                  <div className="px-5 pb-6 pt-3">
                    <h3 className="font-display flex items-center gap-2.5 text-[1.375rem] font-bold leading-tight tracking-[-.035em] text-white">
                      <Icon aria-hidden="true" size={21} className="shrink-0 text-[#96ed08]" />
                      {title}
                    </h3>
                    <p className="mt-3 text-pretty text-[.9375rem] leading-6 text-white/75">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SAFETY */}
        <section
          id="safety-help"
          aria-labelledby="safety-help-title"
          className="scroll-mt-28 border-t border-white/[0.06] py-12 sm:py-14"
        >
          <div className="site-container">
            <div className="grid gap-y-6 rounded-[1.6rem] border border-[#96ed08]/20 bg-[radial-gradient(ellipse_at_top_left,#14200f_0%,#0c100d_40%,#090b0a_82%)] px-4 py-6 sm:rounded-[1.875rem] sm:p-7 lg:grid-cols-[.7fr_1.3fr] lg:gap-x-7 lg:gap-y-7 min-[74rem]:gap-x-10 min-[74rem]:p-9">
              <div className="min-w-0 self-end">
                <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.18em] text-[#96ed08]">
                  <ShieldCheck aria-hidden="true" size={23} strokeWidth={2.2} />
                  Safety help
                </p>

                <h2 id="safety-help-title" className="font-display mt-4 max-w-[24ch] text-balance text-[clamp(1.625rem,7.65vw,2.125rem)] font-extrabold leading-[1.07] tracking-[-.045em] text-white sm:text-[2.5rem] lg:text-[clamp(2.125rem,3.3vw,2.625rem)]">
                  Immediate danger requires emergency services.
                </h2>

                <p className="mt-4 max-w-[60ch] text-pretty text-base leading-[1.65] text-white/80">
                  AkiGO support can assist with platform reporting and
                  follow-up, but it does not replace police, fire, ambulance,
                  or other local emergency services.
                </p>
              </div>

              <ul role="list" className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                {safetyGuidance.map(({ text, image }) => (
                  <li
                    key={text}
                    className="flex min-w-0 items-center gap-4 rounded-[1.125rem] border border-white/[.12] bg-[#111512] p-2.5 pr-3.5 sm:pr-4"
                  >
                    <div className="relative size-[clamp(4.25rem,21vw,6rem)] shrink-0 sm:size-[clamp(5rem,12.5vw,6.5rem)] lg:size-[clamp(5rem,8vw,6.5rem)]">
                      <Image
                        src={image}
                        alt=""
                        width={384}
                        height={384}
                        unoptimized
                        loading="lazy"
                        className="size-full rounded-xl"
                      />
                      <span aria-hidden="true" className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full border-[3px] border-[#111512] bg-[#96ed08] text-black">
                        <Check size={12} strokeWidth={3.25} />
                      </span>
                    </div>
                    <span className="min-w-0 text-pretty text-[.9375rem] font-semibold leading-[1.42] tracking-[-.01em] text-white sm:text-base">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/safety"
                className="group inline-flex min-h-12 items-center justify-center gap-3 self-start justify-self-start rounded-full bg-[#96ed08] px-5 py-3 text-[.9375rem] font-extrabold text-black transition-colors hover:bg-[#b1ff3b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6 lg:col-start-1 lg:row-start-2"
              >
                Open the Safety Center
                <ArrowRight aria-hidden="true" size={18} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="help-faq"
          aria-labelledby="help-faq-title"
          className="scroll-mt-28 border-t border-white/[0.06] py-12 sm:py-14"
        >
          <div className="site-container">
            <div className="text-center">
              <p className="flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-6 shrink-0 bg-[#96ed08]" />
                Common questions
                <span aria-hidden="true" className="h-0.5 w-6 shrink-0 bg-[#96ed08]" />
              </p>
              <h2 id="help-faq-title" className="font-display mt-4 text-balance text-[clamp(1.75rem,7.6vw,2.125rem)] font-extrabold leading-[1.08] tracking-[-.05em] text-white sm:text-[clamp(2.125rem,4.3vw,3rem)]">
                Quick answers about AkiGO.
              </h2>
            </div>

            <div className="mx-auto mt-8 max-w-4xl space-y-3 sm:mt-9">
              {commonQuestions.map(({ question, answer, image }) => (
                <details
                  key={question}
                  className="group rounded-[1.25rem] border border-white/[.14] bg-[#0d100e] transition-colors open:border-[#96ed08]/45 open:bg-[#10170e] hover:border-[#96ed08]/40"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-3 rounded-[1.25rem] p-2.5 pr-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] sm:gap-5 sm:p-3 sm:pr-5 [&::-webkit-details-marker]:hidden">
                    <Image
                      src={image}
                      alt=""
                      width={256}
                      height={256}
                      unoptimized
                      loading="lazy"
                      className="size-12 shrink-0 rounded-xl sm:size-16 sm:rounded-[.875rem]"
                    />
                    <span className="font-display min-w-0 flex-1 text-pretty text-base font-bold leading-[1.35] tracking-[-.018em] text-white sm:text-[1.1875rem]">
                      {question}
                    </span>
                    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-[#96ed08]/10 text-[#96ed08] transition-colors group-open:bg-[#96ed08] group-open:text-black sm:size-9">
                      <ChevronRight
                        size={20}
                        strokeWidth={2.4}
                        className="group-open:rotate-90 motion-safe:transition-transform"
                      />
                    </span>
                  </summary>
                  <p className="mx-4 border-t border-white/[.12] pb-5 pt-4 text-pretty text-base leading-[1.65] text-white/80 sm:ml-24 sm:mr-7 sm:pb-6 sm:pr-9">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section
          id="help-contact"
          aria-labelledby="help-contact-title"
          className="scroll-mt-28 border-t border-white/[0.06] py-12 sm:py-16"
        >
          <div className="site-container">
            <div className="relative isolate overflow-hidden rounded-[1.65rem] border border-[#96ed08]/25 bg-[#0b100d] shadow-[0_0_70px_rgba(150,237,8,0.04)]">
              <div className="pointer-events-none relative aspect-[3/2] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[54%]">
                <Image
                  src="/images/help-contact/support-agent.webp"
                  alt=""
                  width={1200}
                  height={800}
                  loading="lazy"
                  unoptimized
                  className="h-full w-full object-cover object-[62%_20%]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b100d_0%,transparent_29%)] md:bg-[linear-gradient(90deg,#0b100d_0%,rgba(11,16,13,0.91)_10%,transparent_43%)]" />
              </div>

              <div className="relative px-5 pb-8 sm:px-9 sm:pb-10 md:w-[55%] md:py-10 md:pr-4 lg:py-12 lg:pl-12">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  <Headphones size={17} aria-hidden="true" />
                  Still need help?
                </p>
                <h2
                  id="help-contact-title"
                  className="font-display mt-3 text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-4xl lg:text-[2.625rem]"
                >
                  Contact AkiGO support.
                </h2>
                <p className="mt-4 max-w-[31rem] text-base leading-7 text-white/80">
                  Send us your question with the relevant account, trip, delivery,
                  driver, or business details.
                </p>
                <p className="mt-3 flex max-w-[31rem] items-start gap-2 text-sm font-medium leading-6 text-white/75">
                  <LockKeyhole className="mt-1 shrink-0 text-[#96ed08]" size={16} aria-hidden="true" />
                  Do not include passwords or complete payment-card numbers.
                </p>
                <div className="mt-6">
                  <Link
                    href="/contact#contact-form"
                    className={`${primaryButton} w-full motion-reduce:transition-none sm:w-auto`}
                  >
                    Contact support
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <SupportRequestForm />
      </main>
    </MarketingLayout>
  );
}
