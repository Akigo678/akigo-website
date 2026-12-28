
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import styles from "../investors.module.css";

export const metadata: Metadata = {
  title: "Company overview",
  alternates: { canonical: "https://akigo.org/investors/overview" },
};

const items = [["Our mission", "Make local transportation and delivery more accessible, connected and useful."], ["Our vision", "Build one trusted platform for riders, drivers, merchants and organizations."], ["Our approach", "Validate local operations, strengthen technology and expand responsibly."]];

export default function InvestorDetailPage() {
  return (
    <MarketingLayout>
      <div className={styles.page}>
        <section className={styles.detailHero}>
          <div className={styles.inner}>
            <Link href="/investors" className={styles.backLink}>
              ← Investor Relations
            </Link>
            <span className={styles.kicker}>COMPANY OVERVIEW</span>
            <h1>{"Building the future of local mobility."}</h1>
            <p>{"AkiGO Technologies LLC is developing a connected transportation and delivery ecosystem with an initial focus on Orlando, Florida."}</p>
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
