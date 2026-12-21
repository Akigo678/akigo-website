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
import HomeTechnologyPhotoCard from "./home-technology-photo-card";
import withStraightAppPhone from "./home-app-phone-image";
import HomeOrlandoExplorer from "./home-orlando-explorer";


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
        <HomeStaticRideHero />

        {(process.env.NODE_ENV === "production" ||
          (process.env.NODE_ENV === "development" && !process.env.K_SERVICE &&
            process.env.AKIGO_WEB_RIDE_LOCAL_PILOT_ENABLED === "1")) && (
          <HomeRidePlanner browserMapsKey={
            process.env.NODE_ENV === "development" &&
            process.env.NEXT_PUBLIC_AKIGO_WEB_MAPS_BROWSER_KEY !== process.env.AKIGO_WEB_RIDE_MAPS_SERVER_KEY
              ? process.env.NEXT_PUBLIC_AKIGO_WEB_MAPS_BROWSER_KEY || "" : ""
          } />
        )}

        <HomeRideGuide />
        <HomeOrlandoExplorer />
        <AkiGoHomeServiceDirectory />

        <section
          aria-labelledby="akigo-long-distance-title"
          className="border-t border-white/[0.06] bg-[#080d06] py-10 text-white sm:py-14 lg:py-16"
        >
          <div className="site-container">
            <div className="relative isolate mx-auto max-w-xl overflow-hidden rounded-[1.5rem] border border-white/[0.14] bg-[#090c09] sm:rounded-[2rem] lg:max-w-none">
              <div className="relative aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[60%]">
                <Image
                  src="/images/home/akigo-long-distance.webp"
                  alt="An AkiGO SUV on a coastal highway at sunset."
                  width={1672}
                  height={941}
                  loading="lazy"
                  unoptimized
                  className="absolute inset-0 size-full object-cover object-[46%_center]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px bg-[linear-gradient(0deg,#090c09_0%,rgba(9,12,9,0.30)_11%,transparent_27%)] lg:bg-[linear-gradient(90deg,#090c09_0%,rgba(9,12,9,0.88)_6%,rgba(9,12,9,0.25)_22%,transparent_37%)]"
                />
              </div>
              <div className="relative px-5 pt-5 pb-7 sm:px-9 sm:pt-7 sm:pb-10 lg:w-[48%] lg:px-10 lg:py-11 xl:px-12 xl:py-12">
                <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.16em] text-[#96ed08] sm:text-xs">
                  <span aria-hidden="true" className="h-0.5 w-7 shrink-0 bg-[#96ed08]" />
                  Planning a longer trip?
                </p>
                <h2
                  id="akigo-long-distance-title"
                  className="font-display mt-4 text-[clamp(1.66rem,7.92vw,3rem)] leading-[1.02] font-extrabold tracking-[-0.055em] text-white lg:text-[clamp(2.5rem,4.15vw,3.25rem)]"
                >
                  Long-distance rides, <span className="block text-[#96ed08]">fair fares.</span>
                </h2>
                <p className="mt-5 max-w-[27rem] text-base leading-6 text-pretty text-white/80 sm:text-lg sm:leading-7">
                  Share your pickup location, destination, and travel date. AkiGO will review your request for a personalized quote.
                </p>
                <Link
                  href="/long-distance-quote"
                  className={`${primaryButton} group mt-7 w-full text-center max-sm:px-3 max-sm:text-sm sm:w-fit motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                >
                  Get a Long-Distance Quote
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" />
                </Link>
              </div>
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
                {technologyBenefits.map(({ title, description }, __akigoTechnologyIndex) => (<HomeTechnologyPhotoCard key={title} index={__akigoTechnologyIndex} label={title}><h3>{title}</h3><p>{description}</p></HomeTechnologyPhotoCard>))}
              </div>

              <Link href="/download" className={`${primaryButton} mt-8 w-fit`}>
                Explore AkiGO
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="akigo-apps-title"
          className="border-t border-white/[0.06] bg-[#050505] py-10 text-white sm:py-14 lg:py-16"
        >
          <div className="site-container">
            <div className="relative isolate mx-auto grid max-w-xl overflow-hidden rounded-[1.5rem] border border-white/[0.14] bg-[#0a0e0a] sm:rounded-[2rem] lg:max-w-none lg:grid-cols-[1.12fr_1fr]">
              {published.downloadImages?.length &&
              !published.downloadImages.every((src) =>
                withStraightAppPhone(src) === "/images/home-apps/akigo-apps-straight-phone.webp"
              ) ? (
                <div className="min-w-0 self-center px-4 pt-4 sm:px-7 sm:pt-7 lg:p-0 lg:pl-8">
                  <TechnologyGallery
                    images={published.downloadImages.map((src) =>
                      withStraightAppPhone(src) === "/images/home-apps/akigo-apps-straight-phone.webp"
                        ? "/images/home/akigo-apps-pickup.webp"
                        : src
                    )}
                    intervalSeconds={published.downloadIntervalSeconds || 5}
                  />
                </div>
              ) : (
                <div className="relative aspect-[3/2] min-w-0 lg:aspect-auto">
                  <Image
                    src="/images/home/akigo-apps-pickup.webp"
                    alt="A rider greets his AkiGO driver beside a lake in Orlando."
                    width={1536}
                    height={1024}
                    loading="lazy"
                    unoptimized
                    className="absolute inset-0 size-full object-cover object-[56%_center]"
                  />
                </div>
              )}

              <div className="relative flex min-w-0 flex-col justify-center bg-[radial-gradient(ellipse_at_top_right,rgba(150,237,8,0.075),transparent_60%)] px-5 py-7 sm:px-10 sm:py-9 lg:px-9 lg:py-7 xl:px-12 xl:py-12">
                <p className="flex items-center gap-3 text-[0.6875rem] font-extrabold uppercase tracking-[0.18em] text-[#96ed08] sm:text-xs">
                  <span className="h-0.5 w-7 bg-[#96ed08]" aria-hidden="true" />
                  AkiGO apps
                </p>
                <h2
                  id="akigo-apps-title"
                  className="font-display mt-4 text-[clamp(2rem,9.6vw,3.5rem)] leading-[1.01] font-extrabold tracking-[-0.055em] text-white lg:text-[clamp(3.25rem,4.75vw,3.875rem)]"
                >
                  Your next ride <span className="block text-[#96ed08]">starts here.</span>
                </h2>
                <p className="mt-5 max-w-[28rem] text-base leading-6 text-pretty text-white/80 sm:text-lg sm:leading-7">
                  Book and track your ride with AkiGO, or sign up to drive with AkiGO Driver.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5 xl:mt-7">
                  <a
                    href="https://apps.apple.com/us/app/akigo/id6802560351"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download AkiGO Rider on the App Store (opens in a new tab)"
                    className="group flex min-w-0 flex-col items-center gap-4 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]"
                  >
                    <svg aria-hidden="true" width="123" height="123" viewBox="0 0 41 41" shapeRendering="crispEdges" className="hidden rounded-xl bg-white lg:block">
                      <path fill="#fff" d="M0 0h41v41H0z" />
                      <path fill="#000" d="M4 4h7v1h-7zM13 4h2v1h-2zM16 4h2v1h-2zM21 4h5v1h-5zM27 4h1v1h-1zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h2v1h-2zM17 5h3v1h-3zM21 5h1v1h-1zM24 5h2v1h-2zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM17 6h1v1h-1zM19 6h1v1h-1zM21 6h5v1h-5zM27 6h1v1h-1zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h1v1h-1zM14 7h3v1h-3zM18 7h3v1h-3zM23 7h2v1h-2zM27 7h1v1h-1zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h2v1h-2zM16 8h2v1h-2zM19 8h1v1h-1zM21 8h2v1h-2zM25 8h4v1h-4zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h3v1h-3zM17 9h4v1h-4zM24 9h2v1h-2zM28 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM12 11h1v1h-1zM16 11h1v1h-1zM18 11h2v1h-2zM25 11h3v1h-3zM4 12h1v1h-1zM6 12h5v1h-5zM17 12h6v1h-6zM26 12h1v1h-1zM28 12h1v1h-1zM30 12h5v1h-5zM4 13h2v1h-2zM7 13h1v1h-1zM12 13h2v1h-2zM15 13h1v1h-1zM20 13h1v1h-1zM22 13h7v1h-7zM30 13h2v1h-2zM33 13h2v1h-2zM36 13h1v1h-1zM7 14h2v1h-2zM10 14h2v1h-2zM15 14h2v1h-2zM19 14h1v1h-1zM22 14h1v1h-1zM24 14h1v1h-1zM29 14h1v1h-1zM32 14h1v1h-1zM34 14h2v1h-2zM5 15h2v1h-2zM13 15h1v1h-1zM15 15h1v1h-1zM18 15h2v1h-2zM23 15h1v1h-1zM25 15h4v1h-4zM30 15h1v1h-1zM32 15h4v1h-4zM4 16h4v1h-4zM9 16h4v1h-4zM14 16h1v1h-1zM19 16h1v1h-1zM22 16h1v1h-1zM32 16h2v1h-2zM36 16h1v1h-1zM8 17h1v1h-1zM13 17h2v1h-2zM16 17h6v1h-6zM24 17h8v1h-8zM33 17h4v1h-4zM5 18h2v1h-2zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h1v1h-1zM16 18h3v1h-3zM21 18h1v1h-1zM23 18h1v1h-1zM25 18h1v1h-1zM29 18h3v1h-3zM33 18h1v1h-1zM35 18h1v1h-1zM5 19h1v1h-1zM7 19h3v1h-3zM11 19h3v1h-3zM16 19h1v1h-1zM18 19h1v1h-1zM20 19h1v1h-1zM23 19h3v1h-3zM29 19h2v1h-2zM33 19h2v1h-2zM6 20h1v1h-1zM8 20h1v1h-1zM10 20h3v1h-3zM14 20h5v1h-5zM20 20h2v1h-2zM23 20h1v1h-1zM26 20h1v1h-1zM29 20h1v1h-1zM31 20h2v1h-2zM36 20h1v1h-1zM4 21h1v1h-1zM6 21h4v1h-4zM11 21h2v1h-2zM14 21h1v1h-1zM16 21h1v1h-1zM20 21h2v1h-2zM23 21h5v1h-5zM30 21h2v1h-2zM33 21h2v1h-2zM36 21h1v1h-1zM5 22h1v1h-1zM8 22h4v1h-4zM13 22h1v1h-1zM17 22h1v1h-1zM19 22h3v1h-3zM25 22h2v1h-2zM28 22h1v1h-1zM30 22h3v1h-3zM34 22h2v1h-2zM5 23h4v1h-4zM11 23h1v1h-1zM14 23h2v1h-2zM18 23h2v1h-2zM21 23h6v1h-6zM28 23h1v1h-1zM31 23h6v1h-6zM4 24h2v1h-2zM8 24h1v1h-1zM10 24h7v1h-7zM18 24h3v1h-3zM23 24h2v1h-2zM31 24h3v1h-3zM36 24h1v1h-1zM4 25h1v1h-1zM6 25h4v1h-4zM11 25h3v1h-3zM18 25h2v1h-2zM22 25h1v1h-1zM25 25h6v1h-6zM33 25h1v1h-1zM36 25h1v1h-1zM4 26h1v1h-1zM7 26h2v1h-2zM10 26h2v1h-2zM13 26h3v1h-3zM17 26h4v1h-4zM24 26h2v1h-2zM28 26h1v1h-1zM33 26h1v1h-1zM35 26h1v1h-1zM4 27h1v1h-1zM6 27h1v1h-1zM12 27h8v1h-8zM25 27h1v1h-1zM27 27h3v1h-3zM31 27h2v1h-2zM34 27h1v1h-1zM4 28h1v1h-1zM8 28h3v1h-3zM12 28h2v1h-2zM15 28h1v1h-1zM19 28h1v1h-1zM21 28h1v1h-1zM26 28h1v1h-1zM28 28h5v1h-5zM12 29h2v1h-2zM15 29h1v1h-1zM18 29h1v1h-1zM20 29h1v1h-1zM23 29h1v1h-1zM25 29h1v1h-1zM27 29h2v1h-2zM32 29h1v1h-1zM34 29h1v1h-1zM36 29h1v1h-1zM4 30h7v1h-7zM13 30h2v1h-2zM17 30h4v1h-4zM22 30h1v1h-1zM24 30h2v1h-2zM27 30h2v1h-2zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h2v1h-2zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h4v1h-4zM20 31h1v1h-1zM24 31h5v1h-5zM32 31h4v1h-4zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM12 32h1v1h-1zM16 32h1v1h-1zM22 32h1v1h-1zM25 32h1v1h-1zM28 32h6v1h-6zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM12 33h1v1h-1zM15 33h1v1h-1zM19 33h2v1h-2zM24 33h1v1h-1zM28 33h2v1h-2zM32 33h2v1h-2zM35 33h2v1h-2zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM12 34h6v1h-6zM21 34h3v1h-3zM25 34h2v1h-2zM28 34h4v1h-4zM33 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM13 35h1v1h-1zM15 35h1v1h-1zM17 35h2v1h-2zM20 35h1v1h-1zM23 35h3v1h-3zM27 35h1v1h-1zM32 35h3v1h-3zM4 36h7v1h-7zM12 36h5v1h-5zM18 36h1v1h-1zM21 36h3v1h-3zM26 36h1v1h-1zM28 36h1v1h-1zM31 36h1v1h-1zM35 36h1v1h-1z" />
                    </svg>
                    <span className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full bg-[#96ed08] px-3 py-3 text-center text-base font-extrabold text-[#050505] transition-colors group-hover:bg-[#afff2c]">
                      <span><span className="sm:hidden">Download </span>AkiGO Rider</span>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                        <path d="M5 19 19 5M5 5h14v14" />
                      </svg>
                    </span>
                  </a>
                  <a
                    href="https://apps.apple.com/us/app/akigo-driver/id6802773874"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download AkiGO Driver on the App Store (opens in a new tab)"
                    className="group flex min-w-0 flex-col items-center gap-4 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]"
                  >
                    <svg aria-hidden="true" width="123" height="123" viewBox="0 0 41 41" shapeRendering="crispEdges" className="hidden rounded-xl bg-white lg:block">
                      <path fill="#fff" d="M0 0h41v41H0z" />
                      <path fill="#000" d="M4 4h7v1h-7zM16 4h1v1h-1zM21 4h5v1h-5zM27 4h1v1h-1zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM15 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM24 5h3v1h-3zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h3v1h-3zM18 6h2v1h-2zM22 6h4v1h-4zM27 6h1v1h-1zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h4v1h-4zM19 7h1v1h-1zM21 7h4v1h-4zM27 7h2v1h-2zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h1v1h-1zM15 8h7v1h-7zM23 8h1v1h-1zM25 8h3v1h-3zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h4v1h-4zM17 9h2v1h-2zM24 9h2v1h-2zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM12 11h2v1h-2zM15 11h1v1h-1zM18 11h1v1h-1zM20 11h1v1h-1zM23 11h1v1h-1zM25 11h2v1h-2zM28 11h1v1h-1zM4 12h1v1h-1zM6 12h5v1h-5zM16 12h3v1h-3zM20 12h3v1h-3zM26 12h3v1h-3zM30 12h5v1h-5zM4 13h1v1h-1zM6 13h2v1h-2zM9 13h1v1h-1zM12 13h2v1h-2zM17 13h1v1h-1zM20 13h1v1h-1zM22 13h7v1h-7zM30 13h2v1h-2zM33 13h2v1h-2zM36 13h1v1h-1zM4 14h4v1h-4zM10 14h1v1h-1zM16 14h4v1h-4zM21 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM30 14h1v1h-1zM32 14h1v1h-1zM34 14h2v1h-2zM4 15h2v1h-2zM7 15h2v1h-2zM11 15h1v1h-1zM13 15h2v1h-2zM16 15h2v1h-2zM19 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM27 15h3v1h-3zM32 15h4v1h-4zM7 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM18 16h5v1h-5zM24 16h1v1h-1zM28 16h2v1h-2zM31 16h3v1h-3zM36 16h1v1h-1zM4 17h1v1h-1zM8 17h1v1h-1zM11 17h3v1h-3zM15 17h1v1h-1zM19 17h1v1h-1zM21 17h1v1h-1zM23 17h1v1h-1zM25 17h3v1h-3zM29 17h2v1h-2zM33 17h4v1h-4zM4 18h2v1h-2zM7 18h2v1h-2zM10 18h2v1h-2zM13 18h9v1h-9zM24 18h2v1h-2zM29 18h5v1h-5zM35 18h1v1h-1zM4 19h1v1h-1zM6 19h1v1h-1zM11 19h1v1h-1zM13 19h3v1h-3zM18 19h2v1h-2zM23 19h3v1h-3zM27 19h1v1h-1zM29 19h3v1h-3zM33 19h2v1h-2zM4 20h1v1h-1zM7 20h1v1h-1zM10 20h2v1h-2zM15 20h7v1h-7zM26 20h2v1h-2zM29 20h1v1h-1zM31 20h2v1h-2zM36 20h1v1h-1zM6 21h2v1h-2zM9 21h1v1h-1zM12 21h1v1h-1zM14 21h2v1h-2zM18 21h1v1h-1zM20 21h1v1h-1zM23 21h2v1h-2zM26 21h2v1h-2zM30 21h2v1h-2zM33 21h2v1h-2zM36 21h1v1h-1zM5 22h2v1h-2zM8 22h1v1h-1zM10 22h1v1h-1zM12 22h2v1h-2zM17 22h4v1h-4zM25 22h1v1h-1zM28 22h2v1h-2zM31 22h2v1h-2zM34 22h2v1h-2zM4 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM12 23h1v1h-1zM14 23h1v1h-1zM19 23h1v1h-1zM22 23h4v1h-4zM28 23h1v1h-1zM30 23h7v1h-7zM5 24h2v1h-2zM9 24h5v1h-5zM16 24h1v1h-1zM18 24h2v1h-2zM22 24h3v1h-3zM28 24h2v1h-2zM32 24h2v1h-2zM36 24h1v1h-1zM4 25h1v1h-1zM6 25h3v1h-3zM11 25h2v1h-2zM19 25h2v1h-2zM22 25h2v1h-2zM25 25h4v1h-4zM30 25h1v1h-1zM33 25h1v1h-1zM36 25h1v1h-1zM4 26h1v1h-1zM6 26h6v1h-6zM13 26h1v1h-1zM16 26h1v1h-1zM18 26h1v1h-1zM24 26h2v1h-2zM28 26h1v1h-1zM31 26h1v1h-1zM33 26h1v1h-1zM35 26h1v1h-1zM4 27h1v1h-1zM7 27h2v1h-2zM11 27h1v1h-1zM13 27h1v1h-1zM16 27h1v1h-1zM20 27h1v1h-1zM23 27h3v1h-3zM27 27h3v1h-3zM34 27h3v1h-3zM4 28h1v1h-1zM7 28h1v1h-1zM9 28h2v1h-2zM13 28h3v1h-3zM17 28h2v1h-2zM21 28h1v1h-1zM26 28h1v1h-1zM28 28h5v1h-5zM35 28h1v1h-1zM12 29h2v1h-2zM15 29h3v1h-3zM20 29h2v1h-2zM23 29h1v1h-1zM25 29h1v1h-1zM27 29h2v1h-2zM32 29h1v1h-1zM34 29h1v1h-1zM36 29h1v1h-1zM4 30h7v1h-7zM13 30h2v1h-2zM16 30h2v1h-2zM19 30h3v1h-3zM24 30h2v1h-2zM27 30h2v1h-2zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h2v1h-2zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h3v1h-3zM16 31h2v1h-2zM20 31h3v1h-3zM24 31h2v1h-2zM27 31h2v1h-2zM32 31h4v1h-4zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM12 32h2v1h-2zM15 32h2v1h-2zM18 32h1v1h-1zM20 32h1v1h-1zM24 32h1v1h-1zM28 32h6v1h-6zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM12 33h4v1h-4zM19 33h1v1h-1zM22 33h2v1h-2zM26 33h1v1h-1zM28 33h2v1h-2zM32 33h2v1h-2zM35 33h2v1h-2zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM12 34h2v1h-2zM16 34h2v1h-2zM19 34h4v1h-4zM25 34h2v1h-2zM28 34h4v1h-4zM33 34h2v1h-2zM4 35h1v1h-1zM10 35h1v1h-1zM13 35h2v1h-2zM16 35h1v1h-1zM19 35h1v1h-1zM23 35h1v1h-1zM25 35h1v1h-1zM27 35h1v1h-1zM29 35h1v1h-1zM32 35h3v1h-3zM4 36h7v1h-7zM12 36h2v1h-2zM16 36h1v1h-1zM18 36h2v1h-2zM21 36h2v1h-2zM26 36h4v1h-4zM31 36h1v1h-1zM35 36h1v1h-1z" />
                    </svg>
                    <span className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-white/[0.045] px-3 py-3 text-center text-base font-extrabold text-white transition-colors group-hover:border-[#96ed08] group-hover:bg-white/[0.09]">
                      <span><span className="sm:hidden">Download </span>AkiGO Driver</span>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                        <path d="M5 19 19 5M5 5h14v14" />
                      </svg>
                    </span>
                  </a>
                </div>
                <p className="mt-4 text-center text-sm leading-5 text-white/70">
                  <span className="hidden lg:inline">Scan or click to open the App Store.</span>
                  <span className="lg:hidden">Both apps are available for iPhone.</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
