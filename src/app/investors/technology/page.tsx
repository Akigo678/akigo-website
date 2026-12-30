import { Action, Art, Detail, investorMetadata } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("technology", "Technology",
  "How AkiGO connects booking, dispatch, tracking and payments for riders, drivers and local businesses.", "technology");

const steps = [
  ["Request", "A rider enters a pickup and destination. For a delivery, the business provides the collection and drop-off details."],
  ["Dispatch", "AkiGO offers the request to a driver. When a driver accepts, the pickup details guide them to the rider or merchant."],
  ["Trip progress", "Drivers update the trip as they go. Riders can follow their pickup, and businesses can track delivery progress."],
  ["Payment and records", "AkiGO connects payment details and trip records so riders can find receipts and drivers can review earnings."],
] as const;

export default function Technology() {
  return <Detail topic="technology" label="Technology" scene="technology"
    title={<>From booking <em>to arrival.</em></>}
    intro="Our platform connects the rider app, driver app and business tools so people on both sides of a pickup can follow the same request.">
    <section className={s.section}>
      <div className={s.sectionHead}>
        <h2>How a request moves through AkiGO</h2>
        <Action href="/business">Business solutions</Action>
      </div>
      <ol className={s.roadmap}>
        {steps.map(([title, text], index) => (
          <li key={title}><span aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
        ))}
      </ol>
    </section>
    <section className={s.band}>
      <div className={s.copy}>
        <p className={s.eyebrow}>Long-distance travel</p>
        <h2>Start online. Review the fare in the app.</h2>
        <p>For eligible one-way trips, a rider can request a quote on the website and use a private email code to link it in AkiGO Rider. Once we approve a fare, the rider decides whether to book.</p>
        <Action href="/long-distance-quote">Explore long-distance quotes</Action>
      </div>
      <Art scene="distance" />
    </section>
  </Detail>;
}
