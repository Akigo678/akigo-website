import { Action, Art, Detail, investorMetadata } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("market", "Market",
  "Why AkiGO is starting in Orlando and how commuting, restaurant orders and business travel shape local demand.", "orlando");

export default function Market() {
  return <Detail topic="market" label="Market" scene="orlando"
    title={<>Starting in <em>Orlando.</em></>}
    intro="Orlando brings together daily commutes, local commerce, business travel and longer journeys. We’re starting here to learn when and where those needs overlap.">
    <section className={s.split}>
      <Art scene="growth" />
      <div className={s.copy}>
        <p className={s.eyebrow}>Local demand</p>
        <h2>A day in the city</h2>
        <ol className={s.steps}>
          <li><h3>Morning commute</h3><p>A worker needs a reliable pickup before a shift. The same trip may come up several days each week.</p></li>
          <li><h3>Lunch rush</h3><p>A neighborhood restaurant needs drivers close enough to collect orders as the kitchen finishes preparing them.</p></li>
          <li><h3>Afternoon travel</h3><p>A company needs a ride for a visiting client. A meeting that ends outside the city may call for a longer trip and a custom quote.</p></li>
        </ol>
        <Action href="/launch-markets">Explore launch markets</Action>
      </div>
    </section>
    <section className={s.band}>
      <div className={s.copy}>
        <p className={s.eyebrow}>Service coverage</p>
        <h2>Where do riders and drivers need each other?</h2>
        <p>We want to understand which pickup times attract repeat requests and whether drivers are available nearby. Those patterns help guide where to focus service next.</p>
        <Action href="/investors/growth">See our growth strategy</Action>
      </div>
      <Art scene="corporate" />
    </section>
  </Detail>;
}
