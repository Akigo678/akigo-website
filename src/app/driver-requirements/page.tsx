import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CarFront,
  Check,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Gauge,
  IdCard,
  MapPinned,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Wrench,
} from "lucide-react";

import {
  MarketingLayout,
  primaryButton,
  secondaryButton,
} from "@/components/marketing";
import { DriverInterestForm } from "./DriverInterestForm";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://akigo.app";

export const metadata: Metadata = {
  title: "Driver Requirements | Drive with AkiGO",
  description:
    "Review general AkiGO driver eligibility, vehicle, document, background-check, and approval requirements. Requirements may vary by market and service type.",
  alternates: {
    canonical: `${siteUrl}/driver-requirements`,
  },
  openGraph: {
    title: "AkiGO Driver Requirements",
    description:
      "Learn about general driver eligibility, vehicle standards, documents, screening, and approval.",
    url: `${siteUrl}/driver-requirements`,
    siteName: "AkiGO",
    type: "website",
    images: [
      {
        url: `${siteUrl}/images/social/akigo-driver-requirements.png`,
        width: 1200,
        height: 630,
        alt: "AkiGO driver eligibility and vehicle requirements",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AkiGO Driver Requirements",
    description:
      "Review general eligibility, vehicle, document, screening, and approval requirements.",
    images: [`${siteUrl}/images/social/akigo-driver-requirements.png`],
  },
};

const eligibilityItems = [
  {
    icon: UserCheck,
    title: "Minimum age",
    text: "Drivers must meet the minimum age required by AkiGO and any applicable local or service-specific rules.",
    image: "/images/driver-eligibility/minimum-age.webp",
    alt: "An applicant checks a calendar beside a set of car keys.",
  },
  {
    icon: IdCard,
    title: "Valid driver license",
    text: "A current, valid driver license is required for the jurisdiction in which the driver is applying.",
    image: "/images/driver-eligibility/driver-license.webp",
    alt: "A driver shows her photo ID beside a parked car.",
  },
  {
    icon: CalendarCheck,
    title: "Driving experience",
    text: "AkiGO may require a minimum period of licensed driving experience depending on age, market, or service type.",
    image: "/images/driver-eligibility/driving-experience.webp",
    alt: "A driver wearing a seat belt keeps both hands on the wheel.",
  },
  {
    icon: Smartphone,
    title: "Compatible device",
    text: "Drivers need a compatible smartphone, reliable mobile data, location services, and notification access.",
    image: "/images/driver-eligibility/compatible-device.webp",
    alt: "A driver checks her smartphone in a parked car.",
  },
];

const vehicleRequirements = [
  {
    icon: CarFront,
    title: "Eligible vehicle",
    text: "The vehicle must match the service category selected during onboarding and any market-specific operating requirements.",
    image: "/images/vehicle-requirements/eligible-vehicle.webp",
    alt: "A four-door sedan parked beside a lake in Orlando.",
  },
  {
    icon: FileCheck2,
    title: "Current registration",
    text: "Vehicle registration must be valid, readable, and associated with an eligible vehicle.",
    image: "/images/vehicle-requirements/current-registration.webp",
    alt: "A driver compares a registration document with the car’s license plate.",
  },
  {
    icon: ShieldCheck,
    title: "Required insurance",
    text: "Drivers must provide active insurance that satisfies applicable personal, platform, and local requirements.",
    image: "/images/vehicle-requirements/required-insurance.webp",
    alt: "An insurance representative holds a green shield behind a model car.",
  },
  {
    icon: Wrench,
    title: "Safe operating condition",
    text: "The vehicle must be clean, maintained, free from major safety defects, and suitable for passenger or delivery service.",
    image: "/images/vehicle-requirements/safe-operating-condition.webp",
    alt: "A mechanic uses a flashlight to inspect the tread on a tire.",
  },
];

const vehicleStandards = [
  {
    title: "Passenger doors",
    text: "Four working doors when required for passenger service",
    image: "/images/vehicle-standards/doors.webp",
  },
  {
    title: "Seat belts",
    text: "Working seat belts for every available passenger seat",
    image: "/images/vehicle-standards/seat-belts.webp",
  },
  {
    title: "Safety equipment",
    text: "Functional lights, signals, brakes, tires, and safety equipment",
    image: "/images/vehicle-standards/safety-equipment.webp",
  },
  {
    title: "Body condition",
    text: "No major body damage that affects safe operation",
    image: "/images/vehicle-standards/bodywork.webp",
  },
  {
    title: "Interior and cargo",
    text: "Clean interior and cargo areas",
    image: "/images/vehicle-standards/interior.webp",
  },
  {
    title: "Safety recalls",
    text: "No unresolved safety recalls where prohibited",
    image: "/images/vehicle-standards/recalls.webp",
  },
  {
    title: "Vehicle inspection",
    text: "Valid inspection when required by the market",
    image: "/images/vehicle-standards/inspection.webp",
  },
  {
    title: "Age and class",
    text: "Vehicle age and class that match the selected service level",
    image: "/images/vehicle-standards/age-and-class.webp",
  },
];

const documents = [
  {
    icon: IdCard,
    title: "Driver license",
    text: "A clear image of the front and back when required.",
    image: "/images/driver-documents/driver-license.webp",
    alt: "An illustrated driver license with a portrait and a car symbol.",
  },
  {
    icon: FileText,
    title: "Vehicle registration",
    text: "Current registration showing the eligible vehicle information.",
    image: "/images/driver-documents/vehicle-registration.webp",
    alt: "A registration document and car key on a desk.",
  },
  {
    icon: ShieldCheck,
    title: "Proof of insurance",
    text: "An active policy showing the required driver or vehicle coverage.",
    image: "/images/driver-documents/proof-of-insurance.webp",
    alt: "A shield and model car in front of an insurance policy.",
  },
  {
    icon: CarFront,
    title: "Vehicle information",
    text: "Make, model, year, color, plate, VIN, and service-category details.",
    image: "/images/driver-documents/vehicle-information.webp",
    alt: "A driver photographs a parked sedan.",
  },
  {
    icon: BadgeCheck,
    title: "Profile verification",
    text: "Identity, profile photo, contact information, and account verification.",
    image: "/images/driver-documents/profile-verification.webp",
    alt: "A driver takes a profile photo with her phone.",
  },
  {
    icon: ClipboardCheck,
    title: "Market-specific records",
    text: "Inspection, permit, tax, medical, accessibility, or other records only where applicable.",
    image: "/images/driver-documents/market-specific-records.webp",
    alt: "A folder of local records beside a map pin.",
  },
];

const screeningSteps = [
  {
    number: "01",
    title: "Identity review",
    text: "AkiGO verifies account ownership, identity information, and required profile details.",
    image: "/images/driver-screening/identity-review.webp",
    alt: "A driver takes a profile photo in a parked car.",
  },
  {
    number: "02",
    title: "Driving-record review",
    text: "Driving history may be reviewed for license status, serious violations, and eligibility under applicable standards.",
    image: "/images/driver-screening/driving-record.webp",
    alt: "A model sedan and key beside a driving record.",
  },
  {
    number: "03",
    title: "Background screening",
    text: "A criminal background check may be required where permitted and applicable to the service.",
    image: "/images/driver-screening/background-screening.webp",
    alt: "A magnifying glass rests on a file with a profile icon.",
  },
  {
    number: "04",
    title: "Ongoing eligibility",
    text: "Approval may be reviewed again if documents expire, safety concerns arise, or market requirements change.",
    image: "/images/driver-screening/ongoing-eligibility.webp",
    alt: "A calendar and clock represent future eligibility reviews.",
  },
];

const approvalSteps = [
  {
    number: "01",
    title: "Create a driver account",
    text: "Provide accurate contact, identity, and account information.",
    image: "/images/driver-approval/create-account.webp",
    alt: "An applicant creates her driver account on a smartphone.",
    width: 637,
    height: 393,
  },
  {
    number: "02",
    title: "Submit documents",
    text: "Upload the required driver, vehicle, insurance, and market-specific records.",
    image: "/images/driver-approval/submit-documents.webp",
    alt: "A driver photographs a license for upload.",
    width: 637,
    height: 393,
  },
  {
    number: "03",
    title: "Complete screening",
    text: "Finish any identity, driving-record, background, inspection, or compliance review.",
    image: "/images/driver-approval/complete-screening.webp",
    alt: "An inspector reviews a car in a service bay.",
    width: 638,
    height: 393,
  },
  {
    number: "04",
    title: "Receive a decision",
    text: "AkiGO reviews the completed application and communicates approval, additional requirements, or ineligibility.",
    image: "/images/driver-approval/receive-decision.webp",
    alt: "An envelope and a notification bell represent a decision on the application.",
    width: 961,
    height: 396,
  },
  {
    number: "05",
    title: "Activate when available",
    text: "Approved drivers can go online only after their market, service type, and account access are active.",
    image: "/images/driver-approval/activate-when-available.webp",
    alt: "A driver wears a seat belt behind the wheel on a sunny street.",
    width: 961,
    height: 396,
  },
];

const disclosures = [
  "Requirements may vary by state, city, county, airport, or service category.",
  "Meeting the general requirements does not guarantee approval.",
  "Vehicle age, inspection, insurance, permit, and screening rules may change by market.",
  "Some services may require additional vehicle capacity, accessibility, equipment, or training.",
  "AkiGO may pause onboarding when driver supply or market access is limited.",
  "Expired, unreadable, altered, or inconsistent documents may delay review.",
];

export default function DriverRequirementsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "AkiGO Driver Requirements",
    url: `${siteUrl}/driver-requirements`,
    description:
      "General eligibility, vehicle, document, screening, and approval information for prospective AkiGO drivers.",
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

        
        <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#080a06]">
          <div className="pointer-events-none absolute inset-0 bg-[url('/images/driver-requirements/akigo-driver-hero.png')] bg-cover bg-[62%_center] lg:bg-center" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050705] via-[#050705]/95 to-[#050705]/25 lg:via-[#050705]/80 lg:to-[#050705]/5" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050705] via-transparent to-black/20" />
          <div className="site-container relative z-10 flex min-h-[790px] flex-col justify-center py-24 sm:min-h-[830px] lg:min-h-[760px]">
            <div className="max-w-[690px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#96ed08]/35 bg-black/55 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.15em] text-[#96ed08] backdrop-blur">
                <span className="size-2 rounded-full bg-[#96ed08] shadow-[0_0_12px_#96ed08]" />
                AkiGO driver requirements
              </span>
              <h1 className="font-display mt-7 text-[clamp(3.3rem,6.2vw,6.8rem)] font-extrabold leading-[0.95] tracking-[-0.065em] text-white">
                Ready to drive <span className="text-[#96ed08]">with AkiGO?</span>
              </h1>
              <p className="mt-7 max-w-[570px] text-base leading-8 text-white/85 sm:text-lg">
                Your next opportunity starts here. Explore the eligibility, vehicle, documents, and screening requirements before applying to drive.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#driver-interest" className={primaryButton}>
                  Register Driver Interest <ArrowRight size={18} />
                </a>
                <Link href="/drive" className={secondaryButton}>
                  Explore driving <ArrowRight size={18} />
                </Link>
              </div>
              <p className="mt-5 max-w-[560px] text-sm leading-6 text-white/70">
                Requirements and onboarding availability vary by market and service type. Meeting general standards does not guarantee approval.
              </p>
            </div>
            <div className="mt-16 grid max-w-[940px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: UserCheck, text: "Eligible driver" },
                { icon: CarFront, text: "Qualified vehicle" },
                { icon: FileCheck2, text: "Valid documents" },
                { icon: ShieldCheck, text: "Safety screening" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/60 px-4 py-4 backdrop-blur-md">
                  <Icon className="shrink-0 text-[#96ed08]" size={21} />
                  <span className="text-sm font-semibold text-white">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="akigo-driver-eligibility-title"
          className="border-t border-white/[0.06] bg-[#050505] py-14 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Driver eligibility
              </p>
              <h2
                id="akigo-driver-eligibility-title"
                className="font-display mt-4 text-[clamp(2rem,6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.05em] text-balance"
              >
                General applicant <span className="text-[#96ed08]">requirements</span>
              </h2>
            </div>
            <div className="mx-auto mt-8 grid max-w-md gap-5 sm:mt-10 sm:max-w-[52rem] sm:grid-cols-2 min-[70rem]:max-w-none min-[70rem]:grid-cols-4 min-[70rem]:gap-4 xl:gap-5">
              {eligibilityItems.map(({ icon: Icon, title, text, image, alt }) => (
                <article
                  key={title}
                  className="overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#0e100f]"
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
          aria-labelledby="akigo-vehicle-requirements-title"
          className="border-t border-white/[0.06] bg-[#050505] py-14 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Vehicle requirements
              </p>
              <h2
                id="akigo-vehicle-requirements-title"
                className="font-display mt-4 text-[clamp(1.875rem,5vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.05em] text-balance"
              >
                A safe, eligible, and <span className="block text-[#96ed08]">properly documented vehicle</span>
              </h2>
              <p className="mx-auto mt-5 max-w-[48rem] text-base leading-7 text-balance text-white/75 sm:text-lg">
                Vehicle eligibility depends on the market and the service level
                requested. Passenger, delivery, premium, accessible, and
                high-capacity categories may have different standards.
              </p>
            </div>
            <div className="mx-auto mt-8 grid max-w-md gap-5 sm:mt-10 sm:max-w-[52rem] sm:grid-cols-2 min-[70rem]:max-w-none min-[70rem]:grid-cols-4 min-[70rem]:gap-4 xl:gap-5">
              {vehicleRequirements.map(({ icon: Icon, title, text, image, alt }) => (
                <article
                  key={title}
                  className="overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#0e100f]"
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
                      <h3 className="font-display text-[1.1875rem] leading-tight font-bold tracking-[-0.035em] min-[70rem]:max-xl:text-[1.125rem]">
                        {title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-base leading-6 text-pretty text-white/75">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="site-container mt-12">
            <div
              className="mx-auto max-w-2xl rounded-3xl border border-white/[0.11] bg-[#0d100f] px-4 pt-6 pb-2 min-[24rem]:px-5 sm:px-7 sm:pt-8 min-[52rem]:max-w-none lg:px-9 lg:pb-3"
            >
              <div className="flex items-center gap-3 pb-5 sm:gap-4 sm:pb-7">
                <Gauge className="size-7 shrink-0 text-[#96ed08] sm:size-9" aria-hidden="true" />
                <h3
                  id="akigo-vehicle-standards-title"
                  className="font-display text-[1.375rem] leading-[1.15] font-bold tracking-[-0.04em] text-balance text-white sm:text-[2rem]"
                >
                  General vehicle condition standards
                </h3>
              </div>
              <ul
                role="list"
                aria-labelledby="akigo-vehicle-standards-title"
                className="grid min-[52rem]:grid-cols-2 min-[52rem]:gap-x-8 lg:gap-x-12"
              >
                {vehicleStandards.map(({ title, text, image }) => (
                  <li
                    key={title}
                    className="flex items-center gap-4 border-t border-white/[0.11] py-4 min-[24rem]:gap-5 sm:py-5 lg:gap-6"
                  >
                    <div className="relative size-16 shrink-0 min-[24rem]:size-20 lg:size-24">
                      <Image
                        src={image}
                        alt=""
                        width={288}
                        height={288}
                        loading="lazy"
                        unoptimized
                        className="block size-full rounded-2xl object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -right-1 -bottom-1 grid size-[1.375rem] place-items-center rounded-full border-[3px] border-[#0d100f] bg-[#96ed08] text-[#071003] sm:size-[1.625rem]"
                      >
                        <Check className="size-3 sm:size-3.5" strokeWidth={3.2} />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-lg leading-tight font-bold tracking-[-0.025em] text-white sm:text-xl">
                        {title}
                      </h4>
                      <p className="mt-1.5 text-[0.9375rem] leading-[1.5] text-pretty text-white/75 sm:text-base sm:leading-6 min-[52rem]:min-h-12">
                        {text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="akigo-driver-documents-title"
          className="border-t border-white/[0.06] bg-[#050505] py-14 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Required documents
              </p>
              <h2
                id="akigo-driver-documents-title"
                className="font-display mt-4 text-[clamp(1.875rem,5vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.05em] text-balance"
              >
                Documents used <span className="text-[#96ed08]">during review</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-balance text-white/75 sm:text-lg">
                Documents must be current, complete, readable, and consistent with
                the applicant and vehicle information.
              </p>
            </div>
            <div className="mx-auto mt-8 grid max-w-md gap-5 sm:mt-10 sm:max-w-[52rem] sm:grid-cols-2 lg:max-w-none lg:grid-cols-3">
              {documents.map(({ icon: Icon, title, text, image, alt }) => (
                <article
                  key={title}
                  className="overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#0e100f]"
                >
                  <Image
                    src={image}
                    alt={alt}
                    width={616}
                    height={352}
                    loading="lazy"
                    unoptimized
                    className="block aspect-[7/4] h-auto w-full object-cover"
                  />
                  <div className="px-5 pt-5 pb-6 xl:px-6">
                    <div className="flex items-center gap-2.5">
                      <Icon className="size-5 shrink-0 text-[#96ed08] xl:size-[1.375rem]" aria-hidden="true" />
                      <h3 className="font-display text-[1.1875rem] leading-tight font-bold tracking-[-0.035em] min-[44rem]:text-xl xl:text-[1.375rem]">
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
          aria-labelledby="akigo-driver-screening-title"
          className="border-t border-white/[0.06] bg-[#070907] py-14 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-6">
              <div>
                <p className="flex items-center gap-2 text-[0.6875rem] font-extrabold uppercase tracking-[0.12em] text-[#96ed08] min-[23rem]:gap-3 min-[23rem]:tracking-[0.16em] sm:text-xs">
                  <span className="h-0.5 w-4 shrink-0 bg-current min-[23rem]:w-7" aria-hidden="true" />
                  Background and driving checks
                </p>
                <h2
                  id="akigo-driver-screening-title"
                  className="font-display mt-4 text-[clamp(1.75rem,5vw,3rem)] leading-[1.07] font-extrabold tracking-[-0.05em] text-balance"
                >
                  Screening supports{" "}
                  <span className="block text-[#96ed08]">platform safety</span>
                </h2>
              </div>
              <p className="max-w-2xl text-base leading-7 text-pretty text-white/75 lg:pb-0.5 xl:text-lg">
                Screening criteria and lookback periods may differ by law,
                provider, market, and service type. AkiGO will provide required
                notices and authorization steps during onboarding.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:gap-6">
              {screeningSteps.map((step) => (
                <article
                  key={step.number}
                  className="group grid min-w-0 grid-rows-[auto_1fr] overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#101210] lg:grid-cols-[36%_minmax(0,1fr)] lg:grid-rows-1"
                >
                  <div className="relative aspect-[5/4] w-full overflow-hidden lg:aspect-auto">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      width={608}
                      height={608}
                      loading="lazy"
                      unoptimized
                      className="absolute inset-0 block h-full w-full object-cover group-first:object-[50%_18%] group-last:object-[50%_65%]"
                    />
                  </div>
                  <div className="min-w-0 px-5 pt-5 pb-6 xl:p-6">
                    <div className="flex items-center gap-2.5 text-sm font-extrabold tracking-[0.1em] text-[#96ed08] tabular-nums">
                      {step.number}
                      <span className="h-px w-9 bg-[#96ed08]/60" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-3 text-xl leading-tight font-bold tracking-[-0.035em] xl:text-[1.375rem]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-6 text-pretty text-white/75">{step.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="akigo-driver-approval-title"
          className="border-t border-white/[0.06] bg-[#050505] py-14 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                Approval process
              </p>
              <h2
                id="akigo-driver-approval-title"
                className="font-display mt-4 text-[clamp(1.875rem,5vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.05em] text-balance"
              >
                From application <span className="text-[#96ed08]">to activation</span>
              </h2>
            </div>

            <ol
              role="list"
              className="mx-auto mt-8 grid max-w-lg gap-5 sm:mt-10 sm:max-w-none sm:grid-cols-2 lg:grid-cols-6"
            >
              {approvalSteps.map((step) => (
                <li
                  key={step.number}
                  className="min-w-0 sm:last:col-span-2 lg:col-span-2 lg:nth-4:col-span-3 [&:nth-child(3)_img]:object-[50%_18%] sm:last:[&_img]:aspect-[5/2] lg:last:[&_img]:aspect-auto lg:last:col-span-3"
                >
                  <article className="h-full overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#0e100f]">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      width={step.width}
                      height={step.height}
                      loading="lazy"
                      unoptimized
                      className="block aspect-[16/9] h-auto w-full object-cover lg:aspect-auto lg:h-[clamp(10.75rem,16vw,12.5rem)]"
                    />
                    <div className="px-4 pt-5 pb-6 min-[23rem]:px-5 sm:px-4 md:px-5 xl:px-6">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="font-display shrink-0 border-r border-white/20 pr-3 text-lg leading-none font-bold text-[#96ed08] tabular-nums"
                        >
                          {step.number}
                        </span>
                        <h3 className="font-display text-lg leading-tight font-bold tracking-[-0.035em] min-[23rem]:text-xl sm:text-lg md:text-xl xl:text-[1.375rem]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-base leading-6 text-pretty text-white/75">{step.text}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="akigo-driver-disclosures-title"
          className="border-t border-white/[0.06] bg-[#050505] py-14 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container">
            <div className="mx-auto grid max-w-2xl gap-6 lg:max-w-none lg:grid-cols-[1.06fr_0.94fr]">
              <article
                aria-labelledby="akigo-driver-disclosures-title"
                className="min-w-0 overflow-hidden rounded-[1.5rem] border border-white/[0.12] bg-[#0e100f]"
              >
                <Image
                  src="/images/driver-disclosures/local-markets.webp"
                  alt="A car passes a lakeside skyline near an airport."
                  width={1254}
                  height={415}
                  loading="lazy"
                  unoptimized
                  className="block aspect-[2.35/1] h-auto w-full object-cover min-[30rem]:aspect-[3.3/1]"
                />
                <div className="p-5 sm:p-8 lg:p-6 xl:p-8">
                  <p className="text-[0.6875rem] leading-4 font-extrabold tracking-[0.12em] text-[#96ed08] uppercase min-[23rem]:text-xs sm:tracking-[0.16em]">
                    Market-dependent disclosures
                  </p>
                  <h2
                    id="akigo-driver-disclosures-title"
                    className="font-display mt-3 text-[1.625rem] leading-[1.1] font-bold tracking-[-0.04em] text-balance sm:text-[2rem]"
                  >
                    Final requirements depend on where and how you drive
                  </h2>
                  <ul role="list" className="mt-5 divide-y divide-white/10">
                    {disclosures.map((item) => (
                      <li key={item} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                        <Check aria-hidden="true" size={18} strokeWidth={2.5} className="mt-[3px] shrink-0 text-[#96ed08]" />
                        <span className="text-base leading-6 text-pretty text-white/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <article
                aria-labelledby="akigo-driver-prepare-title"
                className="flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-[#96ed08]/20 bg-[#0e100f]"
              >
                <div className="relative aspect-[3/2] w-full lg:aspect-auto lg:min-h-72 lg:flex-1">
                  <Image
                    src="/images/driver-disclosures/prepare-documents.webp"
                    alt="An applicant checks her documents before applying to drive."
                    width={1254}
                    height={833}
                    loading="lazy"
                    unoptimized
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-8 lg:p-6 xl:p-8">
                  <p className="text-[0.6875rem] leading-4 font-extrabold tracking-[0.12em] text-[#96ed08] uppercase min-[23rem]:text-xs sm:tracking-[0.16em]">
                    Before you apply
                  </p>
                  <h2
                    id="akigo-driver-prepare-title"
                    className="font-display mt-3 text-[1.625rem] leading-[1.1] font-bold tracking-[-0.04em] text-balance sm:text-[2rem]"
                  >
                    Prepare clear and current information
                  </h2>
                  <p className="mt-4 text-base leading-6 text-pretty text-white/80">
                    Use accurate legal, contact, driver, vehicle, and insurance
                    information. Do not upload altered documents, expired records, or
                    information belonging to another person or vehicle.
                  </p>
                  <div className="mt-6 grid gap-3 min-[30rem]:grid-cols-2 [&>a]:min-h-[3.25rem] [&>a]:px-3 [&>a]:py-3 [&>a]:text-base">
                    <Link href="/drive" className={primaryButton}>
                      Go to Driver page
                      <ArrowRight aria-hidden="true" size={18} />
                    </Link>
                    <Link href="/help" className={secondaryButton}>
                      Visit Help Center
                      <ArrowRight aria-hidden="true" size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* DRIVER INTEREST */}
        <section
          id="driver-interest"
          aria-labelledby="akigo-driver-interest-title"
          className="scroll-mt-28 border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16 lg:py-20"
        >
          <div className="site-container grid items-start gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 xl:gap-16">
            <div className="mx-auto w-full min-w-0 max-w-2xl lg:pt-1">
              <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                Driver interest
              </p>
              <h2
                id="akigo-driver-interest-title"
                className="font-display mt-4 text-[clamp(2rem,6vw,3.25rem)] leading-[1.04] font-extrabold tracking-[-0.055em] lg:max-xl:text-[2.75rem]"
              >
                Tell AkiGO where <span className="block text-[#96ed08]">you want to drive.</span>
              </h2>
              <p className="mt-4 text-base leading-[1.6] text-pretty text-white/80">
                Register interest for future driver onboarding and market
                availability updates. This does not create a driver account or
                guarantee approval.
              </p>
              <Image
                src="/images/driver-interest/driver-interest.webp"
                alt="A driver checking his phone beside a parked car on the lakefront."
                width={1152}
                height={606}
                unoptimized
                loading="lazy"
                className="mt-6 block h-auto w-full rounded-[1.4rem]"
              />
              <h3 className="font-display mt-6 text-xl font-bold tracking-[-0.025em]">
                Before you submit
              </h3>
              <ul role="list" className="mt-3 space-y-2.5">
                {[
                  "Use accurate contact and location information",
                  "Choose the service categories you are interested in",
                  "Do not upload driver or vehicle documents through this form",
                  "Final onboarding requirements are shown only when onboarding opens",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-[1.45] text-pretty text-white/80">
                    <Check aria-hidden="true" className="mt-0.5 shrink-0 text-[#96ed08]" size={18} strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <DriverInterestForm />
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
