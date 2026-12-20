import styles from "./home-ride-guide.module.css";

const steps = [
  {
    title: "Plan your trip",
    detail: "Enter a pickup and destination above to check an estimated fare.",
    image: "plan-your-trip-over-the-shoulder.webp",
    alt: "Over-the-shoulder cartoon of a rider viewing her route on a phone",
  },
  {
    title: "Book in AkiGO Rider",
    detail: "Choose an available ride, review the price and payment method, then confirm in the app.",
    image: "book-your-ride.webp",
    alt: "Cartoon of a rider confirming a ride in the app",
  },
  {
    title: "Meet your driver",
    detail: "Follow your driver in the app and check the vehicle and license plate before getting in.",
    image: "meet-your-driver.webp",
    alt: "Cartoon of a rider waving as a dark SUV pulls up to the curb",
  },
] as const;

export default function HomeRideGuide() {
  return (
    <section id="how-to-ride" className={styles.section} aria-labelledby="how-to-ride-title">
      <div className={styles.inner}>
        <h2 id="how-to-ride-title" className={`font-display ${styles.heading}`}>
          How to ride <span>with AkiGO</span>
        </h2>
        <ol className={styles.steps} role="list">
          {steps.map((step, index) => (
            <li className={styles.card} key={step.title}>
              <div className={styles.art}>
                {/* Local WebP illustrations are already sized and compressed. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/home-ride-guide/${step.image}`}
                  alt={step.alt}
                  width={840}
                  height={560}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={styles.copy}>
                <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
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
    </section>
  );
}
