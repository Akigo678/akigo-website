import styles from "./home-static-ride-hero.module.css";

const benefits = [
  { label: "Safety", mark: "✓" },
  { label: "Live updates", mark: "↗" },
  { label: "Clear pricing", mark: "$" },
  { label: "Support", mark: "?" },
] as const;

export default function HomeStaticRideHero() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="akigo-home-hero-title">
        <figure className={styles.photo}>
          {/* The local WebP is already sized for the full-width hero. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/home-hero/akigo-orlando-riders.webp"
            alt="Three friends waiting for an AkiGO ride on a palm-lined Orlando street"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        </figure>
        <div className="site-container">
          <div className={styles.copy}>
            <h1 id="akigo-home-hero-title" className="font-display">
              Rides and delivery, <span>made simple.</span>
            </h1>
            <div className={styles.actions}>
              <a className={styles.primary} href="#ride-planner">
                Plan a ride <span aria-hidden="true">↓</span>
              </a>
              <a className={styles.deliveryLink} href="/deliver">
                Explore delivery <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.benefits}>
        <ul className={`site-container ${styles.benefitList}`} aria-label="AkiGO features" role="list">
          {benefits.map(({ label, mark }) => (
            <li key={label}><span className={styles.benefitMark} aria-hidden="true">{mark}</span><span>{label}</span></li>
          ))}
        </ul>
      </div>
    </>
  );
}
