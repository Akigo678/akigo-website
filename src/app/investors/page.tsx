import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight, ArrowRight, CarFront,
  PackageCheck, Building2, ShieldCheck,
  Users, TrendingUp, MapPin
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import styles from "./investors.module.css";

export const metadata: Metadata = {
  title: "Investor Relations",
  description:
    "Explore AkiGO Technologies, our mobility platform, business strategy and approach to responsible growth.",
  alternates: {
    canonical: "https://akigo.org/investors",
  },
};

const businesses = [
  {
    title: "Rideshare",
    description: "Connecting riders with independent drivers through a technology-driven mobility platform.",
    image: "/images/home/ride.jpg",
    href: "/ride",
    icon: CarFront,
  },
  {
    title: "Delivery",
    description: "Helping restaurants, merchants and communities coordinate everyday local deliveries.",
    image: "/images/home/deliver.jpg",
    href: "/deliver",
    icon: PackageCheck,
  },
  {
    title: "Business solutions",
    description: "Transportation and logistics solutions designed around the needs of local organizations.",
    image: "/images/home/business.jpg",
    href: "/business",
    icon: Building2,
  },
];

const roadmap = [
  {
    title: "Establish",
    text: "Build a strong foundation for riders, drivers and businesses in Orlando.",
  },
  {
    title: "Validate",
    text: "Strengthen operational reliability, customer engagement and platform economics.",
  },
  {
    title: "Grow",
    text: "Develop recurring business relationships and expand local service coverage.",
  },
  {
    title: "Scale",
    text: "Enter additional markets based on operational, financial and regulatory readiness.",
  },
];

