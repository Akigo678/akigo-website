
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import styles from "../investors.module.css";

export const metadata: Metadata = {
  title: "Investor FAQ",
  alternates: { canonical: "https://akigo.org/investors/faq" },
};

const items = [["What is AkiGO?", "AkiGO is developing a connected rideshare, delivery and business mobility platform."], ["Where is AkiGO focused?", "Orlando, Florida is the initial market focus."], ["How does AkiGO generate revenue?", "The business model includes platform earnings from rides, delivery fees and potential business transportation arrangements."], ["Can I request financial information?", "Yes. Requests are reviewed by company leadership and materials are shared when appropriate."], ["Is this website an investment offering?", "No. These pages provide general company information and do not constitute an offer or solicitation to purchase securities."]];

export default function InvestorDetailPage() {
  return (
    <MarketingLayout>
      <div className={styles.page}>
        <section className={styles.detailHero}>
          <div className={styles.inner}>
            <Link href="/investors" className={styles.backLink}>
              ← Investor Relations
            </Link>
            <span className={styles.kicker}>INVESTOR FAQ</span>
            <h1>{"Frequently asked questions."}</h1>
            <p>{"Learn more about AkiGO, its business model and its approach to growth."}</p>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.detailGrid}>
            {items.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.cta}>
          <h2>Connect with AkiGO.</h2>
          <p>Request more information from our team.</p>
          <Link href="/investors/contact" className={styles.blackButton}>
            Contact Investor Relations <ArrowRight size={18}/>
          </Link>
        </section>
        <div className={styles.disclaimer}>
          General company information only. Not an offer or solicitation
          to purchase securities. Future plans are subject to risks,
          uncertainties and operational readiness.
        </div>
      </div>
    </MarketingLayout>
  );
}
