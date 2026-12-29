import { Action, Detail, investorMetadata, Questions } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("faq", "Investor FAQ",
  "Answers about AkiGO’s initial market, planned revenue streams and how to request company materials.", "faq");

export default function FAQ() {
  return <Detail topic="faq" label="Investor FAQ" scene="faq"
    title={<>Frequently asked <em>questions.</em></>}
    intro="Learn about our business, where we’re starting and how to request additional information.">
    <section className={s.faqGrid}>
      <div><h2>About AkiGO</h2><Action href="/investors/resources">Investor resources</Action></div>
      <Questions />
    </section>
  </Detail>;
}
