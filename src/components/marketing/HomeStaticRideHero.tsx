import { ArrowRight, CarFront, Headphones, MapPin, Package, ReceiptText, Route, ShieldCheck } from "lucide-react";
import styles from "./home-static-ride-hero.module.css";

const benefits = [
  { label: "Safety", icon: ShieldCheck },
  { label: "Live updates", icon: Route },
  { label: "Clear pricing", icon: ReceiptText },
  { label: "Support", icon: Headphones },
] as const;

export default function HomeStaticRideHero() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="akigo-home-hero-title">
        <figure className={styles.photo}>
          <div className={styles.scene}>
            {/* The marker and the photograph share a single 2:1 frame. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home-hero/akigo-orlando-riders.webp"
              alt="Three friends waiting for an AkiGO ride on a palm-lined Orlando street"
              width={1774}
              height={887}
              fetchPriority="high"
              loading="eager"
              decoding="async"
            />
            <div className={styles.marker} aria-hidden="true">
              <div><CarFront strokeWidth={2.2} /></div>
            </div>
          </div>
        </figure>
        <svg
          className={styles.streets}
          aria-hidden="true"
          viewBox="0 0 600 600"
          preserveAspectRatio="xMinYMid meet"
          fill="none"
          stroke="currentColor"
        >
          <defs>
            <pattern id="akigo-hero-blocks" width="140" height="88" patternUnits="userSpaceOnUse">
              <path d="M0 0H140V88H0ZM49 0V88M94 0V88M0 40H140" />
            </pattern>
          </defs>
          <g transform="rotate(-19 180 280)">
            <path fill="url(#akigo-hero-blocks)" d="M-150 -200H820V800H-150Z" />
            <path strokeWidth="6" d="M-150 86H820M-150 358H820 M95 -100V800M373 -100V800M-150 575 H100C161 575 191 565 245 522L721 112" />
            <path strokeWidth="3" d="M-150 155H820 M-100 442H820 M-15 -100V800M229 -100V700M-152 209C-66 199 102 229 178 117L389 -214" />
          </g>
        </svg>
        <div className="site-container">
          <div className={styles.copy}>
            <p className={styles.location}>
              <MapPin size={17} strokeWidth={2.3} aria-hidden="true" /> Orlando, Florida
            </p>
            <h1 id="akigo-home-hero-title" className="font-display">
              Rides &amp; delivery, <span>made simple.</span>
            </h1>
            <p className={styles.intro}>From airport pickups to doorstep deliveries, plan it all in the AkiGO app.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#ride-planner">
                <CarFront aria-hidden="true" /> Plan a ride <ArrowRight aria-hidden="true" />
              </a>
              <a className={styles.secondary} href="/deliver">
                <Package aria-hidden="true" /> Explore delivery
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.benefits}>
        <ul className={`site-container ${styles.benefitList}`} aria-label="AkiGO features" role="list">
          {benefits.map(({ label, icon: Icon }) => (
            <li key={label}><Icon aria-hidden="true" strokeWidth={1.85} />{label}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
