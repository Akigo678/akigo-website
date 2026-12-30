import { Action, Art, Detail, investorMetadata } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("advantage", "Our advantage",
  "How driver earnings and a proposed 0% commission on restaurant food sales shape AkiGO’s pricing approach.", "partners");

export default function Advantage() {
  return <Detail topic="advantage" label="Our advantage" scene="partners"
    title={<>What drivers and restaurants <em>keep.</em></>}
    intro="When we set prices, we consider what a rider pays, what a driver earns and how much of a food sale stays with the restaurant.">
    <div className={s.pair}>
      <section>
        <Art scene="rides" />
        <p className={s.eyebrow}>Driver earnings</p>
        <h2>The trip starts before pickup.</h2>
        <p>Two rides of the same length can take very different amounts of a driver’s time. A pickup across town adds miles before the rider gets in. That difference matters when we evaluate driver pay.</p>
        <Action href="/drive">Driving with AkiGO</Action>
      </section>
      <section>
        <Art scene="delivery" />
        <p className={s.eyebrow}>Restaurant partnerships</p>
        <h2>Our proposal for 0% commission.</h2>
        <p>We plan to charge separately for delivery and take 0% commission on restaurant food sales. A restaurant could add a second meal to an order without paying AkiGO a percentage of that sale.</p>
        <Action href="/deliver">Explore local delivery</Action>
      </section>
    </div>
    <section className={s.band}>
      <div className={s.copy}>
        <p className={s.eyebrow}>Local agreements</p>
        <h2>What changes by market?</h2>
        <p>Delivery distance, pickup requirements and driver availability can vary from one neighborhood to the next. Service terms depend on local conditions and the agreements we reach with partners.</p>
        <Action href="/investors/market">Our focus in Orlando</Action>
      </div>
      <Art scene="business" />
    </section>
  </Detail>;
}
