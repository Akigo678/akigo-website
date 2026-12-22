import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Newspaper } from "lucide-react";
import { MarketingLayout, primaryButton, secondaryButton } from "@/components/marketing";

import "./newsroom-sections.css";

const NEWSROOM_EMAIL = "akigo678@gmail.com";

const updates = [
  {
    category: "Platform development",
    title: "Connecting rides and deliveries",
    description: "We’re bringing bookings, deliveries, and business orders together on one platform for riders, drivers, and couriers.",
    image: "/images/newsroom/stories/platform.webp",
  },
  {
    category: "Local business",
    title: "Building tools for local partners",
    description: "We’re developing ways for restaurants and shops to request a pickup and track an order through delivery.",
    image: "/images/newsroom/stories/partners.webp",
  },
  {
    category: "Technology",
    title: "Improving routing and dispatch",
    description: "We’re working on route planning and clearer updates from the moment a driver is assigned through the end of a trip.",
    image: "/images/newsroom/stories/routing.webp",
  },
  {
    category: "Safety",
    title: "Protecting accounts and trips",
    description: "We’re refining account access controls and making it easier to report a concern and follow up with support.",
    image: "/images/newsroom/stories/safety.webp",
  },
];

export default function NewsroomPage() {
  return (
    <MarketingLayout>
      <main className="bg-[#050505] text-white">
        <section className="relative isolate overflow-hidden pt-[88px]">
          <Image src="/images/newsroom/akigo-newsroom-hero-v2.png" alt="AkiGO press materials, microphone, and camera overlooking Orlando" fill priority sizes="100vw" className="-z-10 object-cover object-center" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/5" />
          <div className="site-container flex min-h-[620px] items-center py-20 sm:min-h-[670px]">
            <div className="max-w-[650px]">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#96ed08]"><span className="size-2 rounded-full bg-[#96ed08]" />AkiGO Newsroom</p>
              <h1 className="font-display mt-6 text-5xl font-extrabold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-[5.2rem]">The latest from <span className="text-[#96ed08]">AkiGO.</span></h1>
              <p className="mt-6 max-w-[580px] text-lg leading-8 text-white/85">Company announcements, product progress, and media information—all in one place.</p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="#updates" className={primaryButton}>Explore updates <ArrowRight size={18} /></a>
                <Link href="/press" className={secondaryButton}><Newspaper size={18} /> Press Center</Link>
              </div>
            </div>
          </div>
        </section>

        <section id="updates" className="ak-news ak-news-progress" aria-labelledby="progress-heading">
          <div className="site-container">
            <div className="ak-news-heading">
              <div>
                <p className="ak-news-label">Platform progress</p>
                <h2 id="progress-heading" className="font-display">What we’re working on</h2>
              </div>
              <p className="ak-news-copy">
                These projects are in development. For official announcements and publication dates, see{" "}
                <a href="#press-releases">press releases</a>.
              </p>
            </div>
            <div className="ak-news-grid">
              {updates.map(({ category, title, description, image }) => (
                <article key={category} className="ak-news-story">
                  <Image src={image} alt="" width={618} height={412} unoptimized />
                  <div>
                    <p className="ak-news-category">{category}</p>
                    <h3 className="font-display">{title}</h3>
                    <p className="ak-news-copy">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="press-releases" aria-labelledby="releases-heading" className="ak-news ak-news-press">
          <div className="site-container ak-news-pair">
            <div className="ak-news-releases">
              <p className="ak-news-label">Official announcements</p>
              <h2 id="releases-heading" className="font-display">Press releases</h2>
              <p className="ak-news-copy">
                No formal press releases have been published here yet. Confirmed announcements will appear with their publication dates.
              </p>
              <Link href="/press" className="ak-news-link">
                Visit the Press Center <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Image src="/images/newsroom/stories/press.webp" width={618} height={412} unoptimized alt="" />
            </div>
            <aside className="ak-news-inquiries" id="media-inquiries" aria-labelledby="inquiries-heading">
              <Image src="/images/newsroom/stories/media.webp" width={618} height={412} unoptimized alt="" />
              <div>
                <h3 id="inquiries-heading" className="font-display">Media inquiries</h3>
                <p className="ak-news-copy">
                  Contact the AkiGO team for company information, interviews, images, fact checks, or corrections. Please include your topic and deadline.
                </p>
                <div className="ak-news-actions">
                  <Link href="/contact?inquiry=media#contact-form" className="ak-news-send">
                    Send a media inquiry <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <a href={`mailto:${NEWSROOM_EMAIL}?subject=AkiGO%20Media%20Inquiry`} className="ak-news-email">
                    <Mail size={17} aria-hidden="true" />{NEWSROOM_EMAIL}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
