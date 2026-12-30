import { ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Action, Art, investorMetadata, Page } from "../InvestorArt";
import InvestorInquiryForm from "./InvestorInquiryForm";
import { InvestorNavigation } from "../InvestorNavigation";
import s from "../art.module.css";

export const metadata = investorMetadata("contact", "Contact Investor Relations",
  "Contact AkiGO Investor Relations with a company question, request for information or leadership meeting inquiry.", "contact");

export default function Contact() {
  return <Page topic="contact">
    <div className={s.mast}>
      <div className={s.wrap}>
        <Link className={s.back} href="/investors"><ArrowLeft size={17} aria-hidden="true" />Investor Relations</Link>
        <div className={s.contactTitle}>
          <p className={s.eyebrow}>Contact Investor Relations</p>
          <h1>Connect with <em>our team.</em></h1>
        </div>
      </div>
    </div>
    <InvestorNavigation current="contact" />
    <div className={s.wrap}>
      <section className={s.contactGrid}>
        <div>
          <Art scene="contact" priority />
          <h2>Investor inquiries</h2>
          <p>Ask about the company, request materials or arrange a conversation with our leadership team.</p>
          <aside className={s.reminder}>
            <ShieldCheck aria-hidden="true" size={25} />
            <div>
              <h3>Protect your information</h3>
              <p>Do not submit banking information, identity documents, passwords or other sensitive financial information. Private materials are subject to review and authorization.</p>
            </div>
          </aside>
          <Action href="/investors/faq">Read investor FAQs</Action>
        </div>
        <div className={s.form}><InvestorInquiryForm /></div>
      </section>
    </div>
  </Page>;
}
