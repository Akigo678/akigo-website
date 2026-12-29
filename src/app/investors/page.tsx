import Link from "next/link";
import { ArrowUpRight, CarFront, MapPin, Store } from "lucide-react";
import { Action, Art, Card, contact, investorMetadata, Page, Questions } from "./InvestorArt";
import s from "./art.module.css";

export const metadata = investorMetadata("home", "Investor Relations",
  "Explore AkiGO’s plans for rides, delivery and business transportation, starting in Orlando, Florida. Meet our founder and contact our team.", "hero");

const links = [
  ["overview", "Overview"], ["business", "Business model"], ["advantage", "Our advantage"],
  ["revenue", "Revenue"], ["market", "Market"], ["technology", "Technology"], ["growth", "Growth strategy"],
  ["leadership", "Leadership"], ["resources", "Resources"], ["connect", "Contact"],
] as const;

const phases = [
  ["Establish", "Build relationships with Orlando drivers, customers and local businesses."],
  ["Validate", "Measure reliability, repeat usage and the cost of each trip."],
  ["Strengthen", "Use what we learn to improve support, safety and local operations."],
  ["Grow", "Consider new markets when service quality and resources allow."],
];

export default function Investors() {
  return <Page topic="home">
    <div className={s.mast}>
      <div className={s.wrap}>
        <div className={s.hero}>
          <div>
            <p className={s.eyebrow}>Investor Relations</p>
            <h1>Moving people.<br /><em>Building the future.</em></h1>
            <p className={s.dek}>AkiGO brings rides, delivery and business transportation together on one platform, starting in Orlando, Florida.</p>
            <div className={s.actions}>
              <Action href={contact} primary>Contact our team</Action>
              <Action href="#overview">Explore AkiGO</Action>
            </div>
          </div>
          <div className={s.cover}>
            <Art scene="hero" priority />
            <span className={s.place}><MapPin size={16} aria-hidden="true" />Orlando, FL</span>
          </div>
        </div>
      </div>
    </div>
    <nav className={s.jump} aria-label="On this page">
      <div className={s.wrap}>{links.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}</div>
    </nav>
    <div className={s.wrap}>
      <section id="overview" className={s.section}>
        <div className={s.sectionHead}>
          <div>
            <p className={s.eyebrow}>Company overview</p>
            <h2>One platform. Three core services.</h2>
          </div>
          <Action href="/investors/overview">About AkiGO</Action>
        </div>
        <div id="business" className={s.cards}>
          <Card scene="rides" title="Rideshare" href="/ride">Riders can connect with drivers for everyday trips across town.</Card>
          <Card scene="delivery" title="Local delivery" href="/deliver">Restaurants and local businesses can send meals and packages to customers.</Card>
          <Card scene="corporate" title="Business solutions" href="/business">Organizations can coordinate rides and deliveries for employees and clients.</Card>
        </div>
      </section>

      <section className={s.split} id="advantage">
        <Art scene="partners" />
        <div className={s.copy}>
          <p className={s.eyebrow}>Our advantage</p>
          <h2>Built with drivers and local businesses in mind.</h2>
          <div className={s.feature}><CarFront aria-hidden="true" /><div><h3>Driver earnings</h3><p>We consider what drivers earn on each trip as we design pricing and service options.</p></div></div>
          <div className={s.feature}><Store aria-hidden="true" /><div><h3>Proposed 0% restaurant sales commission</h3><p>We plan to charge delivery fees and leave restaurant food sales commission-free.</p></div></div>
          <p className={s.small}>Service terms and availability depend on agreements, service requirements and market conditions.</p>
        </div>
      </section>

      <section className={s.band} id="revenue">
        <div className={s.copy}>
          <p className={s.eyebrow}>Revenue model</p>
          <h2>How a trip can generate revenue.</h2>
          <p>Our model combines earnings from completed rides and delivery fees with potential revenue from business travel and longer trips.</p>
          <Action href="/investors/business-model">Explore the business model</Action>
        </div>
        <Art scene="distance" />
      </section>

      <div className={s.pair}>
        <section id="market">
          <Art scene="orlando" />
          <p className={s.eyebrow}>Market focus</p>
          <h2>Starting in Orlando.</h2>
          <p>Orlando brings together daily commutes, local commerce, business travel and longer trips. It’s where we’re learning how these needs overlap.</p>
          <Action href="/launch-markets">Launch markets</Action>
        </section>
        <section id="technology">
          <Art scene="technology" />
          <p className={s.eyebrow}>Technology</p>
          <h2>From booking to arrival.</h2>
          <p>Our platform brings booking, dispatch, payments and delivery tracking together with tools for drivers, businesses and our operations team.</p>
          <Action href="/business">Business solutions</Action>
        </section>
      </div>

      <section className={s.split} id="growth">
        <Art scene="growth" />
        <div className={s.copy}>
          <p className={s.eyebrow}>Growth strategy</p>
          <h2>How we plan to grow.</h2>
          <ol className={s.steps}>
            {phases.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
          </ol>
          <Action href="/investors/growth">See our growth strategy</Action>
        </div>
      </section>

      <section className={s.founder} id="leadership">
        <div className={s.copy}>
          <p className={s.eyebrow}>Leadership</p>
          <h2>Meet Sunday Akinnusi.</h2>
          <p>Our founder brings experience behind the wheel to the decisions we make about rides, deliveries and driver earnings.</p>
          <div className={s.actions}>
            <Action href="/about/founder-letter" primary>Founder’s letter</Action>
            <Action href="/investors/leadership">Leadership</Action>
          </div>
        </div>
        <Art scene="founder" />
      </section>

      <section id="resources" className={s.section}>
        <div className={s.sectionHead}>
          <div><p className={s.eyebrow}>Investor resources</p><h2>Learn more about AkiGO.</h2></div>
          <Action href="/investors/resources">All resources</Action>
        </div>
        <div className={s.resources}>
          <div className={s.directory}>
            <Art scene="resources" />
            {[
              ["Pitch deck requests", "/investors/resources#pitch-deck"],
              ["Financial information", "/investors/resources#financial-information"],
              ["Company news", "/newsroom"], ["Press resources", "/press"],
              ["Investor information requests", contact],
            ].map(([label, href]) => <Link href={href} key={label}>{label}<ArrowUpRight size={18} aria-hidden="true" /></Link>)}
          </div>
          <div className={s.ask}>
            <h3>Investor questions</h3>
            <Questions short />
            <Action href="/investors/faq">View all FAQs</Action>
          </div>
        </div>
      </section>
    </div>
  </Page>;
}
