import { Action, Art, Detail, investorMetadata } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("growth", "Growth strategy",
  "See how AkiGO plans to evaluate reliability, repeat use and operating readiness in Orlando before expanding.", "growth");

const stages = [
  ["Orlando foundation", "Build relationships with local drivers, riders and businesses. Identify where and when people need rides and deliveries."],
  ["Market validation", "Review completed trips, service reliability, repeat use and revenue relative to costs for each trip."],
  ["Florida expansion", "Assess additional markets in Florida once driver availability, customer support and safety operations can meet local needs."],
  ["Long-term growth", "Extend the service network as resources, regulatory requirements and market conditions permit."],
];

export default function Growth() {
  return <Detail topic="growth" label="Growth strategy" scene="growth"
    title={<>Start in Orlando. <em>Grow responsibly.</em></>}
    intro="Our expansion plans depend on reliable service, returning customers and the ability to support each market.">
    <section className={s.section}>
      <div className={s.sectionHead}><h2>Our growth plan</h2></div>
      <ol className={s.roadmap}>
        {stages.map(([title, text], i) => (
          <li key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
        ))}
      </ol>
    </section>
    <section className={s.band}>
      <div className={s.copy}>
        <p className={s.eyebrow}>Local partnerships</p>
        <h2>Learning from each market.</h2>
        <p>A restaurant’s lunch rush and an employer’s shift change create different transportation needs. Working with local organizations helps us plan for both.</p>
        <Action href="/launch-markets">Explore launch markets</Action>
      </div>
      <Art scene="partners" />
    </section>
  </Detail>;
}
