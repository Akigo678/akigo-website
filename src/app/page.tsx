import HomeRideGuide from "@/components/marketing/HomeRideGuide";
import AkiGoHomeServiceDirectory from "./home-service-directory";
import HomeStaticRideHero from "@/components/marketing/HomeStaticRideHero";
import HomeRidePlanner from "@/components/marketing/HomeRidePlanner";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeDollarSign, CarFront, CreditCard, Headphones, MapPin, PackageCheck, ShieldCheck, Store, WalletCards, Zap } from "lucide-react";

import { MarketingLayout, primaryButton, secondaryButton } from "@/components/marketing";
import { getPublishedHomepage } from "@/lib/website/homepage";
import AnnouncementTicker from "@/components/marketing/AnnouncementTicker";
import HolidayAtmosphere from "@/components/marketing/HolidayAtmosphere";
import TechnologyGallery from "@/components/marketing/TechnologyGallery";


// Refresh published Website Studio content without requiring a new deployment.
export const revalidate = 60;

const services = [
  {
    icon: CarFront,
    title: "Ride",
    description: "Get where you need to go comfortably and affordably.",
    href: "/ride",
    image: "/images/home/ride.jpg",
    action: "Explore Rides",
  },
  {
    icon: PackageCheck,
    title: "Deliver",
    description: "Fast, reliable delivery for eligible packages and meals.",
    href: "/deliver",
    image: "/images/home/deliver.jpg",
    action: "Explore Delivery",
  },
  {
    icon: WalletCards,
    title: "Drive",
    description: "Flexible earning opportunities on your schedule.",
    href: "/drive",
    image: "/images/home/drive.jpg",
    action: "Drive with AkiGO",
  },
  {
    icon: Store,
    title: "Business",
    description: "Tools and solutions designed to support local businesses.",
    href: "/business",
    image: "/images/home/business.jpg",
    action: "Business Solutions",
  },
];

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Safety Focused",
    description: "Safety tools built into the platform",
  },
  {
    icon: Zap,
    title: "Real-Time",
    description: "Live tracking and trip updates",
  },
  {
    icon: BadgeDollarSign,
    title: "Clear Pricing",
    description: "Pricing shown before confirmation",
  },
  {
    icon: Headphones,
    title: "Support Access",
    description: "Help through available support channels",
  },
];

const technologyBenefits = [
  {
    icon: MapPin,
    title: "Live Tracking",
    description: "Follow your trip with real-time updates.",
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    description: "Safety tools designed for peace of mind.",
  },
  {
    icon: CreditCard,
    title: "Clear Pricing",
    description: "See the price before confirming.",
  },
  {
    icon: Headphones,
    title: "Support Access",
    description: "Find help when you need it.",
  },
];

