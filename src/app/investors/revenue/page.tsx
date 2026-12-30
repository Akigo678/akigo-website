import { BriefcaseBusiness, CarFront, Package } from "lucide-react";
import { Action, Art, Detail, investorMetadata, Note } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("revenue", "Revenue",
  "Explore how completed rides, local delivery fees and recurring business travel could generate revenue for AkiGO.", "distance");

export default function Revenue() {
  return <Detail topic="revenue" label="Revenue" scene="distance"
    title={<>How a trip can <em>generate revenue.</em></>}
    intro="For each service, we look at what the customer pays and how much AkiGO could retain after paying the driver and covering trip costs.">
    <section className={s.section}>
      <div className={s.sectionHead}>
        <h2>Where payments come from</h2>
        <Action href="/investors/business-model">Explore the business model</Action>
      </div>
      <div className={s.cards}>
        <Note icon={CarFront} title="Ride fares">AkiGO can earn a share of a completed ride. For longer journeys, we review the route and the rider’s needs before quoting a fare.</Note>
        <Note icon={Package} title="Delivery fees">For a restaurant order, the delivery fee would pay for transporting the meal. Under our proposed model, the restaurant keeps the food sale.</Note>
        <Note icon={BriefcaseBusiness} title="Business travel">An employer arranging rides at each shift change could generate recurring revenue through repeat bookings.</Note>
      </div>
    </section>
    <section className={s.band}>
      <div className={s.copy}>
        <p className={s.eyebrow}>Trip costs</p>
        <h2>What affects the amount left over?</h2>
        <p>A longer trip can bring in a higher fare and cost more to serve. Driver compensation, tolls and other expenses all affect how much remains to support the platform.</p>
        <Action href="/investors/resources#financial-information">Request financial information</Action>
      </div>
      <Art scene="resources" />
    </section>
  </Detail>;
}
