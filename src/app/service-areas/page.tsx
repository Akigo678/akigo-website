import type { Metadata } from "next";
import Link from "next/link";
import { MarketingLayout } from "@/components/marketing";
import StateDirectory from "./state-directory";
import styles from "./service-areas.module.css";

export const metadata: Metadata = {
  title: "Service Areas | AkiGO",
  description: "Browse all 50 U.S. states and Washington, DC, and learn how to check AkiGO ride and delivery options for your route.",
};

export default function ServiceAreasPage() {
  return (
    <MarketingLayout>
      <main className={styles.page}>
        <div className={styles.container}>
          <div className={styles.hero}>
            <div className={styles.heroCopy}>
              <header className={styles.intro}>
                <h1>Service areas</h1>
                <p>Find ride and delivery options for your route.</p>
              </header>

              <section className={styles.featureCopy} aria-labelledby="central-florida-title">
                <p className={styles.region}>Central Florida</p>
                <h2 id="central-florida-title">Orlando &amp; Kissimmee</h2>
                <p className={styles.summary}>
                  See an estimate online. Confirm availability and book in the AkiGO Rider app.
                </p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href="/#ride-planner">
                    See ride estimates <span aria-hidden="true">→</span>
                  </Link>
                  <Link className={styles.riderLink} href="/download#rider">
                    Get AkiGO Rider <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </section>
            </div>

            <div className={styles.photo} aria-hidden="true" />
          </div>

          <div className={styles.quickLinks}>
            <Link className={styles.textLink} href="/deliver">
              Explore delivery <span aria-hidden="true">→</span>
            </Link>
            <Link className={styles.textLink} href="/long-distance-quote#quote-form">
              Request a long-distance quote <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className={styles.directoryBand}>
          <div className={styles.container}>
            <section className={styles.coveragePlan} aria-labelledby="florida-coverage-title">
              <div>
                <p className={styles.coverageLabel}>Planned coverage</p>
                <h2 id="florida-coverage-title">Florida statewide</h2>
              </div>
              <p className={styles.coverageDetails}>
                AkiGO plans to expand across Florida. Check your pickup and drop-off in the Rider app to see what’s available now.
              </p>
            </section>
            <StateDirectory />
          </div>
        </div>

        <div className={styles.container}>
          <section className={styles.interest} aria-labelledby="market-interest-title">
            <div>
              <h2 id="market-interest-title">Don’t see your city?</h2>
              <p>Tell us where you’d like AkiGO to expand next.</p>
            </div>
            <Link className={styles.secondary} href="/launch-markets#market-interest">
              Request your city <span aria-hidden="true">→</span>
            </Link>
          </section>
        </div>
      </main>
    </MarketingLayout>
  );
}
