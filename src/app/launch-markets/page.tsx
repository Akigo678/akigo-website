import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Route,
  ShieldCheck,
  Users,
} from "lucide-react";

import {
  MarketingLayout,
  primaryButton,
} from "@/components/marketing";
import { MarketInterestForm } from "./MarketInterestForm";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://akigo.org";

export const metadata: Metadata = {
  title: "Launch Markets | AkiGO",
  description:
    "Bring AkiGO to your city. Register your interest in rides, driving, delivery, or local business partnerships.",
  alternates: {
    canonical: `${siteUrl}/launch-markets`,
  },
  openGraph: {
    title: "AkiGO Launch Markets",
    description:
      "Tell AkiGO where you'd like to see rides, delivery, and driver opportunities next.",
    url: `${siteUrl}/launch-markets`,
    siteName: "AkiGO",
    type: "website",
    images: [
      {
        url: `${siteUrl}/images/social/akigo-launch-markets.png`,
        width: 1200,
        height: 630,
        alt: "AkiGO launch markets",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AkiGO Launch Markets",
    description:
      "Help bring AkiGO rides and delivery to your city.",
    images: [`${siteUrl}/images/social/akigo-launch-markets.png`],
  },
};

const readinessAreas = [
  {
    icon: Users,
    title: "Riders and drivers",
    text: "We compare rider interest with the number of qualified drivers available locally.",
    image: "/images/market-readiness/riders-drivers.webp",
    alt: "A driver greets a rider waiting at the curb.",
  },
  {
    icon: ShieldCheck,
    title: "Safety and compliance",
    text: "We review local rules and plan how to handle safety concerns and support requests.",
    image: "/images/market-readiness/safety.webp",
    alt: "An inspector checks a car against a safety checklist.",
  },
  {
    icon: Route,
    title: "Service coverage",
    text: "We study travel patterns and delivery demand to see where and when pickups are needed.",
    image: "/images/market-readiness/coverage.webp",
    alt: "A highlighted route connects two locations across a city.",
  },
  {
    icon: Building2,
    title: "Local partnerships",
    text: "We ask restaurants, shops, and community groups about their ride and delivery needs.",
    image: "/images/market-readiness/partnerships.webp",
    alt: "A florist talks with an AkiGO representative at her shop.",
  },
];

export default function LaunchMarketsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "AkiGO Launch Markets",
    url: `${siteUrl}/launch-markets`,
    description:
      "Register interest in bringing AkiGO rides, driving opportunities, and delivery to your city.",
    isPartOf: {
      "@type": "WebSite",
      name: "AkiGO",
      url: siteUrl,
    },
  };

  return (
    <MarketingLayout>
      <main className="bg-[#050505]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <section className="relative isolate overflow-hidden pt-[88px] text-[#111b0d]">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[#f6eedc]">
            <img src="/images/launch-markets/akigo-launch-markets-hero-v5.png" alt="" aria-hidden="true" className="h-full w-full object-cover object-[60%_center]" />
          </div>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,250,239,.94)_0%,rgba(255,250,239,.78)_36%,rgba(255,250,239,.09)_65%,transparent_100%)]" />

          <div className="site-container relative z-10 flex min-h-[730px] items-center py-16 lg:py-24">
            <div className="max-w-[720px]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#4a690d]/20 bg-white/85 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.1em] text-[#477100] shadow-sm">
                <span className="size-2 rounded-full bg-[#75b500]" />
                Launch markets
              </div>

              <h1 className="font-display mt-6 max-w-[760px] text-5xl font-extrabold leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-[5.15rem]">
                Great journeys begin
                <br />
                <span className="text-[#538700]">in your city.</span>
              </h1>

              <p className="mt-6 max-w-[630px] text-lg font-medium leading-8 text-[#35412f]">
                We’re building a better way to ride, drive, and deliver—one
                community at a time. Tell us where you’d like to see AkiGO next.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#market-interest" className={primaryButton}>
                  Register market interest
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="akigo-market-readiness-title"
          className="border-t border-white/[0.06] bg-[#050705] py-14 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Market readiness
              </p>
              <h2
                id="akigo-market-readiness-title"
                className="font-display mt-4 text-[clamp(2rem,6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.05em] text-balance"
              >
                How we choose <span className="text-[#96ed08]">where to launch</span>
              </h2>
              <p className="mx-auto mt-4 max-w-[42rem] text-base leading-7 text-balance text-white/75 sm:text-lg">
                Before bringing AkiGO to a city, we look at local demand and what it takes to provide reliable rides and deliveries.
              </p>
            </div>
            <div className="mx-auto mt-8 grid max-w-md gap-5 sm:mt-10 sm:max-w-[52rem] sm:grid-cols-2 min-[70rem]:max-w-none min-[70rem]:grid-cols-4 min-[70rem]:gap-4 xl:gap-5">
              {readinessAreas.map(({ icon: Icon, title, text, image, alt }) => (
                <article
                  key={title}
                  className="overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#0e120f]"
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
                  <div className="px-5 pt-5 pb-6 min-[70rem]:max-xl:px-4">
                    <div className="flex items-center gap-2">
                      <Icon size={20} strokeWidth={2} className="shrink-0 text-[#96ed08]" aria-hidden="true" />
                      <h3 className="font-display text-xl leading-tight font-bold tracking-[-0.035em] min-[70rem]:max-xl:text-[1.1875rem]">
                        {title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-base leading-6 text-pretty text-white/75">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="market-interest"
          aria-labelledby="akigo-market-interest-title"
          className="scroll-mt-24 border-t border-white/[0.07] bg-[#050505] py-12 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container grid items-start gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 xl:gap-16">
            <div className="mx-auto w-full max-w-2xl lg:pt-2">
              <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                Market interest
              </p>
              <h2
                id="akigo-market-interest-title"
                className="font-display mt-4 text-[clamp(2.25rem,5.2vw,3.5rem)] leading-[1.04] font-extrabold tracking-[-0.055em]"
              >
                Tell us where <span className="block text-[#96ed08]">you need AkiGO.</span>
              </h2>
              <p className="mt-5 max-w-[33rem] text-base leading-7 text-pretty text-white/80 sm:text-lg">
                Submit one request for yourself or your organization. Tell us which services would help your community.
              </p>
              <Image
                src="/images/market-interest/city-interest.webp"
                alt="A resident uses her phone by a lake overlooking the city."
                width={1128}
                height={752}
                unoptimized
                loading="lazy"
                className="mt-6 block aspect-[3/2] h-auto w-full rounded-[1.4rem] object-cover sm:max-lg:aspect-[2/1] sm:max-lg:object-[center_35%] lg:mt-7"
              />
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-[1.55] text-pretty text-white/70">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 size-[18px] shrink-0 text-[#96ed08]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 11v5M12 7.7v.1" />
                </svg>
                <span>Your request helps us plan. It doesn’t guarantee a launch in your area, service availability, or a start date.</span>
              </p>
            </div>

            <MarketInterestForm />
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
