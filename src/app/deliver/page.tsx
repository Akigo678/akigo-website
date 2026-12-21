import Image from "next/image";
import Link from "next/link";
import {
  Headset,
  ArrowRight,
  Box,
  Building2,
  CalendarClock,
  Clock3,
  FileText,
  MapPin,
  MessageCircle,
  Navigation,
  PackageCheck,
  ReceiptText,
  Route,
  ShieldCheck,
  ShoppingBag,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import DeliveryLifecycle from "./DeliveryLifecycle";
import DeliveryTrackingPreview from "./DeliveryTrackingPreview";

import {
  LaunchListForm,
  MarketingLayout,
  primaryButton,
  secondaryButton,
} from "@/components/marketing";
import {getPublishedHomepage} from "@/lib/website/homepage";
import AkiGoDeliveryPhotoCards from "./delivery-photo-cards";

export const revalidate = 60;

const deliveryTypes = [
  {
    icon: UtensilsCrossed,
    title: "Meals",
    text: "Local meal delivery from participating restaurants and food businesses.",
  },
  {
    icon: Box,
    title: "Packages",
    text: "Move everyday packages and eligible local items from pickup to drop-off.",
  },
  {
    icon: FileText,
    title: "Documents",
    text: "Coordinate delivery for important documents and business materials.",
  },
  {
    icon: ShoppingBag,
    title: "Retail",
    text: "Connect customers with eligible local retail and convenience purchases.",
  },
  {
    icon: ReceiptText,
    title: "Essentials",
    text: "Support practical local delivery needs for everyday essential items.",
  },
  {
    icon: Building2,
    title: "Business logistics",
    text: "Help local organizations coordinate recurring and on-demand delivery needs.",
  },
];

const deliverySteps = [
  {
    number: "01",
    title: "Create a delivery",
    text: "Enter both addresses, describe the item, and add any delivery instructions.",
    image: "/images/delivery-steps/create.webp",
    alt: "A shop owner enters delivery details on her phone beside a parcel sealed with lime tape.",
  },
  {
    number: "02",
    title: "Confirm your request",
    text: "Check the pickup and drop-off details before sending your request.",
    image: "/images/delivery-steps/confirm.webp",
    alt: "The shop owner checks the pickup and drop-off points on her phone.",
  },
  {
    number: "03",
    title: "Track your delivery",
    text: "Follow your courier’s progress from pickup to the delivery address.",
    image: "/images/delivery-steps/track.webp",
    alt: "A bicycle courier follows a route marked with a destination pin.",
  },
  {
    number: "04",
    title: "Get confirmation",
    text: "You’ll get an update when the courier delivers your item.",
    image: "/images/delivery-steps/delivered.webp",
    alt: "The courier hands the lime-taped parcel to the recipient at her door.",
  },
];

const useCases = [
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    text: "Send freshly prepared meals from your kitchen to nearby customers.",
    image: "/images/delivery-community/restaurants.webp",
    alt: "A chef hands a packed takeout order to a courier at a restaurant counter.",
  },
  {
    icon: Store,
    title: "Retailers",
    text: "Deliver flowers, gifts, and other store purchases to local customers.",
    image: "/images/delivery-community/retailers.webp",
    alt: "A florist ties a green ribbon around a bouquet for a customer.",
  },
  {
    icon: FileText,
    title: "Professional services",
    text: "Send approved documents and project plans between offices and clients.",
    image: "/images/delivery-community/professional-services.webp",
    alt: "An architect slides a building plan into a large envelope.",
  },
  {
    icon: Building2,
    title: "Organizations",
    text: "Arrange regular deliveries of supplies to schools and community centers.",
    image: "/images/delivery-community/organizations.webp",
    alt: "Two volunteers pack notebooks and a backpack for a school supply drive.",
  },
];

