import Image from "next/image";
import Link from "next/link";
import {
  Flag,
  ArrowRight,
  Baby,
  Box,
  CalendarClock,
  CarFront,
  Check,
  Clock3,
  CreditCard,
  Crown,
  Headphones,
  HeartHandshake,
  MapPinned,
  MessageCircle,
  Navigation,
  PawPrint,
  Route,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  WalletCards,
  Zap,
} from "lucide-react";

import {
  LaunchListForm,
  MarketingLayout,
  primaryButton,
  secondaryButton,
} from "@/components/marketing";
import RideVehicleShowcase from "@/components/marketing/RideVehicleShowcase";
import RideOptionsExplorer from "@/components/marketing/RideOptionsExplorer";
import RiderJourneyShowcase from "@/components/marketing/RiderJourneyShowcase";
import {getPublishedHomepage} from "@/lib/website/homepage";

const rideOptions = [
  {
    icon: CarFront,
    title: "Basic",
    image: "akigo-car-basic.png",
    text: "Affordable, reliable rides for everyday travel.",
    tag: "Everyday",
  },
  {
    icon: Zap,
    title: "Priority",
    image: "akigo-car-basic.png",
    text: "A faster pickup option when time matters.",
    tag: "Faster pickup",
  },
  {
    icon: Clock3,
    title: "Wait & Save",
    image: "akigo-car-basic.png",
    text: "A lower-cost option when your pickup time is flexible.",
    tag: "Best value",
  },
  {
    icon: Sparkles,
    title: "Comfort",
    image: "akigo-comfort-cars.png",
    text: "A more refined ride with additional comfort.",
    tag: "Extra comfort",
  },
  {
    icon: Users,
    title: "XL",
    image: "akigo-comfort-XL.png",
    text: "Extra room for groups, families, and luggage.",
    tag: "More space",
  },
  {
    icon: Users,
    title: "XXL",
    image: "akigo-xxl.png",
    text: "A larger-capacity option for bigger groups and more luggage.",
    tag: "Largest groups",
  },
  {
    icon: PawPrint,
    title: "Pet",
    image: "akigo-car-basic.png",
    text: "Request a ride that can accommodate your pet.",
    tag: "Pet friendly",
  },
  {
    icon: Crown,
    title: "Executive",
    image: "akigo-black-executive.png",
    text: "Premium vehicles for work, events, and special occasions.",
    tag: "Premium",
  },
  {
    icon: ShieldCheck,
    title: "Executive SUV",
    image: "akigo-comfort-XL.png",
    text: "Premium SUV space for passengers and luggage.",
    tag: "Premium SUV",
  },
  {
    icon: Box,
    title: "Courier",
    image: "akigo-delivery-box.png",
    text: "Send eligible local packages through the AkiGO network.",
    tag: "Local delivery",
  },
  {
    icon: Baby,
    title: "Car Seat",
    image: "akigo-comfort-cars.png",
    text: "Request an eligible ride with a car-seat option.",
    tag: "Family option",
  },
  {icon: Navigation, title:"Airport Express", image:"akigo-comfort-car.png", text:"Convenient transportation for eligible airport trips.", tag:"Airport rides"},
  {icon: ShieldCheck, title:"Wheelchair Accessible", image:"akigo-wheelchair-accessible.png", text:"Accessible transportation options where available.", tag:"Accessibility"},
  {icon: Box, title:"Pickup Truck", image:"akigo-pickup-truck.png", text:"Utility vehicle option for eligible delivery needs.", tag:"Utility"},
  {icon: Crown, title:"AkiGO Black", image:"akigo-black.png", text:"Luxury black sedan with a professional driving experience.", tag:"Luxury sedan"},
  {icon: Crown, title:"AkiGO Black SUV", image:"akigo-black-suv.png", text:"Premium luxury SUV with spacious seating.", tag:"Luxury SUV"},
  {icon: Crown, title:"AkiGO Black Executive", image:"akigo-black-executive.png", text:"Exclusive executive luxury transportation.", tag:"Executive"},
  {icon: Users, title:"AkiGO Black Van", image:"akigo-black-van.png", text:"Premium luxury van for group travel.", tag:"Luxury van"},
];

const heroBenefits = [
  {
    icon: ShieldCheck,
    title: "Safety tools",
    text: "Access trip sharing, communication, and support.",
  },
  {
    icon: MapPinned,
    title: "Live visibility",
    text: "Follow driver progress and trip updates.",
  },
  {
    icon: HeartHandshake,
    title: "Clear pricing",
    text: "Review your ride price before confirming.",
  },
  {
    icon: Headphones,
    title: "Rider support",
    text: "Get help when a trip needs attention.",
  },
];

