import Image from "next/image";
import Link from "next/link";
import AkiGoHomeRiderLink from "./home-rider-food-link";
import styles from "./home-service-directory.module.css";

const delivery = [
  { title: "Restaurant Food", description: "Order from participating restaurants in Rider. Choose Delivery, then Food.", art: "akigo-service-food.png" },
  { title: "Package Delivery", description: "Send a smaller package in Rider. Choose Delivery, then Package.", art: "akigo-service-package.png" },
  { title: "Large Package Delivery", description: "Explore options for furniture, appliances, and bulky items.", art: "akigo-service-large.png", href: "https://deliver.akigo.org/" },
  { title: "Same-Day Delivery", description: "Request delivery for today in the Rider app.", art: "akigo-service-same-day.png" },
  { title: "Store Delivery", description: "Check store pickup availability in the Rider app.", art: "akigo-service-store.png" },
  { title: "Scheduled Delivery", description: "Choose a future delivery date and time in the Rider app.", art: "akigo-service-scheduled.png" },
] as const;

const groups = [
  {
    title: "Get around",
    image: "/images/long-distance/akigo-long-distance-passenger-hero-v2.png",
    position: "45% 52%",
    services: [
      { title: "Local rides", description: "Explore everyday, group, airport, and accessible ride options.", href: "/ride" },
      { title: "Long-distance rides", description: "Request a custom quote for a longer trip.", href: "/long-distance-quote#quote-form" },
    ],
  },
  {
    title: "Work with AkiGO",
    image: "/images/business-visuals/business-partnership.png",
    position: "50% 45%",
    services: [
      { title: "Drive with AkiGO", description: "Find driver requirements, tools, and onboarding.", href: "/drive" },
      { title: "AkiGO for Business", description: "Explore delivery, logistics, and transportation partnerships.", href: "/business" },
    ],
  },
] as const;

export default function AkiGoHomeServiceDirectory() {
  return (
    <section id="services" aria-labelledby="akigo-home-services-title" className={styles.directory}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="akigo-home-services-title">What you can do with AkiGO</h2>
          <Link href="/service-areas" className={styles.coverage}>
            See service areas <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <section className={styles.delivery} aria-labelledby="akigo-home-delivery-title">
          <div className={styles.subheading}>
            <h3 id="akigo-home-delivery-title">Delivery services</h3>
            <p>Booking availability varies by service and market.</p>
          </div>
          <ul className={styles.deliveryGrid}>
            {delivery.map((service) => {
              const tile = (
                <>
                  <span className={styles.art}>
                    <Image
                      src={"/images/home-delivery-services/" + service.art}
                      alt=""
                      fill
                      sizes="(min-width: 1100px) 120px, 100px"
                      style={{ objectFit: "contain" }}
                    />
                  </span>
                  <span className={styles.copy}>
                    <span className={styles.title}>{service.title}</span>
                    <span className={styles.description}>{service.description}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </>
              );
              return (
                <li key={service.title}>
                  {"href" in service ? (
                    <Link href={service.href} className={styles.deliveryLink}
                      aria-label={service.title + ": Explore AkiGO Delivery"}>
                      {tile}
                    </Link>
                  ) : (
                    <AkiGoHomeRiderLink className={styles.deliveryLink} serviceTitle={service.title}>{tile}</AkiGoHomeRiderLink>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
        <div className={styles.grid}>
          {groups.map((group) => (
            <div key={group.title} className={styles.group}>
              <div className={styles.visual}>
                <Image
                  src={group.image}
                  alt=""
                  fill
                  sizes="(min-width: 1220px) 578px, (min-width: 801px) 47vw, 94vw"
                  style={{ objectFit: "cover", objectPosition: group.position }}
                />
                <h3>{group.title}</h3>
              </div>
              <ul className={styles.links}>
                {group.services.map((service) => (
                  <li key={service.title}>
                    <Link href={service.href} className={styles.service}>
                      <span className={styles.copy}>
                        <span className={styles.title}>{service.title}</span>
                        <span className={styles.description}>{service.description}</span>
                      </span>
                      <span className={styles.arrow} aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