const trackingItems = [
  { icon: PackageCheck, label: "Pickup confirmation" },
  { icon: Navigation, label: "Courier location and route" },
  { icon: Clock3, label: "Delivery status updates" },
  { icon: MapPin, label: "Drop-off confirmation" },
  { icon: MessageCircle, label: "In-app messaging" },
  { icon: Headset, label: "Delivery support" },
];

export default async function DeliverPage() {
  const published=await getPublishedHomepage();
  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        {/* HERO */}
        <section className="relative isolate overflow-hidden pt-[88px]">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center" style={{backgroundImage:`url("${published.deliverHeroBackgroundImage || "/images/deliver-visuals/delivery-hero.png"}")`}}/>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,.91)_0%,rgba(0,0,0,.79)_41%,rgba(0,0,0,.72)_100%),linear-gradient(0deg,#050505,transparent_24%,transparent_80%,#050505)]"/>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_73%_23%,rgba(150,237,8,0.10),transparent_34%)]" />
          <div className="pointer-events-none absolute left-[-15rem] top-16 h-[34rem] w-[34rem] rounded-full bg-[#96ed08]/[0.04] blur-[145px]" />

          <div className="site-container relative z-10 grid min-h-[690px] items-center gap-14 py-14 lg:grid-cols-[1.03fr_0.97fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.025] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#96ed08]">
                <span className="size-2 rounded-full bg-[#96ed08] shadow-[0_0_14px_rgba(150,237,8,.9)]" />
                Deliver with AkiGO
              </div>

              <h1 className="font-display mt-6 max-w-[760px] text-5xl font-extrabold leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-[5.15rem]">
                Local delivery,
                <br />
                <span className="text-[#96ed08]">made more connected.</span>
              </h1>

              <p className="mt-6 max-w-[600px] text-lg leading-8 text-white/60">
                Move meals, packages, documents, retail items, and everyday
                essentials through one flexible local delivery experience.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <a href="#delivery-launch-list" className={primaryButton}>
                  Join the delivery launch list
                  <ArrowRight size={18} />
                </a>

                <Link href="/business" className={secondaryButton}>
                  Business solutions
                  <ArrowRight size={18} />
                </Link>

                <Link href="/faq/delivery" className={secondaryButton}>
                  Delivery FAQ
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: PackageCheck, label: "Multiple delivery types" },
                  { icon: MapPin, label: "Live progress" },
                  { icon: CalendarClock, label: "Scheduled delivery" },
                  { icon: ShieldCheck, label: "Support tools" },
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

            <div className="relative mx-auto flex w-full max-w-[550px] flex-col items-center overflow-hidden rounded-[2.5rem] border border-[#96ed08]/20 bg-[radial-gradient(ellipse_at_50%_45%,rgba(150,237,8,.14),rgba(0,0,0,.77)_70%)] px-6 pb-6 pt-8 shadow-[0_25px_85px_rgba(0,0,0,.58)] sm:px-10">
              <div className="flex w-full items-center justify-between gap-4">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">AkiGO Delivery · Live tracking</p>
                <span className="rounded-full border border-[#96ed08]/25 bg-[#96ed08]/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-[#96ed08]">On the way</span>
              </div>
              <img src={published.deliverHeroPhoneImage || "/images/deliver-visuals/tracking-phone.png"} alt="Realistic AkiGO Delivery phone showing package tracking in Orlando" className="mt-5 h-[490px] w-auto max-w-full object-contain drop-shadow-[0_22px_45px_rgba(0,0,0,.85)] sm:h-[550px]" />
              <p className="mt-4 max-w-sm text-center text-xs leading-5 text-white/40">Illustrative delivery tracking preview. Availability and updates depend on your order.</p>
            </div>
          </div>
        </section>

        {/* DELIVERY TYPES */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Delivery options
              </p>

              <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                Flexible delivery for everyday needs.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/55">
                Choose the delivery experience that matches the item, timing,
                customer, and local business need.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              <AkiGoDeliveryPhotoCards items={deliveryTypes} />
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          aria-labelledby="delivery-steps-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16"
        >
          <div className="site-container">
            <div className="mx-auto max-w-5xl text-center">
              <p className="flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                How delivery works
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
              </p>
              <h2
                id="delivery-steps-heading"
                className="font-display mt-3 text-balance text-[2.125rem] font-extrabold leading-[1.07] tracking-[-0.05em] sm:text-[clamp(2.5rem,4vw,3.25rem)]"
              >
                From request <span className="whitespace-nowrap text-[#96ed08]">to drop-off.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-balance text-base leading-7 text-white/75 sm:text-lg">
                Delivery availability, eligible items, and service rules can vary
                by location and delivery type.
              </p>
            </div>

            <ol role="list" className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 min-[72rem]:grid-cols-4">
              {deliverySteps.map(({ number, title, text, image, alt }) => (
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
                  <div className="px-5 pb-6 pt-8">
                    <h3 className="font-display text-xl font-bold leading-tight tracking-[-0.03em] xl:text-[1.3125rem]">
                      {title}
                    </h3>
                    <p className="mt-2 text-pretty text-base leading-6 text-white/75">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* TRACKING */}
        <section
          aria-labelledby="delivery-visibility-heading"
          className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container grid items-center gap-y-7 lg:grid-cols-[1.08fr_1fr] lg:gap-x-12 xl:gap-x-16">
            <div className="mx-auto w-full max-w-2xl lg:col-start-2 lg:row-start-1 lg:self-end">
              <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                Delivery visibility
              </p>
              <h2
                id="delivery-visibility-heading"
                className="font-display mt-4 text-balance text-[clamp(1.875rem,9vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.05em]"
              >
                Follow your delivery <span className="block text-[#96ed08]">in one place.</span>
              </h2>
              <p className="mt-5 max-w-lg text-pretty text-base leading-7 text-white/75 sm:text-lg">
                Customers and participating businesses can track eligible orders
                from pickup to drop-off, message the courier, and get help in the app.
              </p>
            </div>

            <DeliveryTrackingPreview />

            <ul role="list" className="mx-auto grid w-full max-w-2xl gap-x-5 min-[32rem]:grid-cols-2 lg:col-start-2 lg:row-start-2 lg:self-start">
              {trackingItems.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 border-t border-white/[0.12] py-4 text-[0.9375rem] font-semibold leading-5 text-white/90 xl:py-5 xl:text-base"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#96ed08]/[0.09] text-[#96ed08]">
                    <Icon aria-hidden="true" size={21} strokeWidth={1.9} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* DELIVERY FLOW */}
        <DeliveryLifecycle />

        {/* USE CASES */}
        <section className="border-t border-white/[0.06] py-20 sm:py-24">
          <div className="site-container">
            <div className="mb-16 grid overflow-hidden rounded-[2rem] border border-[#96ed08]/20 bg-[linear-gradient(130deg,#10190c,#050505)] lg:grid-cols-[.85fr_1.15fr]">
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#96ed08]">From pickup to doorstep</p>
                <h2 className="font-display mt-4 max-w-md text-4xl font-extrabold leading-tight tracking-[-0.05em] sm:text-5xl">Handled with care. Delivered with purpose.</h2>
                <p className="mt-5 max-w-md leading-7 text-white/55">From a local shop to a customer’s front door, AkiGO brings pickup and delivery into one connected experience.</p>
                <a href="#delivery-launch-list" className="mt-7 inline-flex items-center gap-2 font-bold text-[#96ed08]">Explore AkiGO Delivery <ArrowRight size={18}/></a>
              </div>
              <img src={published.deliverHandoffImage || "/images/deliver-visuals/doorstep-handoff.png"} alt="Courier carefully handing a sealed parcel to a customer at their doorstep" className="h-[300px] w-full object-cover sm:h-[400px] lg:h-full lg:min-h-[430px]"/>
            </div>
            <section aria-labelledby="delivery-community-heading">
              <div className="mx-auto max-w-5xl text-center">
                <p className="flex items-center justify-center gap-2 text-[0.6875rem] font-extrabold uppercase tracking-[0.15em] text-[#96ed08] sm:gap-3 sm:text-xs sm:tracking-[0.18em]">
                  <span aria-hidden="true" className="h-0.5 w-5 shrink-0 bg-[#96ed08] sm:w-7" />
                  Built for local communities
                  <span aria-hidden="true" className="h-0.5 w-5 shrink-0 bg-[#96ed08] sm:w-7" />
                </p>
                <h2
                  id="delivery-community-heading"
                  className="font-display mt-3 text-balance text-[clamp(1.875rem,8.5vw,2.25rem)] font-extrabold leading-[1.07] tracking-[-0.05em] sm:text-[clamp(2.5rem,4vw,3.25rem)]"
                >
                  Local delivery for <span className="text-[#96ed08]">you and your business.</span>
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-balance text-base leading-7 text-white/75 sm:text-lg">
                  Send a gift across town or arrange regular pickups for your team.{" "}
                  <span className="sm:block">Service availability and eligible items vary by location.</span>
                </p>
              </div>

              <ul role="list" className="mx-auto mt-8 grid max-w-lg gap-5 sm:mt-10 sm:max-w-4xl sm:grid-cols-2 min-[72rem]:max-w-none min-[72rem]:grid-cols-4">
                {useCases.map(({ icon: Icon, title, text, image, alt }) => (
                  <li
                    key={title}
                    className="min-w-0 overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#101110]"
                  >
                    <div className="relative">
                      <Image
                        src={image}
                        alt={alt}
                        width={762}
                        height={508}
                        unoptimized
                        loading="lazy"
                        className="block h-auto w-full"
                      />
                      <span aria-hidden="true" className="absolute -bottom-5 left-5 grid size-11 place-items-center rounded-xl border border-[#96ed08]/30 bg-[#17210e] text-[#96ed08] ring-4 ring-[#101110]">
                        <Icon size={22} strokeWidth={1.9} />
                      </span>
                    </div>
                    <div className="px-5 pb-6 pt-9">
                      <h3 className="font-display text-xl font-bold leading-tight tracking-[-0.03em] xl:text-[1.3125rem]">
                        {title}
                      </h3>
                      <p className="mt-2 text-pretty text-base leading-6 text-white/75">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>

        {/* SUPPORT + SCHEDULING */}
        <section aria-label="Delivery support and scheduling" className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16 lg:py-20">
          <div className="site-container grid max-w-xl gap-5 md:max-w-none md:grid-cols-2 lg:gap-6">
            <article className="flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-white/[0.12] bg-[#101110]">
              <Image
                src="/images/delivery-support/support.webp"
                alt="A delivery support agent wearing a headset at her desk."
                width={1246}
                height={623}
                unoptimized
                loading="lazy"
                className="block h-auto w-full"
              />
              <div className="flex flex-1 flex-col px-5 pb-4 pt-6 sm:px-6 lg:px-8 lg:pb-5 lg:pt-8">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  <ShieldCheck aria-hidden="true" size={20} />
                  Delivery support
                </p>
                <h2 className="font-display mt-3 text-balance text-2xl font-extrabold leading-tight tracking-[-0.04em] lg:text-[2rem]">
                  Get help with a delivery.
                </h2>
                <p className="mt-3 flex-1 text-pretty pb-5 text-base leading-6 text-white/75 lg:leading-7">
                  If something goes wrong at pickup or drop-off, message your courier or report the issue to AkiGO support.
                </p>
                <div className="border-t border-white/10 pt-3">
                  <Link
                    href="/safety"
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm font-bold text-[#96ed08] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]"
                  >
                    Explore AkiGO safety
                    <ArrowRight aria-hidden="true" size={18} />
                  </Link>
                </div>
              </div>
            </article>

            <article className="flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-white/[0.12] bg-[#101110]">
              <Image
                src="/images/delivery-support/scheduling.webp"
                alt="A customer checking his phone beside a parcel and a clock."
                width={1246}
                height={623}
                unoptimized
                loading="lazy"
                className="block h-auto w-full"
              />
              <div className="flex flex-1 flex-col px-5 pb-4 pt-6 sm:px-6 lg:px-8 lg:pb-5 lg:pt-8">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  <CalendarClock aria-hidden="true" size={20} />
                  Scheduled delivery
                </p>
                <h2 className="font-display mt-3 text-balance text-2xl font-extrabold leading-tight tracking-[-0.04em] lg:text-[2rem]">
                  Plan a pickup in advance.
                </h2>
                <p className="mt-3 flex-1 text-pretty pb-5 text-base leading-6 text-white/75 lg:leading-7">
                  For eligible deliveries, choose a pickup window that gives you time to get your order ready.
                </p>
                <div className="border-t border-white/10 pt-3">
                  <p className="flex min-h-11 items-center gap-2.5 text-sm font-medium leading-5 text-white/80">
                    <Route aria-hidden="true" className="shrink-0 text-[#96ed08]" size={18} />
                    Availability varies by location and delivery type.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* DELIVERY FAQ CTA */}
        <section aria-labelledby="delivery-faq-heading" className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16 lg:py-20">
          <div className="site-container">
            <div className="relative isolate grid items-center overflow-hidden rounded-[1.6rem] border border-[#96ed08]/20 bg-[#0d100b] md:grid-cols-[1.3fr_1fr] lg:rounded-[2rem]">
              <div className="relative z-10 px-5 pb-8 pt-5 text-center sm:px-9 sm:pb-10 md:py-11 md:pr-0 md:text-left lg:py-14 lg:pl-14 xl:pl-16">
                <p className="flex items-center justify-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.18em] text-[#96ed08] sm:text-xs md:justify-start">
                  <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                  Delivery questions
                </p>
                <h2 id="delivery-faq-heading" className="font-display mt-4 text-balance text-[clamp(2rem,8vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.05em] md:text-[clamp(2rem,4.15vw,3.375rem)]">
                  Know before <span className="whitespace-nowrap text-[#96ed08]">you send.</span>
                </h2>
                <p className="mx-auto mt-4 max-w-[34rem] text-pretty text-base leading-6 text-white/80 md:mx-0 lg:text-lg lg:leading-7">
                  See what you can and can’t send. Learn how to schedule a pickup, track a package, or get help with a failed delivery or a refund.
                </p>
                <Link
                  href="/faq/delivery"
                  className={`${primaryButton} mt-6 max-w-full text-center motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:mt-7`}
                >
                  View Delivery FAQ
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0" />
                </Link>
              </div>

              <div aria-hidden="true" className="relative row-start-1 flex h-full items-center justify-center pt-7 md:col-start-2 md:px-4 md:py-9 lg:pr-10">
                <div className="pointer-events-none absolute -inset-x-1/4 -inset-y-8 bg-[radial-gradient(ellipse_at_center,rgba(150,237,8,0.17),transparent_68%)]" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(200,255,119,0.17)_1px,transparent_1.2px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_72%)]" />
                <div className="relative w-[75%] max-w-[16rem] sm:max-w-[18rem] md:w-full md:max-w-[24rem] lg:max-w-[26rem]">
                  <div className="absolute -bottom-1 left-1/4 h-[8%] w-1/2 rounded-[50%] bg-black/70 blur-md" />
                  <Image
                    src="/images/delivery-faq/delivery-questions.webp"
                    alt=""
                    width={1024}
                    height={768}
                    unoptimized
                    loading="lazy"
                    className="relative block h-auto w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LAUNCH LIST */}
        <section
          id="delivery-launch-list"
          aria-labelledby="delivery-updates-title"
          className="scroll-mt-28 border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto grid max-w-2xl items-center gap-7 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_minmax(0,1.13fr)] lg:gap-12 xl:gap-16">
              <div className="min-w-0">
                <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.18em] text-[#96ed08] sm:text-xs">
                  <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                  Deliver with AkiGO
                </p>
                <h2
                  id="delivery-updates-title"
                  className="font-display mt-4 text-[clamp(1.75rem,8vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.055em] lg:text-[clamp(2.75rem,4.3vw,3.5rem)]"
                >
                  Get delivery updates <span className="block text-[#96ed08]">for your area.</span>
                </h2>
                <p className="mt-4 max-w-[31rem] text-pretty text-base leading-6 text-white/80 sm:text-lg sm:leading-7">
                  Find out where AkiGO delivers next and get email updates about local partnerships.
                </p>
                <Image
                  src="/images/delivery-launch-list/delivery-updates.webp"
                  alt="An AkiGO courier riding a lime green scooter beside the lake in Orlando"
                  width={1344}
                  height={641}
                  unoptimized
                  loading="lazy"
                  className="mt-6 block h-auto w-full rounded-[1.25rem] sm:mt-7 sm:rounded-3xl"
                />
              </div>

              <div className="min-w-0 rounded-[1.5rem] border border-white/[0.14] bg-[#0d100c] p-5 sm:rounded-[2rem] sm:p-8 xl:p-9">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.12] pb-5">
                  <h3 className="font-display text-2xl font-extrabold tracking-[-0.04em] sm:text-[1.65rem]">
                    Your details
                  </h3>
                  <p className="text-sm text-white/75">
                    <span className="font-bold text-[#96ed08]">*</span> Required
                  </p>
                </div>

                {/* Keep field labels and spacing specific to this instance of the shared form. */}
                <div
                  className="
                    [&_form>div.absolute:has(>input[name=website])]:invisible
                    [&_form>.grid]:gap-x-5 [&_form>.grid]:gap-y-5
                    [&_label>.sr-only]:not-sr-only [&_label>.sr-only]:mb-2 [&_label>.sr-only]:block
                    [&_label>.sr-only]:text-sm [&_label>.sr-only]:font-bold [&_label>.sr-only]:text-white/90
                    [&_label:has(>input:required)>.sr-only]:after:text-[#96ed08]
                    [&_label:has(>input:required)>.sr-only]:after:content-['_*']
                    [&_label:has(>input:optional)>.sr-only]:after:font-normal
                    [&_label:has(>input:optional)>.sr-only]:after:text-white/65
                    [&_label:has(>input:optional)>.sr-only]:after:content-['_(optional)']
                    [&_label>.sr-only+input]:min-h-[3.25rem] [&_label>.sr-only+input]:bg-[#060706]
                    [&_label>.sr-only+input]:border-white/30 [&_label>.sr-only+input]:text-base
                    [&_label>.sr-only+input]:focus:border-[#96ed08] [&_label>.sr-only+input]:focus:ring-[#96ed08]/25
                    [&_label:has(>.sr-only)>input]:placeholder:opacity-0
                    [&_label:has(>input[type=checkbox])]:cursor-pointer [&_label:has(>input[type=checkbox])]:border-0
                    [&_label:has(>input[type=checkbox])]:bg-transparent [&_label:has(>input[type=checkbox])]:p-0
                    [&_input[type=checkbox]]:mt-0.5 [&_input[type=checkbox]]:size-5
                    [&_input[type=checkbox]+span]:text-sm [&_input[type=checkbox]+span]:leading-[1.55]
                    [&_input[type=checkbox]+span]:text-white/75 [&_form_a]:underline
                    [&_form_button]:min-h-14 [&_form_button]:rounded-full [&_form_button]:text-base
                    [&_form_[aria-live]_p]:text-sm [&_form_[aria-live]_p]:leading-6
                  "
                >
                  <LaunchListForm
                    source="deliver_page"
                    buttonLabel="Join the Delivery List"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