const riderJourney = [
  {
    number: "01",
    icon: Smartphone,
    title: "Set your trip",
    text: "Enter your pickup location and destination.",
  },
  {
    number: "02",
    icon: CarFront,
    title: "Choose a ride",
    text: "Compare eligible options for your trip.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Confirm and pay",
    text: "Review the trip and select an available payment method.",
  },
  {
    number: "04",
    icon: Navigation,
    title: "Track your driver",
    text: "Follow arrival progress and important updates.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Complete the ride",
    text: "Stay connected from pickup through destination.",
  },
];

const bookingSteps = [
  {
    icon: Smartphone,
    title: "Open the rider app",
    text: "Enter your pickup and destination to begin.",
    journeyIndex: 0,
  },
  {
    icon: CarFront,
    title: "Choose and confirm",
    text: "Review ride options, pricing, and payment before confirming.",
    journeyIndex: 1,
  },
  {
    icon: Navigation,
    title: "Track and ride",
    text: "Follow your driver and trip status through completion.",
    journeyIndex: 3,
  },
];

const trackingItems = [
  "Driver location and pickup progress",
  "Route and trip status",
  "Arrival and trip updates",
  "Rider-driver communication",
  "Trip sharing",
  "Support when needed",
];

const safetyItems = [
  {
    title: "Before pickup",
    image: "/images/rider-safety/pickup.webp",
    alt: "A rider greets her AkiGO driver at the curb.",
    tools: [
      { icon: CarFront, label: "Check driver and vehicle details" },
      { icon: MessageCircle, label: "Message your driver" },
    ],
  },
  {
    title: "During your ride",
    image: "/images/rider-safety/on-trip.webp",
    alt: "The rider checks her phone while buckled into the back seat.",
    tools: [
      { icon: Route, label: "Share your trip with trusted contacts" },
      { icon: ShieldCheck, label: "Find in-app emergency options" },
    ],
  },
  {
    title: "When you need help",
    image: "/images/rider-safety/support.webp",
    alt: "An AkiGO support specialist listens through her headset.",
    tools: [
      { icon: Flag, label: "Report an incident" },
      { icon: Headphones, label: "Contact AkiGO support" },
    ],
  },
];

const specialOptions = [
  {
    icon: CalendarClock,
    image: "/images/ride-options/scheduled.webp",
    alt: "A rider checks her phone beside a calendar and clock.",
    title: "Scheduled rides",
    text: "Plan eligible trips ahead when timing is important.",
  },
  {
    icon: Users,
    image: "/images/ride-options/group.webp",
    alt: "Three friends with suitcases meet an AkiGO SUV at the airport.",
    title: "Group travel",
    text: "Choose a larger ride option for passengers and luggage.",
  },
  {
    icon: PawPrint,
    image: "/images/ride-options/pet.webp",
    alt: "A rider with his corgi on a leash beside a parked car.",
    title: "Pet rides",
    text: "Request an eligible ride that can accommodate your pet.",
  },
  {
    icon: Baby,
    image: "/images/ride-options/car-seat.webp",
    alt: "A parent smiles at his daughter buckled into a car seat.",
    title: "Car-seat rides",
    text: "Choose an eligible family ride option where available.",
  },
];

