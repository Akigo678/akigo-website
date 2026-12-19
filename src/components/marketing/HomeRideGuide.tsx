import styles from "./home-ride-guide.module.css";

const steps = [
  {
    title: "Plan your trip",
    detail: "Enter your pickup and destination above to see an estimated fare.",
  },
  {
    title: "Book in AkiGO Rider",
    detail: "Choose an available ride in the app. Review the price and payment method before you confirm.",
  },
  {
    title: "Meet your driver",
    detail: "Follow your driver in the app and check the vehicle and license plate before getting in.",
  },
] as const;

export default function HomeRideGuide() {
  return (
    <section id="how-to-ride" className={styles.section} aria-labelledby="how-to-ride-title">
      <div className={`site-container ${styles.layout}`}>
        <div className={styles.content}>
          <h2 id="how-to-ride-title" className="font-display">
            How to ride <span>with AkiGO</span>
          </h2>
          <ol className={styles.steps} role="list">
            {steps.map((step, index) => (
              <li className={styles.step} key={step.title}>
                <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className={styles.actions}>
            <a className={styles.primary} href="#ride-planner">
              Check ride prices <span aria-hidden="true">↑</span>
            </a>
            <a className={styles.secondary} href="/download">
              Get the Rider app <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <figure className={styles.photo}>
          {/* The local WebP is already sized and optimized. This below-fold photo loads on demand. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/home-ride-guide/akigo-curbside-pickup.webp"
            alt="A traveler with a small suitcase waiting at a curb as a dark SUV arrives"
            width={960}
            height={1200}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  );
}