export default function InvestorPage() {
  return (
    <MarketingLayout>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <span className={styles.kicker}>INVESTOR RELATIONS</span>
            <h1>Moving people.<br />Building <em>the future.</em></h1>
            <p>
              AkiGO is building a connected mobility and delivery
              ecosystem designed to create lasting value for riders,
              drivers, businesses and communities.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} href="#connect">
                Connect with our team <ArrowUpRight size={20} />
              </Link>
              <Link className={styles.secondary} href="#overview">
                Explore our business <ArrowRight size={20} />
              </Link>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image
              src="/images/home/ride-orlando-night.png"
              alt="AkiGO urban mobility concept"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 50vw"
              className={styles.photo}
            />
          </div>
        </section>

        <nav className={styles.navigation} aria-label="Investor navigation">
          <a href="#overview">Overview</a>
          <a href="#business">Business model</a>
          <a href="#advantage">Our advantage</a>
          <a href="#revenue">Revenue</a>
          <a href="#market">Market</a>
          <a href="#technology">Technology</a>
          <a href="#growth">Growth strategy</a>
          <a href="#leadership">Leadership</a>
          <a href="#resources">Resources</a>
          <a href="#connect">Contact</a>
        </nav>

        <section id="overview" className={styles.section}>
          <span className={styles.eyebrow}>THE COMPANY</span>
          <h2>One connected platform.<br />Multiple opportunities.</h2>
          <p className={styles.intro}>
            AkiGO Technologies LLC is developing practical transportation
            and delivery technology, with an initial focus on Orlando,
            Florida.
          </p>
          <div className={styles.metrics}>
            {[
              { icon: MapPin, value: "Orlando", label: "Primary market focus" },
              { icon: Building2, value: "3", label: "Core business areas" },
              { icon: Users, value: "Local first", label: "Growth approach" },
              { icon: TrendingUp, value: "Scalable", label: "Platform vision" },
            ].map(({icon: Icon, value, label}) => (
              <article key={label}>
                <Icon size={25} />
                <strong>{value}</strong>
                <span>{label}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="business" className={styles.softSection}>
          <div className={styles.inner}>
            <span className={styles.eyebrow}>OUR BUSINESS</span>
            <h2>Designed for everyday movement.</h2>
            <div className={styles.cards}>
              {businesses.map(({title, description, image, href, icon: Icon}) => (
                <article className={styles.card} key={title}>
                  <div className={styles.cardImage}>
                    <Image src={image} alt={title} fill
                      sizes="(max-width: 800px) 100vw, 33vw"
                      className={styles.photo} />
                  </div>
                  <div className={styles.cardBody}>
                    <Icon size={26} />
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <Link href={href}>Explore service <ArrowRight size={17} /></Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        
        <section id="advantage" className={styles.section}>
          <span className={styles.eyebrow}>THE AKIGO ADVANTAGE</span>
          <h2>A better approach to local mobility.</h2>
          <div className={styles.detailGrid}>
            <article>
              <span className={styles.largeMetric}>Driver first</span>
              <h3>Driver-focused economics</h3>
              <p>Our approach prioritizes transparent earnings and sustainable driver participation.</p>
            </article>
            <article>
              <span className={styles.largeMetric}>0%</span>
              <h3>Restaurant sales commission model</h3>
              <p>Our proposed delivery model focuses on delivery fees rather than commissions on restaurant sales.</p>
            </article>
          </div>
          <p className={styles.note}>
            Business terms and availability depend on applicable
            agreements, service requirements and market conditions.
          </p>
        </section>

        <section id="revenue" className={styles.darkSection}>
          <div className={styles.inner}>
            <span className={styles.kicker}>REVENUE MODEL</span>
            <h2>Multiple revenue opportunities.</h2>
            <div className={styles.roadmap}>
              {[
                ["Rideshare", "Platform earnings from completed rides."],
                ["Delivery", "Fees for local delivery coordination."],
                ["Corporate", "Potential recurring business transportation arrangements."],
                ["Long-distance", "Customized transportation services."]
              ].map(([title, text], index) => (
                <article key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <Link href="/investors/business-model" className={styles.primary}>
              Explore our business model <ArrowRight size={18}/>
            </Link>
          </div>
        </section>

        <section id="market" className={styles.softSection}>
          <div className={styles.inner}>
            <span className={styles.eyebrow}>MARKET OPPORTUNITY</span>
            <h2>Local needs. Connected solutions.</h2>
            <div className={styles.detailGrid}>
              {[
                ["Everyday mobility", "Transportation for residents, commuters and visitors."],
                ["Local commerce", "Delivery coordination for restaurants and merchants."],
                ["Business mobility", "Transportation and logistics for local organizations."],
                ["Driver opportunities", "Flexible participation in transportation and delivery services."]
              ].map(([title, text]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

<section id="technology" className={styles.section}>
          <div className={styles.split}>
            <div>
              <span className={styles.eyebrow}>TECHNOLOGY</span>
              <h2>Built as a connected ecosystem.</h2>
              <p className={styles.intro}>
                Our platform brings together rider and driver experiences,
                delivery coordination, payments, dispatch, business tools
                and administrative operations.
              </p>
              <div className={styles.feature}>
                <ShieldCheck size={25} />
                <div>
                  <h3>Responsible infrastructure</h3>
                  <p>Security, access controls, reliability and operational readiness are core development priorities.</p>
                </div>
              </div>
            </div>
            <div className={styles.featureImage}>
              <Image src="/images/home/technology.png"
                alt="AkiGO platform technology illustration" fill
                sizes="(max-width: 800px) 100vw, 50vw"
                className={styles.photo} />
            </div>
          </div>
        </section>

        <section id="growth" className={styles.darkSection}>
          <div className={styles.inner}>
            <span className={styles.kicker}>GROWTH STRATEGY</span>
            <h2>Built locally.<br />Designed to scale.</h2>
            <div className={styles.roadmap}>
              {roadmap.map((step, index) => (
                <article key={step.title}>
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
            <p className={styles.note}>
              Growth plans are forward-looking and depend on market
              conditions, funding, compliance and operational readiness.
            </p>
          </div>
        </section>

        <section id="leadership" className={styles.section}>
          <div className={styles.split}>
            <div className={styles.featureImage}>
              <Image
                src="/images/founder/sunday-akinnusi-founder-wide.png"
                alt="AkiGO founder"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
                className={styles.photo}
              />
            </div>
            <div>
              <span className={styles.eyebrow}>LEADERSHIP</span>
              <h2>A vision for better mobility.</h2>
              <p className={styles.intro}>
                Learn about the vision behind AkiGO and our commitment
                to building a connected transportation ecosystem.
              </p>
              <Link className={styles.primary} href="/about/founder-letter">
                Read the founder's letter <ArrowRight size={19} />
              </Link>
            </div>
          </div>
        </section>

        <section id="resources" className={styles.softSection}>
          <div className={styles.inner}>
            <span className={styles.eyebrow}>INVESTOR RESOURCES</span>
            <h2>Get to know AkiGO.</h2>
            <div className={styles.resources}>
              {[
                ["Company overview", "/investors/overview"],
                ["Company news", "/newsroom"],
                ["Press resources", "/press"],
                ["Market strategy", "/investors/growth"],
                ["Business solutions", "/business"],
                ["Investor pitch deck requests", "/investors/resources"],
                ["Financial information requests", "/investors/resources"],
                ["Leadership", "/investors/leadership"],
                ["Investor FAQ", "/investors/faq"],
                ["Investor information requests", "/investors/contact"],
              ].map(([title, href]) => (
                <Link key={title} href={href}>
                  {title}<ArrowUpRight size={20} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <span className={styles.eyebrow}>FREQUENTLY ASKED QUESTIONS</span>
          <h2>Investor information.</h2>
          <div className={styles.faq}>
            {[
              ["What is AkiGO?", "AkiGO Technologies LLC is developing a connected rideshare, delivery and local business mobility platform."],
              ["Where is AkiGO focused?", "Our initial market focus is Orlando, Florida."],
              ["How can I request investor materials?", "Contact our team through the company contact page. Access to private materials is subject to review and availability."],
              ["Does this website offer securities?", "No. This page provides general company information and does not constitute an offer to sell or a solicitation to purchase securities."],
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="connect" className={styles.cta}>
          <span>CONNECT WITH AKIGO</span>
          <h2>Let's build the future.</h2>
          <p>Connect with our team to learn more about our company, strategy and development.</p>
          <Link href="/investors/contact" className={styles.blackButton}>
            Contact our team <ArrowUpRight size={20} />
          </Link>
        </section>

        <div className={styles.disclaimer}>
          This page is provided for general informational purposes only.
          It does not constitute an offer or solicitation to purchase
          securities. Forward-looking statements are subject to risks
          and uncertainties.
        </div>
      </div>
    </MarketingLayout>
  );
}