export const revalidate = 60;
export default async function RidePage() {
  const published = await getPublishedHomepage();
  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        {/* HERO */}
        <section className="relative overflow-hidden pt-[88px]">
          {published.rideBackgroundImage!==""?<div className="pointer-events-none absolute inset-0" aria-hidden="true"><div className="absolute inset-0 bg-cover bg-no-repeat" style={{backgroundImage:`url(${JSON.stringify(published.rideBackgroundImage||"/images/home/ride-orlando-night.png")})`,backgroundPosition:published.rideBackgroundPosition||"center"}}/><div className="absolute inset-0" style={{backgroundColor:`rgba(0,0,0,${(published.rideBackgroundDarkness??85)/100})`}}/><div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#050505]"/></div>:null}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_22%,rgba(150,237,8,0.10),transparent_34%)]" />
          <div className="pointer-events-none absolute left-[-16rem] top-16 h-[34rem] w-[34rem] rounded-full bg-[#96ed08]/[0.04] blur-[145px]" />

          <div className="site-container relative z-10 grid min-h-[680px] items-center gap-10 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.025] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#96ed08]">
                <span className="size-2 rounded-full bg-[#96ed08] shadow-[0_0_14px_rgba(150,237,8,.9)]" />
                Ride with AkiGO
              </div>

              <h1 className="font-display mt-6 max-w-[700px] text-5xl font-extrabold leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-[5.05rem]">
                Your city.
                <br />
                Your ride.
                <br />
                <span className="text-[#96ed08]">Your way.</span>
              </h1>

              <p className="mt-6 max-w-[580px] text-lg leading-8 text-white/60">
                Enjoy convenient rides, clear pricing, and real-time trip
                updates—all from the AkiGO Rider app.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="https://apps.apple.com/us/app/akigo/id6802560351" className={primaryButton} target="_blank" rel="noopener noreferrer">
                  Download AkiGO
                  <ArrowRight size={18} />
                </a>

                <a href="#how-it-works" className={secondaryButton}>
                  How it works
                  <ArrowRight size={18} />
                </a>
              </div>

              <div className="mt-9 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {heroBenefits.map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="rounded-xl border border-white/[0.06] bg-black/25 p-3.5 backdrop-blur-sm transition hover:border-[#96ed08]/25 hover:bg-[#96ed08]/[0.04]"
                  >
                    <Icon className="text-[#96ed08]" size={22} />
                    <h2 className="mt-3 text-sm font-bold text-white">
                      {title}
                    </h2>
                    <p className="mt-2 text-xs leading-5 text-white/42">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIDER IMAGE GALLERY */}
            <div className="relative mx-auto w-full max-w-[620px]">
              <div className="pointer-events-none absolute inset-8 rounded-full bg-[#96ed08]/10 blur-[105px]" />
              <div className="relative rounded-[2rem] border border-[#96ed08]/20 bg-gradient-to-br from-[#0c190f] via-[#080b08] to-black p-3 shadow-[0_30px_100px_rgba(0,0,0,.55)] sm:p-5">
                <RideVehicleShowcase images={published.rideImages} intervalSeconds={published.rideIntervalSeconds || 5} />
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-2 pb-2">
                  <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#96ed08]">The AkiGO experience</p><p className="mt-1 text-sm text-white/55">Your journey, made simpler.</p></div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#96ed08]/25 bg-[#96ed08]/10 px-4 py-2 text-xs font-semibold text-[#96ed08]"><ShieldCheck size={15}/> Ride with confidence</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LONG-DISTANCE QUOTE FEATURE */}
        <section
          aria-labelledby="akigo-city-quote-title"
          className="border-t border-white/[0.06] bg-[#050505] py-10 text-white sm:py-12 lg:py-16"
        >
          <div className="site-container">
            <div className="relative isolate mx-auto grid max-w-xl overflow-hidden rounded-[1.5rem] border border-white/[0.14] bg-[#0c110c] min-[52rem]:max-w-none min-[52rem]:grid-cols-[48%_52%] lg:rounded-[2rem]">
              <div className="relative aspect-[3/2] min-[52rem]:absolute min-[52rem]:inset-y-0 min-[52rem]:right-0 min-[52rem]:aspect-auto min-[52rem]:w-[55%]">
                <Image
                  src="/images/ride-city-quote/city-pickup.webp"
                  alt="A traveler with a suitcase walks toward an AkiGO car on a palm-lined street."
                  width={1536}
                  height={1024}
                  loading="lazy"
                  unoptimized
                  className="absolute inset-0 block h-full w-full object-cover object-[45%_26%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#0c110c,transparent_18%)] min-[52rem]:bg-[linear-gradient(90deg,#0c110c,rgba(12,17,12,.6)_8%,transparent_20%)]"
                />
              </div>
              <div className="relative min-w-0 px-5 pt-3 pb-7 min-[30rem]:px-8 min-[30rem]:pb-9 min-[52rem]:py-8 min-[52rem]:pr-3 min-[60rem]:py-10 min-[60rem]:pl-10 min-[70rem]:py-12 min-[70rem]:pl-14">
                <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.17em] text-[#96ed08] sm:text-xs">
                  <span aria-hidden="true" className="h-0.5 w-7 shrink-0 bg-[#96ed08]" />
                  Long-distance rides
                </p>
                <h2
                  id="akigo-city-quote-title"
                  className="font-display mt-4 text-[clamp(1.875rem,9vw,3rem)] leading-[1.04] font-extrabold tracking-[-0.055em] min-[52rem]:text-[clamp(2.5rem,4.75vw,3.625rem)]"
                >
                  Planning a trip <span className="block text-[#96ed08]">to another city?</span>
                </h2>
                <p className="mt-4 max-w-[26rem] text-base leading-6 text-pretty text-white/80 lg:text-lg lg:leading-7">
                  Share your pickup location, destination, and travel date to request a personalized quote from AkiGO.
                </p>
                <Link
                  href="/long-distance-quote"
                  aria-describedby="akigo-city-quote-availability"
                  className={`${primaryButton} group mt-6 w-full text-center max-[30rem]:px-2 max-[30rem]:text-sm min-[30rem]:w-fit motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                >
                  Request a Long-Distance Quote
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 max-[22rem]:hidden motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
                <p id="akigo-city-quote-availability" className="mt-4 flex items-start gap-2 text-sm leading-5 text-pretty text-white/75">
                  <Clock3 aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-[#96ed08]" />
                  Rides are subject to driver availability.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RIDE OPTIONS */}
        <section className="border-t border-white/[0.06] bg-[radial-gradient(ellipse_at_50%_0%,rgba(150,237,8,.055),transparent_65%),linear-gradient(#080b07,#050505)] py-16 sm:py-20">
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Ride options
              </p>

              <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                Options for every kind of trip.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/55">
                Compare eligible ride options based on timing, comfort, group
                size, and special trip needs.
              </p>
            </div>

            <RideOptionsExplorer options={rideOptions.map(({title,image,text,tag})=>({title,image,text,tag}))}/>
          </div>
        </section>

        {/* RIDER JOURNEY */}
        <section className="border-t border-white/[0.06] py-16 sm:py-20">
          <div className="site-container">
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  Rider journey
                </p>

                <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                  From request to destination.
                </h2>
              </div>

              <p className="max-w-2xl text-base leading-7 text-white/55 lg:justify-self-end">
                The rider experience keeps every major step visible before,
                during, and after your trip.
              </p>
            </div>

            <div className="mt-9">
              <RiderJourneyShowcase steps={published.riderJourneySteps} intervalSeconds={published.riderJourneyIntervalSeconds||5}/>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="scroll-mt-28 border-t border-white/[0.06] bg-[linear-gradient(180deg,#050505,#090e08_55%,#050505)] py-16 sm:py-20">
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                How it works
              </p>

              <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                Requesting a ride stays simple.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/50">
                Open the rider app, choose your ride, and follow every important
                update through completion.
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {bookingSteps.map(({icon: Icon,title,text,journeyIndex},index)=>{
                const screenshot=published.riderJourneySteps?.[journeyIndex]?.image;
                return <article key={title} className="group relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[linear-gradient(155deg,#111810,#070907_75%)] p-5 shadow-[0_25px_70px_rgba(0,0,0,.35)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#96ed08]/45 hover:shadow-[0_28px_85px_rgba(94,155,0,.10)] sm:p-6">
                  <div className="mb-5 flex items-center justify-between"><span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[.18em] text-[#96ed08]"><span className="grid size-9 place-items-center rounded-xl bg-[#96ed08]/10"><Icon size={20}/></span> Step 0{index+1}</span><span className="font-display text-3xl font-black text-white/[.08]">0{index+1}</span></div>
                  <div className="relative flex h-[350px] items-center justify-center rounded-[1.5rem] bg-[radial-gradient(circle_at_50%_60%,rgba(150,237,8,.085),transparent_62%)] sm:h-[390px]">
                    <div className="pointer-events-none absolute bottom-0 h-16 w-3/4 rounded-full bg-[#96ed08]/15 blur-[35px]"/>
                    <img src={screenshot||["/images/ride-how-it-works/step-01-plan.png","/images/ride-how-it-works/step-02-choose.png","/images/ride-how-it-works/step-03-track.png"][index]} alt={screenshot?`${title} in the AkiGO Rider app`:`Photorealistic illustrative AkiGO phone mockup: ${title}`} className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.045]"/>
                  </div>
                  <div className="mt-6"><h3 className="font-display text-2xl font-extrabold tracking-[-.035em] text-white">{title}</h3><p className="mt-3 min-h-[56px] text-sm leading-7 text-white/55">{text}</p></div>
                  <div className="mt-5 h-px w-full bg-gradient-to-r from-[#96ed08]/55 to-transparent"/>
                </article>;
              })}
            </div>
            <div className="mt-9 flex justify-center"><a href="https://apps.apple.com/us/app/akigo/id6802560351" target="_blank" rel="noopener noreferrer" className={primaryButton}>Get the Rider App <ArrowRight size={18}/></a></div>
          </div>
        </section>

        {/* LIVE TRIP VISIBILITY */}
        <section className="border-t border-white/[0.06] py-16 sm:py-20">
          <div className="site-container grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative flex min-h-[560px] items-center justify-center px-2 py-6 sm:min-h-[650px]">
              <div className="pointer-events-none absolute inset-12 rounded-full bg-[#96ed08]/[.08] blur-[95px]" aria-hidden="true" />
              <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-[#96ed08]/25 bg-black/80 px-4 py-2 text-xs font-bold tracking-[.08em] text-[#96ed08]">
                <span className="size-2 rounded-full bg-[#96ed08] shadow-[0_0_12px_#96ed08]" /> DRIVER ON THE WAY
              </div>
              <img src={published.liveTripPhoneImage || "/images/ride-live-trip/driver-on-the-way.png"} alt="AkiGO Rider phone showing driver location, arrival time, and trip details" className="relative z-[1] h-[525px] w-full max-w-[400px] object-contain drop-shadow-[0_30px_38px_rgba(0,0,0,.75)] sm:h-[620px]" />
              <div className="pointer-events-none absolute bottom-3 left-4 z-10 rounded-full border border-white/10 bg-black/70 px-4 py-2 text-xs text-white/60">Real-time trip updates</div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Live trip visibility
              </p>

              <h2 className="font-display mt-4 max-w-xl text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                Stay informed throughout the ride.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-white/55">
                AkiGO is designed to keep riders informed from driver assignment
                through pickup, trip progress, and destination arrival.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {trackingItems.map((item) => (
                  <div
                    key={item}
                    className="group flex items-start gap-3 rounded-2xl border border-[#96ed08]/[.12] bg-[linear-gradient(140deg,rgba(150,237,8,.035),rgba(255,255,255,.015))] p-4 transition hover:-translate-y-0.5 hover:border-[#96ed08]/40 hover:bg-[#96ed08]/[.055]"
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

        {/* PRICING + PAYMENTS */}
        <section className="border-t border-white/[0.06] bg-[radial-gradient(ellipse_at_50%_0%,rgba(150,237,8,.045),transparent_68%)] py-16 sm:py-20">
          <div className="site-container grid gap-5 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-[1.8rem] border border-[#96ed08]/[.14] bg-[linear-gradient(145deg,#10170d_0%,#070907_70%)] p-6 sm:p-8">
              <div className="pointer-events-none absolute right-[-5rem] top-[-5rem] size-56 rounded-full bg-[#96ed08]/[0.08] blur-[95px]" />

              <div className="relative">
                <div className="grid size-13 place-items-center rounded-2xl border border-[#96ed08]/20 bg-[#96ed08]/10 text-[#96ed08]">
                  <WalletCards size={29} />
                </div>

                <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  Clear pricing
                </p>

                <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.04em]">
                  Review your price before confirming.
                </h2>

                <p className="mt-4 max-w-xl leading-7 text-white/52">
                  The rider experience is designed to present the available ride
                  option and trip price before you complete the booking.
                </p>

                <div className="relative mt-5 flex h-[420px] items-center justify-center sm:h-[490px]">
                  <div className="pointer-events-none absolute size-48 rounded-full bg-[#96ed08]/[.07] blur-[75px]" aria-hidden="true" />
                  <img src={published.ridePricingPhoneImage || "/images/ride-pricing-payment/pricing-phone.png"} alt="Illustrative AkiGO Rider app displaying Basic, Comfort, and XL ride prices" className="relative h-full w-full max-w-[325px] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,.7)]" />
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {[
                    "Ride option shown",
                    "Trip price reviewed",
                    "Payment method selected",
                    "Booking confirmed",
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
              </div>
            </article>

            <article className="relative overflow-hidden rounded-[1.8rem] border border-[#96ed08]/[.14] bg-[linear-gradient(145deg,#10170d_0%,#070907_70%)] p-6 sm:p-8">
              <div className="pointer-events-none absolute right-[-5rem] top-[-5rem] size-56 rounded-full bg-[#96ed08]/[0.08] blur-[95px]" />

              <div className="relative">
                <div className="grid size-13 place-items-center rounded-2xl border border-[#96ed08]/20 bg-[#96ed08]/10 text-[#96ed08]">
                  <CreditCard size={29} />
                </div>

                <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]">
                  Payment options
                </p>

                <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.04em]">
                  Choose an available way to pay.
                </h2>

                <p className="mt-4 max-w-xl leading-7 text-white/52">
                  Available payment choices can include supported cards, wallet
                  balance, and Apple Pay on eligible devices.
                </p>

                <div className="relative mt-5 flex h-[420px] items-center justify-center sm:h-[490px]">
                  <div className="pointer-events-none absolute size-48 rounded-full bg-[#96ed08]/[.07] blur-[75px]" aria-hidden="true" />
                  <img src={published.ridePaymentPhoneImage || "/images/ride-pricing-payment/payment-phone.png"} alt="Illustrative AkiGO Rider app with Card, Wallet, and Apple Pay options" className="relative h-full w-full max-w-[325px] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,.7)]" />
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: CreditCard, label: "Card" },
                    { icon: WalletCards, label: "Wallet" },
                    { icon: Smartphone, label: "Apple Pay" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"
                    >
                      <Icon className="text-[#96ed08]" size={19} />
                      <p className="mt-3 text-sm font-semibold text-white/65">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* SAFETY */}
        <section
          aria-labelledby="akigo-rider-safety-title"
          className="border-t border-white/[0.06] bg-[#060706] py-14 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto grid max-w-lg gap-y-7 sm:max-w-2xl min-[56rem]:max-w-none min-[56rem]:grid-cols-[minmax(0,1fr)_auto] min-[56rem]:items-end min-[56rem]:gap-x-7 min-[56rem]:gap-y-10">
              <div>
                <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  <ShieldCheck size={20} aria-hidden="true" />
                  Rider safety
                </p>
                <h2
                  id="akigo-rider-safety-title"
                  className="font-display mt-4 text-[clamp(2rem,8.75vw,2.75rem)] leading-[1.07] font-extrabold tracking-[-0.05em] text-balance min-[56rem]:text-[clamp(2rem,3.67vw,3rem)]"
                >
                  Tools designed to support <span className="text-[#96ed08]">your journey.</span>
                </h2>
                <p className="mt-4 max-w-[47rem] text-base leading-7 text-pretty text-white/75 sm:text-lg">
                  Use the AkiGO app to check your ride details, stay connected, and get help when you need it.
                </p>
              </div>
              <div className="grid gap-5 min-[56rem]:col-span-full min-[56rem]:grid-cols-3 min-[56rem]:gap-4 xl:gap-5">
                {safetyItems.map(({ title, image, alt, tools }) => (
                  <article
                    key={title}
                    className="overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#0e100e] sm:max-[56rem]:grid sm:max-[56rem]:grid-cols-[42%_1fr]"
                  >
                    <Image
                      src={image}
                      alt={alt}
                      width={1024}
                      height={512}
                      loading="lazy"
                      unoptimized
                      className="block aspect-[2/1] h-auto w-full object-cover sm:max-[56rem]:h-full"
                    />
                    <div className="p-5 pb-6 sm:p-6 min-[56rem]:max-[70rem]:px-4">
                      <h3 className="font-display text-2xl leading-tight font-bold tracking-[-0.035em]">
                        {title}
                      </h3>
                      <ul className="mt-4 space-y-3" role="list">
                        {tools.map(({ icon: Icon, label }) => (
                          <li key={label} className="flex items-start gap-3 text-[0.96875rem] leading-6 text-white/85 min-[56rem]:max-[70rem]:text-sm">
                            <Icon size={19} strokeWidth={1.85} className="mt-0.5 shrink-0 text-[#96ed08]" aria-hidden="true" />
                            <span>{label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
              <Link
                href="/safety"
                className={`${primaryButton} group w-full text-center sm:w-fit min-[56rem]:col-start-2 min-[56rem]:row-start-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
              >
                Explore rider safety
                <ArrowRight aria-hidden="true" size={18} className="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" />
              </Link>
            </div>
          </div>
        </section>

        {/* SPECIAL OPTIONS */}
        <section
          aria-labelledby="akigo-ride-options-title"
          className="border-t border-white/[0.06] bg-[#050505] py-14 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                More ways to ride
              </p>
              <h2
                id="akigo-ride-options-title"
                className="font-display mt-4 text-[clamp(2rem,7.8vw,3rem)] leading-[1.07] font-extrabold tracking-[-0.05em] text-balance"
              >
                Options for everyday plans <span className="text-[#96ed08] sm:block">and special needs.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-[39rem] text-base leading-7 text-balance text-white/75 sm:text-lg">
                Whether you&apos;re planning ahead, traveling together, or bringing family along, explore the options that fit your trip.
              </p>
            </div>
            <div className="mx-auto mt-8 grid max-w-md gap-5 sm:mt-10 sm:max-w-[52rem] sm:grid-cols-2 min-[68rem]:max-w-none min-[68rem]:grid-cols-4 min-[68rem]:gap-4 xl:gap-5">
              {specialOptions.map(({ icon: Icon, image, alt, title, text }, index) => (
                <article
                  key={title}
                  className="overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#0e100e]"
                >
                  <Image
                    src={image}
                    alt={alt}
                    width={762}
                    height={508}
                    loading="lazy"
                    unoptimized
                    className="block aspect-[3/2] h-auto w-full object-cover"
                  />
                  <div className="p-5 pb-6 min-[68rem]:max-[74rem]:px-4">
                    <div className="flex items-center gap-2.5">
                      <Icon size={21} strokeWidth={1.9} className="shrink-0 text-[#96ed08]" aria-hidden="true" />
                      <h3 className="font-display text-[1.375rem] leading-tight font-bold tracking-[-0.035em] min-[68rem]:max-[74rem]:text-xl">
                        {title}
                      </h3>
                      <span aria-hidden="true" className="ml-auto text-sm font-bold tracking-wider text-white/55 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-2.5 text-base leading-6 text-pretty text-white/75">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* RIDER FAQ CTA */}
        <section
          aria-labelledby="akigo-rider-faq-title"
          className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto grid max-w-[36rem] overflow-hidden rounded-[1.5rem] border border-white/[0.13] bg-[#0d100d] min-[52rem]:max-w-none min-[52rem]:grid-cols-[1.2fr_1fr] lg:rounded-[2rem]">
              <div className="min-w-0 px-5 py-7 min-[30rem]:p-8 min-[60rem]:p-10 min-[70rem]:p-14">
                <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                  <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                  Rider questions
                </p>
                <h2
                  id="akigo-rider-faq-title"
                  className="font-display mt-4 text-[clamp(1.625rem,8.25vw,2.75rem)] leading-[1.06] font-extrabold tracking-[-0.05em] text-balance min-[52rem]:text-[clamp(2.125rem,4.1vw,3.25rem)]"
                >
                  Find answers before <span className="block text-[#96ed08]">your first ride.</span>
                </h2>
                <p className="mt-4 max-w-[32rem] text-base leading-6 text-pretty text-white/80 lg:text-lg lg:leading-7">
                  Learn how to book or cancel a ride, check fares, and pay. Explore safety features, accessibility options, and rider support.
                </p>
                <ul role="list" className="mt-5 grid min-[29rem]:grid-cols-2 min-[29rem]:gap-x-5 lg:gap-x-7">
                  {[
                    { label: "Booking a ride", href: "/faq/riders#booking", icon: CarFront },
                    { label: "Fares & payments", href: "/faq/riders#pricing", icon: CreditCard },
                    { label: "Safety & support", href: "/faq/riders#safety", icon: ShieldCheck },
                    { label: "Accessibility", href: "/faq/riders#accessibility", icon: HeartHandshake },
                  ].map(({ label, href, icon: Icon }) => (
                    <li key={href} className="border-b border-white/15">
                      <Link
                        href={href}
                        className="group flex min-h-12 items-center gap-2 py-3 pr-1 text-sm font-semibold text-white/90 hover:text-[#96ed08] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96ed08] lg:min-h-14 lg:gap-2.5 lg:text-base"
                      >
                        <Icon aria-hidden="true" size={19} strokeWidth={1.85} className="shrink-0 text-[#96ed08]" />
                        {label}
                        <ArrowRight aria-hidden="true" size={16} className="ml-auto shrink-0 -rotate-45 text-white/55 group-hover:text-[#96ed08]" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/faq/riders"
                  className={`${primaryButton} mt-7 w-full text-center min-[29rem]:w-fit motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                >
                  View Rider FAQ
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0" />
                </Link>
              </div>
              <div className="relative row-start-1 aspect-[4/3] min-[52rem]:col-start-2 min-[52rem]:aspect-auto">
                <Image
                  src="/images/rider-faq/first-ride.webp"
                  alt="A rider checks her phone beside an AkiGO car in Orlando."
                  width={1080}
                  height={1080}
                  loading="lazy"
                  unoptimized
                  className="absolute inset-0 block h-full w-full object-cover object-[47%_4%]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* LONG-DISTANCE QUOTES */}
        <section
          aria-labelledby="akigo-ride-long-distance-title"
          className="border-t border-white/[0.06] bg-[#090c07] py-12 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto grid max-w-[36rem] overflow-hidden rounded-[1.5rem] border border-white/[0.13] bg-[#0d100d] min-[52rem]:max-w-none min-[52rem]:grid-cols-2 lg:rounded-[2rem]">
              <div className="relative aspect-[3/2] min-[52rem]:aspect-auto">
                <Image
                  src="/images/ride-long-distance/coastal-ride.webp"
                  alt="An AkiGO car on a coastal road with a bridge and city skyline in the distance."
                  width={1536}
                  height={1024}
                  loading="lazy"
                  unoptimized
                  className="absolute inset-0 block h-full w-full object-cover object-[50%_40%]"
                />
              </div>
              <div className="min-w-0 self-center px-5 py-7 min-[30rem]:p-8 min-[60rem]:p-10 min-[70rem]:p-12">
                <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.17em] text-[#96ed08] sm:text-xs">
                  <span aria-hidden="true" className="h-0.5 w-7 shrink-0 bg-[#96ed08]" />
                  Long-distance travel
                </p>
                <h2
                  id="akigo-ride-long-distance-title"
                  className="font-display mt-4 text-[clamp(1.625rem,8.1vw,2.75rem)] leading-[1.06] font-extrabold tracking-[-0.05em] min-[52rem]:text-[clamp(2.125rem,4.2vw,3.25rem)]"
                >
                  Going far? <span className="block text-[#96ed08]">Let’s find a fair fare.</span>
                </h2>
                <p className="mt-4 max-w-[28rem] text-base leading-6 text-pretty text-white/80 lg:text-lg lg:leading-7">
                  Share your pickup location, destination, and travel date. AkiGO will review your request for a personalized quote.
                </p>
                <Link
                  href="/long-distance-quote"
                  aria-describedby="akigo-ride-quote-note"
                  className={`${primaryButton} group mt-7 w-full text-center max-[30rem]:px-3 max-[30rem]:text-sm min-[30rem]:w-fit motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                >
                  Request a long-distance quote
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 max-[22rem]:hidden motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
                <p id="akigo-ride-quote-note" className="mt-4 flex items-start gap-2 text-sm leading-5 text-pretty text-white/75">
                  <ShieldCheck aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-[#96ed08]" />
                  Requesting a quote won’t book a ride or charge you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WAITLIST */}
        <section
          id="rider-launch-list"
          aria-labelledby="akigo-rider-updates-title"
          className="scroll-mt-28 border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto grid max-w-2xl items-center gap-7 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-12 xl:gap-16">
              <div className="min-w-0">
                <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.18em] text-[#96ed08] sm:text-xs">
                  <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                  Rider launch list
                </p>
                <h2
                  id="akigo-rider-updates-title"
                  className="font-display mt-4 text-[clamp(1.75rem,8.7vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.055em] lg:text-[clamp(2.75rem,4.55vw,3.5rem)]"
                >
                  Be among the first <span className="block text-[#96ed08]">to ride with AkiGO.</span>
                </h2>
                <p className="mt-4 max-w-[31rem] text-pretty text-base leading-6 text-white/80 sm:text-lg sm:leading-7">
                  Get email updates about early access and find out when AkiGO rides are available in your area.
                </p>
                <Image
                  src="/images/ride-launch-list/rider-updates.webp"
                  alt="Two friends check a phone beside an AkiGO car on a palm-lined street."
                  width={1344}
                  height={672}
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
                    [&_label>.sr-only+input]:border-white/40 [&_label>.sr-only+input]:text-base
                    [&_label>.sr-only+input]:focus:border-[#96ed08] [&_label>.sr-only+input]:focus:ring-[#96ed08]/25
                    [&_label:has(>.sr-only)>input]:placeholder:opacity-0
                    [&_label:has(>input[type=checkbox])]:cursor-pointer [&_label:has(>input[type=checkbox])]:border-0
                    [&_label:has(>input[type=checkbox])]:bg-transparent [&_label:has(>input[type=checkbox])]:p-0
                    [&_input[type=checkbox]]:mt-0.5 [&_input[type=checkbox]]:size-5
                    [&_input[type=checkbox]+span]:text-sm [&_input[type=checkbox]+span]:leading-[1.55]
                    [&_input[type=checkbox]+span]:text-white/75 [&_form_a]:underline [&_form_a]:focus-visible:outline-2 [&_form_a]:focus-visible:outline-offset-2
                    [&_form_button]:min-h-14 [&_form_button]:rounded-full [&_form_button]:text-base [&_form_button]:motion-reduce:transition-none
                    [&_form_[aria-live]_p]:text-sm [&_form_[aria-live]_p]:leading-6 [&_form_[aria-live]_p]:break-words
                  "
                >
                  <LaunchListForm source="ride_page" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
