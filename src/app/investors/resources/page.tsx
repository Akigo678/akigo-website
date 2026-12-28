
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import styles from "../investors.module.css";

export const metadata: Metadata = {
  title: "Investor resources",
  alternates: { canonical: "https://akigo.org/investors/resources" },
};

const items = [["Company overview", "Request information about AkiGO and its business strategy."], ["Pitch deck", "Request access to approved investor presentation materials."], ["Financial information", "Request available financial information and planning assumptions."], ["Company performance", "Request verified operational and business development updates."], ["Leadership meeting", "Request a conversation with company leadership."]];

export default function InvestorDetailPage() {
  return (
    <MarketingLayout>
      <div className={styles.page}>
        <section className={styles.detailHero}>
          <div className={styles.inner}>
            <Link href="/investors" className={styles.backLink}>
              ← Investor Relations
            </Link>
            <span className={styles.kicker}>INVESTOR RESOURCES</span>
            <h1>{"Explore AkiGO in greater detail."}</h1>
            <p>{"Contact our team to request current company information. Private materials are subject to review and availability."}</p>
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