export default async function Home() {
  const published = await getPublishedHomepage();
  const visibleServices = published.services
    ? published.services.filter(service => service.enabled).map(service => ({
        ...service,
        icon: ({ Ride: CarFront, Deliver: PackageCheck, Drive: WalletCards, Business: Store } as Record<string, typeof CarFront>)[service.title] || Store,
        action: ({ Ride: "Explore Rides", Deliver: "Explore Delivery", Drive: "Drive with AkiGO", Business: "Business Solutions" } as Record<string, string>)[service.title] || "Explore Service",
      }))
    : services;
  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        <HomeStaticRideHero>
          {(process.env.NODE_ENV === "production" ||
            (process.env.NODE_ENV === "development" && !process.env.K_SERVICE &&
              process.env.AKIGO_WEB_RIDE_LOCAL_PILOT_ENABLED === "1")) && (
            <HomeRidePlanner hero browserMapsKey={
              process.env.NODE_ENV === "development" &&
              process.env.NEXT_PUBLIC_AKIGO_WEB_MAPS_BROWSER_KEY !== process.env.AKIGO_WEB_RIDE_MAPS_SERVER_KEY
                ? process.env.NEXT_PUBLIC_AKIGO_WEB_MAPS_BROWSER_KEY || "" : ""
            } />
          )}
        </HomeStaticRideHero>

        <HomeRideGuide />
        <AkiGoHomeServiceDirectory />

        <section className="border-t border-white/[0.06] bg-[#080d06] py-12 sm:py-16">
          <div className="site-container">
            <div className="flex flex-col gap-6 rounded-[1.8rem] border border-[#96ed08]/30 bg-[radial-gradient(circle_at_92%_22%,rgba(150,237,8,.15),transparent_46%),#10180d] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#96ed08]">Planning a longer trip?</p>
                <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-.05em] text-white sm:text-4xl">Long-distance rides, <span className="text-[#96ed08]">fair fares.</span></h2>
                <p className="mt-3 text-base leading-7 text-white/65">Going beyond the city? Tell AkiGO your pickup, destination, and travel date to request a personalized quote for review.</p>
              </div>
              <Link href="/long-distance-quote" className={`${primaryButton} shrink-0`}>
                Get a Long-Distance Quote <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden border-t border-white/[0.06] py-20 sm:py-28">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_24%_50%,rgba(35,66,12,0.24),transparent_52%),linear-gradient(120deg,#050805,#090d09_55%,#050505)]" />
          <div className="site-container grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-[660px] lg:mx-0">
              <div className="pointer-events-none absolute inset-x-12 inset-y-16 rounded-full bg-[#96ed08]/[0.13] blur-[95px]" />
              <TechnologyGallery images={published.technologyImages?.length?published.technologyImages:["/images/home/technology.png"]} intervalSeconds={published.technologyIntervalSeconds||5}/>
            </div>

            <div className="lg:py-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Why AkiGO
              </p>

              <h2 className="font-display mt-4 max-w-xl text-4xl font-extrabold leading-[1.07] tracking-[-0.05em] sm:text-5xl">
                Smarter Technology.
                <span className="mt-1 block text-[#96ed08]">Better Every Mile.</span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-white/70">
                From booking to drop-off, AkiGO connects every part of your
                journey with technology designed for convenience, transparency,
                and peace of mind.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {technologyBenefits.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="group rounded-2xl border border-white/[0.12] bg-[#111a12]/90 p-5 transition-colors hover:border-[#96ed08]/50 hover:bg-[#172218]">
                    <div className="grid size-11 place-items-center rounded-xl border border-[#96ed08]/25 bg-[#96ed08]/10 text-[#96ed08]">
                      <Icon size={22} strokeWidth={1.9} />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">{description}</p>
                  </div>
                ))}
              </div>

              <Link href="/download" className={`${primaryButton} mt-8 w-fit`}>
                Explore AkiGO
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] py-16 sm:py-20">
          <div className="site-container">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#96ed08]/25 bg-[linear-gradient(115deg,#0d1c10_0%,#071009_46%,#030503_100%)] shadow-[0_30px_90px_rgba(0,0,0,0.3)]">
              <div className="pointer-events-none absolute -left-20 bottom-[-170px] size-[400px] rounded-full bg-[#96ed08]/10 blur-[110px]" />
              <div className="pointer-events-none absolute -right-20 top-[-160px] size-[390px] rounded-full bg-[#96ed08]/10 blur-[110px]" />
              <div className="relative grid items-center gap-9 px-7 py-10 sm:px-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:px-12 lg:py-14">
                <div className="relative min-w-0">
                  <TechnologyGallery images={published.downloadImages?.length ? published.downloadImages : ["/images/home/technology.png"]} intervalSeconds={published.downloadIntervalSeconds || 5} />
                </div>
                <div className="relative z-10">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                    AkiGO apps
                  </p>
                  <h2 className="font-display mt-4 max-w-xl text-4xl font-extrabold leading-tight tracking-[-0.05em] text-white sm:text-5xl">
                    Your next ride <span className="text-[#96ed08]">starts here.</span>
                  </h2>
                  <p className="mt-5 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
                    Book a ride, follow your journey, or start driving with AkiGO.
                    Choose the app that works for you.
                  </p>
                  <a href="https://apps.apple.com/us/app/akigo/id6802560351" target="_blank" rel="noopener noreferrer" className={`${primaryButton} mt-8 w-fit`}>
                    Download AkiGO <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
