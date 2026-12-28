
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import styles from "../investors.module.css";

export const metadata: Metadata = {
  title: "Leadership",
  alternates: { canonical: "https://akigo.org/investors/leadership" },
};

const items = [["Company leadership", "Product direction, business strategy and responsible company development."], ["Technology", "Platform development, reliability, security and operational infrastructure."], ["Business development", "Community relationships, driver engagement and business partnerships."]];

export default function InvestorDetailPage() {
  return (
    <MarketingLayout>
      <div className={styles.page}>
        <section className={styles.detailHero}>
          <div className={styles.inner}>
            <Link href="/investors" className={styles.backLink}>
              ← Investor Relations
            </Link>
            <span className={styles.kicker}>LEADERSHIP</span>
            <h1>{"Leadership with a purpose."}</h1>
            <p>{"AkiGO is founder-led and focused on building practical technology for transportation and local commerce."}</p>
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
