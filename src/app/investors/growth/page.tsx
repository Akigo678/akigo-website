
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import styles from "../investors.module.css";

export const metadata: Metadata = {
  title: "Growth strategy",
  alternates: { canonical: "https://akigo.org/investors/growth" },
};

const items = [["Orlando foundation", "Develop local driver supply, customer demand and business relationships."], ["Market validation", "Evaluate completed trips, service reliability, customer retention and unit economics."], ["Florida expansion", "Evaluate additional markets based on demonstrated operational readiness."], ["Long-term growth", "Expand the platform and service network as resources, compliance and market conditions permit."]];

export default function InvestorDetailPage() {
  return (
    <MarketingLayout>
      <div className={styles.page}>
        <section className={styles.detailHero}>
          <div className={styles.inner}>
            <Link href="/investors" className={styles.backLink}>
              ← Investor Relations
            </Link>
            <span className={styles.kicker}>GROWTH STRATEGY</span>
            <h1>{"Built locally. Designed to scale."}</h1>
            <p>{"Our growth strategy prioritizes operational readiness, customer retention and sustainable market expansion."}</p>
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
