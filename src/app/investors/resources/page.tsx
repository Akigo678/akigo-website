import { ArrowUpRight, ChartColumn, FileText, MessagesSquare, Presentation, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Action, contact, Detail, investorMetadata } from "../InvestorArt";
import s from "../art.module.css";

export const metadata = investorMetadata("resources", "Investor resources",
  "Read about AkiGO or request a presentation, financial information, operating updates or a conversation with our team.", "resources");

const materials = [
  { id: "company-overview", icon: FileText, title: "Company overview", text: "Read about AkiGO’s mission, initial market and approach to local mobility.", href: "/investors/overview" },
  { id: "pitch-deck", icon: Presentation, title: "Pitch deck", text: "Request the latest approved company presentation and an overview of our strategy.", href: contact },
  { id: "financial-information", icon: ChartColumn, title: "Financial information", text: "Ask for available financial information and the assumptions behind our plans.", href: contact },
  { id: "company-performance", icon: TrendingUp, title: "Company performance", text: "Request verified updates on operations, service performance and business development.", href: contact },
  { id: "leadership-meeting", icon: MessagesSquare, title: "Leadership meeting", text: "Tell us what you’d like to discuss and request a conversation with company leadership.", href: contact },
];

export default function Resources() {
  return <Detail topic="resources" label="Investor resources" scene="resources"
    title={<>A closer look at <em>AkiGO.</em></>}
    intro="Explore public information or contact our team for company materials. We review requests for private information individually, subject to availability and authorization.">
    <section className={s.section}>
      <div className={s.sectionHead}><h2>Information and requests</h2></div>
      <div className={s.catalog}>
        {materials.map(({id, icon: Icon, title, text, href}) => (
          <Link href={href} id={id} key={id}>
            <span className={s.icon}><Icon size={24} aria-hidden="true" /></span>
            <div><h3>{title}</h3><p>{text}</p></div>
            <span className={s.request}>{href === contact ? "Make a request" : "Read overview"}<ArrowUpRight size={18} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
      <div className={s.actions}><Action href="/newsroom">Company news</Action><Action href="/press">Press resources</Action></div>
    </section>
  </Detail>;
}
