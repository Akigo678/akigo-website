import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight,
} from "lucide-react";
import { MarketingLayout, primaryButton, secondaryButton } from "@/components/marketing";
import { LetterContents } from "./LetterContents";
import "./founder-letter.css";

const title = "A letter from our founder";
const description = "Sunday Akinnusi on why he started AkiGO, what riders, drivers and couriers deserve, and how the team is preparing for launch.";
const portrait = "/images/founder/sunday-akinnusi-founder-wide.png";
const path = "/about/founder-letter";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: {
    title, description, type: "article", url: path, siteName: "AkiGO",
    images: [{ url: portrait, alt: "Sunday Akinnusi, founder and CEO of AkiGO Technologies" }],
  },
};

const sections = [
  { id: "why-i-started-akigo", label: "Why I Started AkiGO" },
  { id: "our-responsibility", label: "Our Responsibility" },
  { id: "what-comes-next", label: "What Comes Next" },
];

const related = [
  { image: "leadership", title: "Leadership", href: "/about", text: "Meet the people behind AkiGO." },
  { image: "safety", title: "Safety", href: "/safety", text: "See how we’re working to make trips safer." },
  { image: "careers", title: "Careers", href: "/careers", text: "Find a role on our team." },
  { image: "news", title: "News and Updates", href: "/newsroom", text: "Follow our progress as we prepare to launch." },
];

export default function FounderLetterPage() {
  return (
    <MarketingLayout>
      <div className="akfl" id="founder-letter">
        <section className="akfl-hero" aria-labelledby="akfl-title">
          <div className="akfl-scene">
            <div className="akfl-art">
              <Image
                src={portrait}
                alt="Sunday Akinnusi, founder and CEO of AkiGO Technologies"
                fill priority sizes="(max-width: 700px) 139vw, (max-width: 1250px) 920px, (max-width: 1740px) 73vw, 1280px"
              />
            </div>
            <div className="site-container akfl-title">
              <Link href="/about" className="akfl-back"><ArrowLeft size={16} aria-hidden /> <span>About AkiGO</span></Link>
              <h1 id="akfl-title">A letter from <br />our <em>founder.</em></h1>
              <div className="akfl-author">
                <p>Sunday Akinnusi</p>
                <div>Founder and CEO <span aria-hidden="true">·</span> <time dateTime="2026-08">August 2026</time></div>
              </div>
              <a href="#letter" className="akfl-read"><span><ArrowDown size={19} aria-hidden /></span>Read the letter</a>
            </div>
          </div>
        </section>

        <div className="site-container akfl-paper" id="letter" tabIndex={-1}>
          <LetterContents sections={sections} />
          <article className="akfl-copy" aria-labelledby="akfl-title">
            <p className="akfl-greeting">To everyone who will ride, drive, deliver, and build AkiGO with us,</p>
            <p>
              When I picture a morning ride to work, I see two people trying to earn a living.
              One is at the curb, watching the clock. The other is behind the wheel,
              thinking about how much will be left after paying for gas.
            </p>
            <p className="akfl-standout">I want that ride to work for both of them.</p>

            <section aria-labelledby={sections[0].id}>
              <h2 id={sections[0].id} tabIndex={-1}>{sections[0].label}</h2>
              <p>
                As I learned more about driving for a living, I kept coming back to the
                minutes between trips. A long wait or a distant pickup can change what a
                driver takes home. I started AkiGO to help drivers and couriers find work
                nearby, see what it pays up front, and spend more time earning.
              </p>
              <p>
                If you’re the rider, you deserve a safe, affordable ride. You should know
                the price, who’s coming to pick you up, and when to expect them.
              </p>
              <p>
                A shop owner who promises a delivery by closing time needs that same
                clarity. The owner, the courier, and the customer should all be able to
                follow the order. That’s why we’re bringing rides, local deliveries,
                and support together in one place.
              </p>
            </section>

            <section aria-labelledby={sections[1].id}>
              <h2 id={sections[1].id} tabIndex={-1}>{sections[1].label}</h2>
              <p>
                You trust us with your time, your money, and your safety. I take that
                personally. We owe you clear answers about what we charge and what we pay.
                We also have a duty to protect your information and act on safety concerns.
              </p>
              <p>
                If a package never arrives, you deserve someone who will look into it
                and follow through. How we handle moments like that is one way I’ll
                measure our success.
              </p>
            </section>

            <section aria-labelledby={sections[2].id}>
              <h2 id={sections[2].id} tabIndex={-1}>{sections[2].label}</h2>
              <p>
                As we prepare to launch, we’re testing the whole trip, from matching
                a rider with a nearby driver to answering a question about the final charge.
              </p>
              <p>
                If you’ve tried AkiGO, told us where you got stuck, or shared an idea
                for making a ride or delivery easier, thank you. You’re helping us decide
                what to fix first and what to build next.
              </p>
              <p className="akfl-closing">We are building for the long term.</p>
            </section>

            <footer className="akfl-signoff">
              <div><p>Sunday Akinnusi</p><span>Founder and CEO</span><br />AkiGO Technologies</div>
              <a href="#founder-letter">Back to top <ArrowUp size={16} aria-hidden /></a>
            </footer>
          </article>
        </div>

        <section className="akfl-related" aria-labelledby="akfl-more">
          <div className="site-container">
            <h2 id="akfl-more">Explore Aki<span>GO</span></h2>
            <div className="akfl-links">
              {related.map(({ image, title, text, href }) => (
                <Link key={title} href={href}>
                  <div className="akfl-card-art">
                    <Image
                      src={`/images/founder/explore/${image}.webp`}
                      width={762} height={508} unoptimized alt=""
                    />
                  </div>
                  <div className="akfl-card-caption">
                    <div className="akfl-card-heading">
                      <h3>{title}</h3>
                      <ArrowUpRight size={21} aria-hidden />
                    </div>
                    <p>{text}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="akfl-actions">
              <Link href="/about" className={secondaryButton}><ArrowLeft size={17} aria-hidden />Back to About</Link>
              <Link href="/ride" className={primaryButton}>Explore rides<ArrowRight size={17} aria-hidden /></Link>
            </div>
          </div>
        </section>
      </div>
    </MarketingLayout>
  );
}
