import Image from "next/image";
import { MarketingLayout } from "@/components/marketing";
import OrlandoGuideRidePanel from "./orlando-guide-ride-panel";
import styles from "./orlando-guide-pages.module.css";

export default function OrlandoGuide({ category }: { category: "airport" | "city" }) {
  const airport = category === "airport";
  return (
    <MarketingLayout>
      <main className={styles.page}>
        <div className={styles.inner}>
          <nav className={styles.back} aria-label="Orlando guide navigation">
            <a href="/#explore-orlando"><span aria-hidden="true">← </span>Explore Orlando</a>
          </nav>
          <header className={styles.hero}>
            <div className={styles.intro}>
              {airport && <p className={styles.airportCode}>Orlando International Airport · MCO</p>}
              <h1>{airport ? "Rides to and from Orlando Airport" : "Getting around Orlando"}</h1>
              <p className={styles.lede}>
                {airport
                  ? "Check ride prices to or from MCO. Confirm your terminal and follow the airport’s signs for your pickup or drop-off."
                  : "Plan a ride to a theme park, a downtown event, or dinner across town. Enter your trip to see the options available."}
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primary} href="#orlando-guide-planner">Plan a ride</a>
                {airport
                  ? <a href="https://www.flymco.com/ground-transportation/ride-share/" target="_blank" rel="noopener noreferrer">MCO pickup guidance <span aria-hidden="true">↗</span></a>
                  : <a href="/ride/orlando-airport">Orlando airport rides <span aria-hidden="true">→</span></a>}
              </div>
            </div>
            <div className={styles.cover}>
              <Image
                src={airport ? "/images/home-orlando/orlando-airport-arrivals.webp" : "/images/home-orlando/orlando-lakefront.webp"}
                alt={airport ? "Travelers with rolling luggage at an airport curb" : "Orlando skyline across a lake"}
                sizes="(min-width: 1024px) 610px, (min-width: 760px) 48vw, 100vw"
                fill
              />
            </div>
          </header>
          <OrlandoGuideRidePanel airport={airport} />
        </div>
      </main>
    </MarketingLayout>
  );
}
