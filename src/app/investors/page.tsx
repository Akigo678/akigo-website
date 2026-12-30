import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Action, Art, Card, contact, investorMetadata, Page, Questions } from "./InvestorArt";
import { InvestorNavigation } from "./InvestorNavigation";
import s from "./art.module.css";

export const metadata = investorMetadata("home", "Investor Relations",
  "Explore AkiGO’s plans for rides, delivery and business transportation, starting in Orlando, Florida. Meet our founder and contact our team.", "hero");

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
              <Action href="/investors/overview">Explore AkiGO</Action>
            </div>
          </div>
          <div className={s.cover}>
            <Art scene="hero" priority />
            <span className={s.place}><MapPin size={16} aria-hidden="true" />Orlando, FL</span>
          </div>
        </div>
      </div>
    </div>
    <InvestorNavigation current="home" />
    <div className={s.wrap}>
      <section className={s.section}>
        <div className={s.sectionHead}>
          <div>
            <p className={s.eyebrow}>Company overview</p>
            <h2>One platform. Three core services.</h2>
          </div>
          <Action href="/investors/overview">About AkiGO</Action>
        </div>
        <div className={s.cards}>
          <Card scene="rides" title="Rideshare" href="/ride">Riders can connect with drivers for everyday trips across town.</Card>
          <Card scene="delivery" title="Local delivery" href="/deliver">Restaurants and local businesses can send meals and packages to customers.</Card>
          <Card scene="corporate" title="Business solutions" href="/business">Organizations can coordinate rides and deliveries for employees and clients.</Card>
        </div>
      </section>

      <section className={s.section}>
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
