import { Action, Card, Detail, investorMetadata } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("business-model", "Business model",
  "See how AkiGO connects riders, drivers, local merchants and organizations for rides, deliveries and longer trips.", "business");

export default function BusinessModel() {
  return (
    <Detail topic="business-model" label="Business model" scene="business"
      title={<>One network for <em>rides and deliveries.</em></>}
      intro="AkiGO connects people and businesses with drivers. The type of trip determines how a customer requests service, how we arrange pickup and how we set a price.">
      <section className={s.section}>
        <div className={s.sectionHead}>
          <h2>How customers use AkiGO</h2>
          <Action href="/investors/revenue">How we earn revenue</Action>
        </div>
        <div className={s.cardGrid}>
          <Card scene="rides" title="Rideshare" href="/ride">Riders choose a pickup and destination, review the fare and request a ride. A driver who accepts the trip meets them at the pickup point.</Card>
          <Card scene="delivery" title="Local delivery" href="/deliver">Restaurants and shops can arrange delivery for an order they already sold. The merchant prepares the order and a driver takes it to the customer.</Card>
          <Card scene="corporate" title="Business transportation" href="/business">Organizations can coordinate travel for employees, guests and clients. A business may need a single pickup or regular trips around shift changes.</Card>
          <Card scene="distance" title="Long-distance rides" href="/long-distance-quote">Travelers share their route, timing and vehicle needs in advance. We review availability before quoting a fare for the traveler to consider.</Card>
        </div>
        <p className={s.caption}>Pricing and availability depend on the market, service requirements and applicable agreements.</p>
      </section>
    </Detail>
  );
}
