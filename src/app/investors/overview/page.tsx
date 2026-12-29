import { Compass, Eye, Target } from "lucide-react";
import { Action, Art, Detail, investorMetadata, Note } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("overview", "Company overview",
  "Learn about AkiGO Technologies LLC, our focus on Orlando and the people we build transportation and delivery services for.", "orlando");

export default function Overview() {
  return (
    <Detail topic="overview" label="Company overview" scene="orlando"
      title={<>Local mobility, <em>connected.</em></>}
      intro="AkiGO Technologies LLC is developing a platform for transportation and delivery. We’re starting with the daily needs of people and businesses in Orlando, Florida.">
      <section className={s.section}>
        <div className={s.sectionHead}><h2>What guides AkiGO</h2></div>
        <div className={s.cards}>
          <Note icon={Target} title="Our mission">Make local trips and deliveries easier to arrange, whether you need a ride or you’re sending an order.</Note>
          <Note icon={Eye} title="Our vision">Build one platform that riders, drivers, merchants and organizations can rely on.</Note>
          <Note icon={Compass} title="Our approach">Learn from local operations, improve the technology and expand only when we can support a new market.</Note>
        </div>
      </section>
      <section className={s.band}>
        <div className={s.copy}>
          <p className={s.eyebrow}>Our platform</p>
          <h2>One trip, several moving parts.</h2>
          <p>A rider needs a pickup. A driver needs a clear route. A restaurant needs an order delivered. We’re connecting those everyday tasks through booking, dispatch and payments.</p>
          <Action href="/investors/business-model">Explore our business model</Action>
        </div>
        <Art scene="technology" />
      </section>
    </Detail>
  );
}
