import { Card, Detail, investorMetadata } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("business-model", "Business model",
  "How completed rides, delivery fees, business arrangements and longer trips fit into AkiGO’s revenue model.", "business");

export default function BusinessModel() {
  return (
    <Detail topic="business-model" label="Business model" scene="business"
      title={<>How AkiGO plans to <em>earn revenue.</em></>}
      intro="AkiGO is developing complementary revenue streams across transportation, delivery and services for businesses.">
      <section className={s.section}>
        <div className={s.sectionHead}><h2>Four sources of potential revenue</h2></div>
        <div className={s.cardGrid}>
          <Card scene="rides" title="Rideshare" href="/ride">The platform can earn a share of each completed fare after driver compensation and applicable trip costs.</Card>
          <Card scene="delivery" title="Local delivery" href="/deliver">Delivery fees cover coordination of meals, packages and other goods. Our proposed restaurant model charges 0% commission on food sales.</Card>
          <Card scene="corporate" title="Corporate transportation" href="/business">Arrangements for employee, client and guest travel could generate recurring revenue as organizations book trips.</Card>
          <Card scene="distance" title="Long-distance transportation" href="/long-distance-quote">We quote longer journeys based on the route, the traveler’s requirements and driver availability.</Card>
        </div>
        <p className={s.caption}>Pricing and availability depend on the market, service requirements and applicable agreements.</p>
      </section>
    </Detail>
  );
}
