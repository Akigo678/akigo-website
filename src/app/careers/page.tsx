import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
} from "lucide-react";

import { MarketingLayout, primaryButton, secondaryButton } from "@/components/marketing";
import CareerInterestForm, { CareerAreaLink } from "./CareerInterestForm";
import "./careers-content.css";
import AkiGoOpenPositions from "./open-positions";

const fields = [
  {
    image: "/images/careers/teams/product.webp",
    title: "Technology & product",
    description: "Engineering, design, mobile experiences, and dependable platform tools.",
  },
  {
    image: "/images/careers/teams/operations.webp",
    title: "Operations & support",
    description: "Local operations, customer care, and the everyday details that make service work.",
  },
  {
    image: "/images/careers/teams/safety.webp",
    title: "Safety & trust",
    description: "Thoughtful practices that help protect riders, drivers, couriers, and partners.",
  },
  {
    image: "/images/careers/teams/growth.webp",
    title: "Growth & partnerships",
    description: "Building lasting relationships with communities and local businesses.",
  },
];

export default function CareersPage() {
  return (
    <MarketingLayout>
      <main className="bg-[#050505] text-white">
        <section className="relative isolate overflow-hidden pt-[88px]">
          <div className="absolute inset-0">
            <Image
              src="/images/careers/akigo-careers-team-v2.png"
              alt="Illustrative photograph of professionals collaborating on a laptop in a modern workspace"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[64%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-black/20 lg:via-black/85" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/15" />
          </div>

          <div className="site-container relative z-10 flex min-h-[640px] items-center py-20 sm:min-h-[680px]">
            <div className="max-w-[700px]">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#96ed08]/30 bg-black/40 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.15em] text-[#96ed08]">
                <span className="size-2 rounded-full bg-[#96ed08]" />
                Careers at AkiGO
              </p>
              <h1 className="font-display mt-7 text-5xl font-extrabold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-[5.6rem]">
                Build something
                <br />
                <span className="text-[#96ed08]">that moves people.</span>
              </h1>
              <p className="mt-7 max-w-[570px] text-lg leading-8 text-white/80">
                AkiGO is creating technology and services for rides, delivery,
                and local businesses. We&apos;re interested in people who bring
                useful ideas, care about their work, and want to make a difference.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#career-interest" className={primaryButton}>
                  Share your interest <ArrowRight size={18} />
                </a>
                <Link href="/about" className={secondaryButton}>
                  Get to know AkiGO
                </Link>
              </div>
            </div>
          </div>
        </section>
        <AkiGoOpenPositions />

        <section className="ak-band ak-ways" aria-labelledby="ak-ways-title">
          <div className="site-container">
            <div className="ak-section-head">
              <div>
                <p className="ak-label">Ways to contribute</p>
                <h2 id="ak-ways-title">Different talents.<br />Shared purpose.</h2>
              </div>
              <p className="ak-copy">Choose an area to share your interest in future opportunities. For roles accepting applications now, see <a href="#open-positions">Open positions</a>.</p>
            </div>
            <div className="ak-areas">
              {fields.map(({ title, description, image }) => (
                <article key={title}>
                  <CareerAreaLink area={title}>
                    <Image src={image} alt="" width={718} height={358} unoptimized />
                    <div className="ak-area-body">
                      <h3>{title}</h3>
                      <p>{description}</p>
                      <span>Share interest <ArrowRight size={17} aria-hidden="true" /></span>
                    </div>
                  </CareerAreaLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ak-band ak-values" aria-labelledby="ak-values-title">
          <div className="site-container ak-split">
            <Image src="/images/careers/teams/team.webp" width={718} height={358} unoptimized alt="" className="ak-illustration" />
            <div>
              <p className="ak-label">Our approach</p>
              <h2 id="ak-values-title">Good work starts with respect.</h2>
              <p className="ak-copy">We value clear communication, meaningful collaboration, ownership, and responsible decisions. Safety, privacy, accessibility, and trust matter in the work we do.</p>
              <ul className="ak-principles">
                {["Focus on real customer needs", "Work with integrity and respect", "Take ownership and keep learning", "Build with safety in mind"].map((item) => (
                  <li key={item}><CheckCircle2 aria-hidden="true" size={19} />{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="career-interest" className="ak-band ak-interest" aria-labelledby="ak-interest-title">
          <div className="site-container ak-split">
            <div>
              <p className="ak-label">Career interest</p>
              <h2 id="ak-interest-title">Want to be part of AkiGO’s journey?</h2>
              <p className="ak-copy">Tell us what you’d like to contribute as AkiGO grows. This form is for future opportunities only. We can’t guarantee a response.</p>
              <Image src="/images/careers/teams/interest.webp" width={718} height={358} unoptimized alt="" className="ak-illustration" />
              <div className="ak-access">
                <HeartHandshake size={22} aria-hidden="true" />
                <div>
                  <h3>Application and interview support</h3>
                  <p>AkiGO aims to consider candidates fairly based on qualifications and role requirements. If you need an accommodation for an application or interview, <a href="mailto:akigo678@gmail.com?subject=AkiGO%20Careers%20Accommodation%20Request">request support by email</a>.</p>
                </div>
              </div>
            </div>
            <CareerInterestForm />
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
