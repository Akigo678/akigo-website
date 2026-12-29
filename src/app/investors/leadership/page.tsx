import { BriefcaseBusiness, Cpu, Users } from "lucide-react";
import { Detail, investorMetadata, Note } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("leadership", "Leadership",
  "Meet Sunday Akinnusi, founder of AkiGO, and explore our priorities for product development, technology and local partnerships.", "founder");

export default function Leadership() {
  return <Detail topic="leadership" label="Leadership" scene="founder"
    title={<>Sunday <em>Akinnusi</em></>}
    intro="Founder of AkiGO Technologies LLC. Sunday’s experience as a driver informs his work on technology for local transportation and delivery.">
    <section className={s.section}>
      <div className={s.sectionHead}><h2>Leadership priorities</h2></div>
      <div className={s.cards}>
        <Note icon={BriefcaseBusiness} title="Company direction">Set the product roadmap and business strategy around what riders, drivers and merchants need.</Note>
        <Note icon={Cpu} title="Technology">Develop a reliable platform and strengthen security and the systems that support daily operations.</Note>
        <Note icon={Users} title="Business development">Build community relationships, listen to drivers and develop partnerships with local businesses.</Note>
      </div>
    </section>
  </Detail>;
}
